const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
  {
    amountPaise: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },
    method: {
      type: String,
      enum: ['cash', 'bank_transfer', 'upi', 'card', 'other'],
      required: true,
    },
    reference: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    paidAt: {
      type: Date,
      default: Date.now,
    },
    recordedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

const invoiceSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CustomerOrder',
      required: true,
      unique: true,
    },
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },
    amountDuePaise: {
      type: Number,
      required: true,
      min: 1,
      validate: Number.isInteger,
    },
    currency: {
      type: String,
      enum: ['INR'],
      default: 'INR',
    },
    dueAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['unpaid', 'partially_paid', 'paid'],
      default: 'unpaid',
      required: true,
    },
    payments: {
      type: [paymentSchema],
      default: [],
    },
  },
  { timestamps: true, optimisticConcurrency: true }
);

invoiceSchema.index({ customer: 1, createdAt: -1 });

module.exports = mongoose.models.Invoice || mongoose.model('Invoice', invoiceSchema);
