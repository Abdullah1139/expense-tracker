// backend/routes/transactions.js
const express = require('express');
const {
  getTransactions,
  addTransaction,
  deleteTransaction,
  getSummary
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { validateTransaction } = require('../middleware/validation');

const router = express.Router();

// Apply protect middleware to all routes
router.use(protect);

// Define routes explicitly (not using .route())
router.get('/', getTransactions);
router.post('/', validateTransaction, addTransaction);
router.delete('/:id', deleteTransaction);
router.get('/summary', getSummary);

module.exports = router;