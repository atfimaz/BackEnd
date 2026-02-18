const jwt = require("jsonwebtoken");
let User = require("../models/user");
require("dotenv").config();
let brycpt = require("bcrypt");

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ sucess: false, error: "User Not Found" });
    }

    const isMatch = await brycpt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ sucess: false, error: "Wrong Password" });
    }

    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_KEY,
      { expiresIn: "5d" },
    );

    return res.status(200).json({
      sucess: true,
      token,
      user: { _id: user._id, name: user.name, role: user.role },
    });
  } catch (error) {
    return res.status(500).json({ sucess: false, error: error.message });
  }
};

const verify = (req, res) => {
  return res.status(200).json({ sucess: true, user: req.user });
};

module.exports = { login, verify };
