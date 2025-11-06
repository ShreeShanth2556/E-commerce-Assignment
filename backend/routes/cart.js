const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const User = require('../models/User');

// add to cart (or change qty)
router.post('/add', auth, async (req, res) => {
  const { productId, qty } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ msg: 'Product not found' });
  const user = req.user;
  const existing = user.cart.find(c => c.product.toString() === productId);
  if (existing) {
    existing.qty = qty || existing.qty + 1;
  } else {
    user.cart.push({ product: productId, qty: qty || 1 });
  }
  await user.save();
  await user.populate('cart.product');
  res.json(user.cart);
});

// remove item
router.post('/remove', auth, async (req,res) => {
  const { productId } = req.body;
  const user = req.user;
  user.cart = user.cart.filter(c => c.product.toString() !== productId);
  await user.save();
  await user.populate('cart.product');
  res.json(user.cart);
});

// get cart
router.get('/', auth, async (req,res) => {
  const user = await require('../models/User').findById(req.user._id).populate('cart.product');
  res.json(user.cart);
});

module.exports = router;
