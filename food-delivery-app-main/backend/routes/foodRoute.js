import express from "express";
import { listFoods } from "../controllers/foodController.js";

const foodRouter = express.Router();

foodRouter.get("/list", listFoods);

export default foodRouter;
