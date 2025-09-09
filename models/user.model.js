const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    phone: { type: String, required: true },
    contactPerson: { type: String, required: true },
    address: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: {
        type: String,
        enum: ['client', 'manager'],
        default: 'client'
    },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
