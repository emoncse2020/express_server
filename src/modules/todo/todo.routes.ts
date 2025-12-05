import { Router } from "express";
import { todoController } from "./todo.controller";

const router = Router();

router.post("/", todoController.createTodo);

router.get("/", todoController.getTodo);

router.get("/:id", todoController.getATodo);

router.put("/:id", todoController.updateATodo);

router.delete("/:id", todoController.deleteATodo);

export const todoRoutes = router;
