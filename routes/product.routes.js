const express = require('express');
const { createProduct, getProducts, getProductById, updateProduct, deleteProduct } = require('../controllers/product.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

// CRUD 
router.post('/', auth(['manager']), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.put('/:id', auth(['manager']), updateProduct);
router.delete('/:id', auth(['manager']), deleteProduct);

module.exports = router;