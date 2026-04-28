=== STUDENT FEEDBACK SYSTEM — SETUP GUIDE ===

STEP 1: Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Choose "Complete" install and check "Install as a Service"
- Restart your PC after installing

STEP 2: Run the Backend
- Open PowerShell
- cd feedback-system\backend
- npm install
- node server.js
- You should see: "MongoDB connected" and "Server running on port 5000"

STEP 3: Run the Frontend
- Open a NEW PowerShell window
- cd feedback-system\frontend
- npm install
- npm start
- Browser opens at http://localhost:3000

=== FOLDER STRUCTURE ===
feedback-system/
  backend/
    server.js              <- Express server entry point
    models/Feedback.js     <- Mongoose schema
    routes/feedbackRoutes.js  <- API endpoints
    package.json
  frontend/
    public/index.html      <- HTML shell with Bootstrap
    src/
      index.js             <- React entry point
      App.js               <- Main component
      FeedbackForm.js      <- Submit feedback form
      FeedbackList.js      <- View all feedback table
    package.json

=== API ENDPOINTS ===
POST   http://localhost:5000/api/feedback           <- submit feedback
GET    http://localhost:5000/api/feedbacks          <- get all feedback
GET    http://localhost:5000/api/feedbacks/:subject <- filter by subject
