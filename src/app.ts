import express, { NextFunction, Request, Response } from "express";

import initDB, { pool } from "./config/db";
import { userRoutes } from "./modules/user/user.routes";
import { userServices } from "./modules/user/user.service";
import { todoRoutes } from "./modules/todo/todo.routes";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();

// middleware
app.use(express.json());

initDB();

// logger middleware

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.use("/users", userRoutes);

app.use("/todos", todoRoutes);

app.use("/auth", authRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
    path: req.path,
  });
});

export default app;
