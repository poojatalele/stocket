# Stocket - Full Stack Mobile Application

## Overview
Stocket is a mobile application that empowers users with fast, intuitive access to stock market data and relevant financial news. It allows users to track performance, manage a watchlist, and make smarter investment decisions.

## Tech Stack
- **Frontend**: React Native (Expo)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **External APIs**: Twelve Data (Stock Prices), NewsAPI (Financial News)

## Features
- **Authentication**: User Signup and Login with JWT.
- **Stock Search**: Search for real-time stock data.
- **Stock Details**: View price trends (charts) and latest news for specific stocks.
- **Watchlist**: Add/Remove stocks to a personal watchlist.

## Prerequisites
- Node.js installed
- MongoDB installed and running (or a MongoDB Atlas URI)
- Expo Go app on your mobile device (or Android/iOS Simulator)

## Installation & Setup

### Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   - The `.env` file is created with default values.
   - Update `TWELVE_DATA_API_KEY` and `NEWS_API_KEY` with your actual keys if available.
   - Update `MONGO_URI` if you are not using local MongoDB.
4. Start the server:
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`.

### Mobile App
1. Navigate to the `mobile-app` directory:
   ```bash
   cd mobile-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npx expo start
   ```
4. Scan the QR code with Expo Go (Android) or Camera (iOS), or press `a` for Android Emulator / `i` for iOS Simulator.

## API Documentation
- **POST /api/auth/register**: Register a new user.
- **POST /api/auth/login**: Login and receive JWT.
- **GET /api/stocks/search?symbol=AAPL**: Search for a stock.
- **GET /api/stocks/:symbol/quote**: Get stock quote.
- **GET /api/stocks/:symbol/news**: Get stock news.
- **GET /api/stocks/watchlist**: Get user's watchlist (Protected).
- **POST /api/stocks/watchlist**: Add to watchlist (Protected).
- **DELETE /api/stocks/watchlist/:symbol**: Remove from watchlist (Protected).

## Troubleshooting
- **Network Error / Connection Refused**:
  - If running on Android Emulator, ensure `BASE_URL` in `mobile-app/services/api.js` is `http://10.0.2.2:5000/api`.
  - If running on Physical Device, replace `localhost` with your computer's local IP address (e.g., `192.168.1.5`) in `mobile-app/services/api.js`.

