import "dotenv/config";
import jwt from "jsonwebtoken";
import sampleUser from "../models/user.js";
import bcrypt from "bcrypt";

export const regcontroller = async (req, res) => {
  try {
    const { name, role = "student", email, password, dob, gender = "" } = req.body || {};

    if (!email) {
      return res.status(400).json({ status: false, message: "Missing required field: email" });
    }
    if (!password) {
      return res.status(400).json({ status: false, message: "Missing required field: password" });
    }
    if (!name) {
      return res.status(400).json({ status: false, message: "Missing required field: name" });
    }

    if (typeof email !== "string" || typeof password !== "string" || typeof name !== "string") {
      return res.status(400).json({ status: false, message: "Invalid input: expected text values" });
    }
    if (password.length < 7) {
      return res.status(400).json({ status: false, message: "Password must be at least 7 characters long" });
    }
    if (!["student", "admin"].includes(role)) {
      return res.status(400).json({ status: false, message: "Invalid role: must be student or admin" });
    }
    if (gender && !["male", "female", "other"].includes(gender)) {
      return res.status(400).json({ status: false, message: "Invalid gender value" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const alreadyuser = await sampleUser.findOne({ email: normalizedEmail });
    if (alreadyuser) {
      return res.status(409).json({ status: false, message: "User already registered" });
    }

    const hashedpass = await bcrypt.hash(password, 10);
    const userPayload = {
      name: name.trim(),
      email: normalizedEmail,
      password: hashedpass,
      role,
      gender,
    };
    if (dob) userPayload.dob = dob;

    const user = await sampleUser.create(userPayload);

    return res.status(201).json({
      status: true,
      message: "User created successfully.",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Error in regcontroller:", error.message);
    return res.status(500).json({ status: false, message: "Registration failed", error: error.message });
  }
};

export const logincontroller = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ status: false, message: "Missing required fields: email and password" });
    }
    if (typeof email !== "string" || typeof password !== "string") {
      return res.status(400).json({ status: false, message: "Invalid input: expected text values" });
    }
    if (!process.env.JWTSECRET) {
      return res.status(500).json({ status: false, message: "Server configuration error: JWTSECRET missing" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const user = await sampleUser.findOne({ email: normalizedEmail });
    if (!user) {
      return res.status(404).json({ status: false, message: "User not found in database" });
    }

    const isvalidpassword = await bcrypt.compare(password, user.password);
    if (!isvalidpassword) {
      return res.status(401).json({ status: false, message: "Invalid password" });
    }

    const payload = {
      name: user.name,
      email: user.email,
      id: user._id,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.JWTSECRET, { expiresIn: "15m" });

    return res.status(200).json({
      status: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Error in logincontroller:", error.message);
    return res.status(500).json({ status: false, message: "Login failed", error: error.message });
  }
};
