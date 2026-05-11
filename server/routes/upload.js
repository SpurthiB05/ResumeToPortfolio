const router = require('express').Router();
const upload = require('../utils/multerConfig');
const { v4: uuidv4 } = require('uuid');

router.post('/', upload.single('resume'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    res.json({
      success: true,
      sessionId: uuidv4(),
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size
      }
    });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

module.exports = router;
