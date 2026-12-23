import mongoose from "mongoose";

const orderStatuses = [
    "Order placed",
    "Preparing",
    "Out for delivery",
    "Delivered",
    "Cancelled",
];

const orderSchema = new mongoose.Schema(
    {
        orderId: { type: String, required: true, unique: true },
        customer: {
            firstName: { type: String, required: true, trim: true },
            lastName: { type: String, required: true, trim: true },
            email: { type: String, required: true, trim: true, lowercase: true },
            phone: { type: String, required: true, trim: true },
            street: { type: String, required: true, trim: true },
            city: { type: String, required: true, trim: true },
            state: { type: String, required: true, trim: true },
            zipCode: { type: String, required: true, trim: true },
            country: { type: String, required: true, trim: true },
        },
        items: [
            {
                foodId: { type: String, required: true },
                name: { type: String, required: true },
                image: { type: String, required: true },
                price: { type: Number, required: true, min: 0 },
                quantity: { type: Number, required: true, min: 1 },
            },
        ],
        subtotal: { type: Number, required: true, min: 0 },
        deliveryFee: { type: Number, required: true, min: 0 },
        total: { type: Number, required: true, min: 0 },
        status: { type: String, enum: orderStatuses, default: "Order placed" },
    },
    { timestamps: true }
);

export { orderStatuses };
const Order = mongoose.model("Order", orderSchema);
export default Order;
