import { Request, Response } from "express";
import { pool } from "../../config/db";
import { todoServices } from "./todo.services";

const createTodo = async (req: Request, res: Response) => {
  const { user_id, title, description } = req.body;
  //   console.log(user_id, title);

  try {
    const result = await todoServices.createTodo(user_id, title, description);
    res.status(201).json({
      success: false,
      message: "Data Inserted Successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

const getTodo = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
     SELECT * FROM todos 
      `);

    if (result.rows.length === 0) {
      res.status(404).json({});
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const getATodo = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `
     SELECT * FROM todos Where id = $1
      `,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const updateATodo = async (req: Request, res: Response) => {
  const { title, description } = req.body;
  try {
    const result = await pool.query(
      `
     UPDATE todos SET title = $1, description = $2 Where id = $3 RETURNING *
      `,
      [title, description, req.params.id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "Todos updated successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const deleteATodo = async (req: Request, res: Response) => {
  try {
    const result = await pool.query(
      `
    DELETE FROM todos WHERE id = $1 RETURNING *
      `,
      [req.params.id]
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: null,
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
export const todoController = {
  createTodo,
  getTodo,
  getATodo,
  updateATodo,
  deleteATodo,
};
