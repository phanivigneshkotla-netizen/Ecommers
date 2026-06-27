import express from 'express';
import { getRecommendations } from '../controllers/recommendationController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// The user must be logged in to get personalized recommendations via this route
router.route('/:userId').get(protect, getRecommendations);

export default router;
