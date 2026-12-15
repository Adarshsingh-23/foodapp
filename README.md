# 🍔 Food Delivery App

A full-stack food delivery web application built using modern web technologies. The project provides user authentication and a foundation for browsing food and managing online food orders.

## 🚀 Features

- User Registration
- User Login
- Secure Password Hashing using bcrypt
- JWT-Based Authentication
- MongoDB Database Integration
- RESTful API Architecture
- Email Validation
- Responsive Frontend
- Backend API with Express.js

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Validator.js
- CORS

## 📁 Project Structure

```text
Food-Delivery-App/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── userController.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── userRoute.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd Food-Delivery-App
```

### 2. Setup Backend

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the backend directory:

```env
PORT=4000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with your actual credentials.

### 4. Start Backend

```bash
npm run server
```

Or:

```bash
node server.js
```

### 5. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/user/register` | Register a new user |
| POST | `/api/user/login` | Login an existing user |
| GET | `/` | Check backend server status |

### Registration Request

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Successful Registration Response

```json
{
  "success": true,
  "token": "your_jwt_token",
  "user": {
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## 🔐 Security

- Passwords are hashed before storing in MongoDB.
- JWT tokens are generated for authentication.
- Email addresses are validated.
- Password length is checked during registration.
- Sensitive credentials are stored in environment variables.

## 🗄️ Database

MongoDB is used to store application data.

User information is managed through a Mongoose model.

## 🎯 Project Goals

- Learn full-stack web development.
- Understand REST API development.
- Implement database connectivity.
- Build secure authentication systems.
- Improve practical skills in React, Node.js, and MongoDB.

## 👨‍💻 Author

**Adarsh Singh**

GitHub: [Adarshsingh-23](https://github.com/Adarshsingh-23)

---

⭐ If you find this project interesting, consider giving it a star!
