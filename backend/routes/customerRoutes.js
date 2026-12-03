const express = require('express');
const {
  createOrder,
  getOrder,
  getOverview,
  getProfile,
  listInvoices,
  listOrders,
  updateProfile,
} = require('../controllers/customerController');

const router = express.Router();

router.get('/overview', getOverview);
router.get('/profile', getProfile);
router.patch('/profile', updateProfile);
router.get('/orders', listOrders);
router.post('/orders', createOrder);
router.get('/orders/:orderId/tracking', getOrder);
router.get('/orders/:orderId', getOrder);
router.get('/invoices', listInvoices);

module.exports = router;
