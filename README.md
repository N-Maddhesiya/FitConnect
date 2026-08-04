# 🏋️ FitConnect – MERN Trainer Discovery & Hiring Platform

> A full-stack MERN application that connects **gym owners** with **certified fitness trainers** through verified professional profiles, intelligent search, and streamlined hiring workflows.
![Alt text](c.png)

---

# 🚀 Overview

Finding qualified trainers is still a manual process involving WhatsApp groups, referrals, and social media.

**FitConnect** digitizes this process by providing a platform where:

- Trainers build verified professional profiles.
- Gym owners search trainers using multiple filters.
- Hiring requests are sent directly through the platform.
- Certificates increase trust through verification badges.

The platform focuses on **speed, simplicity, and secure authentication** rather than becoming a complex marketplace.

---

# ✨ Key Features

## 👨‍🏫 Trainer Portal

- Secure JWT Authentication
- Professional Trainer Profile
- Upload Certificates
- Verification Badge
- Experience & Skills
- Availability Status
- Location Information

## 🏢 Gym Owner Portal

- Search Trainers
- Filter by
  - Skills
  - Experience
  - Location
  - Verification
- View Detailed Profiles
- Send Hiring Requests

## 🌐 General

- Responsive UI
- Role-Based Access Control
- REST API Architecture
- Secure Password Hashing
- Modular Backend Structure

---

# 🏗 Architecture

```
React (Frontend)
        │
Axios REST API
        │
Express.js Backend
        │
Authentication (JWT)
        │
MongoDB Atlas Database
```

---

# 🛠 Tech Stack

| Frontend | Backend | Database | Deployment |
|-----------|----------|-----------|------------|
| React.js | Node.js | MongoDB Atlas | Vercel |
| Vite | Express.js | Mongoose | Render |
| Tailwind CSS | JWT | | |
| Axios | Multer | | |

---

# 📸 Screenshots

> Add screenshots here

- Landing Page
- Trainer Dashboard
- Gym Owner Dashboard
- Search Page
- Trainer Profile

---

# 📂 Folder Structure

```
FitConnect
│
├── frontend
│   ├── components
│   ├── pages
│   ├── routes
│   ├── context
│   └── services
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   └── uploads
│
└── README.md
```

---

# 🔐 Authentication Flow

```
User Login
      │
JWT Generated
      │
Protected Routes
      │
Role Validation
      │
Trainer / Gym Owner Dashboard
```

---

# 📡 API Modules

Authentication

- Login
- Signup

Trainer

- Profile
- Certificate Upload
- Search
- Update

Requests

- Send Request

---

# ⚡ Technical Highlights

✔ JWT Authentication

✔ Role-Based Authorization

✔ RESTful API Design

✔ Certificate Upload using Multer

✔ MongoDB Atlas Integration

✔ Responsive React UI

✔ Modular MERN Architecture

✔ Deployable on Vercel + Render

---

# 🚀 Future Improvements

- Real-time chat
- Notifications
- AI Trainer Recommendation
- Google Maps Integration
- Calendar Scheduling
- Payment Integration
- Admin Verification Panel

---

# 👨‍💻 Author

**Nileshwar Maddhesiya**

GitHub:
https://github.com/N-Maddhesiya
