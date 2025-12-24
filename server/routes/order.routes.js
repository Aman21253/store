const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Create Order
router.post('/', async (req, res) => {
    try {
        console.log('Incoming order data:', JSON.stringify(req.body, null, 2));
        const { user, items, totalAmount, paymentMethod, shippingAddress, paymentStatus, razorpayOrderId, razorpayPaymentId } = req.body;

        // Basic validation
        if (!user || !items || items.length === 0 || totalAmount === undefined || totalAmount === null || !shippingAddress) {
            console.error('Validation failed: missing required fields', {
                hasUser: !!user,
                itemsLength: items?.length,
                totalAmount,
                hasAddress: !!shippingAddress
            });
            return res.status(400).json({
                message: 'Missing required order fields',
                details: {
                    user: !user ? 'User is missing' : null,
                    items: (!items || items.length === 0) ? 'Items are missing' : null,
                    totalAmount: (totalAmount === undefined || totalAmount === null) ? 'Total amount is missing' : null,
                    shippingAddress: !shippingAddress ? 'Shipping address is missing' : null
                }
            });
        }

        const newOrder = new Order({
            user,
            items,
            totalAmount,
            paymentMethod,
            shippingAddress,
            paymentStatus,
            razorpayOrderId,
            razorpayPaymentId
        });

        const savedOrder = await newOrder.save();
        console.log('Order saved successfully:', savedOrder._id);
        res.status(201).json(savedOrder);
    } catch (error) {
        console.error('DATABASE ERROR on Order Creation:', error);
        console.error('Detailed Error:', JSON.stringify(error, null, 2));
        res.status(500).json({ message: 'Server error during order placement', error: error.message });
    }
});

// Get All Orders (Admin)
router.get('/', async (req, res) => {
    console.log('GET /api/orders hit');
    try {
        const orders = await Order.find()
            .populate('user', 'username email')
            .populate('items.product', 'name price image')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get User Orders
router.get('/user/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ user: req.params.userId }).populate('items.product');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Update Order Status (Admin)
router.patch('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
