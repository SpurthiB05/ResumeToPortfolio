/**
 * Template: NEXUS — Dark Glassmorphism with animated particles
 * Aesthetic: Futuristic / Tech / Dark
 */
const generateNexus = (data) => {
  const { personal = {}, about = '', skills = [], skillCategories = [], experience = [], projects = [], education = [], certifications = [] } = data;
  const initials = (personal.name || 'PF').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  const skillBars = (skills || []).slice(0, 14).map((s, i) => {
    const name = typeof s === 'string' ? s : s.name;
    const level = typeof s === 'object' ? s.level : Math.floor(Math.random() * 20) + 76;
    return `<div class="skill-row" style="animation-delay:${i * 0.05}s">
      <div class="skill-meta"><span class="skill-name">${esc(name)}</span><span class="skill-pct">${level}%</span></div>
      <div class="skill-track"><div class="skill-fill" data-w="${level}"></div></div>
    </div>`;
  }).join('');

  const projectCards = (projects || []).slice(0, 6).map((p, i) => {
    const desc = Array.isArray(p.description) ? p.description.join(' ') : (p.description || '');
    const techs = (p.technologies || []).slice(0, 5).map(t => `<span class="tag">${esc(t)}</span>`).join('');
    return `<div class="proj-card" style="animation-delay:${i * 0.1}s">
      <div class="proj-top">
        <div class="proj-icon">◈</div>
        <div class="proj-links">
          ${p.link ? `<a href="${esc(p.link)}" target="_blank">Live ↗</a>` : ''}
          ${p.github ? `<a href="${esc(p.github)}" target="_blank">Code ↗</a>` : ''}
        </div>
      </div>
      <h3 class="proj-title">${esc(p.name)}</h3>
      <p class="proj-desc">${esc(desc.substring(0, 180))}</p>
      <div class="proj-tags">${techs}</div>
    </div>`;
  }).join('');

  const expItems = (experience || []).slice(0, 5).map((e, i) => {
    const bullets = (e.description || []).slice(0, 3).map(b => `<li>${esc(b)}</li>`).join('');
    return `<div class="exp-item" style="animation-delay:${i * 0.1}s">
      <div class="exp-dot"></div>
      <div class="exp-body">
        <div class="exp-header">
          <div><h3 class="exp-title">${esc(e.title)}</h3><p class="exp-co">${esc(e.company || '')}</p></div>
          ${e.duration ? `<span class="exp-dur">${esc(e.duration)}</span>` : ''}
        </div>
        ${bullets ? `<ul class="exp-bullets">${bullets}</ul>` : ''}
      </div>
    </div>`;
  }).join('');

  const eduItems = (education || []).map(e => `
    <div class="edu-card">
      <div class="edu-icon">⬡</div>
      <div><p class="edu-deg">${esc(e.degree || '')}</p><p class="edu-inst">${esc(e.institution || '')}</p><p class="edu-yr">${esc(e.year || '')}</p></div>
    </div>`).join('');

  const catBadges = (skillCategories || []).map(c => 
    `<div class="cat-badge"><span class="cat-name">${esc(c.category)}</span><span class="cat-count">${c.skills.length}</span></div>`
  ).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(personal.name || 'Portfolio')} — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#050810;--surface:#0d1220;--glass:rgba(255,255,255,0.04);--border:rgba(255,255,255,0.08);--accent:#00f5d4;--accent2:#7b5ea7;--text:#e8eaf0;--muted:#6b7280;--radius:16px;--font:'Space Grotesk',sans-serif;--mono:'Space Mono',monospace}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--text);overflow-x:hidden;line-height:1.6}
a{color:var(--accent);text-decoration:none}
a:hover{opacity:.8}

/* Particles canvas */
#canvas{position:fixed;inset:0;z-index:0;pointer-events:none}

/* Layout */
.wrap{position:relative;z-index:1}

/* Nav */
nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:16px 40px;display:flex;align-items:center;justify-content:space-between;background:rgba(5,8,16,.8);backdrop-filter:blur(20px);border-bottom:1px solid var(--border)}
.nav-logo{font-family:var(--mono);font-size:.9rem;color:var(--accent)}
.nav-links{display:flex;gap:32px;list-style:none}
.nav-links a{color:var(--muted);font-size:.85rem;font-weight:500;transition:color .2s}
.nav-links a:hover{color:var(--text)}
.hamburger{display:none;background:none;border:none;color:var(--text);font-size:1.4rem;cursor:pointer}

