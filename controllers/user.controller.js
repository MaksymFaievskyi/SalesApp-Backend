const User = require('../models/user.model');

/**
 * Отримати профіль поточного користувача
 */
exports.getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-passwordHash');
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Оновити свій профіль
 */
exports.updateProfile = async (req, res) => {
    try {
        const updates = req.body;
        delete updates.role;

        const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).select('-passwordHash');
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Отримати всіх користувачів (тільки менеджер)
 */
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-passwordHash');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

/**
 * Отримати користувача за ID (тільки менеджер)
 */
exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-passwordHash');
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};