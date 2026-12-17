import { requireAuth, requireOwner, actAsSelf } from "../middleware/auth.js";
import express from "express";
import saveLaterController from "../Controller/saveLater.controller.js";

const saveLaterRouter = express.Router();

saveLaterRouter.get("/", saveLaterController.getAllSavedLater);
saveLaterRouter.get("/count-users/", saveLaterController.getSavedLaterCountPerUser);
saveLaterRouter.get("/users/:id", saveLaterController.getSavedLaterPerUser);
saveLaterRouter.post("/create", requireAuth, actAsSelf("user_id"), saveLaterController.createSavedLater);
saveLaterRouter.delete("/delete", requireAuth, actAsSelf("userId"), saveLaterController.deleteSavedLaterById);
saveLaterRouter.delete("/:id", requireAuth, requireOwner("save_later"), saveLaterController.deleteSavedLater);
export default saveLaterRouter;
