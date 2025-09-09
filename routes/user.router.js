const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');

/**
 * Профіль поточного користувача
 * GET /api/users/profile
 */
router.get('/profile', auth(), userController.getProfile);

/**
 * Оновлення профілю поточного користувача
 * PUT /api/users/profile
 */
router.put('/profile', auth(), userController.updateProfile);

/**
 * Отримати всіх користувачів (тільки менеджер)
 * GET /api/users
 */
router.get('/', auth(['manager']), userController.getAllUsers);

/**
 * Отримати користувача за ID (тільки менеджер)
 * GET /api/users/:id
 */
router.get('/:id', auth(['manager']), userController.getUserById);

module.exports = router;