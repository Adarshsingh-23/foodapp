import jwt from "jsonwebtoken";
import User from "../models/User.js";

const requireAdmin = async (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ success: false, message: "Authentication required" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select("email role");
        const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

        if (!user || user.role !== "admin" || user.email !== adminEmail) {
            return res.status(403).json({ success: false, message: "Admin access required" });
        }

        req.admin = user;
        next();
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
            return res.status(401).json({ success: false, message: "Invalid or expired token" });
        }

        console.error("Admin authentication error:", error);
        return res.status(500).json({ success: false, message: "Unable to verify admin access" });
    }
};

export default requireAdmin;
