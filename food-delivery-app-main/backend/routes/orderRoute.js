import express from "express";
import { placeOrder, trackOrder } from "../controllers/orderController.js";

const orderRouter = express.Router();

orderRouter.post("/place", placeOrder);
orderRouter.get("/:orderId", trackOrder);

export default orderRouter;
