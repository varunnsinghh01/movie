const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUser, updateUser, getWatchlist, addToWatchlist, removeFromWatchlist } = require('../controllers/userController');

router.get('/:id', getUser);
router.put('/:id', auth, updateUser);
router.get('/:id/watchlist', auth, getWatchlist);
router.post('/:id/watchlist', auth, addToWatchlist);
router.delete('/:id/watchlist/:movieId', auth, removeFromWatchlist);

module.exports = router;
