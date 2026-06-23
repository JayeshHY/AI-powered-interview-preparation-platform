# Interview AI

A full-stack interview preparation app with AI-powered interview plan generation.

## Project Overview

This repository contains two separate applications:

- `Backend/`: Express API server with user authentication, interview report generation, resume PDF creation, and MongoDB integration.
- `Frontend/`: React + Vite single-page application for login/register, job description input, resume upload, and viewing interview reports.

## Features

- User registration and login with JWT stored in cookies
- Protected frontend routes for authenticated users
- AI-driven interview report generation based on job description, resume, and self-description
- Resume PDF generation for saved interview reports
- Fetch report history for each logged-in user

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, multer, Puppeteer, Google GenAI SDK
- Frontend: React, Vite, React Router, Axios, Sass

## Repository Structure

- `Backend/`
  - `server.js` - backend server entry point
  - `src/app.js` - Express app configuration
  - `src/routes/` - auth and interview API routes
  - `src/controllers/` - request handlers for auth and interview logic
  - `src/middlewares/` - auth middleware and file upload handling
  - `src/models/` - MongoDB models
  - `src/services/` - AI helper services
  - `src/config/` - database connection setup
- `Frontend/`
  - `src/App.jsx` - app root with providers and routes
  - `src/app.routes.jsx` - React Router route definitions
  - `src/features/auth/` - authentication pages, context, and services
  - `src/features/interview/` - interview generation pages, context, and services
  - `src/style/` - global and component styles

## Environment Variables

Create a `.env` file inside `Backend/` with the following values:

```env
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=<your-jwt-secret>
GOOGLE_GENAI_API_KEY=<your-google-genai-api-key>
```

> The backend uses `MONGO_URI` to connect to MongoDB, `JWT_SECRET` to sign authentication tokens, and `GOOGLE_GENAI_API_KEY` for AI-powered report generation.

## Backend Setup

1. Open a terminal in `Backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` with the required values
4. Start the backend server:
   ```bash
   npm run dev
   ```

The backend listens on `http://localhost:3000`.

## Frontend Setup

1. Open a terminal in `Frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

The frontend runs by default on `http://localhost:5173`.

## Usage

- Register a new account via `/register`
- Login via `/login`
- Create an interview report on the home page by providing a job description and either a resume file or self-description
- View saved reports and generate a resume PDF for each interview report

## API Endpoints

### Authentication

- `POST /api/auth/register` - register a new user
- `POST /api/auth/login` - login with email and password
- `GET /api/auth/logout` - logout user and clear JWT cookie
- `GET /api/auth/get-me` - fetch current authenticated user details

### Interview

- `POST /api/interview/` - generate an interview report
- `GET /api/interview/report/:interviewId` - get a report by ID
- `GET /api/interview/` - fetch all reports for current user
- `POST /api/interview/resume/pdf/:interviewReportId` - generate a resume PDF for a saved report

## Notes

- CORS is configured for `http://localhost:5173`
- Axios requests use `withCredentials: true` for cookie-based authentication
- The backend expects resume uploads under the field name `resume`

## License

This project is provided as-is.
