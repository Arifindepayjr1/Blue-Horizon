import { requireAuth, requireOwner, actAsSelf } from "../middleware/auth.js";
import express from "express";
import commentsController from "../Controller/comments.controller.js";

const commentsRouter = express.Router();

commentsRouter.get("/", commentsController.getAllComments);
commentsRouter.get("/:id", commentsController.getAllCommentsById);
commentsRouter.get("/post/:id", commentsController.getAllCommentsByPostId);
commentsRouter.post("/create", requireAuth, actAsSelf("user_id"), commentsController.createComments);
commentsRouter.put("/:id", requireAuth, requireOwner("comments"), actAsSelf("user_id"), commentsController.updateComments);
commentsRouter.delete("/:id", requireAuth, requireOwner("comments"), commentsController.deleteComments);

export default commentsRouter;
