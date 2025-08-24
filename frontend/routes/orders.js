const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Order = require('../models/Order');
console.log('Order type:', typeof Order);
const Product = require('../models/Product');
const User = require('../models/User');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const router = express.Router();

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    // Validate items and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product not found: ${item.product}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        roomSize: item.roomSize
      });
    }

    const tax = subtotal * 0.18; // 18% GST
    const shippingCost = subtotal > 10000 ? 0 : 500; // Free shipping above ₹10,000
    const total = subtotal + tax + shippingCost;

    const order = new Order({
      user: req.user.userId,
      items: orderItems,
      subtotal,
      tax,
      shippingCost,
      total,
      shippingAddress,
      paymentMethod
    });

    await order.save();

    // Update product stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get user orders
router.get('/my-orders', auth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('items.product', 'name images price')
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get order by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'name images price')
      .populate('user', 'name email');

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Check if user owns this order or is admin
    if (order.user._id.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, order });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Create payment intent (Stripe)
router.post('/create-payment-intent', auth, async (req, res) => {
  try {
    const { amount } = req.body;

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100, // Convert to paise
      currency: 'inr',
      automatic_payment_methods: {
        enabled: true,
      },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.error('Payment intent error:', error);
    res.status(500).json({ success: false, message: 'Payment error' });
  }
});

// Update payment status
router.put('/:id/payment', auth, async (req, res) => {
  try {
    const { paymentStatus, paymentDetails } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    order.paymentStatus = paymentStatus;
    order.paymentDetails = paymentDetails;

    if (paymentDetails?.id) {
      order.paymentIntentId = paymentDetails.id; // Store Stripe payment intent
    }

    if (paymentStatus === 'paid') {
      order.status = 'confirmed';
    }

    await order.save();

    res.json({ success: true, message: 'Payment status updated', order });
  } catch (error) {
    console.error('Update payment error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Refund order (only by user who placed it)
router.put('/:id/refund', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || !order.paymentIntentId) {
      return res.status(404).json({ success: false, message: 'Order or paymentIntent not found' });
    }

    // Only user who placed order OR admin can refund
    if (order.user.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const refund = await stripe.refunds.create({
      payment_intent: order.paymentIntentId
    });

    // Optional: update refund info in order
    order.status = 'refunded';
    order.refundedAt = new Date();
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Refund successful',
      refund
    });
  } catch (error) {
    console.error('Refund error:', error.message);
    res.status(500).json({ success: false, message: 'Refund failed', error: error.message });
  }
});


// Cancel order
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    if (order.user.toString() !== req.user.userId) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    if (order.status === 'shipped' || order.status === 'delivered') {
      return res.status(400).json({ success: false, message: 'Cannot cancel shipped/delivered order' });
    }

    order.status = 'cancelled';
    order.cancelledAt = new Date();
    await order.save();

    // Restore product stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity }
      });
    }

    res.json({ success: true, message: 'Order cancelled successfully' });
  } catch (error) {
    console.error('Cancel order error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get orders by status (Admin only)
router.get('/admin/status/:status', auth, adminAuth, async (req, res) => {
  try {
    const { status } = req.params;

    const orders = await Order.find({ status })
      .populate('user', 'name email')
      .populate('items.product', 'name images price')
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    console.error('Get orders by status error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Admin: Update order status
router.put('/admin/orders/:id', auth, adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    order.status = status;
    order.updatedAt = new Date(); // optional - Mongo will auto-set this too
    await order.save();

    res.json({
      success: true,
      message: 'Order status updated',
      order: {
        _id: order._id,
        status: order.status,
        updatedAt: order.updatedAt
      }
    });
  } catch (error) {
    console.error('Admin update status error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


module.exports = router;
