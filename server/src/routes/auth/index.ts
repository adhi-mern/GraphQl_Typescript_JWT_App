import express, { Router } from 'express';
import bcrypt from 'bcrypt';
import crypto, { createSecretKey } from 'crypto';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

import User from '../../models/User';
import sendVerificationEmail from '../../utils/sendEmail';
import jwtAuth from '../../utils/jwtAuth';

//controllers
import me from '../../controllers/me';
import refresh from '../../controllers/refresh';
import signup from '../../controllers/signup';
import verifyEmail from '../../controllers/veify_email';
import login from '../../controllers/login';

const app = express();
app.use(express.json());

const router= express.Router();


router.post("/signup", signup);

router.get("/verify-email/:token", verifyEmail);

router.post("/login", login);

router.get("/me", jwtAuth,me);

router.post("/refresh", refresh);

export default router;