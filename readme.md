# Drive Backend Practice

A backend project for file upload, download, and user authentication, using Firebase Cloud Storage.

## Features

- User registration and login (JWT authentication)
- Upload files to Firebase Cloud Storage
- Download files from Firebase Cloud Storage
- RESTful API endpoints

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm
- Firebase account & service credentials

### Installation

```bash
git clone https://github.com/hishitagupta/drive.git
cd drive-backend-practice
npm install
```

### Configuration

Add your Firebase credentials to the project as described in the documentation.

#### `.env` Structure

```env
MONGO_URI= "your-mongodb-uri"
JWT_SECRET= "your-jwt-secret"
base_Url= "http://localhost:3000"

FIREBASE_KEY= {your-firebase-service-account-json}
FIREBASE_BUCKET= "your-firebase-bucket-name"
```

- **MONGO_URI**: MongoDB connection string
- **JWT_SECRET**: Secret key for JWT authentication
- **base_Url**: Base URL for your backend
- **FIREBASE_KEY**: Firebase service account credentials (as JSON)
- **FIREBASE_BUCKET**: Firebase Cloud Storage bucket name

### Running the Server

```bash
npm start
```

## API Endpoints

### User Routes

- **POST** `/user/register`  
  Register a new user.

- **POST** `/user/login`  
  Login and receive a JWT token.

### Drive Routes (index routes)

- **POST** `/api/upload`  
  Upload a file.  
  **Form Data:**  
  - `file`: The file to upload.

- **GET** `/api/download/:filename`  
  Download a file by filename.

## Example Deployment

Live demo: [https://drive-hthz.onrender.com/user/register](https://drive-hthz.onrender.com/user/register)

## Tech Stack

- Node.js
- Express
- Firebase Cloud Storage
- JWT

