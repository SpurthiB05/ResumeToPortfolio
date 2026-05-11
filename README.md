# 🚀 Portfolio Pro v2 — AI Resume to Portfolio Generator

> Upload your resume → Get a stunning, deployable portfolio website in 60 seconds.  
> **100% Free · No account · 5 unique templates · Resume scoring · AI-powered**

---

## ✨ What Makes This Unique

| Feature | Details |
|---------|---------|
| 📊 **Resume Score** | ATS score, 6-section grades, improvement tips — all computed locally |
| 🎨 **5 Distinct Templates** | Nexus (dark/particles), Aurora (editorial), Prism (bento/colorful), Mono (terminal), Slate (Swiss grid) |
| 🧠 **Free AI** | Uses Groq's free API (llama3-8b) — works without any key too |
| 📦 **Zero-Dependency Export** | Single `index.html` with all CSS/JS inline — works offline |
| 🚀 **Deploy Anywhere Free** | Netlify Drop, GitHub Pages, Vercel — all in minutes |
| ✏️ **Full Editor** | Edit every section before exporting |
| 📐 **Responsive Preview** | Desktop / Tablet / Mobile viewport simulator |
| 🐙 **GitHub Import** | Fetch public repos and add them as projects |

---

## 📁 Project Structure

```
portfolio-pro/
├── server/                        # Express.js backend
│   ├── server.js                  # Entry point
│   ├── routes/                    # API routes
│   │   ├── upload.js              # POST /api/upload
│   │   ├── parse.js               # POST /api/parse
│   │   ├── enhance.js             # POST /api/enhance
│   │   ├── score.js               # POST /api/score
│   │   ├── generate.js            # POST /api/generate
│   │   ├── export.js              # POST /api/export, GET /api/export/download/:id
│   │   └── github.js              # GET /api/github/repos/:username
│   ├── services/
│   │   └── aiService.js           # Groq (free) AI + smart fallbacks
│   ├── utils/
│   │   ├── resumeParser.js        # PDF/DOCX text extraction + structured parsing
│   │   ├── resumeScorer.js        # ATS + quality scoring (no API needed)
│   │   ├── multerConfig.js        # File upload config
│   │   ├── templateIndex.js       # Template registry
│   │   └── templates/
│   │       ├── nexus.js           # Dark glassmorphism + particles
│   │       ├── aurora.js          # Editorial magazine split
│   │       ├── prism.js           # Colorful bento grid
│   │       ├── mono.js            # Terminal / code aesthetic
│   │       └── slate.js           # Swiss grid minimalism
│   ├── uploads/                   # Temporary uploaded resumes
│   └── exports/                   # Generated portfolios + ZIPs
├── client/                        # React + Vite frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   ├── pages/
│   │   │   ├── UploadPage.jsx     # Landing + file upload
│   │   │   ├── BuildPage.jsx      # Score + template + editor + GitHub
│   │   │   └── PreviewPage.jsx    # Live iframe preview + export
│   │   ├── components/
│   │   │   ├── ScorePanel.jsx     # Animated score dashboard + radar chart
│   │   │   ├── TemplateGrid.jsx   # Visual template picker
│   │   │   ├── EditPanel.jsx      # Full CRUD content editor
│   │   │   └── GitHubPanel.jsx    # GitHub repo importer
│   │   └── hooks/
│   │       └── usePortfolio.jsx   # Global state + all API calls
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json                   # Root (dev script)
├── .env.example
└── README.md
```

---

## ⚙️ Prerequisites

