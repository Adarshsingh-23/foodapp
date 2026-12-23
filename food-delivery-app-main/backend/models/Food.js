import mongoose from "mongoose";

const foodSchema = new mongoose.Schema(
    {
        _id: { type: String, required: true },
        name: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
        price: { type: Number, required: true, min: 0 },
        image: { type: String, required: true, trim: true },
        category: { type: String, required: true, trim: true },
    },
    { timestamps: true }
);

const Food = mongoose.model("Food", foodSchema);
export default Food;
