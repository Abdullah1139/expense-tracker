// backend/routes/debug.js
const express = require('express');
const router = express.Router();

// Simple test routes
router.get('/test', (req, res) => {
  res.json({ message: 'Debug route working' });
});

router.get('/test/:id', (req, res) => {
  res.json({ id: req.params.id, message: 'Parameter route working' });
});

module.exports = router;