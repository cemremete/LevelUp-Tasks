const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const { validate } = require('../middleware/validation');
const { authLimiter } = require('../middleware/rateLimiter');

// Apply rate limiting to auth endpoints
router.post('/register', authLimiter, validate('register'), authController.register);
router.post('/login', authLimiter, validate('login'), authController.login);
router.post('/logout', authenticateToken, authController.logout);
router.get('/me', authenticateToken, authController.getMe);
router.put('/profile', authenticateToken, validate('updateProfile'), authController.updateProfile);

module.exports = router;
