// backend/server.js
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Connect to database
const connectDB = require('./config/database');
connectDB();

// Route files - import them one by one to identify the problematic one
const authRoutes = require('./routes/auth');
console.log('Auth routes loaded successfully');

const transactionRoutes = require('./routes/transactions');
console.log('Transaction routes loaded successfully');

const debugRoutes = require('./routes/debug');
console.log('Debug routes loaded successfully');

const app = express();

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parser middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// CORS middleware - update to allow your frontend origin
app.use(cors({
  origin: 'http://localhost:3000', // Your frontend URL
  credentials: true
}));
// Mount routers one by one to identify the problematic route
try {
  app.use('/api/v1/auth', authRoutes);
  console.log('Auth routes mounted successfully');
} catch (error) {
  console.error('Error mounting auth routes:', error.message);
}

try {
  app.use('/api/v1/transactions', transactionRoutes);
  console.log('Transaction routes mounted successfully');
} catch (error) {
  console.error('Error mounting transaction routes:', error.message);
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running'
  });
});


// Handle undefined routes
app.all('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error.message);
  
  res.status(500).json({
    success: false,
    message: 'Server Error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('Unhandled Rejection:', err.message);
  process.exit(1);
});