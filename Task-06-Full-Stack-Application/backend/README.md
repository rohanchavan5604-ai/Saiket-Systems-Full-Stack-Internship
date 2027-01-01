# Full Stack User Management System

A responsive Full Stack User Management Application developed as part of the Saiket Systems Full Stack Development Internship.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- REST APIs
- MySQL2
- CORS
- dotenv

### Database
- MySQL

## Features

- Add new users
- View all users
- Update existing user details
- Delete users
- Search users by name or email
- Total users counter
- Form validation
- Duplicate email prevention
- Responsive user interface
- Real-time frontend and backend communication
- Persistent data storage using MySQL

## Project Structure

```text
Task-06-Full-Stack-Application/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── userController.js
│   │   ├── routes/
│   │   │   └── userRoutes.js
│   │   └── server.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Database Configuration

Database Name: `saiket_user_db`

Table Name: `users`

| Column | Type |
|---|---|
| id | INT PRIMARY KEY AUTO_INCREMENT |
| name | VARCHAR(100) |
| email | VARCHAR(150) UNIQUE |
| age | INT |

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Configure database credentials in `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=saiket_user_db
PORT=5001
```

Backend URL:

`http://localhost:5001`

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users | Create User |
| GET | /api/users | Get All Users |
| GET | /api/users/:id | Get User by ID |
| PUT | /api/users/:id | Update User |
| DELETE | /api/users/:id | Delete User |

## Testing

The application was tested using its React frontend, Postman and MySQL Workbench.

Create, Read, Update and Delete operations were verified with MySQL database records.

## Internship

Saiket Systems – Full Stack Development Internship

Task 6: Build a Full Stack Application