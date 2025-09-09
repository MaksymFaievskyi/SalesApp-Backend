const Deal = require('../models/deal.model');
const Product = require('../models/product.model');

exports.createDeal = async (req, res) => {
    try {
        const { items } = req.body;
        if (!items || !items.length) return res.status(400).json({ message: 'No items provided' });

        let totalPrice = 0;
        let discountTotal = 0;
        const products = [];

        for (const item of items) {
            const product = await Product.findById(item.product);
            if (!product) return res.status(404).json({ message: `Product ${item.product} not found` });

            const unitPrice = item.quantity >= 20 ? product.wholesalePrice : product.retailPrice;

            const lineTotal = unitPrice * item.quantity;
            let discountPercent = 0;

            if (item.quantity >= 50) discountPercent = 15;
            else if (item.quantity >= 10) discountPercent = 5;

            if (lineTotal > 50000) discountPercent = Math.max(discountPercent, 10);
            else if (lineTotal > 10000) discountPercent = Math.max(discountPercent, 2);

            const discount = (lineTotal * discountPercent) / 100;
            const finalPrice = lineTotal - discount;

            totalPrice += finalPrice;
            discountTotal += discount;

            products.push({
                product: product._id,
                quantity: item.quantity,
                unitPrice,
                discount,
                finalPrice,
            });
        }

        const deal = await Deal.create({
            user: req.user.id,
            products,
            totalPrice,
            discountTotal,
        });

        res.status(201).json(deal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getDeals = async (req, res) => {
    try {
        let deals;
        if (req.user.role === 'manager') {
            deals = await Deal.find().populate('user').populate('products.product');
        } else {
            deals = await Deal.find({ user: req.user.id }).populate('products.product');
        }

        res.json(deals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getDealById = async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id).populate('products.product');
        if (!deal) return res.status(404).json({ message: 'Deal not found' });

        if (req.user.role !== 'manager' && deal.user.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Access denied' });
        }

        res.json(deal);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};