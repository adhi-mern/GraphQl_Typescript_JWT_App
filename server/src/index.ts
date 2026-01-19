import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true
  })
);

//  MongoDB connection 
const MONGO_URI = process.env.MONGO_URI as string;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => {
    console.error("Mongo error:", err);
    process.exit(1);
  });

// Routes
import authRoutes from "./routes/auth/index";
app.use("/auth", authRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000 🔥");
});

//Production
//npm run build
// tsc
/*server/
├── dist/
│   └── index.js ✅
*/ 
//npm start
