const router = require('express').Router();
const { enhanceAll } = require('../services/aiService');

router.post('/', async (req, res) => {
  try {
    const { parsedData } = req.body;
    if (!parsedData) return res.status(400).json({ success: false, message: 'parsedData required' });
    const enhancedData = await enhanceAll(parsedData);
    res.json({ success: true, enhancedData });
  } catch (e) {
    console.error('Enhance error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
});

module.exports = router;
