# JobTrack – Job Application Management System

JobTrack is a full-stack web application designed to help users organize, track, and manage their job applications through a personalized dashboard.

It provides secure authentication, job application management, status tracking, search, filtering, and dashboard statistics.

## Live Demo

- **Frontend:** https://job-track-mdsmv5fbk-aryan2907-datas-projects.vercel.app/
- **Backend API:** https://jobtrack-backend-1s67.onrender.com/

## Features

### Authentication
- User registration and login.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected API routes.
- User-specific data access.

### Job Management
- Add new job applications.
- View all personal applications.
- Edit existing applications.
- Delete applications.
- Track application status:
  - Applied
  - Interview
  - Selected
  - Rejected

### Dashboard
- Application statistics.
- Search job applications.
- Filter applications by status.
- Personalized application dashboard.

### Security and Validation
- JWT verification middleware.
- Job records scoped to authenticated users.
- Update-field allowlisting.
- Validation of job fields, dates, and statuses.
- Protection against unauthorized ownership-field modification.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| Deployment | Vercel, Render |
| Development Tools | Git, GitHub, VS Code, Postman |

## Project Structure

```text
JobTrack/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Job.js
│   │   └── users.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── jobRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── API/
│   │   │   └── axios.js
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Aryan2907-data/JobTrack.git
cd JobTrack
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
npm run dev
```

The backend runs on `http://localhost:5000` by default.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend development server will start using Vite.

**Note:** The current Axios configuration points to the deployed Render backend. To use a locally running backend, update the `baseURL` in `frontend/src/API/axios.js` to `http://localhost:5000/api`.

## REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |

### Job Applications

All job routes require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs` | Get user's jobs |
| GET | `/api/jobs/:id` | Get a specific job |
| POST | `/api/jobs` | Create a job |
| PUT | `/api/jobs/:id` | Update a job |
| DELETE | `/api/jobs/:id` | Delete a job |

## Authentication and Security

1. Passwords are hashed using bcryptjs before being stored.
2. JWT tokens are generated after successful login.
3. Authentication middleware verifies tokens on protected routes.
4. Job operations are restricted to the authenticated user's records.
5. Job update requests accept only approved fields.
6. Invalid application statuses and dates are rejected.
7. Attempts to modify the job ownership field are rejected.

## Testing

The application has been tested using Postman and manual frontend testing.

Security and API checks include:

- Successful authenticated job retrieval.
- Invalid job status rejection.
- Unauthorized ownership-field modification rejection.
- Cross-user job access protection.
- Valid job creation and update operations.

## Future Improvements

- Job application reminders.
- Resume management.
- Interview scheduling.
- Advanced analytics.
- Automated testing.

## Author

**Aryan Shukla**

GitHub: https://github.com/Aryan2907-data

---

*JobTrack – Making job application tracking easier and more organized.*