const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// public - get all products
router.get('/', async (req,res) => {
  const products = await Product.find();
  res.json(products);
});

// admin - add product
router.post('/', auth, admin, async (req,res) => {
  const { name, price, description, stock, image } = req.body;
  const p = new Product({ name, price, description, stock, image });
  await p.save();
  res.json(p);
});

// admin - edit
router.put('/:id', auth, admin, async (req,res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, {new:true});
  res.json(p);
});

// admin - delete
router.delete('/:id', auth, admin, async (req,res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;
