import express from "express";
import authRouter from "./routes/auth.route.js";
import cookieParser from "cookie-parser";

import cors from "cors";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // Match your exact frontend URL/port
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser());
/*use routers here*/
app.use("/api/auth", authRouter);
export default app;
