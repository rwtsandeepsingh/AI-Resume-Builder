import jwt from "jsonwebtoken";
import tokenBlacklist from "../models/tokenBlacklist.model.js";

export const authUser = async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }

  const isTokenBlacklisted = await tokenBlacklist.findOne({ token });
  if (isTokenBlacklisted) {
    return res.status(401).json({
      message: "Invalid token",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("error in authUser middleware", err.message);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

export default authUser;
