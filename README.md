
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
│
├── src/
│   └── server.js
│
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
│
├── screenshots/
│   ├── welcome-route.png
│   ├── health-route.png
│   └── not-found-route.png
│
├── package.json
├── README.md
└── package-lock.json (if generated)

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

## Learning Objectives

This project demonstrates the fundamentals of HTTP communication, Node.js, ES Modules, server creation, routing, JSON responses, and API testing.

## Author

Backend Development Learner

## License

This project is for educational purposes.
