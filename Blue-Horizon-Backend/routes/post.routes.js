import { requireAuth, requireOwner, actAsSelf } from "../middleware/auth.js";
import express from "express";
import postController from "../Controller/post.controller.js";
import upload from "../middleware/userThumbnailPictureUpload.js";

const postRouter = express.Router();

postRouter.get("/", postController.getAllPost);
postRouter.get("/:id", postController.getAllPostById);
postRouter.get("/users/:id", postController.getAllPostByUserId);
postRouter.post("/create", requireAuth, upload.single("thumbnail"), actAsSelf("userId"), postController.createPost);
postRouter.put("/:id", requireAuth, requireOwner("posts"), upload.single("thumbnail"), actAsSelf("user_id"), postController.updatePost);
postRouter.delete("/:id", requireAuth, requireOwner("posts"), postController.deletePost);
postRouter.get("/count/users/:id", postController.countUserPost);

export default postRouter;