/* Hero */
.hero{min-height:100vh;display:flex;align-items:center;padding:100px 40px 60px;max-width:1200px;margin:0 auto;gap:60px}
.hero-left{flex:1}
.hero-chip{display:inline-flex;align-items:center;gap:8px;background:rgba(0,245,212,.08);border:1px solid rgba(0,245,212,.2);border-radius:100px;padding:6px 16px;font-size:.8rem;color:var(--accent);margin-bottom:28px;font-family:var(--mono)}
.hero-chip::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--accent);animation:blink 1.5s ease infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
.hero-name{font-size:clamp(2.8rem,6vw,5rem);font-weight:700;line-height:1.05;letter-spacing:-2px;margin-bottom:16px}
.hero-name span{display:block;background:linear-gradient(135deg,#fff 30%,var(--accent));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hero-role{font-size:1.1rem;color:var(--muted);margin-bottom:8px}
.hero-loc{font-size:.9rem;color:var(--muted);margin-bottom:36px;font-family:var(--mono)}
.hero-btns{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px}
.btn-primary{background:var(--accent);color:#050810;padding:12px 28px;border-radius:8px;font-weight:700;font-size:.9rem;transition:all .2s}
.btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,245,212,.3);color:#050810}
.btn-ghost{border:1px solid var(--border);color:var(--text);padding:12px 28px;border-radius:8px;font-weight:500;font-size:.9rem;transition:all .2s}
.btn-ghost:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-2px)}
.socials{display:flex;gap:20px}
.socials a{color:var(--muted);font-size:.85rem;font-family:var(--mono);transition:color .2s}
.socials a:hover{color:var(--accent)}
.hero-right{flex:0 0 auto}
.avatar{width:240px;height:240px;border-radius:28px;background:linear-gradient(135deg,var(--accent2),var(--accent));display:flex;align-items:center;justify-content:center;font-size:5rem;font-weight:700;color:#fff;font-family:var(--mono);position:relative;animation:float 6s ease-in-out infinite}
.avatar::after{content:'';position:absolute;inset:-2px;border-radius:30px;background:linear-gradient(135deg,var(--accent),var(--accent2));z-index:-1;opacity:.5;filter:blur(20px)}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}

/* Sections */
section{padding:100px 40px;max-width:1200px;margin:0 auto}
.sec-label{font-family:var(--mono);font-size:.75rem;color:var(--accent);letter-spacing:.2em;text-transform:uppercase;margin-bottom:8px}
.sec-title{font-size:clamp(2rem,3vw,2.8rem);font-weight:700;letter-spacing:-1px;margin-bottom:16px}
.sec-line{width:60px;height:3px;background:linear-gradient(90deg,var(--accent),transparent);margin-bottom:60px;border-radius:2px}

/* About */
.about-text{font-size:1.1rem;line-height:1.9;color:var(--muted);max-width:720px}
.about-cats{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}
.cat-badge{display:flex;align-items:center;gap:8px;background:var(--glass);border:1px solid var(--border);border-radius:8px;padding:8px 14px}
.cat-name{font-size:.8rem;font-weight:600}
.cat-count{background:rgba(0,245,212,.15);color:var(--accent);font-size:.7rem;font-family:var(--mono);padding:2px 7px;border-radius:100px}

/* Skills */
.skill-row{margin-bottom:20px;opacity:0;transform:translateX(-20px);transition:all .5s ease}
.skill-row.visible{opacity:1;transform:translateX(0)}
.skill-meta{display:flex;justify-content:space-between;margin-bottom:8px}
.skill-name{font-size:.9rem;font-weight:500}
.skill-pct{font-family:var(--mono);font-size:.8rem;color:var(--accent)}
.skill-track{height:6px;background:var(--border);border-radius:100px;overflow:hidden}
.skill-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,var(--accent2),var(--accent));width:0;transition:width 1.4s cubic-bezier(.4,0,.2,1)}

