import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a product name'],
    trim: true,
    maxlength: [100, 'Product name cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: 0
  },
  originalPrice: {
    type: Number,
    min: 0
  },
  discount: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: ['eyeglasses', 'sunglasses', 'contact-lenses', 'accessories']
  },
  frameType: {
    type: String,
    required: [true, 'Please add frame type'],
    enum: ['Full Rim', 'Half Rim', 'Rimless', 'Clip-on']
  },
  frameShape: {
    type: String,
    required: [true, 'Please add frame shape'],
    enum: ['Square', 'Rectangle', 'Round', 'Cat Eye', 'Aviator', 'Wayfarer', 'Oval', 'Heart']
  },
  brand: {
    type: String,
    required: [true, 'Please add a brand'],
    trim: true
  },
  material: {
    frame: String,
    lens: String
  },
  size: {
    type: String,
    enum: ['Narrow', 'Medium', 'Wide'],
    default: 'Medium'
  },
  color: {
    frame: String,
    lens: String
  },
  gender: {
    type: String,
    enum: ['Men', 'Women', 'Unisex'],
    default: 'Unisex'
  },
  images: [{
    type: String,
    required: true
  }],
  thumbnail: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: [true, 'Please add stock quantity'],
    min: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  reviews: [reviewSchema],
  features: [String],
  specifications: {
    lensWidth: Number,
    bridgeWidth: Number,
    templeLength: Number,
    frameWidth: Number
  },
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  tags: [String],
  seo: {
    metaTitle: String,
    metaDescription: String,
    slug: {
      type: String,
      unique: true
    }
  }
}, {
  timestamps: true
});

// Create product slug from name
productSchema.pre('save', function(next) {
  if (this.isModified('name')) {
    this.seo.slug = this.name
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');
  }
  next();
});

// Calculate average rating
productSchema.methods.calculateAverageRating = function() {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.reviewCount = 0;
  } else {
    const totalRating = this.reviews.reduce((acc, review) => acc + review.rating, 0);
    this.rating = Math.round((totalRating / this.reviews.length) * 10) / 10;
    this.reviewCount = this.reviews.length;
  }
};

// Index for search
productSchema.index({
  name: 'text',
  description: 'text',
  brand: 'text',
  tags: 'text'
});

// Index for filtering
productSchema.index({ category: 1, frameType: 1, frameShape: 1, brand: 1, price: 1 });

export default mongoose.model('Product', productSchema);