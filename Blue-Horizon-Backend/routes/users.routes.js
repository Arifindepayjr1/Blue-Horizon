import { requireAuth, requireSelf } from "../middleware/auth.js";
import express from "express";
import userController from "../Controller/users.controller.js";
import upload from "../middleware/userProfilePictureUpload.js";

const userRouter = express.Router();

userRouter.get("/", userController.getAllUsers);
userRouter.get("/:id", userController.getUserById);
userRouter.post("/register", upload.single("profilePicture"), userController.usersRegister);
userRouter.post("/login", userController.usersLogin);
userRouter.put("/:id", requireAuth, requireSelf, upload.single("profilePicture"), userController.updateUser);
userRouter.delete("/:id", requireAuth, requireSelf, userController.deleteUser);

export default userRouter;
