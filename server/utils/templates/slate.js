/**
 * Template: SLATE — Minimal Swiss / International Style
 * Aesthetic: Ultra-clean grid, brutalist typography, stark whitespace
 */
const generateSlate = (data) => {
  const { personal = {}, about = '', skills = [], skillCategories = [], experience = [], projects = [], education = [], certifications = [] } = data;

  const skillList = (skills || []).slice(0, 24).map(s => typeof s === 'string' ? s : s.name);

  const expItems = (experience || []).slice(0, 6).map((e, i) => {
    const bullets = (e.description || []).slice(0, 3).map(b => `<li>${esc(b)}</li>`).join('');
    return `<div class="exp-row">
      <div class="exp-meta">
        <span class="exp-dur">${esc(e.duration || '')}</span>
        <span class="exp-co">${esc(e.company || '')}</span>
      </div>
      <div class="exp-detail">
        <h3 class="exp-title">${esc(e.title)}</h3>
        ${bullets ? `<ul class="exp-list">${bullets}</ul>` : ''}
      </div>
    </div>`;
  }).join('');

  const projGrid = (projects || []).slice(0, 6).map((p, i) => {
    const desc = Array.isArray(p.description) ? p.description.join(' ') : (p.description || '');
    const techs = (p.technologies || []).slice(0, 5).map(t => `<span>${esc(t)}</span>`).join('');
    return `<div class="proj-item">
      <div class="proj-idx">${String(i + 1).padStart(2, '0')}</div>
      <div class="proj-body">
        <div class="proj-name-row">
          <h3 class="proj-name">${esc(p.name)}</h3>
          <div class="proj-ext">
            ${p.link ? `<a href="${esc(p.link)}" target="_blank">↗ Live</a>` : ''}
            ${p.github ? `<a href="${esc(p.github)}" target="_blank">↗ Code</a>` : ''}
          </div>
        </div>
        <p class="proj-desc">${esc(desc.substring(0, 200))}</p>
        <div class="proj-techs">${techs}</div>
      </div>
    </div>`;
  }).join('');

  const catSections = (skillCategories || []).map(c => `
    <div class="skill-group">
      <h4 class="skill-cat">${esc(c.category)}</h4>
      <div class="skill-pills">${c.skills.map(s => `<span class="s-pill">${esc(s)}</span>`).join('')}</div>
    </div>`).join('') || `<div class="skill-pills">${skillList.map(s => `<span class="s-pill">${esc(s)}</span>`).join('')}</div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(personal.name || 'Portfolio')}</title>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=IBM+Plex+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#f4f2ee;--white:#fff;--black:#0d0d0d;--gray:#6b6560;--light:#e8e4de;
  --accent:#d4450c;--border:#d0cbc4;
  --font:'IBM Plex Sans',sans-serif;--display:'Syne',sans-serif;
  --radius:0px;--gap:1px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--black);overflow-x:hidden}
a{color:inherit;text-decoration:none}
a:hover{color:var(--accent)}
img{max-width:100%}

/* Grid system */
.grid{display:grid;gap:var(--gap)}
.g2{grid-template-columns:1fr 1fr}
.g3{grid-template-columns:1fr 1fr 1fr}
.g12{grid-template-columns:1fr 2fr}
.g21{grid-template-columns:2fr 1fr}

/* Nav */
nav{
  position:sticky;top:0;z-index:100;
  background:var(--black);color:#fff;
  display:flex;align-items:center;justify-content:space-between;
  padding:0 40px;height:52px;
}
.nav-brand{font-family:var(--display);font-size:1rem;font-weight:800;letter-spacing:-.5px}
.nav-links{display:flex;gap:32px;list-style:none}
.nav-links a{font-size:.8rem;font-weight:500;color:rgba(255,255,255,.5);letter-spacing:.08em;text-transform:uppercase;transition:color .2s}
.nav-links a:hover{color:#fff}
.hamburger{display:none;background:none;border:none;color:#fff;font-size:1.3rem;cursor:pointer}

/* Hero — magazine masthead */
.hero{background:var(--black);color:#fff;padding:80px 40px 80px;position:relative;overflow:hidden}
.hero::after{
  content:'${new Date().getFullYear()}';
  position:absolute;right:-20px;bottom:-60px;
  font-family:var(--display);font-size:300px;font-weight:800;
  color:rgba(255,255,255,.03);line-height:1;pointer-events:none;
  letter-spacing:-10px;
}
.hero-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:end}
.hero-eyebrow{font-size:.72rem;letter-spacing:.3em;text-transform:uppercase;color:var(--accent);margin-bottom:20px;font-weight:500}
.hero-name{font-family:var(--display);font-size:clamp(3.5rem,6vw,6rem);font-weight:800;letter-spacing:-3px;line-height:.95;margin-bottom:28px}
.hero-rule{width:60px;height:3px;background:var(--accent);margin-bottom:20px}
.hero-role{font-size:1.1rem;font-weight:300;color:rgba(255,255,255,.6);margin-bottom:8px}
.hero-loc{font-size:.85rem;color:rgba(255,255,255,.35);margin-bottom:40px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap}
.btn-acc{background:var(--accent);color:#fff;padding:12px 28px;font-weight:600;font-size:.85rem;letter-spacing:.05em;transition:all .2s}
.btn-acc:hover{background:#b33a0a;color:#fff;transform:translateY(-1px)}
.btn-out{border:1px solid rgba(255,255,255,.3);color:#fff;padding:11px 26px;font-size:.85rem;transition:all .2s}
.btn-out:hover{border-color:#fff;color:#fff}
.hero-right{display:flex;flex-direction:column;justify-content:flex-end;gap:28px}
.hero-contact{display:flex;flex-direction:column;gap:8px}
.hero-contact a{font-size:.85rem;color:rgba(255,255,255,.5);display:flex;align-items:center;gap:8px;transition:color .2s}
.hero-contact a:hover{color:#fff}
.hero-contact span.lbl{font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,.25);width:72px;flex-shrink:0}

/* Blocks */
.block{background:var(--white);padding:40px}
.block-dark{background:var(--black);color:#fff}
.block-accent{background:var(--accent);color:#fff}
.block-light{background:var(--light)}

/* Section labels */
.block-label{font-size:.68rem;letter-spacing:.25em;text-transform:uppercase;font-weight:600;color:var(--gray);margin-bottom:24px;border-bottom:1px solid var(--border);padding-bottom:10px}
.block-dark .block-label,.block-accent .block-label{color:rgba(255,255,255,.5);border-color:rgba(255,255,255,.1)}

/* About block */
.about-text{font-size:1.05rem;line-height:1.85;font-weight:300;color:#3a3530;margin-bottom:28px}
.stat-row{display:flex;gap:32px;flex-wrap:wrap}
.stat{border-top:2px solid var(--accent);padding-top:10px}
.stat-num{font-family:var(--display);font-size:2.5rem;font-weight:800;line-height:1;margin-bottom:4px}
.stat-lbl{font-size:.75rem;color:var(--gray);letter-spacing:.1em;text-transform:uppercase}

/* Skills */
.skill-group{margin-bottom:24px}
.skill-cat{font-family:var(--display);font-size:.9rem;font-weight:700;letter-spacing:-.2px;margin-bottom:10px;color:rgba(255,255,255,.5)}
.skill-pills{display:flex;flex-wrap:wrap;gap:6px}
.s-pill{font-size:.78rem;border:1px solid rgba(255,255,255,.15);padding:5px 12px;font-weight:400;color:rgba(255,255,255,.8);transition:all .2s}
.s-pill:hover{background:rgba(255,255,255,.1);border-color:rgba(255,255,255,.4)}

/* Projects */
.proj-item{background:var(--white);border-bottom:1px solid var(--border);padding:28px 0;display:grid;grid-template-columns:60px 1fr;gap:24px;transition:all .2s}
.proj-item:last-child{border-bottom:none}
.proj-item:hover{padding-left:12px}
.proj-idx{font-family:var(--display);font-size:1.8rem;font-weight:800;color:var(--light);line-height:1;padding-top:4px}
.proj-name-row{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:8px}
.proj-name{font-family:var(--display);font-size:1.3rem;font-weight:700;letter-spacing:-.3px}
.proj-ext{display:flex;gap:12px;flex-shrink:0}
.proj-ext a{font-size:.78rem;color:var(--accent);font-weight:500;border-bottom:1px solid var(--accent);padding-bottom:1px;transition:opacity .2s}
.proj-ext a:hover{opacity:.6}
.proj-desc{font-size:.88rem;color:var(--gray);line-height:1.7;margin-bottom:10px}
.proj-techs{display:flex;flex-wrap:wrap;gap:6px}
.proj-techs span{font-size:.72rem;background:var(--bg);border:1px solid var(--border);padding:3px 9px;color:var(--gray)}

/* Experience */
.exp-row{display:grid;grid-template-columns:180px 1fr;gap:32px;padding:24px 0;border-bottom:1px solid var(--border)}
.exp-row:last-child{border-bottom:none}
.exp-meta{padding-top:2px}
.exp-dur{display:block;font-size:.78rem;color:var(--gray);margin-bottom:4px;font-style:italic}
.exp-co{display:block;font-size:.85rem;color:var(--accent);font-weight:600}
.exp-title{font-family:var(--display);font-size:1.15rem;font-weight:700;margin-bottom:10px}
.exp-list{padding-left:18px;color:var(--gray);font-size:.87rem}
.exp-list li{margin-bottom:5px;line-height:1.6}

/* Education */
.edu-item{padding:24px 0;border-bottom:1px solid var(--border)}
.edu-item:last-child{border-bottom:none}
.edu-deg{font-family:var(--display);font-size:1.1rem;font-weight:700;margin-bottom:4px}
.edu-inst{color:var(--accent);font-size:.88rem;font-weight:500;margin-bottom:2px}
.edu-yr{color:var(--gray);font-size:.8rem}

/* Contact footer-block */
.contact-block{background:var(--black);color:#fff;padding:80px 40px}
.contact-inner{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.contact-heading{font-family:var(--display);font-size:clamp(2.5rem,5vw,5rem);font-weight:800;letter-spacing:-2px;line-height:.95}
.contact-heading em{font-style:normal;color:var(--accent)}
.contact-links{display:flex;flex-direction:column;gap:12px}
.clink{display:flex;align-items:center;gap:16px;padding:16px 20px;border:1px solid rgba(255,255,255,.1);color:#fff;transition:all .3s}
.clink:hover{border-color:var(--accent);background:rgba(212,69,12,.08);color:#fff}
.clink-ico{width:36px;height:36px;background:rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;font-size:1rem;flex-shrink:0}
.clink-label{font-size:.7rem;color:rgba(255,255,255,.35);letter-spacing:.15em;text-transform:uppercase;display:block;margin-bottom:2px}
.clink-val{font-size:.9rem;font-weight:500}

footer{background:var(--black);border-top:1px solid rgba(255,255,255,.08);text-align:center;padding:20px;color:rgba(255,255,255,.25);font-size:.78rem;letter-spacing:.1em;text-transform:uppercase}

/* Main layout wrapper */
.main{max-width:1200px;margin:0 auto;gap:var(--gap)}

@media(max-width:900px){
  .hero-inner{grid-template-columns:1fr;gap:40px}
  .hero-right{display:none}
  nav{padding:0 20px}
  .nav-links{display:none}
  .hamburger{display:block}
  .nav-links.open{display:flex;position:fixed;top:52px;left:0;right:0;background:var(--black);flex-direction:column;padding:24px;gap:20px}
  .hero{padding:60px 20px 60px}
  .block{padding:28px 20px}
  .contact-block{padding:60px 20px}
  .contact-inner{grid-template-columns:1fr;gap:40px}
  .g2,.g12,.g21{grid-template-columns:1fr}
  .exp-row{grid-template-columns:1fr}
  .proj-item{grid-template-columns:40px 1fr}
}
</style>
</head>
<body>

<nav>
  <span class="nav-brand">${esc(personal.name?.split(' ').map(w => w[0]).join('') || 'PF')}</span>
  <ul class="nav-links" id="navLinks">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Work</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button class="hamburger" id="ham">☰</button>
</nav>

<div class="hero">
  <div class="hero-inner">
    <div>
      <p class="hero-eyebrow">Portfolio · ${new Date().getFullYear()}</p>
      <h1 class="hero-name">${esc(personal.name || 'Your Name')}</h1>
      <div class="hero-rule"></div>
      <p class="hero-role">${esc(personal.title || experience[0]?.title || 'Software Developer')}</p>
      ${personal.location ? `<p class="hero-loc">📍 ${esc(personal.location)}</p>` : ''}
      <div class="hero-btns" style="margin-top:32px">
        <a href="#projects" class="btn-acc">View Work</a>
        <a href="#contact" class="btn-out">Contact</a>
      </div>
    </div>
    <div class="hero-right">
      <div class="hero-contact">
        ${personal.email ? `<a href="mailto:${esc(personal.email)}"><span class="lbl">Email</span>${esc(personal.email)}</a>` : ''}
        ${personal.github ? `<a href="${esc(personal.github)}" target="_blank"><span class="lbl">GitHub</span>${esc(personal.github.replace('https://', ''))}</a>` : ''}
        ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank"><span class="lbl">LinkedIn</span>${esc(personal.linkedin.replace('https://', ''))}</a>` : ''}
        ${personal.website ? `<a href="${esc(personal.website)}" target="_blank"><span class="lbl">Website</span>${esc(personal.website.replace('https://', ''))}</a>` : ''}
      </div>
    </div>
  </div>
