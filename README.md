# Simple E-Commerce Website (Node.js + MongoDB)

## Project info

This repository contains a full-stack e-commerce web app built with **Node.js + Express** (backend) and **HTML/CSS/JS** (frontend).  
Users can browse products, manage their cart, and place orders. Admins can log in to manage product listings and stock.  

The project uses **MongoDB** (Compass or Atlas) for persistence.

---

## Table of contents
- Project layout
- Requirements
- Quick start (development)
- Frontend (detailed)
- Backend (detailed)
- MongoDB setup (Compass)
- Environment variables
- Troubleshooting
- Future enhancements
- Author

---

## Project layout

```
e-commerce-app/
├── backend/
│   ├── server.js
│   ├── models/
│   │   ├── userModel.js
│   │   ├── productModel.js
│   │   └── orderModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   └── orderRoutes.js
│   └── controllers/
│       ├── authController.js
│       ├── productController.js
│       └── orderController.js
├── frontend/
│   ├── index.html
│   ├── cart.html
│   ├── login.html
│   ├── signup.html
│   ├── admin.html
│   └── assets/
│       ├── styles.css
│       └── script.js
├── .env
├── package.json
└── README.md
```

---

## Requirements

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB (local using MongoDB Compass or hosted via MongoDB Atlas)

If you manage Node versions with `nvm`, ensure you pick a recent LTS release:

```bash
nvm install --lts
nvm use --lts
```

---

## Quick start (development)

Install frontend dependencies and start the server.

```bash
# from repo root
npm install
npm start
```

The backend will start at:  
[http://localhost:5000](http://localhost:5000)

---

## Frontend (detailed)

The frontend is static (HTML, CSS, JS) and connects to backend APIs.  
Pages include: Home (products), Cart, Login/Signup, and Admin Dashboard.

You can open the app directly via:

```bash
frontend/index.html
```

Or run a local dev server:

```bash
npx live-server frontend
```

---

## Backend (detailed)

The backend handles authentication, product management, and order creation.

### Main endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | /api/auth/signup | Register a new user |
| POST | /api/auth/login | User/Admin login |
| GET | /api/products | Fetch all products |
| POST | /api/products | Add product (Admin only) |
| PUT | /api/products/:id | Edit product |
| DELETE | /api/products/:id | Delete product |
| POST | /api/orders | Place an order |

---

## MongoDB setup (Compass)

### Step 1. Install & open MongoDB Compass
Download from [mongodb.com/try/download/compass](https://www.mongodb.com/try/download/compass)

### Step 2. Connect to local database
Use this connection string:

```
mongodb://localhost:27017
```

Click **Connect**.

### Step 3. Create a new database
Database name: `ecommerceDB`  
Collection name: `products`

### Step 4. Insert sample data

```json
{
  "name": "Wireless Mouse",
  "price": 799,
  "description": "Compact wireless mouse with USB receiver",
  "stock": 15
}
```

---

## Environment variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerceDB
JWT_SECRET=yourSecretKey
```

| Variable | Description | Example |
|-----------|-------------|----------|
| PORT | Server port | 5000 |
| MONGO_URI | MongoDB connection string | mongodb://localhost:27017/ecommerceDB |
| JWT_SECRET | JWT token secret key | yourSecretKey |

---

## Troubleshooting

**Server not starting?**  
Check if MongoDB is running or if the connection URI in `.env` is correct.

**Cannot connect to MongoDB?**  
Open MongoDB Compass and ensure your local server is connected to `mongodb://localhost:27017`.

**Frontend not showing data?**  
Verify that the backend is running at `http://localhost:5000` and that CORS is enabled.

---

## Future enhancements

- Integrate payment gateway (Stripe / Razorpay)  
- Add product search and filters  
- Implement order tracking dashboard  
- Create user profile page  

---

✅ *This project demonstrates a clean, beginner-friendly implementation of a functional e-commerce platform using the Node.js + MongoDB stack.*
