/**
 * Template: AURORA — Light Editorial / Magazine Style
 * Aesthetic: Clean, editorial, high-contrast typography
 */
const generateAurora = (data) => {
  const { personal = {}, about = '', skills = [], skillCategories = [], experience = [], projects = [], education = [] } = data;
  const initials = (personal.name || 'PF').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  const firstName = (personal.name || 'Portfolio').split(' ')[0];
  const lastName = (personal.name || '').split(' ').slice(1).join(' ');

  const skillPills = (skills || []).slice(0, 20).map(s => {
    const name = typeof s === 'string' ? s : s.name;
    return `<span class="pill">${esc(name)}</span>`;
  }).join('');

  const projectCards = (projects || []).slice(0, 6).map((p, i) => {
    const desc = Array.isArray(p.description) ? p.description.join(' ') : (p.description || '');
    const techs = (p.technologies || []).slice(0, 4).map(t => `<span class="proj-tech">${esc(t)}</span>`).join('');
    return `<article class="proj" style="--delay:${i * 0.1}s">
      <div class="proj-num">0${i + 1}</div>
      <div class="proj-content">
        <div class="proj-header">
          <h3>${esc(p.name)}</h3>
          <div class="proj-actions">
            ${p.link ? `<a href="${esc(p.link)}" target="_blank">↗ Live</a>` : ''}
            ${p.github ? `<a href="${esc(p.github)}" target="_blank">↗ Code</a>` : ''}
          </div>
        </div>
        <p class="proj-desc">${esc(desc.substring(0, 180))}</p>
        <div class="proj-techs">${techs}</div>
      </div>
    </article>`;
  }).join('');

  const expItems = (experience || []).slice(0, 5).map((e, i) => {
    const bullets = (e.description || []).slice(0, 3).map(b => `<li>${esc(b)}</li>`).join('');
    return `<div class="exp" style="--delay:${i * 0.08}s">
      <div class="exp-left">
        <p class="exp-dur">${esc(e.duration || '')}</p>
        <p class="exp-co">${esc(e.company || '')}</p>
      </div>
      <div class="exp-right">
        <h3 class="exp-role">${esc(e.title)}</h3>
        ${bullets ? `<ul class="exp-ul">${bullets}</ul>` : ''}
      </div>
    </div>`;
  }).join('');

  const catSections = (skillCategories || []).map(c => `
    <div class="skill-cat">
      <h4 class="cat-title">${esc(c.category)}</h4>
      <div class="cat-pills">${c.skills.map(s => `<span class="pill">${esc(s)}</span>`).join('')}</div>
    </div>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(personal.name || 'Portfolio')}</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#f8f5f0;--bg2:#fff;--text:#1a1510;--muted:#7a7060;--accent:#c4622d;--accent2:#2d6ac4;--border:#e0d8ce;--radius:12px}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);line-height:1.6;overflow-x:hidden}
a{color:inherit;text-decoration:none}

/* Nav */
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:rgba(248,245,240,.92);backdrop-filter:blur(12px);border-bottom:1px solid var(--border);padding:0 60px;height:64px;display:flex;align-items:center;justify-content:space-between}
.nav-name{font-family:'Fraunces',serif;font-size:1.2rem;font-weight:900;letter-spacing:-0.5px}
.nav-links{display:flex;gap:36px;list-style:none}
.nav-links a{font-size:.85rem;color:var(--muted);font-weight:500;transition:color .2s}
.nav-links a:hover{color:var(--text)}
.hamburger{display:none;background:none;border:none;font-size:1.4rem;cursor:pointer}

/* Hero — editorial split */
.hero{min-height:100vh;display:grid;grid-template-columns:1fr 1fr;padding-top:64px}
.hero-left{background:var(--text);color:var(--bg);padding:80px 60px;display:flex;flex-direction:column;justify-content:center}
.hero-right{background:var(--accent);padding:80px 60px;display:flex;flex-direction:column;justify-content:center;position:relative;overflow:hidden}
.hero-right::before{content:'';position:absolute;bottom:-100px;right:-100px;width:400px;height:400px;border-radius:50%;background:rgba(255,255,255,.1)}
.hero-eyebrow{font-family:'DM Sans',sans-serif;font-size:.75rem;letter-spacing:.3em;text-transform:uppercase;opacity:.6;margin-bottom:24px}
.hero-first{font-family:'Fraunces',serif;font-size:clamp(4rem,7vw,7rem);font-weight:900;line-height:.9;letter-spacing:-3px;display:block}
.hero-last{font-family:'Fraunces',serif;font-size:clamp(4rem,7vw,7rem);font-weight:300;font-style:italic;line-height:.9;letter-spacing:-3px;display:block;opacity:.7}
.hero-tagline{font-size:1rem;opacity:.7;margin-top:32px;max-width:340px;line-height:1.7}
.hero-info{margin-top:40px}
.hero-role{font-family:'Fraunces',serif;font-size:1.6rem;font-weight:700;color:#fff;margin-bottom:12px}
.hero-loc{font-size:.9rem;color:rgba(255,255,255,.7);margin-bottom:32px}
.hero-btns{display:flex;gap:12px;flex-wrap:wrap}
.btn-white{background:#fff;color:var(--accent);padding:12px 28px;border-radius:6px;font-weight:700;font-size:.9rem;transition:all .2s}
.btn-white:hover{background:var(--bg);transform:translateY(-2px)}
.btn-outline{border:2px solid rgba(255,255,255,.5);color:#fff;padding:10px 26px;border-radius:6px;font-weight:500;font-size:.9rem;transition:all .2s}
.btn-outline:hover{border-color:#fff;transform:translateY(-2px)}
.hero-links{display:flex;gap:20px;margin-top:24px}
.hero-links a{color:rgba(255,255,255,.7);font-size:.85rem;transition:color .2s}
.hero-links a:hover{color:#fff}

/* Sections */
.section{padding:100px 60px;max-width:1200px;margin:0 auto}
.section-alt{background:var(--bg2)}
.section-alt-wrap{background:var(--bg2);padding:0}
.section-alt-wrap .section{max-width:none;padding:100px 60px}
.tag-row{display:flex;align-items:baseline;gap:24px;margin-bottom:60px}
.section-num{font-family:'Fraunces',serif;font-size:5rem;font-weight:900;color:var(--border);line-height:1;flex-shrink:0}
.section-title{font-family:'Fraunces',serif;font-size:clamp(2rem,3vw,3rem);font-weight:900;letter-spacing:-1px}

/* About */
.about-body{display:grid;grid-template-columns:3fr 2fr;gap:60px;align-items:start}
.about-text{font-size:1.1rem;line-height:1.9;color:var(--muted)}
.about-aside h4{font-family:'Fraunces',serif;font-size:1.2rem;margin-bottom:16px}
.pill{display:inline-block;background:var(--bg);border:1px solid var(--border);border-radius:100px;padding:5px 14px;font-size:.8rem;margin:4px;color:var(--text);transition:all .2s}
.pill:hover{background:var(--accent);color:#fff;border-color:var(--accent)}

/* Skills */
.skill-cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:32px}
.skill-cat h4.cat-title{font-family:'Fraunces',serif;font-size:1rem;font-weight:700;margin-bottom:12px;padding-bottom:8px;border-bottom:2px solid var(--accent)}
.cat-pills{display:flex;flex-wrap:wrap;gap:8px}

/* Projects */
.proj{display:grid;grid-template-columns:80px 1fr;gap:24px;padding:32px 0;border-bottom:1px solid var(--border);opacity:0;transform:translateY(16px);transition:all .5s ease;transition-delay:var(--delay,0s)}
.proj.visible{opacity:1;transform:translateY(0)}
.proj-num{font-family:'Fraunces',serif;font-size:3rem;font-weight:900;color:var(--border);line-height:1;padding-top:4px}
.proj-header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:10px;flex-wrap:wrap}
.proj-header h3{font-family:'Fraunces',serif;font-size:1.5rem;font-weight:700}
.proj-actions{display:flex;gap:12px}
.proj-actions a{font-size:.8rem;color:var(--accent);border-bottom:1px solid var(--accent);padding-bottom:1px;transition:opacity .2s}
.proj-actions a:hover{opacity:.6}
.proj-desc{color:var(--muted);font-size:.95rem;line-height:1.7;margin-bottom:12px}
.proj-techs{display:flex;flex-wrap:wrap;gap:8px}
.proj-tech{font-size:.75rem;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:3px 10px;color:var(--muted)}

/* Experience */
.exp{display:grid;grid-template-columns:200px 1fr;gap:40px;padding:32px 0;border-bottom:1px solid var(--border)}
.exp-left{padding-top:4px}
.exp-dur{font-family:'Fraunces',serif;font-style:italic;color:var(--muted);font-size:.9rem;margin-bottom:4px}
.exp-co{font-weight:600;color:var(--accent);font-size:.9rem}
.exp-role{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:700;margin-bottom:12px}
.exp-ul{padding-left:20px;color:var(--muted);font-size:.9rem}
.exp-ul li{margin-bottom:6px}

/* Education */
.edu-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.edu-item{background:var(--bg);border:1px solid var(--border);border-radius:var(--radius);padding:28px;transition:all .3s}
.edu-item:hover{border-color:var(--accent);transform:translateY(-2px)}
.edu-deg{font-family:'Fraunces',serif;font-size:1.2rem;font-weight:700;margin-bottom:6px}
.edu-inst{color:var(--accent);font-weight:500;margin-bottom:4px}
.edu-yr{color:var(--muted);font-size:.85rem}

/* Contact */
.contact-body{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.contact-text{font-family:'Fraunces',serif;font-size:clamp(2rem,3vw,3.5rem);font-weight:900;line-height:1.1;letter-spacing:-1px}
.contact-text em{font-style:italic;color:var(--accent)}
.contact-links{display:flex;flex-direction:column;gap:20px}
.contact-link{display:flex;align-items:center;gap:16px;padding:20px;border:1px solid var(--border);border-radius:var(--radius);transition:all .3s;background:var(--bg)}
.contact-link:hover{border-color:var(--accent);transform:translateX(8px)}
.contact-link-ico{width:44px;height:44px;background:var(--text);color:var(--bg);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}
.contact-link-label{font-size:.75rem;color:var(--muted);text-transform:uppercase;letter-spacing:.1em}
.contact-link-val{font-weight:600}

/* Footer */
footer{background:var(--text);color:var(--bg);text-align:center;padding:40px 60px;font-size:.85rem;opacity:.8}

@media(max-width:900px){
  .hero{grid-template-columns:1fr}
  .hero-left{padding:80px 30px 40px}
  .hero-right{padding:40px 30px 60px}
  .hero-first,.hero-last{font-size:clamp(3rem,10vw,5rem)}
  .section{padding:60px 24px}
  .about-body{grid-template-columns:1fr}
  .exp{grid-template-columns:1fr}
  .contact-body{grid-template-columns:1fr}
  nav{padding:0 20px}
  .nav-links{display:none;position:fixed;top:64px;left:0;right:0;background:var(--bg);flex-direction:column;padding:20px;border-bottom:1px solid var(--border);gap:16px}
  .nav-links.open{display:flex}
  .hamburger{display:block}
}
</style>
</head>
<body>
<nav>
  <span class="nav-name">${esc(personal.name || 'Portfolio')}</span>
  <ul class="nav-links" id="navLinks">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button class="hamburger" id="ham">☰</button>
</nav>

<div class="hero">
  <div class="hero-left">
    <p class="hero-eyebrow">Portfolio · ${new Date().getFullYear()}</p>
    <span class="hero-first">${esc(firstName)}</span>
    <span class="hero-last">${esc(lastName)}</span>
    <p class="hero-tagline">${esc(about.substring(0, 180) || 'Passionate developer building impactful software.')}</p>
  </div>
  <div class="hero-right">
    <div class="hero-info">
      <p class="hero-role">${esc(personal.title || experience[0]?.title || 'Software Developer')}</p>
      ${personal.location ? `<p class="hero-loc">📍 ${esc(personal.location)}</p>` : ''}
      <div class="hero-btns">
        <a href="#projects" class="btn-white">See Projects</a>
        <a href="#contact" class="btn-outline">Say Hello</a>
      </div>
      <div class="hero-links">
        ${personal.github ? `<a href="${esc(personal.github)}" target="_blank">GitHub ↗</a>` : ''}
        ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank">LinkedIn ↗</a>` : ''}
        ${personal.website ? `<a href="${esc(personal.website)}" target="_blank">Website ↗</a>` : ''}
      </div>
    </div>
  </div>
</div>

<div class="section-alt-wrap" id="about">
  <div class="section">
    <div class="tag-row"><div class="section-num">01</div><h2 class="section-title">About Me</h2></div>
    <div class="about-body">
      <p class="about-text">${esc(about || 'No about section yet.')}</p>
      <div class="about-aside">
        <h4>Core Skills</h4>
        <div>${skillPills}</div>
      </div>
    </div>
  </div>
</div>

<div id="skills">
  <div class="section">
    <div class="tag-row"><div class="section-num">02</div><h2 class="section-title">Skills</h2></div>
    <div class="skill-cats">${catSections || `<div class="cat-pills">${skillPills}</div>`}</div>
  </div>
</div>

<div class="section-alt-wrap" id="projects">
  <div class="section">
    <div class="tag-row"><div class="section-num">03</div><h2 class="section-title">Projects</h2></div>
    <div>${projectCards}</div>
  </div>
</div>

<div id="experience">
  <div class="section">
    <div class="tag-row"><div class="section-num">04</div><h2 class="section-title">Experience</h2></div>
    ${expItems}
  </div>
</div>

${education.length ? `<div class="section-alt-wrap" id="education">
  <div class="section">
    <div class="tag-row"><div class="section-num">05</div><h2 class="section-title">Education</h2></div>
    <div class="edu-list">${education.map(e => `
      <div class="edu-item">
        <p class="edu-deg">${esc(e.degree || '')}</p>
        <p class="edu-inst">${esc(e.institution || '')}</p>
        <p class="edu-yr">${esc(e.year || '')}</p>
      </div>`).join('')}
    </div>
  </div>
</div>` : ''}

<div id="contact">
  <div class="section">
    <div class="tag-row"><div class="section-num">06</div><h2 class="section-title">Contact</h2></div>
    <div class="contact-body">
      <p class="contact-text">Let's build something <em>great</em> together.</p>
      <div class="contact-links">
        ${personal.email ? `<a href="mailto:${esc(personal.email)}" class="contact-link"><div class="contact-link-ico">📧</div><div><p class="contact-link-label">Email</p><p class="contact-link-val">${esc(personal.email)}</p></div></a>` : ''}
        ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" class="contact-link"><div class="contact-link-ico">💼</div><div><p class="contact-link-label">LinkedIn</p><p class="contact-link-val">Connect with me</p></div></a>` : ''}
        ${personal.github ? `<a href="${esc(personal.github)}" target="_blank" class="contact-link"><div class="contact-link-ico">⌨</div><div><p class="contact-link-label">GitHub</p><p class="contact-link-val">See my code</p></div></a>` : ''}
      </div>
    </div>
  </div>
</div>

<footer><p>© ${new Date().getFullYear()} ${esc(personal.name || 'Portfolio')} · Made with Portfolio Pro</p></footer>

<script>
const ham=document.getElementById('ham');
const navLinks=document.getElementById('navLinks');
ham.onclick=()=>navLinks.classList.toggle('open');
navLinks.querySelectorAll('a').forEach(a=>a.onclick=()=>navLinks.classList.remove('open'));

const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')});
},{threshold:.1});
document.querySelectorAll('.proj,.exp').forEach(el=>obs.observe(el));
</script>
</body>
</html>`;
};

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

module.exports = { generateAurora };
