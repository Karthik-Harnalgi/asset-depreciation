require('dotenv').config();
const express = require('express');
const depreciationRoutes = require('./routes/depreciation');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/api/depreciation', depreciationRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`Asset Depreciation Server running on port ${PORT}`);
});
