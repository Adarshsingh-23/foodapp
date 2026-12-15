# Food Delivery App Front-End React JS Project

- Smooth Scrolling
- Smooth animations and effects
- Change Menu Category
- Add to cart & Remove from cart
- View Cart
- Proceed to payment
- Website fully responsive

<img src='./screenshots/5.png'>
<img src='./screenshots/1.png'>
<img src='./screenshots/2.png'>
<img src='./screenshots/3.png'>
<img src='./screenshots/4.png'>

## MongoDB setup

The backend uses MongoDB with Mongoose. User registration and login data are stored in the `users` collection.

1. Create a MongoDB Atlas database or start a local MongoDB server.
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGODB_URI` to your Atlas connection string or local URI.
4. Set `JWT_SECRET` to a strong random value.
5. Start the backend:

```powershell
cd backend
npm install
npm run dev
```

Start the frontend in a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```