</div>

<div style="max-width:1200px;margin:0 auto;display:grid;gap:1px">

  <!-- About + Skills row -->
  <div class="grid g12">
    <div class="block" id="about">
      <p class="block-label">About</p>
      <p class="about-text">${esc(about || 'Passionate developer.')}</p>
      <div class="stat-row">
        ${experience.length ? `<div class="stat"><div class="stat-num">${experience.length}+</div><div class="stat-lbl">Roles</div></div>` : ''}
        ${projects.length ? `<div class="stat"><div class="stat-num">${projects.length}</div><div class="stat-lbl">Projects</div></div>` : ''}
        ${skills.length ? `<div class="stat"><div class="stat-num">${skills.length}</div><div class="stat-lbl">Skills</div></div>` : ''}
      </div>
    </div>
    <div class="block block-dark" id="skills">
      <p class="block-label">Skills</p>
      ${catSections}
    </div>
  </div>

  <!-- Projects -->
  <div class="block" id="projects">
    <p class="block-label">Selected Work</p>
    <div>${projGrid || '<p style="color:var(--gray)">No projects listed.</p>'}</div>
  </div>

  <!-- Experience -->
  <div class="block" id="experience">
    <p class="block-label">Experience</p>
    <div>${expItems || '<p style="color:var(--gray)">No experience listed.</p>'}</div>
  </div>

  <!-- Education -->
  ${education.length ? `<div class="block block-light" id="education">
    <p class="block-label">Education</p>
    ${education.map(e => `
      <div class="edu-item">
        <p class="edu-deg">${esc(e.degree || '')}</p>
        <p class="edu-inst">${esc(e.institution || '')}</p>
        ${e.year ? `<p class="edu-yr">${esc(e.year)}</p>` : ''}
      </div>`).join('')}
  </div>` : ''}

