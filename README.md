# Task Management System

## Introduction

This project is a Task Management System that I developed during my internship. I built it to manage tasks and keep track of their progress through a web application.

Users can add tasks, assign them to users, update task details and check the current status of each task.

## What I Have Developed

The application includes the following functions:

- Add a new task with a title, description and due date.
- Select a user to assign the task.
- Set the priority to Low, Medium or High.
- Change the task status.
- View all tasks in a table.
- View details of a selected task.
- Edit and delete tasks.
- Search tasks using the title.
- Filter tasks by status and priority.
- View the task counts on the dashboard.

## Technologies

These are the main technologies I used for this project.

- React.js – Frontend development.
- Node.js – Backend runtime.
- Express.js – Creating the backend API.
- MySQL – Storing application data.
- JavaScript, HTML and CSS – Application development.
- Vite – Running the React development server.
- XAMPP – Running the local MySQL database.
- Git and GitHub – Managing the project code.

## Folder Structure

The project has separate folders for the frontend and backend.

```text
task-management-system/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

```

## Database

I used MySQL for the database.

The database name is `task_management_db`. It has two main tables.

users

This table stores user details such as name and email.

tasks

This table stores the task information:

- id
- title
- description
- assigned_user_id
- priority
- due_date
- status
- created_at
- updated_at

The `assigned_user_id` field is used to connect a task with a user. A user can have more than one task assigned to them.

## Running the Project

### Software Requirements

- Node.js
- npm
- XAMPP
- Visual Studio Code

### 1. Download the Project

Clone the repository from GitHub.

```bash
git clone https://github.com/upeksha-udayangani03/task-management-system.git
```

Open the project folder:

```bash
cd task-management-system
```

### 2. Start the Database

1. Open XAMPP.
2. Start MySQL.
3. Open phpMyAdmin at `http://localhost/phpmyadmin`.
4. Create a database named `task_management_db`.
5. Create the `users` and `tasks` tables using the project's SQL structure.

Check the database settings in `backend/config/db.js` if your local MySQL settings are different.

### 3. Start the Backend

Open a terminal and go to the backend folder.

```bash
cd backend
```

Install the packages:

```bash
npm install
```

Run the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 4. Start the Frontend

Open another terminal and go to the frontend folder.

```bash
cd frontend
```

Install the packages:

```bash
npm install
```

Run the frontend:

```bash
npm run dev
```

Open the local URL shown in the terminal to use the application.

## API Routes

The backend provides the following routes:

- `GET /api/tasks` – Get all tasks.
- `GET /api/tasks/:id` – Get a task using its ID.
- `GET /api/tasks/users` – Get the users.
- `GET /api/tasks/summary` – Get dashboard summary.
- `GET /api/tasks/search` – Search and filter    tasks.
- `POST /api/tasks/create` – Add a new task.
- `PUT /api/tasks/:id` – Update a task.
- `DELETE /api/tasks/:id` – Delete a task.

## GitHub

Project repository:

[https://github.com/upeksha-udayangani03/task-management-system](https://github.com/upeksha-udayangani03/task-management-system)

## Author

Upeksha Udayangani