| Tool | Version | Download |
|------|---------|----------|
| Node.js | 18+ | [nodejs.org](https://nodejs.org) |
| npm | 9+ | comes with Node |
| MongoDB | optional | [mongodb.com](https://mongodb.com) or skip — not required |

---

## 🔑 Free API Keys (Optional but Recommended)

### Groq API — Free AI Enhancement
1. Go to **https://console.groq.com**
2. Sign up (free, no credit card)
3. Create an API key
4. Add to `server/.env` as `GROQ_API_KEY=...`

> Without Groq: the app uses smart template-based fallbacks — still works great!

### GitHub Token — Avoid Rate Limits
1. Go to **https://github.com/settings/tokens**
2. New token → No expiration → No scopes needed (public repos only)
3. Add to `server/.env` as `GITHUB_TOKEN=...`

> Without token: works for ~60 requests/hour per IP

---

## 🚀 Installation & Setup

### Step 1 — Clone or Extract
```bash
# If using the ZIP:
unzip portfolio-pro.zip
cd portfolio-pro

# If cloning from git:
git clone https://github.com/yourname/portfolio-pro.git
cd portfolio-pro
```

### Step 2 — Install Dependencies
```bash
# Install all at once (recommended)
npm run install:all

# Or manually:
npm install
cd server && npm install
cd ../client && npm install
```

### Step 3 — Configure Environment
```bash
# Copy the example env file to server/.env
cp .env.example server/.env

# Edit server/.env with your values:
# Required: nothing (works out of the box!)
# Recommended: GROQ_API_KEY for AI enhancement
# Optional: GITHUB_TOKEN for GitHub repos
```

Your `server/.env` should look like:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
GROQ_API_KEY=gsk_xxxxxxxxxxxx     # optional but recommended (free)
GITHUB_TOKEN=ghp_xxxxxxxxxxxx     # optional (for GitHub import)
```

### Step 4 — Start the App
```bash
# From the root directory — starts both frontend and backend
npm run dev
```

Or run them separately:
```bash
# Terminal 1 — Backend API (port 5000)
cd server
npm run dev

# Terminal 2 — Frontend React app (port 5173)
cd client
npm run dev
```

### Step 5 — Open the App
Visit **http://localhost:5173**

---

## 📋 How to Use

### Complete Workflow

1. **Upload** — Drop your PDF or DOCX resume on the home page
2. **Auto-Process** — The app automatically:
   - Uploads your file securely
   - Parses it into structured JSON
   - Scores it (ATS + 6 sections)
   - Enhances it with AI (or smart fallback)
   - Generates portfolio data
3. **Score Tab** — Review your resume score, ATS rating, strengths & tips
4. **Template Tab** — Choose from 5 unique templates with live previews
5. **Edit Tab** — Customize every section: personal info, about, skills, projects, experience, education
6. **GitHub Tab** — (Optional) Import your public repos as portfolio projects
7. **Preview & Export** — Click "Preview & Export →" to see a live iframe preview
8. **Download** — Click "Export & Download" to get a ZIP with `index.html`

---

## 🌐 Deploy Your Portfolio (Free Options)

### Option 1: Netlify Drop — Easiest! (30 seconds)
1. Download your portfolio ZIP and extract it
2. Go to **https://app.netlify.com/drop**
3. Drag and drop `index.html` onto the page
4. 🎉 Live instantly at `https://random-name.netlify.app`
5. (Optional) Customize the URL in Netlify settings

### Option 2: GitHub Pages — Free .github.io domain
1. Create a GitHub repo named `yourusername.github.io`
2. Create a file `index.html` and paste your portfolio HTML
3. Go to Settings → Pages → Deploy from branch → main → / (root)
4. 🎉 Live at `https://yourusername.github.io`

```bash
# Or via command line:
git init
git add index.html
git commit -m "My portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
git push -u origin main
```

### Option 3: Vercel — Auto-deploy from GitHub
1. Push your `index.html` to any GitHub repo
2. Go to **https://vercel.com** → New Project → Import from GitHub
3. 🎉 Live at `https://repo-name.vercel.app`

### Option 4: Surge.sh — CLI deploy
```bash
npm install -g surge
cd /path/to/extracted/portfolio
surge
# Follow prompts → 🎉 live at yourname.surge.sh
```

---

## 🔌 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/upload` | Upload resume (multipart/form-data, field: `resume`) |
| `POST` | `/api/parse` | Parse uploaded file → structured JSON |
| `POST` | `/api/score` | Score resume → ATS + section grades |
| `POST` | `/api/enhance` | AI-enhance content (Groq or fallback) |
| `POST` | `/api/generate` | Build portfolio data + get template list |
| `GET` | `/api/generate/templates` | List available templates |
| `POST` | `/api/export/preview` | Generate HTML string for iframe preview |
| `POST` | `/api/export` | Generate ZIP file |
| `GET` | `/api/export/download/:id` | Download generated ZIP |
| `GET` | `/api/github/repos/:username` | Fetch public GitHub repos |
| `GET` | `/api/health` | Health check |

---

## 🎨 Templates

| Template | Style | Best For |
|----------|-------|---------|
| **Nexus** | Dark + particle animations | Tech, SWE, DevOps |
| **Aurora** | Editorial split-screen | Design, Marketing, Management |
| **Prism** | Colorful bento grid | Startups, Product, Full-stack |
| **Mono** | Terminal / code aesthetic | Backend devs, SREs, Hackers |
| **Slate** | Swiss grid minimalism | Finance, Consulting, Formal |

---

## 🐛 Troubleshooting

**`ENOENT: uploads directory not found`**
> The server auto-creates `uploads/` and `exports/` on startup. Make sure you run from the `server/` directory.

**`pdf-parse error on first run`**
> Run `cd server && node -e "require('pdf-parse')"` once to initialize. This is a known cold-start issue with pdf-parse.

**`Port 5000 already in use`**
> Change `PORT=5001` in `server/.env` and update `client/vite.config.js` proxy target to `http://localhost:5001`.

**`Frontend shows blank page`**
> Ensure backend is running first on port 5000, then start frontend. Check browser console for errors.

**`Groq AI not working`**
> Check your `GROQ_API_KEY` in `server/.env`. The app falls back gracefully — portfolios still generate without it.

**`GitHub rate limit error`**
> Add `GITHUB_TOKEN` to `server/.env`. A token with no scopes works for public repos.

---

## 📄 License

MIT — Free to use, modify, and distribute.

---

Built with ❤️ using React, Express, Groq (free AI), pdf-parse, mammoth, Recharts, Tailwind CSS.
