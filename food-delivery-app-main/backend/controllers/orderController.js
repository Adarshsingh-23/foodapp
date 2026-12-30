import { randomUUID } from "crypto";
import validator from "validator";
import Food from "../models/Food.js";
import Order, { orderStatuses } from "../models/Order.js";

const deliveryFee = 99;

const placeOrder = async (req, res) => {
    const { customer, items } = req.body || {};
    const requiredCustomerFields = [
        "firstName", "lastName", "email", "phone", "street",
        "city", "state", "zipCode", "country",
    ];

    if (
        !customer ||
        requiredCustomerFields.some((field) => !String(customer[field] || "").trim()) ||
        !validator.isEmail(String(customer.email || "")) ||
        !Array.isArray(items) ||
        items.length === 0 ||
        items.some(
            (item) =>
                !item ||
                !item.foodId ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1
        )
    ) {
        return res.status(400).json({ success: false, message: "Enter valid delivery and order details" });
    }

    try {
        const foodIds = [...new Set(items.map((item) => String(item.foodId)))];
        const foods = await Food.find({ _id: { $in: foodIds } });
        if (foods.length !== foodIds.length) {
            return res.status(400).json({ success: false, message: "One or more menu items are no longer available" });
        }

        const foodById = new Map(foods.map((food) => [String(food._id), food]));
        const orderItems = items.map((item) => {
            const food = foodById.get(String(item.foodId));
            return {
                foodId: food._id,
                name: food.name,
                image: food.image,
                price: food.price,
                quantity: item.quantity,
            };
        });
        const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const orderId = `FD-${randomUUID().toUpperCase()}`;
        const order = await Order.create({
            orderId,
            customer,
            items: orderItems,
            subtotal,
            deliveryFee,
            total: subtotal + deliveryFee,
        });

        res.status(201).json({ success: true, data: order });
    } catch (error) {
        console.error("Place order error:", error);
        res.status(500).json({ success: false, message: "Unable to place order" });
    }
};

const trackOrder = async (req, res) => {
    try {
        const order = await Order.findOne({ orderId: req.params.orderId }).select(
            "orderId status createdAt updatedAt"
        );
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }
        res.json({ success: true, data: order });
    } catch (error) {
        console.error("Track order error:", error);
        res.status(500).json({ success: false, message: "Unable to load order status" });
    }
};

const listOrders = async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 });
        res.json({ success: true, data: orders });
    } catch (error) {
        console.error("List orders error:", error);
        res.status(500).json({ success: false, message: "Unable to load orders" });
    }
};

const updateOrderStatus = async (req, res) => {
    const { status } = req.body || {};
    if (!orderStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid order status" });
    }

    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );
        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }
        res.json({ success: true, data: order });
    } catch (error) {
        console.error("Update order status error:", error);
        res.status(500).json({ success: false, message: "Unable to update order status" });
    }
};

export { placeOrder, trackOrder, listOrders, updateOrderStatus };
