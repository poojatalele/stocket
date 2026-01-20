const axios = require('axios');
const User = require('../models/User');

// Helper to check for API keys
const hasTwelveDataKey = () => process.env.TWELVE_DATA_API_KEY && process.env.TWELVE_DATA_API_KEY !== 'your_api_key';
const hasNewsKey = () => process.env.NEWS_API_KEY && process.env.NEWS_API_KEY !== 'your_api_key';

exports.searchStocks = async (req, res) => {
    const { symbol } = req.query;
    if (!symbol) return res.status(400).json({ message: 'Symbol is required' });

    try {
        if (hasTwelveDataKey()) {
            const response = await axios.get(`https://api.twelvedata.com/symbol_search?symbol=${symbol}&apikey=${process.env.TWELVE_DATA_API_KEY}`);
            res.json(response.data);
        } else {
            // Mock response
            res.json({
                data: [
                    { symbol: 'AAPL', instrument_name: 'Apple Inc', exchange: 'NASDAQ', country: 'United States' },
                    { symbol: 'TSLA', instrument_name: 'Tesla Inc', exchange: 'NASDAQ', country: 'United States' },
                    { symbol: 'GOOGL', instrument_name: 'Alphabet Inc', exchange: 'NASDAQ', country: 'United States' }
                ].filter(s => s.symbol.includes(symbol.toUpperCase()))
            });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error searching stocks', error: error.message });
    }
};

exports.getStockQuote = async (req, res) => {
    const { symbol } = req.params;
    try {
        if (hasTwelveDataKey()) {
            const response = await axios.get(`https://api.twelvedata.com/quote?symbol=${symbol}&apikey=${process.env.TWELVE_DATA_API_KEY}`);
            res.json(response.data);
        } else {
            // Mock response
            res.json({
                symbol: symbol.toUpperCase(),
                name: "Mock Company",
                datetime: "2025-01-19",
                open: "150.00",
                high: "155.00",
                low: "148.00",
                close: "152.00",
                volume: "1000000",
                previous_close: "148.00",
                change: "4.00",
                percent_change: "2.70"
            });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stock quote', error: error.message });
    }
};

exports.getStockNews = async (req, res) => {
    const { symbol } = req.params;
    try {
        if (hasNewsKey()) {
            const response = await axios.get(`https://newsapi.org/v2/everything?q=${symbol}&apiKey=${process.env.NEWS_API_KEY}`);
            res.json(response.data);
        } else {
            // Mock response
            res.json({
                status: "ok",
                totalResults: 2,
                articles: [
                    {
                        source: { name: "TechCrunch" },
                        author: "Tech Reporter",
                        title: `${symbol} releases new product`,
                        description: "Lorem ipsum dolor sit amet...",
                        url: "https://techcrunch.com",
                        urlToImage: "https://via.placeholder.com/150",
                        publishedAt: "2025-01-18T10:00:00Z",
                        content: "Full content here..."
                    },
                    {
                        source: { name: "Bloomberg" },
                        author: "Finance Analyst",
                        title: `${symbol} stock rises`,
                        description: "Market analysis showing positive trends...",
                        url: "https://bloomberg.com",
                        urlToImage: "https://via.placeholder.com/150",
                        publishedAt: "2025-01-19T09:00:00Z",
                        content: "Full content here..."
                    }
                ]
            });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching news', error: error.message });
    }
};

exports.getMarketNews = async (req, res) => {
    try {
        if (hasNewsKey()) {
            const response = await axios.get(`https://newsapi.org/v2/top-headlines?category=business&language=en&apiKey=${process.env.NEWS_API_KEY}`);
            res.json(response.data);
        } else {
            res.json({
                status: "ok",
                articles: [
                    {
                        source: { name: "CNBC" },
                        title: "Market hits all-time high",
                        description: "The S&P 500 reached a new record today...",
                        url: "https://cnbc.com",
                        urlToImage: "https://via.placeholder.com/150",
                        publishedAt: new Date().toISOString()
                    },
                    {
                        source: { name: "Reuters" },
                        title: "Tech stocks rally",
                        description: "Technology sector leads the market gains...",
                        url: "https://reuters.com",
                        urlToImage: "https://via.placeholder.com/150",
                        publishedAt: new Date().toISOString()
                    }
                ]
            });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error fetching market news', error: error.message });
    }
};

exports.getTopStocks = async (req, res) => {
    // Mock list of popular stocks to populate the search page
    const topStocks = [
        { symbol: 'AAPL', instrument_name: 'Apple Inc', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'MSFT', instrument_name: 'Microsoft Corporation', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'GOOGL', instrument_name: 'Alphabet Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'AMZN', instrument_name: 'Amazon.com Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'TSLA', instrument_name: 'Tesla Inc', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'NVDA', instrument_name: 'NVIDIA Corporation', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'META', instrument_name: 'Meta Platforms Inc.', exchange: 'NASDAQ', country: 'United States' },
        { symbol: 'BRK.B', instrument_name: 'Berkshire Hathaway Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'TSM', instrument_name: 'Taiwan Semiconductor Manufacturing', exchange: 'NYSE', country: 'Taiwan' },
        { symbol: 'V', instrument_name: 'Visa Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'JNJ', instrument_name: 'Johnson & Johnson', exchange: 'NYSE', country: 'United States' },
        { symbol: 'WMT', instrument_name: 'Walmart Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'JPM', instrument_name: 'JPMorgan Chase & Co.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'MA', instrument_name: 'Mastercard Incorporated', exchange: 'NYSE', country: 'United States' },
        { symbol: 'PG', instrument_name: 'Procter & Gamble Co.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'UNH', instrument_name: 'UnitedHealth Group Incorporated', exchange: 'NYSE', country: 'United States' },
        { symbol: 'HD', instrument_name: 'Home Depot Inc.', exchange: 'NYSE', country: 'United States' },
        { symbol: 'BAC', instrument_name: 'Bank of America Corp', exchange: 'NYSE', country: 'United States' },
        { symbol: 'XOM', instrument_name: 'Exxon Mobil Corporation', exchange: 'NYSE', country: 'United States' },
        { symbol: 'KO', instrument_name: 'Coca-Cola Company', exchange: 'NYSE', country: 'United States' },
    ];

    res.json({ data: topStocks });
};

exports.addToWatchlist = async (req, res) => {
    const { symbol } = req.body;
    const userId = req.user.id; // From auth middleware

    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        if (user.watchlist.some(item => item.symbol === symbol)) {
            return res.status(400).json({ message: 'Stock already in watchlist' });
        }

        user.watchlist.push({ symbol });
        await user.save();

        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: 'Error adding to watchlist', error: error.message });
    }
};

exports.removeFromWatchlist = async (req, res) => {
    const { symbol } = req.params;
    const userId = req.user.id;

    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.watchlist = user.watchlist.filter(item => item.symbol !== symbol);
        await user.save();

        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: 'Error removing from watchlist', error: error.message });
    }
};

exports.getWatchlist = async (req, res) => {
    const userId = req.user.id;
    try {
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching watchlist', error: error.message });
    }
};
