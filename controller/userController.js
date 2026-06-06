
const User = require('../models/User');


exports.signupUser = async (req, res) => {
  try {
      console.log("Received body:", req.body); 
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(403).json({ message: "Email already registered!" });
    }

    const user = await User.create({ name, email, password });
    res.status(201).json({ message: "User registered successfully!", user });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
