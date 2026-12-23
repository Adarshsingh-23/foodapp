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
5. Set `ADMIN_EMAIL` to the email address that should be allowed to administer the store.
6. Start the backend:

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

## Admin dashboard

Open `/admin` in the frontend to manage the menu and order statuses. To grant access:

1. Register an account using the exact email configured as `ADMIN_EMAIL`.
2. In MongoDB, set that account's `role` field to `admin` in the `users` collection. For example, in `mongosh`:

   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   );
   ```

   Use your configured admin email and do not grant the role to customer accounts.
3. Sign in at `/admin`. The first admin visit initializes the database menu from the built-in dishes if the food collection is empty.

The customer menu is served from the backend after initialization. Checkout creates a saved order, and the admin dashboard can update its status. Payment processing is not integrated.