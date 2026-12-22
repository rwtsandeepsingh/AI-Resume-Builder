import { Router } from "express";
import {
  getme,
  loginUser,
  logout,
  registerUser,
} from "../controllers/auth.controller.js";
import authUser from "../middlewares/auth.middleware.js";
import User from "../models/user.model.js";
const authRouter = Router();
/** ≈
 * @register POST /api/auth/register
 * @description Register a new user
 * @access Public
 */
authRouter.post("/register", registerUser);

/**
 * @route POST /api/auth/login
 * @description login user with email and password,
 * @access Public
 */

authRouter.post("/login", loginUser);

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access Public
 */
authRouter.get("/logout", logout);
export default authRouter;

/**
 * @route GET /api/auth/me
 * @description get the current logged in user details
 * @access Private
 */

authRouter.get("/get-me", authUser, getme);
