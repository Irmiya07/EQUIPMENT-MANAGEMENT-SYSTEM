
# Equipment Management System

A full-stack web application designed to simplify equipment and inventory management through a centralized platform. It provides a structured way to manage equipment-related information with a modern React frontend and a Node.js backend.

<p align="center">
  <a href="https://equipment-management-system-irmiya.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit%20Project-2ea44f?style=for-the-badge" />
  </a>
  <a href="https://github.com/Irmiya07/EQUIPMENT-MANAGEMENT-SYSTEM">
    <img src="https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github" />
  </a>
</p>

---

## Live Application

**Frontend:** https://equipment-management-system-irmiya.vercel.app/

**Backend:** https://equipment-management-system-dbps.onrender.com/

---

## Overview

The Equipment Management System is a full-stack application built to make equipment management more organized, accessible, and efficient.

The application follows a client-server architecture, where the React frontend communicates with a RESTful backend API. MongoDB provides persistent data storage, while JWT-based authentication helps secure user access.

The project also incorporates Docker to support containerized development and deployment.

## Key Features

- **Equipment Management:** Centralized management of equipment information.
- **User Authentication:** Secure authentication using JSON Web Tokens (JWT).
- **Password Security:** Password hashing using bcrypt.
- **RESTful APIs:** Backend API development using Express.js.
- **Database Integration:** MongoDB and Mongoose for data persistence.
- **Real-Time Communication:** Socket.IO integration.
- **Frontend Routing:** Client-side navigation using React Router.
- **Responsive Interface:** Modern user interface built with Tailwind CSS.
- **Security:** Middleware integration using Helmet, CORS, and rate limiting.
- **Containerization:** Docker support for frontend and backend services.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js 5 |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Real-Time Communication | Socket.IO |
| Security | Helmet, CORS, Express Rate Limit |
| Containerization | Docker, Docker Compose |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

## System Architecture

```text
              USER
                |
                v
       React Frontend (Vite)
                |
         Axios / HTTP API
                |
                v
        Node.js + Express
                |
       +--------+--------+
       |                 |
       v                 v
   MongoDB          Authentication
   Database         JWT + bcrypt
       |
       v
   Persistent Data

       Socket.IO
   Real-Time Communication
```

## Project Structure

```text
EQUIPMENT-MANAGEMENT-SYSTEM/
│
├── backend/
│   ├── src/
│   │   └── server.js
│   ├── Dockerfile
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── .env
│
├── docker-compose.yml
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js 22 or later
- npm
- MongoDB (local instance or MongoDB Atlas)
- Git
- Docker Desktop (optional, for containerized execution)

### 1. Clone the Repository

```bash
git clone https://github.com/Irmiya07/EQUIPMENT-MANAGEMENT-SYSTEM.git

cd EQUIPMENT-MANAGEMENT-SYSTEM
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
```

Add any additional environment variables required by your backend configuration.

Start the backend server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 3. Configure the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## Running with Docker

Docker Compose is configured to run both frontend and backend services.

Make sure Docker Desktop is running.

From the project root directory:

```bash
docker compose up --build
```

The services are configured as follows:

| Service | Port |
|---|---|
| Frontend | 5173 |
| Backend | 5000 |

To stop the containers:

```bash
docker compose down
```

**Note:** Configure the required backend environment variables in `backend/.env` before starting Docker Compose. The frontend container also needs the correct API and Socket.IO URLs at build time.

## Security Implementation

Security is an important part of this project.

- JWT-based authentication.
- Password hashing with bcryptjs.
- HTTP security headers using Helmet.
- Cross-Origin Resource Sharing (CORS) configuration.
- API rate limiting to help protect against excessive requests.
- Environment variables for sensitive configuration.

## Deployment

The application is deployed using separate hosting platforms for the frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB |

Production environment variables should be configured through the respective hosting platform dashboards.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building and integrating a full-stack application.
- Designing RESTful APIs using Express.js.
- Implementing authentication and password security.
- Connecting frontend applications with MongoDB-backed APIs.
- Managing frontend and backend environments.
- Using Socket.IO for real-time communication.
- Containerizing applications using Docker.
- Deploying full-stack applications using Vercel and Render.
- Understanding production configuration, API integration, and CORS.

## Future Enhancements

- Advanced equipment analytics and reporting.
- Equipment maintenance scheduling.
- Inventory alerts and notifications.
- Exportable equipment reports.
- Role-based access control.

## Author

**Irmiya Palepogu**

Computer Science Engineering Student | Full-Stack Developer

- GitHub: https://github.com/Irmiya07
- Portfolio: https://irmiya07.github.io/My-portfolio

---

<p align="center">
  If you find this project interesting, consider giving it a ⭐ on GitHub!
</p>
