import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

const auth = () => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;
      // console.log({ authToken: token });

      if (!token) {
        return res.status(404).json({
          message: "You are not allowed",
        });
      }

      const decoded = jwt.verify(token, config.jwtSecret as string);

      console.log({ decoded });
      req.user = decoded as JwtPayload;
      next();
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message,
        details: err,
      });
    }
  };
};

export default auth;
