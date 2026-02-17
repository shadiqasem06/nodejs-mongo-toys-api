const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const router = express.Router();

const UserModel = require("../models/userModel");
const { validateRegister, validateLogin } = require("../validations/userValidation");

// POST /users  (register)
router.post("/", async (req, res) => {
  try {
    const valid = validateRegister(req.body);
    if (valid.error) {
      return res.status(400).json({ msg: valid.error.details[0].message });
    }

    const { name, email, password } = req.body;

    const userExists = await UserModel.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const newUser = await UserModel.create({ name, email, password: hash, role: "USER" });

    res.status(201).json({
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

// POST /users/login
router.post("/login", async (req, res) => {
  try {
    const valid = validateLogin(req.body);
    if (valid.error) {
      return res.status(400).json({ msg: valid.error.details[0].message });
    }

    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });
    if (!user) return res.status(401).json({ msg: "Email or password wrong" });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ msg: "Email or password wrong" });

    const token = jwt.sign(
      { _id: "216147785" },
      process.env.JWT_SECRET || "123",
      { expiresIn: "2h" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err: err.message });
  }
});

module.exports = router;
