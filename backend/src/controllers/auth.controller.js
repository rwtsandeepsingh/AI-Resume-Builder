import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import tokenBlacklist from "../models/tokenBlacklist.model.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "all fields are required " });
    }

    const userExists = await User.findOne({
      $or: [{ username }, { email }],
    });

    if (userExists) {
      return res.status().json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = await User.create({ username, email, password: hash });

    const token = jwt.sign(
      {
        id: newUser._id,
        username: newUser.name,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" },
    );

    res.cookie("token", token);

    return res.status(201).json({
      success: true,
      message: "New user created successfully",
      newUser: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/***
 * @name loginUser
 * @description login a user, expects email and password in the request body
 * @access Public
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.name,
      },
      process.env.JWT_SECRET_KEY,
      { expiresIn: "1d" },
    );
    res.cookie("token", token);
    return res.status(200).json({
      success: true,
      message: "user logged in successfully..",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Error in loginUser controller", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/***
 * @name logout
 * @description logout a user,
 * @access Public
 */
export const logout = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (token) {
      await tokenBlacklist.create({ token });
    }

    res.clearCookie("token");
    return res.status(200).json({
      message: "User logged out successfully",
    });
  } catch (error) {
    console.log("Error in logoutUser controller", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/***
 * @name getme
 * @description gets the details of the current user
 * @access Public
 */

export const getme = async (req, res) => {
  try {
    const id = req.user.id;
    const user = await User.findById(id);
    return res.status(500).json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.log("Error in getme controller", error.message);
    return res.status(500).json({ message: "Internal server error" });
    ß;
  }
};
