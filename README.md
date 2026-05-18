# Employee Performance Analytics & Recommendation System

This project is a full-stack MERN application for HR/Admin users to manage employee details, track performance metrics, view analytics, and generate AI-powered recommendations.

## Features

- Employee registration and management
- Search and filter employees by department
- AI-powered recommendation endpoint for training and promotion guidance
- Employee analytics and ranking display
- JWT authentication with bcrypt password hashing
- Protected routes for HR/Admin actions
- Vite + React frontend with responsive design
- Express.js backend with MongoDB database

## Backend

### Run backend

1. Copy `backend/.env.example` to `backend/.env`
2. Set the following variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `OPENAI_API_KEY`
   - `OPENAI_API_URL`
   - `OPENAI_MODEL`
3. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
4. Start the backend:
   ```bash
   npm run dev
   ```

### API Endpoints

- `POST /api/auth/signup` - register a new HR/Admin user
- `POST /api/auth/login` - login and receive JWT token
- `POST /api/employees` - add employee (protected)
- `GET /api/employees` - get all employees (protected)
- `GET /api/employees/search?department=Development` - search employees by department (protected)
- `GET /api/employees/:id` - get employee by ID (protected)
- `PUT /api/employees/:id` - update employee details (protected)
- `DELETE /api/employees/:id` - delete employee (protected)
- `POST /api/ai/recommend` - generate AI recommendation for an employee (protected)

## Frontend

### Run frontend

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Start the frontend:
   ```bash
   npm run dev
   ```
3. Open the displayed Vite URL (usually `http://localhost:5173`).

## Notes

- The frontend is configured to proxy `/api` requests to the backend running on `http://localhost:5000`.
- If using a custom backend URL, set `VITE_API_BASE_URL` in `frontend/.env`.

## Test Cases

- Insert valid employee: should save employee successfully.
- Duplicate email: should return a validation error.
- Missing performance score: should return a validation error.
- Search by department: should return only employees filtered by department.

## Sample AI Recommendation Request

Use the protected endpoint:

```http
POST /api/ai/recommend
Authorization: Bearer <token>
Content-Type: application/json

{
  "employee": {
    "name": "Aman Verma",
    "email": "aman@gmail.com",
    "department": "Development",
    "skills": ["React", "Node.js", "MongoDB"],
    "performanceScore": 85,
    "experience": 3
  },
  "employees": []
}
```

## Project Structure

- `backend/` - Express server, auth, employee APIs, AI integration, MongoDB models
- `frontend/` - Vite + React SPA, employee dashboard, authentication, AI recommendation UI

## Deployment

- Deploy the backend to Render or a similar Node.js host.
- Deploy the frontend to a static host or Vite-compatible service.
- Use a MongoDB Atlas database for production.
