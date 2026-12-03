const mongoose = require('mongoose');
const CustomerOrder = require('../models/CustomerOrder').CustomerOrder;
const { ORDER_STATUSES } = require('../models/CustomerOrder');
const Invoice = require('../models/Invoice');

function serializeInvoice(invoice) {
  const payments = Array.isArray(invoice.payments) ? invoice.payments : [];
  const paidPaise = payments.reduce((total, payment) => total + payment.amountPaise, 0);
  return {
    id: invoice._id.toString(),
    invoiceNumber: invoice.invoiceNumber,
    orderId: invoice.order.toString(),
    amountDuePaise: invoice.amountDuePaise,
    paidPaise,
    balanceDuePaise: Math.max(invoice.amountDuePaise - paidPaise, 0),
    currency: invoice.currency,
    dueAt: invoice.dueAt || null,
    status: invoice.status,
    payments,
  };
}

function parsePaise(value) {
  const amount = typeof value === 'string' || typeof value === 'number' ? String(value).trim() : '';
  if (!/^\d+(?:\.\d{1,2})?$/.test(amount)) return null;

  const [whole, fraction = ''] = amount.split('.');
  const paise = Number(whole) * 100 + Number((fraction + '00').slice(0, 2));
  return Number.isSafeInteger(paise) && paise > 0 ? paise : null;
}

async function updateOrderStatus(req, res, next) {
  const { status, note = '' } = req.body || {};
  if (!mongoose.isValidObjectId(req.params.orderId)) {
    return res.status(400).json({ message: 'Invalid order identifier.' });
  }
  if (!ORDER_STATUSES.includes(status)) {
    return res.status(400).json({ message: 'Select a valid order status.' });
  }
  if (typeof note !== 'string' || note.trim().length > 300) {
    return res.status(400).json({ message: 'Tracking note must be 300 characters or fewer.' });
  }

  try {
    const order = await CustomerOrder.findById(req.params.orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    if (order.status === 'Delivered' || order.status === 'Cancelled') {
      return res.status(409).json({ message: 'A completed or cancelled order cannot be changed.' });
    }

    order.status = status;
    order.trackingEvents.push({
      status,
      note: note.trim(),
      changedBy: req.user._id,
    });
    await order.save();
    return res.json({ message: 'Order status updated.', order });
  } catch (error) {
    return next(error);
  }
}

async function createInvoice(req, res, next) {
  const { amountDue, dueAt } = req.body || {};
  const amountDuePaise = parsePaise(amountDue);

  if (!mongoose.isValidObjectId(req.params.orderId)) {
    return res.status(400).json({ message: 'Invalid order identifier.' });
  }
  if (amountDuePaise === null) {
    return res.status(400).json({ message: 'Invoice amount must be a positive amount with up to two decimal places.' });
  }

  let parsedDueAt;
  if (dueAt !== undefined) {
    parsedDueAt = new Date(dueAt);
    if (Number.isNaN(parsedDueAt.getTime())) {
      return res.status(400).json({ message: 'Enter a valid invoice due date.' });
    }
  }

  try {
    const order = await CustomerOrder.findById(req.params.orderId).select('_id customer');
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const invoice = new Invoice({
      customer: order.customer,
      order: order._id,
      amountDuePaise,
      dueAt: parsedDueAt,
    });
    invoice.invoiceNumber = `INV-${invoice._id.toString().toUpperCase()}`;
    await invoice.save();
    return res.status(201).json({ message: 'Invoice created.', invoice: serializeInvoice(invoice) });
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ message: 'An invoice already exists for this order.' });
    }
    return next(error);
  }
}

async function recordPayment(req, res, next) {
  const { amount, method, reference = '' } = req.body || {};
  const amountPaise = parsePaise(amount);
  const allowedMethods = ['cash', 'bank_transfer', 'upi', 'card', 'other'];

  if (!mongoose.isValidObjectId(req.params.invoiceId)) {
    return res.status(400).json({ message: 'Invalid invoice identifier.' });
  }
  if (amountPaise === null) {
    return res.status(400).json({ message: 'Payment amount must be positive with up to two decimal places.' });
  }
  if (!allowedMethods.includes(method)) {
    return res.status(400).json({ message: 'Select a valid payment method.' });
  }
  if (typeof reference !== 'string' || reference.trim().length > 120) {
    return res.status(400).json({ message: 'Payment reference must be 120 characters or fewer.' });
  }

  try {
    const invoice = await Invoice.findById(req.params.invoiceId);
    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found.' });
    }

    const existingPayments = Array.isArray(invoice.payments) ? invoice.payments : [];
    const paidPaise = existingPayments.reduce((total, payment) => total + payment.amountPaise, 0);
    if (amountPaise > invoice.amountDuePaise - paidPaise) {
      return res.status(400).json({ message: 'Payment exceeds the invoice balance.' });
    }

    invoice.payments.push({
      amountPaise,
      method,
      reference: reference.trim(),
      recordedBy: req.user._id,
    });
    const newPaidPaise = paidPaise + amountPaise;
    invoice.status = newPaidPaise === invoice.amountDuePaise ? 'paid' : 'partially_paid';
    await invoice.save();
    return res.json({ message: 'Payment recorded.', invoice: serializeInvoice(invoice) });
  } catch (error) {
    return next(error);
  }
}

module.exports = { createInvoice, recordPayment, updateOrderStatus };
