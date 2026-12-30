
# TaskFlow API

A task management API built with Node.js.
This project is part of my backend development learning journey.

## Features

- Raw Node.js HTTP server.
- Welcome endpoint.
- Health check endpoint.
- JSON 404 error handling.
- Fetch data from a public JSON API.

## Technologies

- Node.js
- JavaScript (ES Modules)
- HTTP
- Fetch API
- Git and GitHub
- Postman

## Project Structure

taskflow-api/
├── cli/
│   ├── index.js
│   └── taskStore.js
├── data/
│   └── tasks.json (ignored by Git)
├── src/
│   ├── server.js
│   └── utils/
│       ├── jsonUtils.js
│       └── taskHelpers.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── screenshots/
├── package.json
├── .gitignore
└── README.md

## Requirements

- Node.js 26.15.0
- npm
- Git

## Installation

Clone the repository:

git clone https://github.com/Exodus4c/taskflow-api.git

Navigate into the project:

cd taskflow-api

## Available Scripts

Start the server:

npm start

Start development mode:

npm run dev

Run the Fetch API lab:

node week1/labs/fetch-todos.js

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Welcome message |
| GET | /health | Health check |
| GET | Any unsupported path | JSON 404 response |

## Example Responses

### GET /

{
  "message": "Welcome to TaskFlow API!",
  "status": "running"
}

### GET /health

{
  "status": "ok"
}

### Unsupported route

{
  "message": "Route not found"
}

## Environment

- Node.js: 26.15.0
- Server port: 3000
- Module system: ES Modules

## Testing

The API was tested using Postman.

Screenshots of the welcome, health, and 404 responses are included in the screenshots folder.

## Week 02 — CLI Task Manager

A command-line task manager built with Node.js modules and asynchronous file operations. Tasks are stored locally in a JSON file.

### Features

- Add new tasks.
- List saved tasks.
- Filter tasks by status.
- Sort tasks by creation date.
- Count tasks by status.
- Paginate task results.
- Mark tasks as completed.
- Delete tasks.
- Handle invalid input and unknown task IDs.

### Available Commands

**Add a task**

```bash
npm run cli -- add "Write report"
npm run cli -- add "Study Node.js" high
```

**List tasks**

```bash
npm run cli -- list
npm run cli -- list todo
```

**Mark a task as done**

```bash
npm run cli -- done TASK_ID
```

**Delete a task**

```bash
npm run cli -- delete TASK_ID
```

### Task Structure

Each task follows this structure:

```json
{
  "id": "unique-id",
  "title": "Write report",
  "status": "todo",
  "priority": "medium",
  "createdAt": "2026-12-30T08:00:00.000Z"
}
```

**Task statuses:** `todo`, `in-progress`, `done`.

**Task priorities:** `low`, `medium`, `high`.

### Data Storage

Tasks are stored in `data/tasks.json`.

The application uses Node.js `fs/promises` with `async/await` for asynchronous file operations. JSON data is written to a temporary file and then renamed to the target file.

Generated task data is ignored by Git and is not committed to the repository.

### Error Handling

The CLI validates task titles, priorities, commands, and task IDs. Invalid input produces readable error messages and exits with code 1.

## Learning Objectives

This project demonstrates the fundamentals of HTTP communication, Node.js, ES Modules, server creation, routing, JSON responses, and API testing.

## Author

Backend Development Learner

## License

This project is for educational purposes.
