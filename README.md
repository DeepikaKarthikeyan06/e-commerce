# GlowCart - Premium Skincare E-commerce Platform (MERN Stack)

GlowCart is a full-featured, responsive, and visually stunning e-commerce platform built specifically for premium skincare brands. Leveraging a MERN stack, it offers a catalog with custom filters, product recommendations based on skin concerns, shopping cart, wishlist, checkout flow with demo payment models, order history timelines, and a robust administrative panel.

---

## 🌟 Features

### 1. User Experience & Core E-Commerce
* **JWT Authentication**: Secure user registration, login, and token-based protected routes.
* **Skincare Catalog**: Direct filtering by categories (Cleansers, Moisturizers, Serums, Toners, etc.), target skin concerns (Sensitive, Dry, Oily, Combination), price boundaries, and sort rankings.
* **Product Details**: Accordion summaries outlining descriptors, dermatologist-tested ingredients, step-by-step application usage guides, and customer reviews.
* **Customer Reviews**: Dynamic star scoring and real-time review submissions for logged-in shoppers.
* **Shopping Cart**: Real-time pricing calculations displaying item total (price × quantity), subtotal, 8% GST/tax, delivery charges (Free for orders over $50), and grand totals synced with MongoDB.
* **Wishlist**: Save favorite items, remove them, or migrate them directly to the shopping cart.
* **Checkout & Order Success**: Fill in contact details and shipping addresses, choose between Cash on Delivery or Demo Online Payment, and view confirmation details alongside estimated arrival dates.
* **Purchase History**: Chronological timeline tracking of previous orders and shipping statuses.

### 2. Administrative Controls
* **Revenue Dashboard**: Track aggregate platform revenue, total orders placed, product count, and user accounts.
* **Product Management**: Dialog forms to Create, Edit, or Delete skincare products (including ingredients lists, price adjustments, and stock levels).
* **Order Management**: Dropdown status updates (Pending → Processing → Shipped → Delivered → Cancelled). COD orders are automatically marked as paid upon delivery completion.
* **User Accounts List**: Overview of all registered accounts.

---

## 🛠️ Technology Stack

* **Frontend**: React.js, Vite, Tailwind CSS v4, Context API, Axios, Lucide React (Icons).
* **Backend**: Node.js, Express.js.
* **Database**: MongoDB, Mongoose.
* **Authentication**: JSON Web Tokens (JWT), bcryptjs (password hashing).

---

## 🚀 Setup & Startup Instructions

### Prerequisites
1. **Node.js** installed locally (v16+ recommended).
2. **MongoDB** installed and running on your local machine at port `27017` (or configured via environment variables).

### Installation Steps

1. **Extract/Navigate to Project Folder**:
   ```bash
   cd D:/e-commerce
   ```

2. **Bootstrap Dependencies**:
   Both frontend and backend packages are managed from the root directory. Run the following command from the root to install dependencies:
   ```bash
   npm run dev
   ```
   *(Note: The above root command uses `concurrently` to run both client and server dev environments simultaneously. If dependencies are not yet bootstrapped, you can install them individually or run:)*
   ```bash
   npm install && npm run install-all
   ```
   *To trigger manual installs:*
   ```bash
   # Install backend dependencies
   cd backend && npm install
   
   # Install frontend dependencies
   cd ../frontend && npm install
   ```

3. **Configure Environment Variables**:
   A `.env` file has been pre-configured for the backend. If your MongoDB port or URI differs, edit `backend/.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/glowcart
   JWT_SECRET=glowcart_skincare_jwt_secret_key_2026_abc123
   NODE_ENV=development
   ```

4. **Run the Application**:
   From the root folder (`D:/e-commerce`), run:
   ```bash
   npm run dev
   ```
   This spins up:
   * **Express API Server** on `http://localhost:5000`
   * **Vite React Dev Server** on `http://localhost:5173`

---

## 🔑 Test Credentials (Pre-seeded Accounts)

Upon database connection, the backend automatically seeds **10 core skincare products** and **2 test accounts** if your database is empty. You can log in immediately using:

### 1. Standard Customer Account
* **Email**: `jane@gmail.com`
* **Password**: `password123`
* *Role: Standard customer (can add items to cart/wishlist, place orders, review products).*

### 2. Administrator Account
* **Email**: `admin@glowcart.com`
* **Password**: `adminpassword`
* *Role: Administrator (accesses the admin panel to view platform metrics, manage products, users, and modify order statuses).*

---

## 📁 Folder Structure

```
D:\e-commerce/
├── package.json                # Root concurrently configurations
├── README.md                   # Setup guide
├── backend/                    # Express API & Mongoose models
│   ├── config/db.js            # Mongoose DB connection
│   ├── controllers/            # Route controllers
│   ├── models/                 # Database Schemas
│   ├── middleware/             # Protected route & Admin filters
│   ├── routes/                 # Express Router mappings
│   ├── utils/seedProducts.js   # Automated Seeding scripts
│   ├── server.js               # Express entry
│   └── .env                    # Config environment variables
└── frontend/                   # React SPA
    ├── index.html              # Entry HTML & SEO Meta
    ├── src/
    │   ├── main.jsx            # React mounting
    │   ├── App.jsx             # React routing configurations
    │   ├── index.css           # Global Tailwind CSS v4 directives
    │   ├── components/         # Reusable widgets (Navbar, Footer, ProductCard)
    │   ├── context/            # Auth, Cart, and Wishlist Global States
    │   └── pages/              # View pages (Home, Products, Details, Cart, Checkout, Admin)
    └── vite.config.js          # Vite configuration with Tailwind v4 plugin
```
