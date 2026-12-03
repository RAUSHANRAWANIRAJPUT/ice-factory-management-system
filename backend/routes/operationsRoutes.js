const express = require('express');
const { createInvoice, recordPayment, updateOrderStatus } = require('../controllers/operationsController');

const router = express.Router();

router.patch('/orders/:orderId/status', updateOrderStatus);
router.post('/orders/:orderId/invoice', createInvoice);
router.post('/invoices/:invoiceId/payments', recordPayment);

module.exports = router;