</div>

<div class="contact-block" id="contact">
  <div class="contact-inner">
    <h2 class="contact-heading">Let's make something <em>remarkable</em>.</h2>
    <div class="contact-links">
      ${personal.email ? `<a href="mailto:${esc(personal.email)}" class="clink"><div class="clink-ico">📧</div><div><span class="clink-label">Email</span><span class="clink-val">${esc(personal.email)}</span></div></a>` : ''}
      ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" class="clink"><div class="clink-ico">💼</div><div><span class="clink-label">LinkedIn</span><span class="clink-val">Connect with me</span></div></a>` : ''}
      ${personal.github ? `<a href="${esc(personal.github)}" target="_blank" class="clink"><div class="clink-ico">⌨</div><div><span class="clink-label">GitHub</span><span class="clink-val">Browse my repos</span></div></a>` : ''}
      ${personal.phone ? `<a href="tel:${esc(personal.phone)}" class="clink"><div class="clink-ico">📱</div><div><span class="clink-label">Phone</span><span class="clink-val">${esc(personal.phone)}</span></div></a>` : ''}
    </div>
  </div>
</div>

<footer>© ${new Date().getFullYear()} ${esc(personal.name || 'Portfolio')} · Portfolio Pro</footer>

<script>
const ham=document.getElementById('ham');
const nl=document.getElementById('navLinks');
if(ham)ham.onclick=()=>nl.classList.toggle('open');
nl.querySelectorAll('a').forEach(a=>a.onclick=()=>nl.classList.remove('open'));
</script>
</body>
</html>`;
};

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

module.exports = { generateSlate };
