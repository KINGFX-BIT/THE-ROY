import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide product name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide product description']
  },
  price: {
    type: Number,
    required: [true, 'Please provide product price'],
    min: 0
  },
  discountPrice: {
    type: Number,
    min: 0,
    default: 0
  },
  brand: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Brand',
    required: [true, 'Please provide brand']
  },
  category: {
    type: String,
    required: [true, 'Please provide category'],
    enum: ['Casual Wear', 'Formal Wear', 'Sportswear', 'Ethnic Wear', 'Streetwear']
  },
  subCategory: {
    type: String,
    required: [true, 'Please provide sub-category'],
    enum: ['Shirts', 'T-Shirts', 'Jeans', 'Trousers', 'Shorts', 'Jackets', 'Hoodies', 'Sweaters', 'Suits', 'Blazers', 'Kurtas', 'Track Suits', 'Joggers']
  },
  sizes: [{
    size: {
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'XXXL'],
      required: true
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    }
  }],
  colors: [{
    type: String,
    required: true
  }],
  images: [{
    url: {
      type: String,
      required: true
    },
    public_id: {
      type: String
    }
  }],
  material: {
    type: String
  },
  tags: [{
    type: String
  }],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  numReviews: {
    type: Number,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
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
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  isFeatured: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Calculate total stock
productSchema.virtual('totalStock').get(function() {
  return this.sizes.reduce((acc, size) => acc + size.stock, 0);
});

const Product = mongoose.model('Product', productSchema);

export default Product;
