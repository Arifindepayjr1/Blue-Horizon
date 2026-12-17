import { requireAuth, requireOwner } from "../middleware/auth.js";
import express from "express";
import postImageController from "../Controller/postImage.controller.js";
import upload from "../middleware/userContentPictureUpload.js";
const postImageRouter = express.Router();

postImageRouter.get("/", postImageController.getAllPostImage);
postImageRouter.get("/post/:id", postImageController.getAllPostImageBySpecificPost);
postImageRouter.post("/create", requireAuth, upload.single("content"), postImageController.createPostImage);
postImageRouter.delete("/:id", requireAuth, requireOwner("post_images"), postImageController.deletePostImage);
postImageRouter.put("/:id", requireAuth, requireOwner("post_images"), upload.single("content"), postImageController.updatepostImage);

export default postImageRouter;
