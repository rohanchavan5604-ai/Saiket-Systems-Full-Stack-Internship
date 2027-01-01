# User Management REST API

A RESTful User Management API developed using Node.js and Express.js as part of the Saiket Systems Full Stack Development Internship.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- JSON
- Postman

## Features

- Create a new user
- Retrieve all users
- Retrieve a user by ID
- Update user information
- Delete a user
- Email format validation
- Positive integer age validation
- Duplicate email prevention
- Proper HTTP status codes
- JSON request and response handling
- Centralized route handling and controller logic

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create User |
| GET | /api/users | Get All Users |
| GET | /api/users/:id | Get User by ID |
| PUT | /api/users/:id | Update User |
| DELETE | /api/users/:id | Delete User |

## Sample Request

POST /api/users

```json
{
  "name": "Rohan Chavan",
  "email": "rohan@example.com",
  "age": 21
}
```

## HTTP Status Codes

- 200 OK - Successful request
- 201 Created - User created
- 400 Bad Request - Invalid input
- 404 Not Found - User not found
- 409 Conflict - Duplicate email

## Project Structure

```text
Task-04-REST-API/
├── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── server.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Clone or download the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. API Base URL:

http://localhost:5000

## Testing

All CRUD operations and input validation scenarios were tested using Postman.

## Data Storage Note

This version stores user records temporarily in application memory. Data is reset when the server restarts. MySQL database integration is planned in Task 5.

## Internship

Saiket Systems - Full Stack Development Internship

Task 4: Build a Basic REST API