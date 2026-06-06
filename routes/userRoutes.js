
const express = require('express');
const router = express.Router();

const userController = require('../controller/userController');

router.post('/signup', userController.signupUser);
router.get('/users', userController.getUsers);

module.exports = router;
