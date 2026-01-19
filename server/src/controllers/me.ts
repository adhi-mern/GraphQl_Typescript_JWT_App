import { Request, Response } from "express";
import User from "../models/User";

const me = async (req: Request, res: Response) => {
  const userData = (req as any).user;

  const user = await User.findById(userData.id).select("-password -refreshToken");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

export default me;
