const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getMovies, getMovieById, createMovie } = require('../controllers/movieController');

router.get('/', getMovies); // supports pagination & filtering via query
router.get('/:id', getMovieById);
router.post('/', auth, createMovie); // admin only (check isAdmin inside)
module.exports = router;