/* Projects */
.proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:24px}
.proj-card{background:var(--glass);border:1px solid var(--border);border-radius:var(--radius);padding:28px;transition:all .3s;opacity:0;transform:translateY(20px)}
.proj-card.visible{opacity:1;transform:translateY(0)}
.proj-card:hover{border-color:rgba(0,245,212,.3);transform:translateY(-4px);box-shadow:0 20px 60px rgba(0,245,212,.08)}
.proj-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.proj-icon{font-size:1.8rem;color:var(--accent)}
.proj-links{display:flex;gap:12px}
.proj-links a{font-size:.8rem;font-family:var(--mono);color:var(--muted);border:1px solid var(--border);padding:4px 10px;border-radius:6px;transition:all .2s}
.proj-links a:hover{color:var(--accent);border-color:var(--accent)}
.proj-title{font-size:1.15rem;font-weight:700;margin-bottom:10px}
.proj-desc{font-size:.9rem;color:var(--muted);line-height:1.7;margin-bottom:16px}
.proj-tags{display:flex;flex-wrap:wrap;gap:8px}
.tag{font-size:.75rem;font-family:var(--mono);background:rgba(123,94,167,.15);color:#c4b5fd;border-radius:6px;padding:3px 10px}

/* Experience */
.timeline{position:relative;padding-left:32px}
.timeline::before{content:'';position:absolute;left:7px;top:0;bottom:0;width:1px;background:linear-gradient(to bottom,var(--accent),transparent)}
.exp-item{position:relative;margin-bottom:48px;opacity:0;transform:translateX(-16px);transition:all .5s ease}
.exp-item.visible{opacity:1;transform:translateX(0)}
.exp-dot{position:absolute;left:-28px;top:6px;width:14px;height:14px;border-radius:50%;background:var(--bg);border:2px solid var(--accent);box-shadow:0 0 10px rgba(0,245,212,.4)}
.exp-body{background:var(--glass);border:1px solid var(--border);border-radius:var(--radius);padding:24px}
.exp-header{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;flex-wrap:wrap}
.exp-title{font-size:1.05rem;font-weight:700}
.exp-co{color:var(--accent);font-size:.9rem;margin-top:2px}
.exp-dur{font-family:var(--mono);font-size:.75rem;color:var(--muted);background:var(--glass);border:1px solid var(--border);padding:4px 10px;border-radius:6px;white-space:nowrap}
.exp-bullets{padding-left:20px;color:var(--muted);font-size:.9rem}
.exp-bullets li{margin-bottom:6px}

/* Education */
.edu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}
.edu-card{background:var(--glass);border:1px solid var(--border);border-radius:var(--radius);padding:24px;display:flex;gap:18px;align-items:flex-start;transition:all .3s}
.edu-card:hover{border-color:rgba(0,245,212,.3);transform:translateY(-2px)}
.edu-icon{font-size:1.6rem;color:var(--accent);flex-shrink:0}
.edu-deg{font-weight:700;font-size:.95rem;margin-bottom:4px}
.edu-inst{color:var(--accent);font-size:.85rem;margin-bottom:4px}
.edu-yr{color:var(--muted);font-size:.8rem;font-family:var(--mono)}

/* Contact */
.contact-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;max-width:700px}
.contact-card{background:var(--glass);border:1px solid var(--border);border-radius:var(--radius);padding:20px;display:flex;align-items:center;gap:16px;transition:all .3s;color:var(--text)}
.contact-card:hover{border-color:rgba(0,245,212,.3);transform:translateY(-2px)}
.contact-ico{width:44px;height:44px;border-radius:10px;background:rgba(0,245,212,.1);display:flex;align-items:center;justify-content:center;font-size:1.3rem;flex-shrink:0}
.contact-lbl{font-size:.75rem;color:var(--muted);font-family:var(--mono)}
.contact-val{font-size:.9rem;font-weight:600}

/* Footer */
footer{text-align:center;padding:40px;color:var(--muted);font-size:.85rem;font-family:var(--mono);border-top:1px solid var(--border)}

/* Mobile */
@media(max-width:768px){
  nav{padding:14px 20px}
  .nav-links{display:none;position:fixed;top:60px;left:0;right:0;background:var(--surface);flex-direction:column;padding:20px;border-bottom:1px solid var(--border);gap:20px}
  .nav-links.open{display:flex}
  .hamburger{display:block}
  .hero{flex-direction:column;padding:100px 20px 60px;text-align:center}
  .hero-btns,.socials{justify-content:center}
  .avatar{width:160px;height:160px;font-size:3.5rem}
  section{padding:60px 20px}
  .proj-grid{grid-template-columns:1fr}
}
</style>
</head>
<body>
<canvas id="canvas"></canvas>
<div class="wrap">

<nav id="nav">
  <span class="nav-logo">${esc(personal.name || 'Portfolio')}.js</span>
  <ul class="nav-links" id="navLinks">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <button class="hamburger" id="ham">☰</button>
</nav>

<section class="hero">
  <div class="hero-left">
    <div class="hero-chip">🟢 Available for work</div>
    <h1 class="hero-name">
      <span>Hi, I'm</span>
      ${esc(personal.name || 'Your Name')}
    </h1>
    <p class="hero-role">${esc(personal.title || experience[0]?.title || 'Software Developer')}</p>
    ${personal.location ? `<p class="hero-loc">◎ ${esc(personal.location)}</p>` : ''}
    <div class="hero-btns">
      <a href="#projects" class="btn-primary">View Projects</a>
      <a href="#contact" class="btn-ghost">Contact Me</a>
    </div>
    <div class="socials">
      ${personal.github ? `<a href="${esc(personal.github)}" target="_blank">GitHub ↗</a>` : ''}
      ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank">LinkedIn ↗</a>` : ''}
      ${personal.email ? `<a href="mailto:${esc(personal.email)}">Email ↗</a>` : ''}
    </div>
  </div>
  <div class="hero-right">
    <div class="avatar">${initials}</div>
  </div>
