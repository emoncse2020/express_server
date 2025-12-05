import { Request, Response, Router } from "express";
import { pool } from "../../config/db";
import { userController } from "./user.controller";
import logger from "../../middleware/logger";
import auth from "../../middleware/auth";

const router = Router();

router.post("/", userController.createUser);

router.get("/", logger, auth(), userController.getUsers);

router.get("/:id", userController.getAUser);

router.put("/:id", userController.updateAUser);

router.delete("/:id", userController.deleteAUser);

export const userRoutes = router;
