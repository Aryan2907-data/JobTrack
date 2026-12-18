
# JobTrack – Job Application Management System

JobTrack is a full-stack web application that helps users organize, track, and manage their job applications from a single dashboard.

## Features

- User Registration and Login
- Secure Authentication using JWT
- Password Hashing using bcrypt
- Personalized Dashboard
- Add, View, Edit and Delete Job Applications
- Track Application Status:
  - Applied
  - Interview
  - Selected
  - Rejected
- Search and Filter Job Applications
- Dashboard Statistics
- User-specific Data Isolation
- Persistent Data Storage using MongoDB

## Tech Stack

### Frontend
- React.js
- JavaScript
- Tailwind CSS
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- REST APIs
- JSON Web Token (JWT)
- bcryptjs

### Database
- MongoDB
- MongoDB Atlas
- Mongoose

### Tools
- Git
- GitHub
- VS Code

## Project Structure

```text
JobTrack/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Aryan2907-data/JobTrack.git
cd JobTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## Authentication and Security

- JWT-based authentication for protected routes.
- Passwords are hashed before storing them in MongoDB.
- Middleware verifies user authentication.
- Users can access only their own job applications.

## Future Improvements

- Job application reminders
- Resume management
- Interview scheduling
- Advanced analytics
- Cloud deployment

## Author

**Aryan Shukla**

GitHub: [Aryan2907-data](https://github.com/Aryan2907-data)

---

Built to make job application tracking easier and more organized.
