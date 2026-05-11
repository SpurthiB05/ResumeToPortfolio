require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Ensure directories exist
['uploads', 'exports'].forEach(dir => {
  const p = path.join(__dirname, dir);
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
});

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/exports', express.static(path.join(__dirname, 'exports')));

// Routes
app.use('/api/upload', require('./routes/upload'));
app.use('/api/parse', require('./routes/parse'));
app.use('/api/enhance', require('./routes/enhance'));
app.use('/api/score', require('./routes/score'));
app.use('/api/generate', require('./routes/generate'));
app.use('/api/export', require('./routes/export'));
app.use('/api/github', require('./routes/github'));

app.get('/api/health', (_, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ success: false, message: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Portfolio Pro Server running at http://localhost:${PORT}`);
  console.log(`🤖 AI: ${process.env.GROQ_API_KEY ? 'Groq (Free)' : 'Fallback mode'}`);
  console.log(`📁 Uploads: ${path.join(__dirname, 'uploads')}\n`);
});

module.exports = app;
