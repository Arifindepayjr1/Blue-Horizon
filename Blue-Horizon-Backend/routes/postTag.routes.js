import { requireAuth, requireAdmin } from "../middleware/auth.js";
import express from "express";
import postTagController from "../Controller/postTag.controller.js";

const postTagRouter = express.Router();

postTagRouter.get("/", postTagController.getAllPostAndTag);
postTagRouter.get("/post/:id", postTagController.getAllPostAndTagById);
postTagRouter.post("/create", requireAuth, requireAdmin, postTagController.createPostAndTag);
postTagRouter.put("/post/:id", requireAuth, requireAdmin, postTagController.updatePostAndTag);
postTagRouter.delete("/delete", requireAuth, requireAdmin, postTagController.deletePostAndTag);

export default postTagRouter;
