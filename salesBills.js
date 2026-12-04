import mongoose from 'mongoose';

const { Schema, model, models } = mongoose;

// Sales Bill Item Schema
const SalesBillItemSchema = new Schema(
  {
    item: {
      type: Schema.Types.ObjectId,
      ref: 'Item',
      required: true
    },

    quantity: {
      type: Number,
      required: true,
      min: [0.01, 'Quantity must be greater than 0']
    },

    price: {
      type: Number,
      required: true,
      min: [0, 'Price cannot be negative']
    },

    gst: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },

    total: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: false }
);

// Sales Bill Schema
const SalesBillSchema = new Schema(
  {
    billNo: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    billType: {
      type: String,
      enum: ['gst', 'normal'],
      default: 'gst',
      required: true
    },

    date: {
      type: Date,
      default: Date.now
    },

    customer: {
      type: Schema.Types.ObjectId,
      ref: 'Party',
      default: null
    },

    items: {
      type: [SalesBillItemSchema],
      required: true,
      validate: {
        validator: function (items) {
          return items.length > 0;
        },
        message: 'At least one item is required'
      }
    },

    subtotal: {
      type: Number,
      required: true,
      min: 0
    },

    discount: {
      type: Number,
      default: 0,
      min: 0
    },

    gstTotal: {
      type: Number,
      default: 0,
      min: 0
    },

    grandTotal: {
      type: Number,
      required: true,
      min: 0
    },

    paidAmount: {
      type: Number,
      default: 0,
      min: 0
    },

    paymentMode: {
      type: String,
      enum: ['cash', 'card', 'upi', 'credit'],
      default: 'cash'
    },

    paymentStatus: {
      type: String,
      enum: ['paid', 'pending', 'partial'],
      default: 'pending'
    }
  },
  {
    timestamps: true
  }
);

// Model
const SalesBill =
  models.SalesBill ||
  model('SalesBill', SalesBillSchema);

export default SalesBill;
