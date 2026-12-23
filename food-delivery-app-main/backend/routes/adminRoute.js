import express from "express";
import {
    createFood,
    deleteFood,
    importFoods,
    listFoods,
    updateFood,
} from "../controllers/foodController.js";
import { listOrders, updateOrderStatus } from "../controllers/orderController.js";
import requireAdmin from "../middleware/adminAuth.js";

const adminRouter = express.Router();

adminRouter.use(requireAdmin);
adminRouter.get("/foods", listFoods);
adminRouter.post("/foods", createFood);
adminRouter.post("/foods/import", importFoods);
adminRouter.put("/foods/:id", updateFood);
adminRouter.delete("/foods/:id", deleteFood);
adminRouter.get("/orders", listOrders);
adminRouter.patch("/orders/:id/status", updateOrderStatus);

export default adminRouter;
