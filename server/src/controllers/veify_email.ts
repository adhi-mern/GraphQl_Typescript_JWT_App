import crypto, { createSecretKey } from 'crypto';
import dotenv from 'dotenv';
import { Request, Response } from "express";
dotenv.config();

import User from '../models/User';

const verifyEmail = async (req: Request, res: Response) => {
  try {
    const special = req.params.token;
    if (!special || Array.isArray(special)) {
      return res.status(400).send("Invalid token");
    }
    const hashedToken = crypto
      .createHash("sha256")
      .update(special)
      .digest("hex");

    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).send("Invalid or expired token");
    } 

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();


    res.send("Email verified successfully. You can now log in.");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
}

export default verifyEmail;