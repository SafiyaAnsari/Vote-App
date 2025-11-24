#  MERN Voting App

A full-stack voting system built using the **MERN stack (MongoDB, Express, React, Node.js)**.  
It allows users to **sign up, log in, vote for candidates**, and even **request to become a candidate**, while admins can **approve or manage candidate requests**.

---

##  Features

###  User Features
- Register and log in securely (JWT authentication)
- View all approved candidates
- Vote for a single candidate
- Request to become a candidate

###  Admin Features
- View all candidate requests
- Approve or reject candidate requests
- Manage the overall voting process

###  Common Features
- Role-based access control (User/Admin)
- Protected routes and APIs using JWT
- Persistent authentication with `localStorage`
- Real-time UI updates after voting or approval

---

##  Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React.js, Material UI, Axios, React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose |
| **Authentication** | JSON Web Token (JWT) |

---



##  App Workflow

1. **Signup/Login**  
   - User creates an account or logs in  
   - Backend issues a JWT token  
   - Frontend stores token in `localStorage`

2. **View Candidates**  
   - Frontend fetches approved candidates from `/candidates/`  
   - Displays them using `VoteCard` components

3. **Request to Become Candidate**  
   - User sends POST to `/candidates/request`  
   - Candidate entry created in DB (pending approval)

4. **Admin Approval**  
   - Admin views pending requests  
   - Approves candidate via `/candidates/approve/:id`

5. **Voting**  
   - User votes for one candidate using `/candidates/vote/:id`  
   - Backend updates candidate’s vote count and marks user as voted

---

##  API Endpoints Overview

### User Routes
| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/users/signup` | Register a new user |
| POST | `/users/login` | Login and get token |
| GET  | `/users/profile` | Get logged-in user details |

### Candidate Routes
| Method | Endpoint | Description |
|--------|-----------|-------------|
| GET  | `/candidates/` | Get approved candidates |
| POST | `/candidates/request` | Request to become candidate |
| POST | `/candidates/vote/:id` | Vote for a candidate |
| PUT  | `/candidates/approve/:id` | Approve candidate (Admin only) |

---

##  Authentication Flow
- Uses **JWT** for authentication and authorization  
- `AuthContext` stores user info and token in frontend  
- `ProtectedRoute` ensures only logged-in users access restricted pages  
- Admin access verified through role in JWT payload  

---

##  Key Learning Concepts
- MERN stack integration
- Role-based route protection
- Secure API handling with tokens
- Context API for global authentication state
- CRUD operations with MongoDB and Mongoose

---

##  Run Locally

### Prerequisites
- Node.js and npm installed
- MongoDB running locally or using Atlas

### Setup

# Clone the repository
git clone [https://github.com/SafiyaAnsari/Vote-App.git](https://github.com/SafiyaAnsari/Vote-App.git)

# Install dependencies for backend
cd server
npm install

# Install dependencies for frontend
cd ../client
npm install

Frontend runs on http://localhost:5173

Backend runs on http://localhost:5000

## License

MIT


