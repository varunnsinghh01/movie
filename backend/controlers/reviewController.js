const Review = require('../models/Review');
const Movie = require('../models/Movie');

exports.getReviews = async (req,res,next) => {
  try {
    const reviews = await Review.find({ movie: req.params.id }).populate('user','username profilePicture').sort({ createdAt:-1 });
    res.json(reviews);
  } catch(err){ next(err); }
};

exports.postReview = async (req,res,next) => {
  try {
    const userId = req.user.id;
    const movieId = req.params.id;
    const { rating, text } = req.body;
    if(!rating || rating <1 || rating>5) return res.status(400).json({ msg:'Rating 1-5 required' });

    // prevent multiple reviews by same user? (optionally allow edit)
    let review = await Review.findOne({ user: userId, movie: movieId });
    if(review) {
      // update
      review.rating = rating; review.text = text; await review.save();
    } else {
      review = new Review({ user: userId, movie: movieId, rating, text });
      await review.save();
    }

    // recompute average
    const agg = await Review.aggregate([
      { $match: { movie: movieId } },
      { $group: { _id: '$movie', avg: { $avg: '$rating' }, count: { $sum: 1 } } }
    ]);

    const movie = await Movie.findById(movieId);
    if(agg.length) {
      movie.averageRating = Number(agg[0].avg.toFixed(2));
      movie.reviewCount = agg[0].count;
    } else {
      movie.averageRating = rating;
      movie.reviewCount = 1;
    }
    await movie.save();
    res.json(review);
  } catch(err){ next(err); }
};
