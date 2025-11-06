// backend/seed.js
require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');
const bcrypt = require('bcryptjs');

(async ()=>{
  await connectDB(process.env.MONGO_URI);
  // create admin
  const adminEmail = 'admin@example.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const hashed = await bcrypt.hash('adminpass', 10);
    admin = new User({ name:'Admin', email: adminEmail, password: hashed, role: 'admin' });
    await admin.save();
    console.log('Admin created: admin@example.com / adminpass');
  } else console.log('Admin exists');

  // sample products
  const count = await Product.count();
  if (count === 0) {
    await Product.create([
      { name:'Minimal Lamp', price:499.00, description:'Soft glow desk lamp', stock:12, image:'https://via.placeholder.com/400x300?text=Lamp' },
      { name:'Notebook', price:199.00, description:'A5 hardcover notebook', stock:50, image:'https://via.placeholder.com/400x300?text=Notebook' },
      { name:'Blue Mug', price:249.00, description:'Ceramic mug', stock:20, image:'https://via.placeholder.com/400x300?text=Mug' }
    ]);
    console.log('Sample products created');
  } else console.log('Products already present');
  process.exit(0);
})();
