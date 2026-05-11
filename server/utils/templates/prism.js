/**
 * Template: PRISM — Colorful Bento Grid Layout
 * Aesthetic: Playful, bold, modern SaaS landing style
 */
const generatePrism = (data) => {
  const { personal = {}, about = '', skills = [], skillCategories = [], experience = [], projects = [], education = [] } = data;
  const initials = (personal.name || 'PF').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const topSkills = (skills || []).slice(0, 8).map(s => typeof s === 'string' ? s : s.name);
  const skillBars = (skills || []).slice(0, 10).map((s, i) => {
    const name = typeof s === 'string' ? s : s.name;
    const level = typeof s === 'object' ? (s.level || 80) : Math.floor(Math.random() * 20) + 76;
    const colors = ['#6366f1','#8b5cf6','#ec4899','#f59e0b','#10b981','#3b82f6','#ef4444','#06b6d4','#84cc16','#f97316'];
    const color = colors[i % colors.length];
    return `<div class="sbar">
      <div class="sbar-top"><span>${esc(name)}</span><span>${level}%</span></div>
      <div class="sbar-track"><div class="sbar-fill" data-w="${level}" style="background:${color}"></div></div>
    </div>`;
  }).join('');

  const projectCards = (projects || []).slice(0, 6).map((p, i) => {
    const desc = Array.isArray(p.description) ? p.description.join(' ') : (p.description || '');
    const techs = (p.technologies || []).slice(0, 4).map(t => `<span class="ptag">${esc(t)}</span>`).join('');
    const gradients = [
      'linear-gradient(135deg,#667eea,#764ba2)',
      'linear-gradient(135deg,#f093fb,#f5576c)',
      'linear-gradient(135deg,#4facfe,#00f2fe)',
      'linear-gradient(135deg,#43e97b,#38f9d7)',
      'linear-gradient(135deg,#fa709a,#fee140)',
      'linear-gradient(135deg,#a18cd1,#fbc2eb)'
    ];
    return `<div class="pcard" style="--g:${gradients[i % gradients.length]}">
      <div class="pcard-glow"></div>
      <div class="pcard-inner">
        <div class="pcard-top">
          <div class="pcard-dot"></div>
          <div class="pcard-links">
            ${p.link ? `<a href="${esc(p.link)}" target="_blank" class="pcard-btn">Live ↗</a>` : ''}
            ${p.github ? `<a href="${esc(p.github)}" target="_blank" class="pcard-btn">Code ↗</a>` : ''}
          </div>
        </div>
        <h3 class="pcard-name">${esc(p.name)}</h3>
        <p class="pcard-desc">${esc(desc.substring(0, 160))}</p>
        <div class="pcard-techs">${techs}</div>
      </div>
    </div>`;
  }).join('');

  const expList = (experience || []).slice(0, 5).map((e, i) => {
    const bullets = (e.description || []).slice(0, 3).map(b => `<li>${esc(b)}</li>`).join('');
    return `<div class="exp-card">
      <div class="exp-badge" style="background:hsl(${i * 60},70%,95%);color:hsl(${i * 60},60%,40%)">${esc((e.company || 'Co').substring(0, 2).toUpperCase())}</div>
      <div class="exp-info">
        <div class="exp-row"><h3 class="exp-t">${esc(e.title)}</h3>${e.duration ? `<span class="exp-d">${esc(e.duration)}</span>` : ''}</div>
        <p class="exp-c">${esc(e.company || '')}</p>
        ${bullets ? `<ul class="exp-bul">${bullets}</ul>` : ''}
      </div>
    </div>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(personal.name || 'Portfolio')}</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#0f0a1e;--card:rgba(255,255,255,0.04);--border:rgba(255,255,255,0.08);--text:#f0eeff;--muted:#9188b0;--radius:20px;--font:'Plus Jakarta Sans',sans-serif}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--text);overflow-x:hidden;min-height:100vh}
body::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 80% 60% at 50% 0%,rgba(99,102,241,.15),transparent),radial-gradient(ellipse 50% 40% at 100% 100%,rgba(236,72,153,.1),transparent);pointer-events:none;z-index:0}
a{color:inherit;text-decoration:none}

/* Nav */
nav{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:100;background:rgba(15,10,30,.8);backdrop-filter:blur(20px);border:1px solid var(--border);border-radius:100px;padding:10px 24px;display:flex;align-items:center;gap:32px;width:min(900px,calc(100% - 32px))}
.nav-logo{font-weight:800;font-size:.95rem;background:linear-gradient(90deg,#818cf8,#c084fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;flex:1}
.nav-links{display:flex;gap:24px;list-style:none}
.nav-links a{font-size:.8rem;color:var(--muted);font-weight:500;transition:color .2s}
.nav-links a:hover{color:var(--text)}
.hamburger{display:none;background:none;border:none;color:var(--text);font-size:1.2rem;cursor:pointer}

/* Hero */
.hero{min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:120px 24px 80px;position:relative;z-index:1}
.hero-inner{max-width:800px}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(129,140,248,.1);border:1px solid rgba(129,140,248,.25);border-radius:100px;padding:7px 18px;font-size:.8rem;color:#818cf8;margin-bottom:32px;font-weight:500}
.hero-badge-dot{width:8px;height:8px;border-radius:50%;background:#818cf8;animation:pulse 2s ease infinite}
@keyframes pulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.4);opacity:.5}}
.hero-name{font-size:clamp(3.5rem,8vw,7rem);font-weight:800;letter-spacing:-3px;line-height:.95;margin-bottom:20px}
.hero-name span{background:linear-gradient(135deg,#818cf8,#c084fc,#f472b6);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-role{font-size:1.2rem;color:var(--muted);margin-bottom:8px}
.hero-loc{font-size:.9rem;color:var(--muted);margin-bottom:40px}
.hero-btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-bottom:36px}
.btn-grad{background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;padding:13px 32px;border-radius:12px;font-weight:700;font-size:.95rem;transition:all .3s;position:relative;overflow:hidden}
.btn-grad::after{content:'';position:absolute;inset:0;background:linear-gradient(135deg,#818cf8,#c084fc);opacity:0;transition:opacity .3s}
.btn-grad:hover::after{opacity:1}
.btn-grad span{position:relative;z-index:1}
.btn-ghost{border:1px solid var(--border);color:var(--text);padding:12px 30px;border-radius:12px;font-weight:500;font-size:.95rem;transition:all .2s}
.btn-ghost:hover{border-color:rgba(129,140,248,.5);background:rgba(129,140,248,.05)}
.hero-socials{display:flex;justify-content:center;gap:16px}
.hero-socials a{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:8px 16px;font-size:.8rem;color:var(--muted);transition:all .2s}
.hero-socials a:hover{color:var(--text);border-color:rgba(129,140,248,.4)}

/* Bento grid - about+skills */
.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:20px;max-width:1100px;margin:0 auto;padding:0 24px 80px;position:relative;z-index:1}
.bcard{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:32px;overflow:hidden;position:relative}
.bcard::before{content:'';position:absolute;inset:0;background:var(--g,none);opacity:.04;pointer-events:none}
.bcard.span-7{grid-column:span 7}
.bcard.span-5{grid-column:span 5}
.bcard.span-12{grid-column:span 12}
.bc-label{font-size:.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.15em;color:var(--muted);margin-bottom:16px}
.bc-title{font-size:1.6rem;font-weight:800;letter-spacing:-.5px;margin-bottom:20px}
.about-text{font-size:.95rem;line-height:1.8;color:var(--muted)}
.skill-pills{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.skill-pill{background:rgba(129,140,248,.1);border:1px solid rgba(129,140,248,.2);border-radius:8px;padding:6px 12px;font-size:.8rem;font-weight:500;color:#a5b4fc;transition:all .2s}
.skill-pill:hover{background:rgba(129,140,248,.2)}

/* Skill bars */
.sbar{margin-bottom:16px}
.sbar-top{display:flex;justify-content:space-between;font-size:.82rem;margin-bottom:6px;font-weight:500}
.sbar-top span:last-child{color:var(--muted)}
.sbar-track{height:6px;background:rgba(255,255,255,.06);border-radius:100px;overflow:hidden}
.sbar-fill{height:100%;border-radius:100px;width:0;transition:width 1.5s cubic-bezier(.4,0,.2,1)}

/* Projects */
.proj-section{max-width:1100px;margin:0 auto;padding:0 24px 80px;position:relative;z-index:1}
.sec-head{display:flex;align-items:center;gap:20px;margin-bottom:40px}
.sec-tag{background:rgba(129,140,248,.1);border:1px solid rgba(129,140,248,.2);border-radius:8px;padding:5px 12px;font-size:.75rem;font-weight:700;color:#818cf8;text-transform:uppercase;letter-spacing:.1em}
.sec-ttl{font-size:clamp(1.8rem,3vw,2.5rem);font-weight:800;letter-spacing:-.5px}
.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
.pcard{border-radius:var(--radius);overflow:hidden;position:relative;transition:transform .3s}
.pcard:hover{transform:translateY(-6px)}
.pcard-glow{position:absolute;inset:-1px;border-radius:var(--radius);background:var(--g);opacity:.15;transition:opacity .3s}
.pcard:hover .pcard-glow{opacity:.25}
.pcard-inner{position:relative;background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:28px;height:100%}
.pcard-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.pcard-dot{width:40px;height:40px;border-radius:12px;background:var(--g);opacity:.8}
.pcard-links{display:flex;gap:8px}
.pcard-btn{font-size:.75rem;background:rgba(255,255,255,.06);border:1px solid var(--border);border-radius:7px;padding:5px 11px;color:var(--muted);transition:all .2s}
.pcard-btn:hover{color:var(--text);border-color:rgba(255,255,255,.2)}
.pcard-name{font-size:1.2rem;font-weight:800;margin-bottom:10px}
.pcard-desc{font-size:.87rem;color:var(--muted);line-height:1.7;margin-bottom:16px}
.pcard-techs{display:flex;flex-wrap:wrap;gap:6px}
.ptag{font-size:.72rem;background:rgba(255,255,255,.05);border:1px solid var(--border);border-radius:6px;padding:3px 9px;color:var(--muted)}

/* Experience */
.exp-section{max-width:1100px;margin:0 auto;padding:0 24px 80px;position:relative;z-index:1}
.exp-list{display:flex;flex-direction:column;gap:16px}
.exp-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;display:flex;gap:20px;transition:all .3s}
.exp-card:hover{border-color:rgba(129,140,248,.3);transform:translateX(4px)}
.exp-badge{width:48px;height:48px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem;flex-shrink:0}
.exp-info{flex:1}
.exp-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:4px}
.exp-t{font-size:1.05rem;font-weight:700}
.exp-d{font-size:.75rem;background:rgba(255,255,255,.05);border:1px solid var(--border);border-radius:6px;padding:3px 10px;color:var(--muted);white-space:nowrap}
.exp-c{font-size:.85rem;color:#818cf8;margin-bottom:10px}
.exp-bul{padding-left:18px;color:var(--muted);font-size:.87rem}
.exp-bul li{margin-bottom:4px}

/* Education */
.edu-section{max-width:1100px;margin:0 auto;padding:0 24px 80px;position:relative;z-index:1}
.edu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}
.edu-card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:24px;transition:all .3s}
.edu-card:hover{border-color:rgba(129,140,248,.3);transform:translateY(-3px)}
.edu-icon{font-size:2rem;margin-bottom:12px}
.edu-deg{font-weight:700;font-size:1rem;margin-bottom:4px}
.edu-inst{color:#818cf8;font-size:.85rem;margin-bottom:4px}
.edu-yr{color:var(--muted);font-size:.8rem}

/* Contact */
.contact-section{max-width:1100px;margin:0 auto;padding:0 24px 100px;position:relative;z-index:1}
.contact-box{background:linear-gradient(135deg,rgba(99,102,241,.15),rgba(168,85,247,.1));border:1px solid rgba(129,140,248,.2);border-radius:32px;padding:60px;text-align:center}
.contact-title{font-size:clamp(2rem,4vw,3.5rem);font-weight:800;letter-spacing:-1.5px;margin-bottom:12px}
.contact-sub{color:var(--muted);font-size:1rem;margin-bottom:40px}
.contact-links{display:flex;justify-content:center;flex-wrap:wrap;gap:14px}
.clink{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.05);border:1px solid var(--border);border-radius:12px;padding:12px 22px;font-size:.9rem;font-weight:500;transition:all .3s;color:var(--text)}
.clink:hover{background:rgba(129,140,248,.1);border-color:rgba(129,140,248,.4);transform:translateY(-2px)}
.clink-ico{font-size:1.2rem}

footer{text-align:center;padding:32px;color:var(--muted);font-size:.82rem;border-top:1px solid var(--border);position:relative;z-index:1}

@media(max-width:768px){
  nav{top:8px;border-radius:16px;padding:8px 16px;gap:16px}
  .nav-links{display:none}
  .hamburger{display:block}
  .nav-links.open{display:flex;position:fixed;top:64px;left:8px;right:8px;background:rgba(15,10,30,.95);flex-direction:column;padding:20px;border-radius:16px;border:1px solid var(--border);gap:16px}
  .bcard.span-7,.bcard.span-5{grid-column:span 12}
  .hero-name{font-size:clamp(2.8rem,12vw,5rem)}
  .contact-box{padding:32px 20px}
}
</style>
</head>
<body>
<nav>
  <span class="nav-logo">${esc(personal.name || 'Portfolio')}</span>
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
  <div class="hero-inner">
    <div class="hero-badge"><span class="hero-badge-dot"></span>Open to opportunities</div>
    <h1 class="hero-name"><span>${esc(personal.name || 'Your Name')}</span></h1>
    <p class="hero-role">${esc(personal.title || experience[0]?.title || 'Full Stack Developer')}</p>
    ${personal.location ? `<p class="hero-loc">📍 ${esc(personal.location)}</p>` : ''}
    <div class="hero-btns">
      <a href="#projects" class="btn-grad"><span>View Projects →</span></a>
      <a href="#contact" class="btn-ghost">Get In Touch</a>
    </div>
    <div class="hero-socials">
      ${personal.github ? `<a href="${esc(personal.github)}" target="_blank">GitHub</a>` : ''}
      ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank">LinkedIn</a>` : ''}
      ${personal.email ? `<a href="mailto:${esc(personal.email)}">Email</a>` : ''}
      ${personal.website ? `<a href="${esc(personal.website)}" target="_blank">Website</a>` : ''}
    </div>
  </div>
</div>

<div class="bento" id="about">
  <div class="bcard span-7" style="--g:linear-gradient(135deg,#6366f1,#8b5cf6)">
    <p class="bc-label">About</p>
    <h2 class="bc-title">Who I Am</h2>
    <p class="about-text">${esc(about || 'Passionate developer.')}</p>
    <div class="skill-pills">${topSkills.map(s => `<span class="skill-pill">${esc(s)}</span>`).join('')}</div>
  </div>
  <div class="bcard span-5" id="skills" style="--g:linear-gradient(135deg,#ec4899,#f59e0b)">
    <p class="bc-label">Skills</p>
    <h2 class="bc-title">Tech Stack</h2>
    ${skillBars}
  </div>
</div>

<div class="proj-section" id="projects">
  <div class="sec-head"><span class="sec-tag">Projects</span><h2 class="sec-ttl">What I've Built</h2></div>
  <div class="pgrid">${projectCards || '<p style="color:var(--muted)">No projects listed.</p>'}</div>
</div>

<div class="exp-section" id="experience">
  <div class="sec-head"><span class="sec-tag">Experience</span><h2 class="sec-ttl">Work History</h2></div>
  <div class="exp-list">${expList || '<p style="color:var(--muted)">No experience listed.</p>'}</div>
</div>

${education.length ? `<div class="edu-section" id="education">
  <div class="sec-head"><span class="sec-tag">Education</span><h2 class="sec-ttl">Academic</h2></div>
  <div class="edu-grid">${education.map(e => `
    <div class="edu-card">
      <div class="edu-icon">🎓</div>
      <p class="edu-deg">${esc(e.degree || '')}</p>
      <p class="edu-inst">${esc(e.institution || '')}</p>
      <p class="edu-yr">${esc(e.year || '')}</p>
    </div>`).join('')}
  </div>
</div>` : ''}

<div class="contact-section" id="contact">
  <div class="contact-box">
    <h2 class="contact-title">Let's work together</h2>
    <p class="contact-sub">I'm always open to new opportunities and collaborations.</p>
    <div class="contact-links">
      ${personal.email ? `<a href="mailto:${esc(personal.email)}" class="clink"><span class="clink-ico">📧</span>${esc(personal.email)}</a>` : ''}
      ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" class="clink"><span class="clink-ico">💼</span>LinkedIn Profile</a>` : ''}
      ${personal.github ? `<a href="${esc(personal.github)}" target="_blank" class="clink"><span class="clink-ico">⌨</span>GitHub Repos</a>` : ''}
      ${personal.phone ? `<a href="tel:${esc(personal.phone)}" class="clink"><span class="clink-ico">📱</span>${esc(personal.phone)}</a>` : ''}
    </div>
  </div>
</div>

<footer>© ${new Date().getFullYear()} ${esc(personal.name || 'Portfolio')} · Built with Portfolio Pro</footer>

<script>
const ham=document.getElementById('ham');const nl=document.getElementById('navLinks');
ham.onclick=()=>nl.classList.toggle('open');
nl.querySelectorAll('a').forEach(a=>a.onclick=()=>nl.classList.remove('open'));
const obs=new IntersectionObserver(e=>e.forEach(e=>{
  if(e.isIntersecting){
    document.querySelectorAll('.sbar-fill').forEach(f=>f.style.width=f.dataset.w+'%');
  }
}),{threshold:.2});
document.querySelector('#skills')&&obs.observe(document.querySelector('#skills'));
setTimeout(()=>document.querySelectorAll('.sbar-fill').forEach(f=>f.style.width=f.dataset.w+'%'),500);
</script>
</body>
</html>`;
};

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

module.exports = { generatePrism };
