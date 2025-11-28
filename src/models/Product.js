import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a product title'],
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a product description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a product price'],
  },
  comparePrice: {
    type: Number,
  },
  images: [{
    url: String,
    alt: String,
  }],
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    index: true,
  },
  collection: {
    type: String,
    index: true,
  },
  variants: [{
    name: String, // e.g., "Size", "Color"
    options: [String], // e.g., ["S", "M", "L"]
  }],
  tags: [String],
  rating: {
    type: Number,
    default: 0,
  },
  numReviews: {
    type: Number,
    default: 0,
  },
  inventory: {
    type: Number,
    default: 0,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
