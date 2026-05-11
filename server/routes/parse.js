const router = require('express').Router();
const path = require('path');
const fs = require('fs');
const { extractText, parseResumeText } = require('../utils/resumeParser');

router.post('/', async (req, res) => {
  try {
    const { filename, mimeType } = req.body;
    if (!filename) return res.status(400).json({ success: false, message: 'Filename required' });

    const filePath = path.join(__dirname, '../uploads', filename);
    if (!fs.existsSync(filePath)) return res.status(404).json({ success: false, message: 'File not found — please re-upload' });

    const rawText = await extractText(filePath, mimeType);
    if (!rawText || rawText.trim().length < 30)
      return res.status(400).json({ success: false, message: 'Could not extract text. Ensure PDF is not scanned/image-based.' });

    const parsedData = parseResumeText(rawText);
    res.json({ success: true, parsedData });
  } catch (e) {
    console.error('Parse error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
});

module.exports = router;
