    # Sweet Shop Management System

## Project Overview
This project is a full-stack Sweet Shop Management System developed as part of a Test-Driven Development (TDD) kata.  
The application demonstrates backend API design, database integration, authentication, frontend development, testing practices, and responsible usage of AI tools.

The system allows users to view and purchase sweets, while admin users can manage inventory through add, update, delete, and restock operations.

---

## Tech Stack

### Backend
- Node.js
- Express.js
- MongoDB (MongoDB Atlas)
- JWT for authentication

### Frontend
- React
- React Router
- CSS (custom styling)

### Testing
- Jest
- Supertest

---

## Features

### Authentication
- User registration (signup)
- User login
- JWT-based authentication
- Role-based access control (USER / ADMIN)

### Sweet Management
- View all available sweets
- Search sweets by name, category, or price range
- Purchase sweets (inventory decreases automatically)
- Disable purchase when quantity is zero

### Admin Features
- Add new sweets
- Update sweet details
- Delete sweets
- Restock sweets

### UI
- Modern, responsive single-page application
- Interactive forms and cards
- Role-based UI rendering for admin actions

---

## API Endpoints

### Authentication
- `POST /api/auth/register` – Register a new user
- `POST /api/auth/login` – Login and receive JWT

### Sweets (Protected)
- `GET /api/sweets` – View all sweets
- `GET /api/sweets/search` – Search sweets
- `POST /api/sweets` – Add a new sweet (Admin only)
- `PUT /api/sweets/:id` – Update sweet details (Admin only)
- `DELETE /api/sweets/:id` – Delete a sweet (Admin only)

### Inventory (Protected)
- `POST /api/sweets/:id/purchase` – Purchase a sweet
- `POST /api/sweets/:id/restock` – Restock a sweet (Admin only)

---

## Local Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB Atlas account or local MongoDB setup

---

### Backend Setup
```bash
cd backend
npm install
npm start
