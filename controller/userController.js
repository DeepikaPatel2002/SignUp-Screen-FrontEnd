
const User = require('../models/User');

exports.signupUser = (req, res) => {
  const { name, email, password } = req.body;

  console.log("incoming data",req.body);

  User.create({ name, email, password })
    .then(user => res.status(201).json({ message: "User registered successfully!", user }))
    .catch(err => res.status(500).json({ error: err.message }));
};

exports.getUsers = (req, res) => {
  User.findAll()
    .then(users => res.json(users))
    .catch(err => res.status(500).json({ error: err.message }));
};
