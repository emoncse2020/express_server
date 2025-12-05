import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  //   console.log(req.body);
  const { name, email, password, age, phone } = req.body;

  try {
    const result = await userServices.createUser(
      name,
      email,
      password,
      age,
      phone
    );
    // console.log(result);
    res.status(201).json({
      success: true,
      message: "Data Inserted Successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
  res.status(201).json({
    success: true,
    message: "api is working",
  });
};

const getUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUsers();

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

const getAUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await userServices.getAUser(id as string);
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

const updateAUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  const { name, email, phone } = req.body;
  try {
    const result = await userServices.updateAUser(
      name,
      email,
      phone,
      id as string
    );
    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: result.rows[0],
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

const deleteAUser = async (req: Request, res: Response) => {
  const id = req.params.id;
  try {
    const result = await userServices.deleteAUser(id as string);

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
      details: err,
    });
  }
};

export const userController = {
  createUser,
  getUsers,
  getAUser,
  updateAUser,
  deleteAUser,
};
