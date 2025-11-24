const express = require('express');
const { loginUser, registerUser, getUserProfile } = require('../controllers/userController');
const { jwtMiddleware } = require('../utils/jwt');

const router = express.Router();

// Register user
router.post('/signup', registerUser);

// Login user
router.post('/login', loginUser);

// Get user profile (protected)
router.get('/profile', jwtMiddleware, getUserProfile);

module.exports = router;
