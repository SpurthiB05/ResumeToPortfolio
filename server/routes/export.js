const router = require('express').Router();
const path = require('path');
const fs = require('fs');
const archiver = require('archiver');
const { generateFromTemplate } = require('../utils/templateIndex');

router.post('/', async (req, res) => {
  try {
    const { portfolioData, template = 'nexus', sessionId } = req.body;
    if (!portfolioData) return res.status(400).json({ success: false, message: 'portfolioData required' });

    const sid = sessionId || `export-${Date.now()}`;
    const exportDir = path.join(__dirname, '../exports', sid);
    if (!fs.existsSync(exportDir)) fs.mkdirSync(exportDir, { recursive: true });

    // Generate the static HTML (single file — all CSS/JS inlined)
    const html = generateFromTemplate(template, portfolioData);
    fs.writeFileSync(path.join(exportDir, 'index.html'), html, 'utf8');

    // Generate deploy README
    const name = portfolioData.personal?.name || 'Portfolio';
    const readme = `# ${name} — Portfolio

Generated with Portfolio Pro · Template: ${template}

## 🚀 Deploy to GitHub Pages (Free)

### Option 1: GitHub.io domain
1. Create repo named \`yourusername.github.io\`
2. Upload \`index.html\` to the repo root
3. Settings → Pages → Deploy from branch → main
4. Live at: **https://yourusername.github.io**

### Option 2: Project subdomain
1. Create any public repo
2. Upload \`index.html\`
3. Settings → Pages → Deploy from branch → main
4. Live at: **https://yourusername.github.io/repo-name**

### Option 3: Netlify Drop (Instant!)
1. Go to https://app.netlify.com/drop
2. Drag and drop the \`index.html\` file
3. Live instantly with a random URL (can customize)

### Option 4: Vercel
\`\`\`bash
npm i -g vercel
vercel deploy --public
\`\`\`

## Files
- \`index.html\` — Complete portfolio (CSS + JS all inline, no dependencies!)
- \`README.md\` — Deployment guide

Built with ❤️ using Portfolio Pro
`;
    fs.writeFileSync(path.join(exportDir, 'README.md'), readme, 'utf8');

    // ZIP it
    const zipPath = path.join(__dirname, '../exports', `portfolio-${sid}.zip`);
    await createZip(exportDir, zipPath);

    res.json({
      success: true,
      message: 'Portfolio exported!',
      downloadUrl: `/api/export/download/${sid}`,
      sessionId: sid
    });
  } catch (e) {
    console.error('Export error:', e.message);
    res.status(500).json({ success: false, message: e.message });
  }
});

router.get('/download/:sid', (req, res) => {
  const zipPath = path.join(__dirname, '../exports', `portfolio-${req.params.sid}.zip`);
  if (!fs.existsSync(zipPath)) return res.status(404).json({ success: false, message: 'Export not found — please export first' });
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="portfolio-${req.params.sid}.zip"`);
  fs.createReadStream(zipPath).pipe(res);
});

// Preview — return just the HTML string for iframe
router.post('/preview', (req, res) => {
  try {
    const { portfolioData, template = 'nexus' } = req.body;
    if (!portfolioData) return res.status(400).json({ success: false, message: 'portfolioData required' });
    const html = generateFromTemplate(template, portfolioData);
    res.json({ success: true, html });
  } catch (e) {
    res.status(500).json({ success: false, message: e.message });
  }
});

const createZip = (srcDir, outPath) => new Promise((resolve, reject) => {
  const out = fs.createWriteStream(outPath);
  const arc = archiver('zip', { zlib: { level: 9 } });
  out.on('close', resolve);
  arc.on('error', reject);
  arc.pipe(out);
  arc.directory(srcDir, false);
  arc.finalize();
});

module.exports = router;
