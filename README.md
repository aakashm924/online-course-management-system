# Online Course Management System (OCMS)

A full-stack web application for managing online courses, lessons, student enrollments, learning progress, and course reviews.

The system provides role-based functionality for **Students, Instructors, and Administrators** with JWT-based authentication and a React frontend connected to a Spring Boot REST API.

---

## Features

### Authentication & Security

- User registration and login
- JWT-based authentication
- Role-based authorization
- Student, Instructor, and Admin roles
- Protected frontend routes
- Active/inactive user handling
- Password validation
- Secure API access using Spring Security

### Student

- Browse available courses
- Search courses
- View course details
- Enroll in courses
- View enrolled courses
- Access course lessons
- Mark lessons as completed
- Track learning progress
- Submit course reviews
- Continue learning from the dashboard

### Instructor

- Create courses
- Edit courses
- Activate/deactivate courses
- View course statistics
- Create lessons
- Edit lessons
- Delete lessons
- Manage course content

### Administrator

- View users
- Activate/deactivate users
- View student enrollments
- View courses
- View students enrolled in courses
- View student course progress
- Access course details

### User Interface

- Responsive interface
- Dark/light theme
- Course cards
- Student dashboard
- Instructor dashboard
- Admin dashboard
- Course search
- Role-based navigation
- Course reviews interface

---

## Tech Stack

### Backend

- Java 21
- Spring Boot 4.1.1
- Spring Data JPA
- Spring Security
- JWT 0.12.6
- MySQL
- SpringDoc OpenAPI 2.8.13
- Maven

### Frontend

- React 19
- Vite
- React Router
- Axios
- ESLint
- CSS

---

## Project Structure

```text
ocms/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── ocms/
│       │       ├── config/
│       │       ├── controller/
│       │       ├── dto/
│       │       ├── entity/
│       │       ├── exception/
│       │       ├── repository/
│       │       ├── security/
│       │       └── service/
│       │
│       └── resources/
│           └── application.properties
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── pom.xml
├── mvnw
├── mvnw.cmd
├── .gitignore
└── README.md
