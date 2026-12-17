import { requireAuth, requireAdmin } from "../middleware/auth.js";
import express from "express";
import tagController from "../Controller/tag.controller.js";
const tagRouter = express.Router();

tagRouter.get("/", tagController.getAllTag);
tagRouter.get("/:id", tagController.getAllTagById);
tagRouter.post("/create", requireAuth, requireAdmin, tagController.createTag);
tagRouter.put("/:id", requireAuth, requireAdmin, tagController.updateTag);
tagRouter.delete("/:id", requireAuth, requireAdmin, tagController.deleteTag);

export default tagRouter;
