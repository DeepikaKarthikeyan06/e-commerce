const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Add or update product review
// @route   POST /api/reviews/:productId
// @access  Private
const createProductReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { productId } = req.params;

    if (!rating || !comment) {
      return res.status(400).json({ success: false, message: 'Please add rating and comment' });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Check if user already reviewed this product
    let review = await Review.findOne({ product: productId, user: req.user._id });

    if (review) {
      // Update existing review
      review.rating = Number(rating);
      review.comment = comment;
      await review.save();
    } else {
      // Create new review
      review = new Review({
        product: productId,
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
      });
      await review.save();
    }

    // Recalculate product rating and number of reviews
    const reviews = await Review.find({ product: productId });
    const numReviews = reviews.length;
    const avgRating = reviews.reduce((acc, item) => item.rating + acc, 0) / numReviews;

    product.numReviews = numReviews;
    product.rating = Number(avgRating.toFixed(1)); // 1 decimal place
    await product.save();

    res.status(201).json({ success: true, message: 'Review added/updated successfully', review });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createProductReview,
};
