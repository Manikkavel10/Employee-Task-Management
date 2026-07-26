<div align="center">

# ✅ TaskFlow — Employee Task Management System

### A modern, full-stack task management platform with role-based access control

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongoosejs.com/)
[![MUI](https://img.shields.io/badge/MUI-v9-007FFF?style=for-the-badge&logo=mui&logoColor=white)](https://mui.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)](LICENSE)

<br/>

> **TaskFlow** is a sleek, dark-themed employee task management system that enables organizations to efficiently assign, track, and manage tasks across teams. Built with a modern MERN-adjacent stack, it features separate Admin and Employee dashboards, real-time task statistics, and a beautiful glassmorphism-inspired UI.

<br/>

[Features](#-features) · [Screenshots](#-screenshots) · [Tech Stack](#%EF%B8%8F-tech-stack) · [Getting Started](#-getting-started) · [API Reference](#-api-reference) · [Project Structure](#-project-structure) · [Contributing](#-contributing)

</div>

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Authentication & Security

- JWT-based authentication with token persistence
- Password hashing with bcrypt (salt rounds: 10)
- Role-based access control (Admin / Employee)
- Protected routes on both frontend and backend
- Auto-seeded default admin account on first run

</td>
<td width="50%">

### 📊 Admin Dashboard

- Real-time task statistics (Total, Pending, In Progress, Completed)
- Recent tasks overview with quick status indicators
- Full task lifecycle management (Create, Read, Update, Delete)
- Employee account management with role & status control

</td>
</tr>
<tr>
<td width="50%">

### 👤 Employee Dashboard

- Personal task view — employees see only their assigned tasks
- Task status updates (Pending → In Progress → Completed)
- At-a-glance metrics for personal productivity
- Clean, distraction-free interface focused on work

</td>
<td width="50%">

### ⚡ Task Management

- Create tasks with title, description, priority, and due dates
- Assign tasks to employees from a dropdown selector
- Filter & search by status, priority, or assignee
- Server-side pagination and sorting for scalability
- Priority levels: `Low` · `Medium` · `High`

</td>
</tr>
</table>

---

## 📸 Screenshots

### Admin Perspective

<details open>
<summary><strong>🔑 Login Page</strong></summary>
<br/>
<div align="center">
<img src="screenshots/login.png" alt="TaskFlow Login Page" width="800"/>
</div>
<br/>

> Beautiful dark-themed login with glassmorphism card design. Includes demo credentials for quick access.

</details>

<details open>
<summary><strong>📊 Admin Dashboard</strong></summary>
<br/>
<div align="center">
<img src="screenshots/admin-dashboard.png" alt="Admin Dashboard" width="800"/>
</div>
<br/>

> Overview dashboard with real-time task stats cards (Total, Pending, In Progress, Completed) and a recent tasks table with status badges and priority indicators.

</details>

<details open>
<summary><strong>📝 Task Creation</strong></summary>
<br/>
<div align="center">
<img src="screenshots/admin-task-create.png" alt="Create New Task" width="800"/>
</div>
<br/>

> Modal dialog for creating new tasks — assign to employees, set priority, status, and due dates with an intuitive form layout.

</details>

<details open>
<summary><strong>👥 User Management</strong></summary>
<br/>
<div align="center">
<img src="screenshots/admin-user-management.png" alt="User Management" width="800"/>
</div>
<br/>

> Admin-only user management panel to add, edit, or remove employee accounts. Displays role badges, active status, and join dates.

</details>

### Employee Perspective

<details open>
<summary><strong>� Employee Dashboard</strong></summary>
<br/>
<div align="center">
<img src="screenshots/TaskFlow-—-Employee-Task-Manager-Dashboard.png" alt="Employee Dashboard" width="800"/>
</div>
<br/>

> Personalized employee dashboard showing only their assigned tasks with stats cards for personal productivity tracking.

</details>

<details open>
<summary><strong>📋 Employee Task View</strong></summary>
<br/>
<div align="center">
<img src="screenshots/TaskFlow-—-Employee-Task-Manager-Task-Dashboard.png" alt="Employee Task View" width="800"/>
</div>
<br/>

> Employee task list view — employees can see their assigned tasks and update status (Pending → In Progress → Completed).

</details>

---

## 🛠️ Tech Stack

<table>
<tr>
<th align="center">Layer</th>
<th align="center">Technology</th>
<th align="center">Purpose</th>
</tr>
<tr>
<td><strong>Frontend</strong></td>
<td>React 19, Vite 8</td>
<td>UI framework & build tool</td>
</tr>
<tr>
<td><strong>UI Library</strong></td>
<td>Material UI (MUI) v9</td>
<td>Component library & theming</td>
</tr>
<tr>
<td><strong>Routing</strong></td>
<td>React Router v7</td>
<td>Client-side navigation & protected routes</td>
</tr>
<tr>
<td><strong>HTTP Client</strong></td>
<td>Axios</td>
<td>API communication with interceptors</td>
</tr>
<tr>
<td><strong>Typography</strong></td>
<td>Inter (via @fontsource)</td>
<td>Clean, modern font family</td>
</tr>
<tr>
<td><strong>Backend</strong></td>
<td>Node.js, Express 5</td>
<td>RESTful API server</td>
</tr>
<tr>
<td><strong>Database</strong></td>
<td>MongoDB, Mongoose 8</td>
<td>NoSQL data persistence & ODM</td>
</tr>
<tr>
<td><strong>Auth</strong></td>
<td>JWT, bcryptjs</td>
<td>Token auth & password hashing</td>
</tr>
<tr>
<td><strong>Validation</strong></td>
<td>express-validator</td>
<td>Request body validation</td>
</tr>
</table>

---

## 🚀 Getting Started

### Prerequisites

| Tool                                                      | Version                |
| --------------------------------------------------------- | ---------------------- |
| [Node.js](https://nodejs.org/)                            | ≥ 18.x                 |
| [MongoDB](https://www.mongodb.com/try/download/community) | ≥ 6.x (local) or Atlas |
| npm                                                       | ≥ 9.x                  |

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Manikkavel10/Employee-Task-Management.git
cd Employee-Task-Management
```

### 2️⃣ Backend Setup

```bash
cd Employee_Task_Back_End
npm install
```

Create a `.env` file (or edit the existing one):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/employee_task_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=1d
```

Start the backend server:

```bash
npm run dev        # Development (with nodemon hot-reload)
# or
npm start          # Production
```

> 🟢 The server will auto-seed a default admin account on first startup.

### 3️⃣ Frontend Setup

```bash
cd Employee_Task_Front_End
npm install
npm run dev
```

The app will be available at **http://localhost:5173**

### 4️⃣ Default Login Credentials

| Role      | Email               | Password    |
| --------- | ------------------- | ----------- |
| **Admin** | `admin@company.com` | `Admin@123` |

> ⚠️ **Important:** Change the default admin credentials and JWT secret before deploying to production!

---

## 📡 API Reference

### Authentication

| Method | Endpoint          | Description                    | Access  |
| ------ | ----------------- | ------------------------------ | ------- |
| `POST` | `/api/auth/login` | Login & receive JWT token      | Public  |
| `GET`  | `/api/auth/me`    | Get current authenticated user | Private |

### Tasks

| Method   | Endpoint           | Description                                            | Access  |
| -------- | ------------------ | ------------------------------------------------------ | ------- |
| `GET`    | `/api/tasks`       | List all tasks (admin) or own tasks (employee)         | Private |
| `GET`    | `/api/tasks/stats` | Get task statistics for dashboard                      | Private |
| `GET`    | `/api/tasks/:id`   | Get single task by ID                                  | Private |
| `POST`   | `/api/tasks`       | Create a new task                                      | Admin   |
| `PUT`    | `/api/tasks/:id`   | Update task (admin: all fields, employee: status only) | Private |
| `DELETE` | `/api/tasks/:id`   | Delete a task                                          | Admin   |

**Query Parameters for `GET /api/tasks`:**

| Param        | Type     | Description                                      |
| ------------ | -------- | ------------------------------------------------ |
| `status`     | `string` | Filter by: `pending`, `in-progress`, `completed` |
| `priority`   | `string` | Filter by: `low`, `medium`, `high`               |
| `assignedTo` | `string` | Filter by user ID (admin only)                   |
| `search`     | `string` | Search in title & description                    |
| `sortBy`     | `string` | Sort field (default: `createdAt`)                |
| `sortOrder`  | `string` | `asc` or `desc`                                  |
| `page`       | `number` | Page number (default: 1)                         |
| `limit`      | `number` | Items per page (default: 10)                     |

### Users (Admin Only)

| Method   | Endpoint         | Description                         | Access |
| -------- | ---------------- | ----------------------------------- | ------ |
| `GET`    | `/api/users`     | List all users                      | Admin  |
| `GET`    | `/api/users/:id` | Get single user                     | Admin  |
| `POST`   | `/api/users`     | Create new employee account         | Admin  |
| `PUT`    | `/api/users/:id` | Update user details                 | Admin  |
| `DELETE` | `/api/users/:id` | Delete user (reassigns their tasks) | Admin  |

### Health Check

| Method | Endpoint      | Description      | Access |
| ------ | ------------- | ---------------- | ------ |
| `GET`  | `/api/health` | API health check | Public |

---

## 📁 Project Structure

```
Employee-Task-Management/
├── Employee_Task_Back_End/          # 🖥️  Express API Server
│   ├── config/
│   │   └── db.js                    # MongoDB connection config
│   ├── controllers/
│   │   ├── authController.js        # Login & session management
│   │   ├── taskController.js        # Task CRUD + stats + filtering
│   │   └── userController.js        # User CRUD (admin only)
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification middleware
│   │   ├── errorHandler.js          # Global error handler
│   │   └── roleCheck.js             # Admin role guard
│   ├── models/
│   │   ├── Task.js                  # Task schema (status, priority, dates)
│   │   └── User.js                  # User schema (roles, password hashing)
│   ├── routes/
│   │   ├── authRoutes.js            # /api/auth/*
│   │   ├── taskRoutes.js            # /api/tasks/*
│   │   └── userRoutes.js            # /api/users/*
│   ├── .env                         # Environment variables
│   ├── index.js                     # App entry point + admin seeder
│   └── package.json
│
├── Employee_Task_Front_End/         # ⚛️  React SPA
│   ├── public/                      # Static assets
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js             # Axios instance with interceptors
│   │   ├── components/
│   │   │   ├── Layout/              # Sidebar + header layout shell
│   │   │   └── ProtectedRoute.jsx   # Auth & role-based route guard
│   │   ├── context/
│   │   │   └── AuthContext.jsx      # Authentication state management
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx        # Stats cards + recent tasks
│   │   │   ├── Login.jsx            # Login form with validation
│   │   │   ├── Tasks/
│   │   │   │   └── TaskList.jsx     # Task table with CRUD modals
│   │   │   └── Users/
│   │   │       └── UserList.jsx     # User management table
│   │   ├── App.jsx                  # Root component + routing
│   │   ├── theme.js                 # MUI dark theme configuration
│   │   └── main.jsx                 # React DOM entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── screenshots/                     # 📸 App screenshots
└── README.md                        # 📄 You are here!
```

---

## 🔒 Security Highlights

- **Password Hashing** — All passwords are hashed using bcrypt with 10 salt rounds before storage
- **JWT Authentication** — Stateless token-based auth with configurable expiration
- **Role-Based Access Control** — Admin and Employee roles with middleware guards on both client and server
- **Input Validation** — All API inputs validated with express-validator
- **Password Protection** — Password field excluded from query results by default (`select: false`)
- **Self-Deletion Prevention** — Admins cannot delete their own accounts
- **Task Reassignment on Deletion** — When an employee is deleted, their tasks are auto-reassigned to the admin

---

## 🗺️ Roadmap

- [ ] Employee profile self-management
- [ ] Task comments & activity log
- [ ] Email notifications on task assignment
- [ ] Dashboard analytics with charts
- [ ] Dark/Light theme toggle
- [ ] Drag-and-drop Kanban board view
- [ ] Export tasks to CSV/PDF
- [ ] Docker Compose for one-command deployment

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Built with ❤️ by [Manikkavel](https://github.com/Manikkavel10)**

⭐ Star this repo if you found it useful!

</div>
