import { requireAuth, actAsSelf } from "../middleware/auth.js";
import express from "express";
import likeController from "../Controller/like.controller.js";

const likeRouter = express.Router();

likeRouter.get("/", likeController.getAllLikePost);
likeRouter.get("/post/:id", likeController.getAllLikePostByIdPost);
likeRouter.get("/users/:id", likeController.getAllLikePostByIdUser);
likeRouter.post("/create", requireAuth, actAsSelf("user_id"), likeController.createLike);
likeRouter.delete("/delete", requireAuth, actAsSelf("user_id"), likeController.unlikePost);

export default likeRouter;
