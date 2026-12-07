import mongoose from "mongoose";

const purchaseItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product",
    default: null,
  },

  name: {
    type: String,
    required: true,
    trim: true,
  },

  quantity: {
    type: Number,
    required: true,
    min: 1,
  },

  purchasePrice: {
    type: Number,
    required: true,
    min: 0,
  },

  taxRate: {
    type: Number,
    default: 0,
    min: 0,
  },

  taxAmount: {
    type: Number,
    default: 0,
    min: 0,
  },

  total: {
    type: Number,
    required: true,
    min: 0,
  },
});

const purchaseSchema = new mongoose.Schema(
  {
    purchaseNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    supplierInvoiceNumber: {
      type: String,
      trim: true,
    },

    date: {
      type: Date,
      default: Date.now,
    },

    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Party",
      default: null,
    },

    supplierName: {
      type: String,
      default: "Direct Supplier",
      trim: true,
    },

    items: {
      type: [purchaseItemSchema],
      default: [],
    },

    subTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    totalTax: {
      type: Number,
      default: 0,
      min: 0,
    },

    grandTotal: {
      type: Number,
      required: true,
      min: 0,
    },

    amountPaid: {
      type: Number,
      default: 0,
      min: 0,
    },

    balanceDue: {
      type: Number,
      default: 0,
      min: 0,
    },

    paymentStatus: {
      type: String,
      enum: ["paid", "partial", "unpaid"],
      default: "unpaid",
    },

    status: {
      type: String,
      enum: ["received", "pending", "cancelled"],
      default: "received",
    },

    billImage: {
      type: String,
    },

    billFile: {
      name: String,
      mimeType: String,
      dataUrl: String,
    },

    extractedText: {
      type: String,
    },

    productsCreated: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],

    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Automatically calculate balance and payment status
purchaseSchema.pre("save", function () {
  this.balanceDue = Math.max(
    0,
    this.grandTotal - this.amountPaid
  );

  if (this.amountPaid <= 0) {
    this.paymentStatus = "unpaid";
  } else if (this.amountPaid >= this.grandTotal) {
    this.paymentStatus = "paid";
  } else {
    this.paymentStatus = "partial";
  }
});

const Purchase =
  mongoose.models.Purchase ||
  mongoose.model("Purchase", purchaseSchema);

export default Purchase;
