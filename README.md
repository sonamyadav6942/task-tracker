# Task Tracker

A full-stack task management application built with React, Node.js, Express.js, and MongoDB.

## Features

- Create tasks with a title, description, and priority
- View all tasks
- Filter tasks by status
- Update task status
- Delete tasks with confirmation
- Server-side validation
- Loading, empty, and error states
- Persistent storage using MongoDB
- Backend API tests

## Tech Stack

**Frontend**
- React
- JavaScript
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose
- MongoDB
- Supertest
- Node.js built-in test runner

## Project Structure

```text
task-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   └── task.test.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── TaskForm.jsx
│   │   ├── services/
│   │   │   └── taskApi.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js and npm
- MongoDB Server
- MongoDB Compass (optional, for viewing database records)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd task-tracker
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder using `.env.example` as a reference.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/task_tracker
```

Make sure your MongoDB Server is running.

Start the backend server:

```bash
npm run dev
```

The backend API runs at:

`http://localhost:5000`

### 3. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder using `.env.example` as a reference.

Add the following configuration:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite in your terminal.

### 4. Create a Production Build

From the frontend directory, run:

```bash
npm run build
```

This generates the optimized production files inside the `frontend/dist` directory.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/tasks` | Create a task |
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks?status=To%20Do` | Filter tasks by status |
| PATCH | `/tasks/:id` | Update task status |
| DELETE | `/tasks/:id` | Delete a task |

## Task Fields

| Field | Description |
|---|---|
| title | Required, maximum 100 characters |
| description | Optional |
| status | To Do, In Progress, or Done |
| priority | Low, Medium, or High |
| createdAt | Automatically generated |
| updatedAt | Automatically updated |

## Running Tests

Navigate to the backend directory:

```bash
cd backend
```

Run the automated tests:

```bash
npm test
```

The tests cover:

- Rejecting task creation when the title is missing
- Successfully updating a task's status

Tests use a separate MongoDB database named `task_tracker_test`, keeping test data separate from the development database.

## Technical Decisions and Assumptions

- MongoDB was selected because the detailed assignment requirements specify MongoDB for persistence.
- React with JavaScript was used for the frontend.
- Express.js provides the REST API.
- Mongoose manages MongoDB models and validation.
- Task status updates are restricted to the status field.
- MongoDB generates task IDs and timestamps.

## Limitations

- The application does not currently include user authentication.
- Tasks are not associated with individual users.
- The application is configured for local development.
- Production deployment and cloud hosting are not included.

## Production Considerations

For production use, authentication and authorization should be implemented so users can access only their own tasks. The backend should verify the authenticated user for every task operation.

Additional improvements could include pagination, automated frontend tests, improved API error handling, and deployment configuration.