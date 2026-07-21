const express = require('express');
const router = express.Router();
const { calculateDepreciation } = require('../utils/depreciationCalculator');

router.post('/calculate', (req, res) => {
  try {
    const { assetCost, usefulLife, salvageValue, method } = req.body;
    
    if (!assetCost || !usefulLife) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = calculateDepreciation({
      assetCost,
      usefulLife,
      salvageValue: salvageValue || 0,
      method: method || 'straight-line'
    });

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
