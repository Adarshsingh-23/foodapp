import { randomUUID } from "crypto";
import Food from "../models/Food.js";

const listFoods = async (req, res) => {
    try {
        const foods = await Food.find().sort({ createdAt: 1 });
        res.json({ success: true, data: foods });
    } catch (error) {
        console.error("List foods error:", error);
        res.status(500).json({ success: false, message: "Unable to load menu" });
    }
};

const createFood = async (req, res) => {
    const { name, description, price, image, category } = req.body;
    if (!name?.trim() || !description?.trim() || !image?.trim() || !category?.trim() ||
        !Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({ success: false, message: "Enter valid food details" });
    }

    try {
        const food = await Food.create({
            _id: randomUUID(),
            name,
            description,
            price: Number(price),
            image,
            category,
        });
        res.status(201).json({ success: true, data: food });
    } catch (error) {
        console.error("Create food error:", error);
        res.status(500).json({ success: false, message: "Unable to add food item" });
    }
};

const importFoods = async (req, res) => {
    if (!Array.isArray(req.body.foods) || req.body.foods.length === 0) {
        return res.status(400).json({ success: false, message: "A non-empty food list is required" });
    }

    try {
        if (await Food.exists()) {
            return res.status(409).json({ success: false, message: "Menu is already initialized" });
        }

        const foods = req.body.foods.map((food) => ({
            _id: String(food._id),
            name: food.name,
            description: food.description,
            price: Number(food.price),
            image: food.image,
            category: food.category,
        }));
        const insertedFoods = await Food.insertMany(foods);
        res.status(201).json({ success: true, data: insertedFoods });
    } catch (error) {
        console.error("Import foods error:", error);
        res.status(400).json({ success: false, message: "Unable to initialize menu" });
    }
};

const updateFood = async (req, res) => {
    const { name, description, price, image, category } = req.body;
    if (!name?.trim() || !description?.trim() || !image?.trim() || !category?.trim() ||
        !Number.isFinite(Number(price)) || Number(price) < 0) {
        return res.status(400).json({ success: false, message: "Enter valid food details" });
    }

    try {
        const food = await Food.findByIdAndUpdate(
            req.params.id,
            { name, description, price: Number(price), image, category },
            { new: true, runValidators: true }
        );
        if (!food) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }
        res.json({ success: true, data: food });
    } catch (error) {
        console.error("Update food error:", error);
        res.status(500).json({ success: false, message: "Unable to update food item" });
    }
};

const deleteFood = async (req, res) => {
    try {
        const food = await Food.findByIdAndDelete(req.params.id);
        if (!food) {
            return res.status(404).json({ success: false, message: "Food item not found" });
        }
        res.json({ success: true, message: "Food item removed" });
    } catch (error) {
        console.error("Delete food error:", error);
        res.status(500).json({ success: false, message: "Unable to remove food item" });
    }
};

export { listFoods, createFood, importFoods, updateFood, deleteFood };
