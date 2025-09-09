const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    products: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
            quantity: { type: Number, required: true },
            unitPrice: { type: Number, required: true },
            discount: { type: Number, default: 0 },
            finalPrice: { type: Number, required: true },
        }
    ],
    totalPrice: { type: Number, required: true },
    discountTotal: { type: Number, default: 0 },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);