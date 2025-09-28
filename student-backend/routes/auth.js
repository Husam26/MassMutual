import express from "express";
import Student from "../models/Student.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

// Signup (plain password) — FOR TESTING ONLY
router.post("/signup", async (req, res) => {
  try {
    const { rollno, name, password, email } = req.body;

    const existing = await Student.findOne({ rollno });
    if (existing) return res.status(400).json({ message: "Roll Number already exists" });

    // NOTE: storing plain password (only for local testing)
    const student = new Student({ rollno, name, password, email });
    await student.save();

    res.status(201).json({ message: "Signup successful (plain password saved)" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login (plain compare) — FOR TESTING ONLY
router.post("/login", async (req, res) => {
  try {
    const { rollno, password } = req.body;

    const student = await Student.findOne({ rollno });
    if (!student) return res.status(400).json({ message: "Invalid Roll Number or Password" });

    // Plain-text comparison (temporary)
    const isMatch = password === student.password;
    if (!isMatch) return res.status(400).json({ message: "Invalid Roll Number or Password" });

    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({ token, student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
