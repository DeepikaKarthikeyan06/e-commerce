const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  addProduct,
  editProduct,
  deleteProduct,
  getAllOrders,
  updateOrderStatus,
  getAllUsers,
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

// Secure all admin routes
router.use(protect);
router.use(admin);

router.get('/stats', getDashboardStats);
router.get('/orders', getAllOrders);
router.get('/users', getAllUsers);

router.post('/products', addProduct);
router.route('/products/:id')
  .put(editProduct)
  .delete(deleteProduct);

router.put('/orders/:id/status', updateOrderStatus);

module.exports = router;
