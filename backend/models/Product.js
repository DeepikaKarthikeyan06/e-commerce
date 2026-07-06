const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add product name'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'Please add product brand'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please add product category'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please add product description'],
    },
    ingredients: {
      type: [String],
      required: [true, 'Please add product ingredients'],
    },
    skinType: {
      type: [String],
      required: [true, 'Please specify skin types (e.g., Oily, Dry, Sensitive, All)'],
    },
    price: {
      type: Number,
      required: [true, 'Please add product price'],
      min: [0, 'Price must be greater than or equal to 0'],
    },
    rating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      required: [true, 'Please add product stock count'],
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    images: {
      type: [String],
      required: [true, 'Please add product images'],
    },
    usage: {
      type: String,
      required: [true, 'Please add usage instructions'],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Product', productSchema);
