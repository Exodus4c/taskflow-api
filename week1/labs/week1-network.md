
# Week 01 — Network Investigation

## 1. What is HTTP?

HTTP stands for Hypertext Transfer Protocol.

It is an application-layer protocol used for communication between clients and servers.

A client sends an HTTP request, and the server processes it and returns an HTTP response.

## 2. Client vs Server

- Client: An application that sends requests, such as a browser or Postman.
- Server: An application that receives requests, processes them, and sends responses.

In TaskFlow, Node.js acts as the server, while Postman acts as the client.

## 3. What is an HTTP Request?

An HTTP request is a message sent by a client to a server.

It contains:
- HTTP method
- URL or path
- Headers
- Optional request body

Example:

GET http://localhost:3000/health

## 4. What is an HTTP Response?

An HTTP response is the message returned by the server.

It contains:
- Status code
- Headers
- Response body

Example:

HTTP/1.1 200 OK

{
  "status": "ok"
}

## 5. HTTP Methods

- GET: Retrieve data.
- POST: Create or submit data.
- PUT: Replace existing data.
- PATCH: Partially update data.
- DELETE: Delete data.

## 6. HTTP Status Codes

- 200: OK — request successful.
- 201: Created — resource created.
- 400: Bad Request — invalid request.
- 401: Unauthorized — authentication required.
- 403: Forbidden — access denied.
- 404: Not Found — resource not found.
- 500: Internal Server Error — server-side problem.

## 7. What is JSON?

JSON stands for JavaScript Object Notation.

It is a lightweight data format commonly used to exchange information between clients and servers.

Example:

{
  "message": "Welcome to TaskFlow API!",
  "status": "running"
}

## 8. What is localhost?

Localhost refers to the current computer.

Its commonly used loopback IP address is 127.0.0.1.

In TaskFlow, we use:

http://localhost:3000

## 9. What is a Port?

A port is a logical communication endpoint used by applications on a computer.

Our TaskFlow server listens on port 3000.

## 10. What I Learned

During Week 01, I learned how to initialize a Node.js project using ES Modules, create a raw HTTP server, handle different routes, return JSON responses, use HTTP status codes, test APIs using Postman, and fetch data from a public API using JavaScript's Fetch API.
