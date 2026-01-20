const express = require('express');
const router = express.Router();
const { searchStocks, getStockQuote, getStockNews, addToWatchlist, removeFromWatchlist, getWatchlist, getMarketNews, getTopStocks } = require('../controllers/stockController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/search', searchStocks);
router.get('/top-stocks', getTopStocks);
router.get('/market-news', getMarketNews);
router.get('/:symbol/quote', getStockQuote);
router.get('/:symbol/news', getStockNews);

// Protected Routes
router.use(authMiddleware);
router.get('/watchlist', getWatchlist);
router.post('/watchlist', addToWatchlist);
router.delete('/watchlist/:symbol', removeFromWatchlist);

module.exports = router;
