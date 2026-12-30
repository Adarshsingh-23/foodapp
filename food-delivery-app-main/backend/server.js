import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoute.js";
import foodRouter from "./routes/foodRoute.js";
import orderRouter from "./routes/orderRoute.js";
import adminRouter from "./routes/adminRoute.js";
import "dotenv/config";
import mongoose from "mongoose";

// App config
const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(express.json());
const allowedOrigins = (
    process.env.FRONTEND_URL ||
    "http://localhost:5173"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(
    cors({
        origin(origin, callback) {
            if (!origin || allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error("Origin is not allowed by CORS"));
        },
        credentials: true,
    })
);

// API routes
app.use("/api/user", userRouter);
app.use("/api/food", foodRouter);
app.use("/api/order", orderRouter);
app.use("/api/admin", adminRouter);

// Health check
app.get("/", (req, res) => {
    const databaseConnected = mongoose.connection.readyState === 1;
    res.status(databaseConnected ? 200 : 503).json({
        success: databaseConnected,
        message: databaseConnected
            ? "Food Delivery API is running!"
            : "API is running, but MongoDB is not connected",
    });
});

const startServer = async () => {
    try {
        await connectDB();

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is missing");
        }

        app.listen(port, () => {
            console.log(`🚀 Server started on http://localhost:${port}`);
        });
    } catch (error) {
        console.error(`❌ Unable to start server: ${error.message}`);
        console.error("Add backend/.env using backend/.env.example");
        process.exit(1);
    }
};

startServer();
