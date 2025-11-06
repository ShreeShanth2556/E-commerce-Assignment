const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  description: { type: String, default: '' },
  stock: { type: Number, default: 0 },
  image: { type: String, default: '' } // store image URL
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