</section>

<section id="about">
  <p class="sec-label">// About</p>
  <h2 class="sec-title">Who I Am</h2>
  <div class="sec-line"></div>
  <p class="about-text">${esc(about || 'Passionate developer building great software.')}</p>
  ${catBadges ? `<div class="about-cats">${catBadges}</div>` : ''}
</section>

<section id="skills">
  <p class="sec-label">// Skills</p>
  <h2 class="sec-title">Tech Stack</h2>
  <div class="sec-line"></div>
  <div style="max-width:700px">${skillBars}</div>
</section>

<section id="projects">
  <p class="sec-label">// Projects</p>
  <h2 class="sec-title">What I've Built</h2>
  <div class="sec-line"></div>
  <div class="proj-grid">${projectCards}</div>
</section>

<section id="experience">
  <p class="sec-label">// Experience</p>
  <h2 class="sec-title">Work History</h2>
  <div class="sec-line"></div>
  <div class="timeline">${expItems}</div>
</section>

${education.length ? `<section id="education">
  <p class="sec-label">// Education</p>
  <h2 class="sec-title">Academic Background</h2>
  <div class="sec-line"></div>
  <div class="edu-grid">${eduItems}</div>
</section>` : ''}

<section id="contact">
  <p class="sec-label">// Contact</p>
  <h2 class="sec-title">Get In Touch</h2>
  <div class="sec-line"></div>
  <div class="contact-grid">
    ${personal.email ? `<a href="mailto:${esc(personal.email)}" class="contact-card"><div class="contact-ico">📧</div><div><p class="contact-lbl">Email</p><p class="contact-val">${esc(personal.email)}</p></div></a>` : ''}
    ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" class="contact-card"><div class="contact-ico">💼</div><div><p class="contact-lbl">LinkedIn</p><p class="contact-val">View Profile</p></div></a>` : ''}
    ${personal.github ? `<a href="${esc(personal.github)}" target="_blank" class="contact-card"><div class="contact-ico">⌨</div><div><p class="contact-lbl">GitHub</p><p class="contact-val">View Repos</p></div></a>` : ''}
    ${personal.phone ? `<a href="tel:${esc(personal.phone)}" class="contact-card"><div class="contact-ico">📱</div><div><p class="contact-lbl">Phone</p><p class="contact-val">${esc(personal.phone)}</p></div></a>` : ''}
  </div>
</section>

<footer>
  <p>© ${new Date().getFullYear()} ${esc(personal.name || 'Portfolio')} · Built with Portfolio Pro</p>
</footer>
</div>

<script>
// Particle canvas
const canvas=document.getElementById('canvas');
const ctx=canvas.getContext('2d');
let particles=[];
const resize=()=>{canvas.width=innerWidth;canvas.height=innerHeight};
resize();window.addEventListener('resize',resize);
for(let i=0;i<80;i++)particles.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.5+.5,dx:(Math.random()-.5)*.3,dy:(Math.random()-.5)*.3,a:Math.random()*.4+.1});
const animate=()=>{ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.x+=p.dx;p.y+=p.dy;if(p.x<0||p.x>canvas.width)p.dx*=-1;if(p.y<0||p.y>canvas.height)p.dy*=-1;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=\`rgba(0,245,212,\${p.a})\`;ctx.fill()});requestAnimationFrame(animate)};
animate();

// Nav
const ham=document.getElementById('ham');
const navLinks=document.getElementById('navLinks');
ham.onclick=()=>navLinks.classList.toggle('open');
navLinks.querySelectorAll('a').forEach(a=>a.onclick=()=>navLinks.classList.remove('open'));

// Scroll animations
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      if(e.target.closest('#skills')){
        document.querySelectorAll('.skill-fill').forEach(f=>{f.style.width=f.dataset.w+'%'});
      }
    }
  });
},{threshold:.1});
document.querySelectorAll('.skill-row,.proj-card,.exp-item').forEach(el=>obs.observe(el));

// Trigger visible on load for above-fold
setTimeout(()=>{
  document.querySelectorAll('.skill-row,.proj-card,.exp-item').forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight){el.classList.add('visible')}
  });
  document.querySelectorAll('.skill-fill').forEach(f=>{f.style.width=f.dataset.w+'%'});
},300);
</script>
</body>
</html>`;
};

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

module.exports = { generateNexus };
