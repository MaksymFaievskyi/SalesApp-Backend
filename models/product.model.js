const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    wholesalePrice: { type: Number, required: true },
    retailPrice: { type: Number, required: true },
    description: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);