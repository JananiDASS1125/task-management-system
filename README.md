# Task Management System

A full-stack Task Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application helps users organize their daily activities by creating, viewing, updating, searching, filtering, and deleting tasks through a simple and user-friendly interface.

## 1. Project Description

Managing multiple tasks and tracking their progress can be difficult without a proper organization system.

The Task Management System provides a centralized platform where users can manage their tasks, assign priorities, monitor progress, and track due dates.

The application follows a client-server architecture, with React handling the user interface, Express.js and Node.js managing backend operations, and MongoDB storing task information.

## 2. Features and Functionality

- **Create Tasks:** Add new tasks with a title, description, priority, and due date.
- **View Tasks:** Display all saved tasks.
- **Edit Tasks:** Modify existing task information.
- **Delete Tasks:** Remove tasks when they are no longer needed.
- **Update Task Status:** Change task status between Pending, In Progress, and Completed.
- **Search Tasks:** Search for tasks using their titles.
- **Filter Tasks:** Filter tasks based on their current status.
- **Dashboard Overview:** Display task counts, including total, pending, in-progress, and completed tasks.
- **Data Persistence:** Store task information in MongoDB so that data remains available after refreshing the application.
- **Validation and Error Handling:** Handle invalid input, missing tasks, and API errors.

## 3. Application Screenshots

### Dashboard
Displays the overall task summary, including total tasks, pending tasks, in-progress tasks, and completed tasks.

![Dashboard](screenshots/dashboard.png)

### Add Task
Allows users to create tasks by entering a title, description, priority, and due date.

![Add Task](screenshots/add-task.png)

### My Tasks
Displays the available tasks with their priority, status, due date, and options to edit, update, or delete tasks.

![My Tasks](screenshots/my-tasks.png)

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application logic |
| HTML5 | Page structure |
| CSS3 | User interface styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Axios | Frontend API communication |
| Git and GitHub | Version control and source code management |
| CodeZero | AI-assisted development and code review |

## 5. Application Architecture

The application follows a three-layer client-server architecture.

             USER
               |
               v
       REACT FRONTEND
       (localhost:5173)
               |
               | Axios HTTP Requests
               v
       NODE.JS + EXPRESS
       (localhost:5000)
               |
               v
        ROUTES LAYER
               |
               v
      CONTROLLERS LAYER
               |
               v
        MONGOOSE MODEL
               |
               v
          MONGODB
         (Database)

### Frontend

The React frontend provides the user interface for managing tasks. It handles user interactions, form submissions, search, filtering, and displaying task information.

### Backend

The Node.js and Express.js backend provides RESTful APIs for performing CRUD operations. It handles incoming requests, validates data, communicates with MongoDB, and returns JSON responses.

### Database

MongoDB stores task information. Mongoose is used to define the task schema and interact with the database.

## 6. Project Structure

```text
task-management-system/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```


## 7. Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB installation
- Git
- Visual Studio Code

### Step 1: Clone the Repository

git clone https://github.com/JananiDASS1125/task-management-system.git

Navigate to the project directory:

cd task-management-system


### Step 2: Backend Setup

Navigate to the backend directory:

cd backend

Install the dependencies:

npm install

Create a `.env` file inside the backend folder and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Do not upload your actual `.env` file to GitHub.

Start the backend server:

npm run dev

The backend server will run at:

`http://localhost:5000`

### Step 3: Frontend Setup

Open another terminal and navigate to the frontend directory:

cd frontend

Install the dependencies:

npm install

Start the React development server:

npm run dev

The frontend will run at:

`http://localhost:5173`

### Step 4: Open the Application

Open the following URL in your browser:

`http://localhost:5173`

Make sure both frontend and backend servers are running.

## 8. REST API Endpoints

Base URL: `http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create a new task |
| GET | `/` | Retrieve all tasks |
| GET | `/:id` | Retrieve a task by ID |
| PUT | `/:id` | Update an existing task |
| DELETE | `/:id` | Delete a task |

### Example Task Object

```json
{
  "title": "Complete Assignment",
  "description": "Finish the MERN stack task management project",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

## 9. Testing and Validation

The application was tested through the following workflows:

- Creating new tasks and verifying that they are saved in MongoDB.
- Retrieving tasks through the GET API.
- Updating task details and verifying the changes.
- Changing task status and checking dashboard counts.
- Deleting tasks and verifying their removal.
- Searching tasks using their titles.
- Filtering tasks based on their status.
- Refreshing the application to verify data persistence.
- Testing required-field validation and API error handling.

Postman was used to test backend API requests and JSON responses. The frontend was tested through browser interactions.

## 10. AI Development Experience – CodeZero

CodeZero, the AI-assisted VS Code extension by Frigga Labs, was used during the development process to understand the project structure, review backend implementation, and identify potential improvements.

### Development Activities

**Activity 1: Understanding the Application Structure**

- **How CodeZero helped:** Assisted in inspecting and understanding the project files and backend organization.
- **Independent verification:** Reviewed the actual files and understood the responsibilities of the routes, controllers, models, and database configuration.
- **Outcome:** Improved understanding of the application architecture.

**Activity 2: Backend API Code Review**

- **How CodeZero helped:** Reviewed the task controller and routes, identifying potential implementation and error-handling issues.
- **Independent verification:** Checked the controller and route implementations and tested the API endpoints using Postman.
- **Outcome:** Improved the backend implementation and API handling.

**Activity 3: Error Handling and Validation Review**

- **How CodeZero helped:** Highlighted areas requiring more consistent error handling, including validation and invalid database identifiers.
- **Independent verification:** Updated the shared error-handling logic and tested API operations and responses.
- **Outcome:** Improved consistency in backend error handling.

### Overall AI Experience

CodeZero was used as a development assistant for understanding, reviewing, and improving the application.

The suggested changes were reviewed and verified independently. The application workflows and API responses were tested to understand how the implementation works rather than relying blindly on AI-generated suggestions.

## 11. Known Limitations

- The application currently does not include user authentication or role-based access.
- Tasks are not separated between individual users.
- Pagination is not currently implemented.
- The frontend and backend are configured for local development.
- Automated unit and integration test suites have not yet been added.

## 12. Future Enhancements

- User registration and login.
- User-specific task management.
- Task categories and tags.
- Calendar-based task tracking.
- Notifications and reminders for upcoming deadlines.
- Pagination and advanced filtering.
- Automated testing.
- Cloud deployment.

## 13. GitHub Repository

**Project:** Task Management System

**GitHub Repository:** https://github.com/JananiDASS1125/task-management-system

The repository contains the frontend and backend source code, along with the project documentation.

## 14. Conclusion

The Task Management System demonstrates the development of a full-stack web application using the MERN stack. It provides essential task management operations through a React-based interface, RESTful APIs, and MongoDB database integration.

This project helped strengthen practical knowledge of frontend development, backend API creation, database integration, error handling, debugging, testing, and AI-assisted software development.
