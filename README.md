# Quivic – Event Management System

Quivic is a full-stack web-based event management system designed to simplify event planning, booking, coordination, and management through role-based dashboards.

## Features

- User registration and login
- JWT-based authentication and password hashing
- Event booking and management
- Admin, event manager, worker, and user dashboards
- Manager and worker assignment
- User profile management
- MongoDB database integration
- Budget, quotation, task, and event progress interfaces

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv

## Project Structure

```text
Quivic/
├── Backend/
│   ├── Models/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── Frontend/
│   ├── index.html
│   ├── script.js
│   ├── style.css
│   └── Other HTML pages and assets
├── .gitignore
└── README.md
```

## Getting Started

1. Clone the repository.
2. Navigate to the Backend folder.
3. Run `npm install`.
4. Create a `.env` file using `.env.example` as a template.
5. Configure your MongoDB connection string and JWT secret.
6. Run `node server.js`.
7. Open `Frontend/index.html` using VS Code Live Server.

The backend runs on port 5000 by default.

## Project Status

Under development.

## Developer

Developed by Nimmi Singh.