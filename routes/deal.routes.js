const express = require('express');
const { createDeal, getDeals, getDealById } = require('../controllers/deal.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/', auth(['client']), createDeal);

router.get('/', auth(['client', 'manager']), getDeals);
router.get('/:id', auth(['client', 'manager']), getDealById);

module.exports = router;