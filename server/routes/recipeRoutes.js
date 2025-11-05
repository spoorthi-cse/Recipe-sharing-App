import express from "express";
import { createRecipe, getRecipes, updateRecipe, deleteRecipe } from "../controllers/recipeController.js";

const router = express.Router();

router.post("/", createRecipe);
router.get("/", getRecipes);
router.put("/:id", updateRecipe);
router.delete("/:id", deleteRecipe);

export default router;
