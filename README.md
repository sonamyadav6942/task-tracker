
# Task Tracker

A full-stack task management application built using React, Node.js, Express.js, and MongoDB. The application allows users to create, manage, search, filter, and track tasks through a responsive dashboard.

## Features

- Create tasks with a title, description, and priority
- View all tasks in a structured dashboard
- Search tasks by title and description
- Filter tasks by status
- Update task status
- Delete tasks with confirmation
- Server-side validation
- Task title validation with a maximum of 100 characters
- Loading, empty, and error states
- Dashboard summary cards showing task counts
- Responsive interface for desktop, tablet, and mobile screens
- Persistent data storage using MongoDB
- Automated backend API tests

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
git clone https://github.com/sonamyadav6942/task-tracker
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

Start the backend development server:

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
| PATCH | `/tasks/:id` | Update a task's status |
| DELETE | `/tasks/:id` | Delete a task |

## Task Fields

| Field | Description |
|---|---|
| title | Required, maximum 100 characters |
| description | Optional |
| status | To Do, In Progress, or Done |
| priority | Low, Medium, or High |
| createdAt | Automatically generated creation timestamp |
| updatedAt | Automatically updated modification timestamp |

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
- Vite provides the frontend development environment and production build.
- Express.js provides the REST API.
- Mongoose manages MongoDB models, schema validation, and timestamps.
- Task status updates are restricted to the supported status values.
- MongoDB generates unique document IDs.
- The frontend retrieves tasks from the backend and manages search and status filtering.
- Summary counts are calculated from the loaded task data.

## Limitations

- The application does not currently include user authentication.
- Tasks are not associated with individual users.
- The application is configured for local development.
- Production deployment and cloud hosting are not included.

## Production Considerations

For production use, authentication and authorization should be implemented so users can access only their own tasks.

The backend should verify the authenticated user's identity and ownership for every task operation. API access should be protected against unauthorized requests.

Additional production improvements could include:

- Pagination for large task collections
- Automated frontend tests
- Improved API error handling and logging
- Environment-specific configuration
- Deployment and hosting configuration
- Security enhancements and request rate limiting

## Future Improvements

- User registration and login
- User-specific task management
- Task editing functionality
- Due dates and task reminders
- Pagination and sorting
- More comprehensive frontend and backend test coverage
