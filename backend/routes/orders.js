const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');

// checkout - create order from cart
router.post('/checkout', auth, async (req,res) => {
  try {
    const user = await User.findById(req.user._id).populate('cart.product');
    if (!user || user.cart.length === 0) return res.status(400).json({ msg: 'Cart empty' });

    let total = 0;
    const items = [];

    for (const c of user.cart) {
      const prod = c.product;
      if (prod.stock < c.qty) return res.status(400).json({ msg: `Not enough stock for ${prod.name}` });
      items.push({ product: prod._id, qty: c.qty, priceAtPurchase: prod.price });
      total += prod.price * c.qty;
      // reduce stock
      prod.stock -= c.qty;
      await prod.save();
    }

    const order = new Order({ user: user._id, items, total });
    await order.save();

    // clear cart
    user.cart = [];
    await user.save();

    res.json({ msg: 'Order placed', order });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// user orders
router.get('/my', auth, async (req,res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product');
  res.json(orders);
});

module.exports = router;
