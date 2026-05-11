const router = require('express').Router();
const { scoreResume } = require('../utils/resumeScorer');

router.post('/', (req, res) => {
  try {
    const { parsedData } = req.body;
    if (!parsedData) return res.status(400).json({ success: false, message: 'parsedData required' });
    const scoreResult = scoreResume(parsedData);
    res.json({ success: true, scoreResult });
  } catch (e) {
    console.error('Score error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
});

module.exports = router;
