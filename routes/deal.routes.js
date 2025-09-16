const express = require('express');
const { createDeal, getDeals, getDealById } = require('../controllers/deal.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Deals
 *   description: Endpoints for managing deals (orders)
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     DealItem:
 *       type: object
 *       required:
 *         - product
 *         - quantity
 *       properties:
 *         product:
 *           type: string
 *           description: Product ID
 *           example: 650f1f5b4c9d4c001f0f8c23
 *         quantity:
 *           type: integer
 *           description: Number of products
 *           example: 25
 *     Deal:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           description: Deal ID
 *         user:
 *           type: string
 *           description: ID of the user who created the deal
 *         products:
 *           type: array
 *           items:
 *             type: object
 *             properties:
 *               product:
 *                 type: string
 *               quantity:
 *                 type: integer
 *               unitPrice:
 *                 type: number
 *               discount:
 *                 type: number
 *               finalPrice:
 *                 type: number
 *         totalPrice:
 *           type: number
 *         discountTotal:
 *           type: number
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/deals:
 *   post:
 *     summary: Create a new deal
 *     description: Creates a new deal (order) for the authenticated client.
 *     tags: [Deals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/DealItem'
 *             example:
 *               items:
 *                 - product: "650f1f5b4c9d4c001f0f8c23"
 *                   quantity: 15
 *                 - product: "650f1f5b4c9d4c001f0f8c24"
 *                   quantity: 5
 *     responses:
 *       201:
 *         description: Deal created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Deal'
 *       400:
 *         description: No items provided or invalid data
 *       404:
 *         description: One of the products was not found
 *       500:
 *         description: Internal server error
 */
router.post('/', auth(['client']), createDeal);

/**
 * @swagger
 * /api/deals:
 *   get:
 *     summary: Get all deals
 *     description: Returns all deals. Managers see all deals, clients see only their own deals.
 *     tags: [Deals]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: A list of deals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Deal'
 *       500:
 *         description: Internal server error
 */
router.get('/', auth(['client', 'manager']), getDeals);

/**
 * @swagger
 * /api/deals/{id}:
 *   get:
 *     summary: Get a deal by ID
 *     description: Returns a specific deal by its ID. Clients can only view their own deals.
 *     tags: [Deals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Deal ID
 *     responses:
 *       200:
 *         description: Deal found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Deal'
 *       403:
 *         description: Access denied
 *       404:
 *         description: Deal not found
 *       500:
 *         description: Internal server error
 */
router.get('/:id', auth(['client', 'manager']), getDealById);

module.exports = router;
