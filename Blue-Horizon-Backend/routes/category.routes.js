import { requireAuth, requireAdmin } from "../middleware/auth.js";
import categoryController from "../Controller/category.controller.js";
import express from "express";

const categoryRouter = express.Router();

categoryRouter.get("/", categoryController.getAllCategories);
categoryRouter.get("/:id", categoryController.getAllCategoriesById);
categoryRouter.post("/create", requireAuth, requireAdmin, categoryController.createCategories);
categoryRouter.put("/:id", requireAuth, requireAdmin, categoryController.updateCategory);
categoryRouter.delete("/:id", requireAuth, requireAdmin, categoryController.deleteCategory);

export default categoryRouter;
