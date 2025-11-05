import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User  from "../models/user.model.js";
import { encryptData, decryptData } from "../utils/crypto.js";

export const register = async (req, res) => {
  try {
    const { name, email, password, role,phone } = req.body;
    const existing = await User.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role,phone });
    res.status(201).json({ message: "User registered successfully", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "2h",
    });

    res.json({ message: "Login successful", token,name: user.name,email: user.email,phone:user.phone });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getUserId = async (req, res) => {
  try {
     const { id } = req.params;
    const user = await User.findOne({ where: { id } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "User Get successful",name: user.name,email: user.email,phone:user.phone,id:user.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }


};

export const internalGetUser = async (req, res) => {
  try {
    const { payload } = req.body;
    const decrypted = decryptData(payload);
    const { userId } = decrypted;

    const user = await User.findByPk(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const encrypted = encryptData({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    });

    res.status(200).json({ encrypted });
  } catch (err) {
    console.error("internalGetUser error:", err.message);
    res.status(500).json({ error: err.message });
  }
};
