const mongoose = require('mongoose');
const CustomerOrder = require('../models/CustomerOrder').CustomerOrder;
const Invoice = require('../models/Invoice');
const User = require('../models/User');

function publicProfile(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    phone: user.phone || '',
    company: user.company || '',
    address: user.address || '',
    role: user.role,
  };
}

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
    payments: payments.map((payment) => ({
      amountPaise: payment.amountPaise,
      method: payment.method,
      reference: payment.reference,
      paidAt: payment.paidAt,
    })),
    createdAt: invoice.createdAt,
  };
}

async function getOverview(req, res, next) {
  try {
    const [activeOrders, completedOrders, invoices] = await Promise.all([
      CustomerOrder.countDocuments({
        customer: req.user._id,
        status: { $nin: ['Delivered', 'Cancelled'] },
      }),
      CustomerOrder.countDocuments({ customer: req.user._id, status: 'Delivered' }),
      Invoice.find({ customer: req.user._id }).select('amountDuePaise payments status').lean(),
    ]);

    const balanceDuePaise = invoices.reduce((total, invoice) => {
      const payments = Array.isArray(invoice.payments) ? invoice.payments : [];
      const paid = payments.reduce((sum, payment) => sum + payment.amountPaise, 0);
      return total + Math.max(invoice.amountDuePaise - paid, 0);
    }, 0);

    return res.json({
      overview: {
        activeOrders,
        completedOrders,
        unpaidInvoices: invoices.filter((invoice) => invoice.status !== 'paid').length,
        balanceDuePaise,
        currency: 'INR',
      },
    });
  } catch (error) {
    return next(error);
  }
}

function getProfile(req, res) {
  return res.json({ user: publicProfile(req.user) });
}

async function listOrders(req, res, next) {
  try {
    const orders = await CustomerOrder.find({ customer: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ orders });
  } catch (error) {
    return next(error);
  }
}

async function createOrder(req, res, next) {
  const body = req.body || {};
  const product = typeof body.product === 'string' ? body.product.trim() : '';
  const deliveryAddress =
    typeof body.deliveryAddress === 'string' ? body.deliveryAddress.trim() : '';
  const quantity = Number(body.quantity);

  if (!product || product.length > 100) {
    return res.status(400).json({ message: 'Product description is required and must be 100 characters or fewer.' });
  }
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000000) {
    return res.status(400).json({ message: 'Quantity must be a whole number between 1 and 1,000,000.' });
  }
  if (!deliveryAddress || deliveryAddress.length > 500) {
    return res.status(400).json({ message: 'A delivery address is required and must be 500 characters or fewer.' });
  }

  let requestedDeliveryAt;
  if (body.requestedDeliveryAt) {
    requestedDeliveryAt = new Date(body.requestedDeliveryAt);
    if (Number.isNaN(requestedDeliveryAt.getTime())) {
      return res.status(400).json({ message: 'Enter a valid requested delivery date.' });
    }
  }

  try {
    const order = new CustomerOrder({
      customer: req.user._id,
      product,
      quantity,
      deliveryAddress,
      requestedDeliveryAt,
    });
    order.orderNumber = `ORD-${order._id.toString().toUpperCase()}`;
    order.trackingEvents.push({
      status: 'Placed',
      note: 'Order submitted by customer.',
      changedBy: req.user._id,
    });
    await order.save();
    return res.status(201).json({ message: 'Order placed successfully.', order });
  } catch (error) {
    return next(error);
  }
}

async function getOrder(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.orderId)) {
    return res.status(400).json({ message: 'Invalid order identifier.' });
  }

  try {
    const order = await CustomerOrder.findOne({
      _id: req.params.orderId,
      customer: req.user._id,
    }).lean();
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    return res.json({ order });
  } catch (error) {
    return next(error);
  }
}

async function listInvoices(req, res, next) {
  try {
    const invoices = await Invoice.find({ customer: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    return res.json({ invoices: invoices.map(serializeInvoice) });
  } catch (error) {
    return next(error);
  }
}

async function updateProfile(req, res, next) {
  const body = req.body || {};
  const updates = {};
  const limits = { name: 100, phone: 32, company: 120, address: 500 };

  for (const [field, maxLength] of Object.entries(limits)) {
    if (body[field] === undefined) continue;
    if (typeof body[field] !== 'string') {
      return res.status(400).json({ message: `${field} must be a string.` });
    }
    const value = body[field].trim();
    if (value.length > maxLength || (field === 'name' && !value)) {
      return res.status(400).json({ message: `Enter a valid ${field}.` });
    }
    updates[field] = value;
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'Provide at least one profile field to update.' });
  }

  try {
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    }).select('_id name email phone company address role');
    return res.json({ message: 'Profile updated successfully.', user: publicProfile(user) });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createOrder,
  getOrder,
  getProfile,
  getOverview,
  listInvoices,
  listOrders,
  updateProfile,
};
