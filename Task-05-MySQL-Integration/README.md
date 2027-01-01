# User Management REST API with MySQL

A RESTful User Management API built using Node.js, Express.js and MySQL as part of the Saiket Systems Full Stack Development Internship.

## Technologies Used

- Node.js
- Express.js
- MySQL
- MySQL2
- JavaScript
- dotenv
- Postman

## Features

- Create User
- Retrieve All Users
- Retrieve User by ID
- Update User
- Delete User
- MySQL Database Integration
- Connection Pooling
- Parameterized SQL Queries
- Email Validation
- Positive Integer Age Validation
- Duplicate Email Prevention
- Proper HTTP Status Codes
- JSON Request and Response Handling
- Environment Variables for Database Configuration

## Database Details

Database: `saiket_user_db`

Table: `users`

| Column | Data Type |
|---|---|
| id | INT PRIMARY KEY AUTO_INCREMENT |
| name | VARCHAR(100) |
| email | VARCHAR(150) UNIQUE |
| age | INT |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create User |
| GET | /api/users | Get All Users |
| GET | /api/users/:id | Get User by ID |
| PUT | /api/users/:id | Update User |
| DELETE | /api/users/:id | Delete User |

## Project Structure

```text
Task-05-MySQL-Integration/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── userController.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Setup Instructions

1. Clone or download the project.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Create a MySQL database named `saiket_user_db` and create the `users` table.
5. Configure the database credentials in `.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=saiket_user_db
PORT=5000
```

6. Start the development server:

```bash
npm run dev
```

7. API Base URL:

`http://localhost:5000`

## Testing

CRUD operations and validation scenarios were tested using Postman. Database records were verified using MySQL Workbench.

## Internship

Saiket Systems – Full Stack Development Internship

Task 5: Database Integration