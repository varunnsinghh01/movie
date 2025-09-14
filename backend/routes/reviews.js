const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getReviews, postReview } = require('../controllers/reviewController');

router.get('/:id/reviews', getReviews);
router.post('/:id/reviews', auth, postReview);

module.exports = router;
