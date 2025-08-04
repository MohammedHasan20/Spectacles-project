import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
    default: 1
  },
  price: {
    type: Number,
    required: true
  },
  customizations: {
    prescription: {
      leftEye: {
        sphere: Number,
        cylinder: Number,
        axis: Number
      },
      rightEye: {
        sphere: Number,
        cylinder: Number,
        axis: Number
      }
    },
    lensType: {
      type: String,
      enum: ['Single Vision', 'Bifocal', 'Progressive', 'Computer'],
      default: 'Single Vision'
    },
    coating: {
      type: String,
      enum: ['None', 'Anti-Glare', 'Blue Light', 'Photochromic'],
      default: 'None'
    }
  }
}, {
  timestamps: true
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  items: [cartItemSchema],
  totalAmount: {
    type: Number,
    default: 0
  },
  coupon: {
    code: String,
    discount: Number,
    discountType: {
      type: String,
      enum: ['percentage', 'fixed']
    }
  },
  shippingAddress: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  }
}, {
  timestamps: true
});

// Calculate total amount before saving
cartSchema.pre('save', function(next) {
  this.totalAmount = this.items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);

  // Apply coupon discount if available
  if (this.coupon && this.coupon.discount) {
    if (this.coupon.discountType === 'percentage') {
      this.totalAmount = this.totalAmount * (1 - this.coupon.discount / 100);
    } else {
      this.totalAmount = Math.max(0, this.totalAmount - this.coupon.discount);
    }
  }

  next();
});

export default mongoose.model('Cart', cartSchema);