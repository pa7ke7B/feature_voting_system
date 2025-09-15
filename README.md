# Feature Voting System

A full-stack mobile application that allows users to submit feature requests and vote on them.

## Live Demo

- **Mobile**: iOS Simulator
- **Backend API**: `http://localhost:3000/api/features`
- **Platform**: React Native with Expo

## Tech Stack

### Frontend

- **React Native** (with Expo)
- **Axios** for API communication
- **iOS Simulator** for testing

### Backend

- **Node.js** with Express.js
- **PostgreSQL**

### Development Tools

- **VSCode** with React Native extensions
- **Xcode** for iOS simulation
- **Git** for version control

## Features

- **Add Feature Requests**: Users can submit new feature ideas with title and description
- **Voting System**: Upvote features with real-time vote counting
- **Responsive Design**: Native iOS interface
- **Real-time Updates**: Changes reflect immediately across the app
- **Error Handling**: error messages and connection testing

## Upcoming Features

- **Smart Sorting**: Features automatically sorted by vote count (highest first)

## 📋 Prerequisites

Before running this application, make sure you have:

### Required Software

- **Node.js** (v16 or higher)
- **npm** package manager
- **Git** for cloning the repository
- **Xcode**
- **PostgreSQL** (or the app will fall back to SQLite)
- **VSCode** with React Native extensions
- **Homebrew** (for macOS package management)

## Quick Start Guide

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/feature-voting-system.git
cd feature-voting-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# Edit .env with your database credentials (optional for SQLite)

# Start the backend server
npm run dev
```

**Expected Output:**

```
Server running on port 3000
Connected to database
```

### 3. Mobile App Setup

```bash
# Open a new terminal window/tab
cd mobile/FeatureVotingApp

# Install dependencies
npm install

# Start the Expo development server
npm start
```

### 4. Launch iOS Simulator

After the Expo server starts:

1. Press `i` in the terminal to open iOS Simulator
2. The app should load automatically

## Detailed Setup Instructions

### For First-Time Users

#### Install Node.js (if not installed)

```bash
# On macOS with Homebrew
brew install node

# Or download from https://nodejs.org/
# Verify installation
node --version
npm --version
```

#### Install Xcode (macOS only)

1. Download Xcode from the Mac App Store
2. Open Xcode and install additional components when prompted
3. Open Simulator: Xcode → Open Developer Tool → Simulator

#### Install Expo CLI (recommended)

```bash
npm install -g @expo/cli
```

### Database Setup Options

#### Use PostgreSQL

```bash
# Install PostgreSQL
brew install postgresql
brew services start postgresql

# Create database
createdb feature_voting

# Update backend/.env with your credentials
```

## How to Use the App

1. **Launch the app** following the setup instructions above
2. **Add a Feature**: Tap the "+ Add Feature" button
3. **Fill in Details**: Enter a title and optional description
4. **Save**: Tap "Save" to add the feature
5. **Vote**: Tap the ▲ button next to any feature to upvote

## API Documentation

### Base URL

```
http://localhost:3000/api
```

### Endpoints

#### Get All Features

```http
GET /api/features
```

**Response:**

```json
[
  {
    "id": 1,
    "title": "Dark Mode",
    "description": "Add dark theme support",
    "votes": 5,
    "created_at": "2024-01-15T10:30:00Z"
  }
]
```

#### Create New Feature

```http
POST /api/features
Content-Type: application/json

{
  "title": "Feature Name",
  "description": "Optional description"
}
```

#### Upvote Feature

```http
PUT /api/features/:id/vote
```

## Testing

### API Testing with curl

```bash
# Test GET endpoint
curl http://localhost:3000/api/features

# Test POST endpoint
curl -X POST http://localhost:3000/api/features \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Feature","description":"Test description"}'

# Test vote endpoint (replace 1 with actual feature ID)
curl -X PUT http://localhost:3000/api/features/1/vote
```
