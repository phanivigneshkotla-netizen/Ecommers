import asyncHandler from 'express-async-handler';
import UserActivity from '../models/UserActivity.js';
import Product from '../models/Product.js';

// @desc    Get personalized recommendations for user
// @route   GET /api/recommendations/:userId
// @access  Private
const getRecommendations = asyncHandler(async (req, res) => {
  const userId = req.params.userId;

  const activity = await UserActivity.findOne({ user: userId }).populate('viewedProducts.product').populate('purchasedProducts.product');

  if (!activity || (activity.viewedProducts.length === 0 && activity.purchasedProducts.length === 0)) {
    // If no activity, return top rated products generically
    const topProducts = await Product.find({}).sort({ rating: -1 }).limit(10);
    return res.json(topProducts);
  }

  // Content-based filtering logic: Collect categories from viewed and purchased items
  let categories = new Set();
  
  // Guard against null products in case of deleted items
  activity.viewedProducts.forEach(vp => {
      if (vp.product && vp.product.category) categories.add(vp.product.category);
  });
  
  activity.purchasedProducts.forEach(pp => {
      if (pp.product && pp.product.category) categories.add(pp.product.category);
  });

  const categoryArray = Array.from(categories);

  // Get products from these categories that the user hasn't bought
  const purchasedIds = activity.purchasedProducts.map(p => p.product ? p.product._id.toString() : null).filter(Boolean);

  let recommendations = await Product.find({
    category: { $in: categoryArray },
    _id: { $nin: purchasedIds }
  }).sort({ rating: -1 }).limit(10);

  // If very few recommendations, supplement with generic highly rated items
  if (recommendations.length < 5) {
      const supplemental = await Product.find({
          _id: { $nin: [...purchasedIds, ...recommendations.map(r => r._id)] }
      }).sort({ rating: -1 }).limit(10 - recommendations.length);
      
      recommendations = [...recommendations, ...supplemental];
  }

  res.json(recommendations);
});

export { getRecommendations };
