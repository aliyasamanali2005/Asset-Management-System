import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../user/user.model";

export const register = async (req: Request, res: Response) => {
  console.log("REGISTER CONTROLLER HIT");

  try {
    const { name, email, password, role } = req.body;

    console.log("BODY RECEIVED:", req.body);

    const existingUser = await User.findOne({ email });

    console.log("EXISTING USER CHECK COMPLETED");

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("PASSWORD HASHED");

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    console.log("USER CREATED:", user);

    const userObject = user.toObject();
    const { password: _, ...userWithoutPassword } = userObject;

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: userWithoutPassword,
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// LOGIN CONTROLLER
export const login = async (req: Request, res: Response) => {
  console.log("LOGIN CONTROLLER HIT");

  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const userObject = user.toObject();
const { password: _, ...userWithoutPassword } = userObject;

// Generate JWT token
const token = jwt.sign(
  {
    id: user._id,
    email: user.email,
    role: user.role,
  },
  process.env.JWT_SECRET as string,
  {
    expiresIn: "7d",
  }
);

return res.status(200).json({
  success: true,
  message: "Login successful",
  token,
  data: userWithoutPassword,
});

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};