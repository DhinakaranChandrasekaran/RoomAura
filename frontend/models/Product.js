const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  category: {
    type: String,
    required: true,
    enum: ['bedroom', 'living-room', 'kitchen', 'bathroom', 'office', 'dining-room']
  },
  images: [{
    url: String,
    alt: String
  }],
  specifications: {
    material: String,
    color: String,
    style: String,
    warranty: String
  },
  roomSizeRequirements: {
    minLength: { type: Number, required: true },
    maxLength: { type: Number, required: true },
    minWidth: { type: Number, required: true },
    maxWidth: { type: Number, required: true },
    minHeight: { type: Number, default: 8 },
    maxHeight: { type: Number, default: 12 }
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  deliveryPincodes: {
    type: [String],
    default: [] // empty means deliver anywhere
  },
  tags: [String],
  featured: {
    type: Boolean,
    default: false
  },
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  numReviews: {
    type: Number,
    default: 0
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  reviews: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Review'
  }],
  status: {
    type: String,
    enum: ['active', 'inactive', 'discontinued'],
    default: 'active'
  }
}, {
  timestamps: true
});

// 🔁 Auto-update `isAvailable` based on `stock`
productSchema.pre('save', function (next) {
  this.isAvailable = this.stock > 0;
  next();
});

// 🔍 Full-text search index
productSchema.index({ name: 'text', description: 'text', tags: 'text' });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
