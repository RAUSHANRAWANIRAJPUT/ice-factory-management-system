const mongoose = require('mongoose');

const ORDER_STATUSES = [
  'Placed',
  'Confirmed',
  'Processing',
  'Ready',
  'Dispatched',
  'Delivered',
  'Cancelled',
];

const trackingEventSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ORDER_STATUSES,
      required: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

const customerOrderSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    product: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'Quantity must be a whole number.',
      },
    },
    deliveryAddress: {
      type: String,
      required: true,
      trim: true,
      maxlength: 500,
    },
    requestedDeliveryAt: {
      type: Date,
    },
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: 'Placed',
      required: true,
    },
    trackingEvents: {
      type: [trackingEventSchema],
      default: [],
    },
  },
  { timestamps: true }
);

customerOrderSchema.index({ customer: 1, createdAt: -1 });

module.exports = {
  ORDER_STATUSES,
  CustomerOrder:
    mongoose.models.CustomerOrder || mongoose.model('CustomerOrder', customerOrderSchema),
};
