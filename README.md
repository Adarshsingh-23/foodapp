# Food Delivery App

A full-stack food ordering application with a responsive React storefront and an Express/MongoDB backend. Customers can browse and filter the menu, manage a basket, place orders, and track order status. An admin dashboard provides food and order management.

## Features

- Responsive customer storefront
- Branded responsive navigation and hero header
- Delivery and customer-rating highlights in the header
- Menu categories and food filtering
- User registration and login
- Shopping basket and checkout flow
- Order creation and tracking
- Admin authentication
- Add, edit, import, and delete menu items
- Update customer order statuses
- MongoDB persistence
- JWT-based authentication

## Latest Header Layout

The home-page header includes a full-width food banner, a dark contrast overlay, a clear delivery headline, menu and order-tracking actions, and compact delivery information cards.

On smaller screens, the header switches to a taller stacked composition with bottom-aligned content and simplified mobile actions.

## Screenshots

![Home page](food-delivery-app-main/screenshots/5.png)

![Menu and food display](food-delivery-app-main/screenshots/1.png)

![Cart and order flow](food-delivery-app-main/screenshots/2.png)

![Order tracking](food-delivery-app-main/screenshots/3.png)

![Application view](food-delivery-app-main/screenshots/4.png)

## Tech Stack

### Frontend

- React 18
- Vite
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs
- CORS

## Project Structure

```text
food-delivery-app-main/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   └── pages/
│   ├── .env.example
│   └── vite.config.js
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB Atlas cluster or a local MongoDB instance

### 1. Clone the repository

```bash
git clone https://github.com/Adarshsingh-23/foodapp.git
cd foodapp
```

### 2. Configure the backend

```bash
cd food-delivery-app-main/backend
copy .env.example .env
npm install
```

Update `backend/.env`:

```env
MONGODB_URI=
JWT_SECRET=replace-with-a-long-random-secret
ADMIN_EMAIL=admin@example.com
PORT=4000
FRONTEND_URL=http://localhost:5173
```

For local development, leave `MONGODB_URI` empty. The backend uses an
embedded MongoDB automatically. Set it to an Atlas or local MongoDB URI for
persistent storage outside development.

### 3. Start the backend

```bash
npm run dev
```

The API will run at `http://localhost:4000`.

### 4. Configure the frontend

Open a second terminal:

```bash
cd food-delivery-app-main/frontend
copy .env.example .env
npm install
npm run dev
```

The frontend will run at `http://localhost:5173`.

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign authentication tokens |
| `ADMIN_EMAIL` | Email address authorized for the admin role |
| `PORT` | Backend server port. Defaults to `4000` |
| `FRONTEND_URL` | Allowed frontend origin. Defaults to `http://localhost:5173` |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/api/user/register` | Register a customer |
| POST | `/api/user/login` | Authenticate a customer |
| GET | `/api/food/list` | Get the food menu |
| POST | `/api/order/place` | Place an order |
| GET | `/api/order/:orderId` | Track an order |
| GET | `/api/admin/foods` | List foods in the admin dashboard |
| POST | `/api/admin/foods` | Create a food item |
| PUT | `/api/admin/foods/:id` | Update a food item |
| DELETE | `/api/admin/foods/:id` | Delete a food item |
| GET | `/api/admin/orders` | List orders |
| PATCH | `/api/admin/orders/:id/status` | Update an order status |

Admin routes require a valid JWT for a user with the `admin` role.

## Admin Dashboard

1. Start MongoDB, the backend, and the frontend.
2. Open `http://localhost:5173`.
3. Register an account using the email configured as `ADMIN_EMAIL`.
4. Open `http://localhost:5173/admin` and sign in.

The dashboard initializes the menu from the built-in food list when the database food collection is empty.

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
npm start
npm run dev
```

## Current Limitation

Checkout creates and saves a real order in MongoDB, but payment gateway processing is not integrated.

## Author

**Adarsh Singh**

- GitHub: [Adarshsingh-23](https://github.com/Adarshsingh-23)
- Repository: [Adarshsingh-23/foodapp](https://github.com/Adarshsingh-23/foodapp)

## Contributing

Contributions are welcome. Fork the repository, create a feature branch, and submit a pull request.

```bash
git checkout -b feature/your-feature-name
git commit -m "Add your feature"
git push origin feature/your-feature-name
```
