import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
  SafeAreaView,
  Modal,
} from "react-native";
import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

const App = () => {
  const [features, setFeatures] = useState([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [newFeature, setNewFeature] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);

  // Fetch features from backend
  const fetchFeatures = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/features`);
      setFeatures(response.data);
    } catch (error) {
      console.error("Error fetching features:", error);
      Alert.alert(
        "Error",
        "Failed to load features. Make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  // Add new feature
  const addFeature = async () => {
    if (!newFeature.title.trim()) {
      Alert.alert("Error", "Please enter a feature title");
      return;
    }

    try {
      const response = await axios.post(`${API_BASE_URL}/features`, newFeature);
      setFeatures([response.data, ...features]);
      setNewFeature({ title: "", description: "" });
      setIsModalVisible(false);
      Alert.alert("Success", "Feature added successfully!");
    } catch (error) {
      console.error("Error adding feature:", error);
      Alert.alert("Error", "Failed to add feature");
    }
  };

  // Upvote feature
  const upvoteFeature = async (id) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/features/${id}/vote`);
      setFeatures(
        features.map((feature) => (feature.id === id ? response.data : feature))
      );
    } catch (error) {
      console.error("Error upvoting feature:", error);
      Alert.alert("Error", "Failed to upvote feature");
    }
  };

  // Add this function after your other functions in App.js
  const testConnection = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/features`);
      console.log("✅ Backend connection successful");
      return true;
    } catch (error) {
      console.log("❌ Backend connection failed:", error.message);
      Alert.alert(
        "Connection Error",
        "Unable to connect to server. Make sure backend is running on port 3000."
      );
      return false;
    }
  };

  // Update your useEffect to test connection first
  useEffect(() => {
    testConnection().then((connected) => {
      if (connected) {
        fetchFeatures();
      }
    });
  }, []);

  useEffect(() => {
    fetchFeatures();
  }, []);

  const renderFeature = ({ item }) => (
    <View style={styles.featureCard}>
      <View style={styles.featureContent}>
        <Text style={styles.featureTitle}>{item.title}</Text>
        {item.description ? (
          <Text style={styles.featureDescription}>{item.description}</Text>
        ) : null}
        <Text style={styles.featureDate}>
          {new Date(item.created_at).toLocaleDateString()}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.voteButton}
        onPress={() => upvoteFeature(item.id)}
      >
        <Text style={styles.voteButtonText}>▲</Text>
        <Text style={styles.voteCount}>{item.votes}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Feature Voting</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={styles.addButtonText}>+ Add Feature</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={features}
        renderItem={renderFeature}
        keyExtractor={(item) => item.id.toString()}
        refreshing={loading}
        onRefresh={fetchFeatures}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No features yet. Add the first one!
          </Text>
        }
      />

      {/* Add Feature Modal */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Text style={styles.cancelButton}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Add New Feature</Text>
            <TouchableOpacity onPress={addFeature}>
              <Text style={styles.saveButton}>Save</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <TextInput
              style={styles.input}
              placeholder="Feature Title"
              value={newFeature.title}
              onChangeText={(text) =>
                setNewFeature({ ...newFeature, title: text })
              }
            />
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description (optional)"
              value={newFeature.description}
              onChangeText={(text) =>
                setNewFeature({ ...newFeature, description: text })
              }
              multiline
              numberOfLines={4}
            />
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  header: {
    backgroundColor: "#fff",
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  addButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  listContainer: {
    padding: 16,
  },
  emptyText: {
    textAlign: "center",
    color: "#666",
    fontSize: 16,
    marginTop: 50,
  },
  featureCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  featureDate: {
    fontSize: 12,
    color: "#999",
  },
  voteButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: 60,
  },
  voteButtonText: {
    fontSize: 20,
    color: "#007AFF",
  },
  voteCount: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  cancelButton: {
    color: "#007AFF",
    fontSize: 16,
  },
  saveButton: {
    color: "#007AFF",
    fontSize: 16,
    fontWeight: "600",
  },
  modalContent: {
    padding: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
});

export default App;
