const User = require('../models/User');
const Watchlist = require('../models/Watchlist');
const Movie = require('../models/Movie');

exports.getUser = async (req,res,next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if(!user) return res.status(404).json({ msg:'User not found' });
    // find reviews by user
    const Review = require('../models/Review');
    const reviews = await Review.find({ user: user._id }).populate('movie','title posterUrl');
    res.json({ user, reviews });
  } catch(err){ next(err); }
};

exports.updateUser = async (req,res,next) => {
  try {
    if(req.user.id !== req.params.id) return res.status(403).json({ msg:'Unauthorized' });
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, updates, { new:true }).select('-password');
    res.json(user);
  } catch(err){ next(err); }
};

exports.getWatchlist = async (req,res,next) => {
  try {
    const w = await Watchlist.find({ user: req.params.id }).populate('movie');
    res.json(w.map(it => it.movie));
  } catch(err){ next(err); }
};

exports.addToWatchlist = async (req,res,next) => {
  try {
    if(req.user.id !== req.params.id) return res.status(403).json({ msg:'Unauthorized' });
    const { movieId } = req.body;
    const movie = await Movie.findById(movieId);
    if(!movie) return res.status(404).json({ msg:'Movie not found' });
    const item = new Watchlist({ user: req.params.id, movie: movieId });
    await item.save();
    res.status(201).json({ msg:'Added' });
  } catch(err){
    if(err.code === 11000) return res.status(400).json({ msg:'Already in watchlist' });
    next(err);
  }
};

exports.removeFromWatchlist = async (req,res,next) => {
  try {
    if(req.user.id !== req.params.id) return res.status(403).json({ msg:'Unauthorized' });
    await Watchlist.findOneAndDelete({ user: req.params.id, movie: req.params.movieId });
    res.json({ msg:'Removed' });
  } catch(err){ next(err); }
};
