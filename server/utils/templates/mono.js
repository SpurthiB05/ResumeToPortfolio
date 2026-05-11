/**
 * Template: MONO — Terminal / Code Aesthetic
 * Aesthetic: Developer-first, retro-terminal, green-on-black
 */
const generateMono = (data) => {
  const { personal = {}, about = '', skills = [], experience = [], projects = [], education = [], certifications = [] } = data;

  const ts = () => new Date().toISOString().replace('T', ' ').substring(0, 19);
  const skills10 = (skills || []).slice(0, 20).map(s => typeof s === 'string' ? s : s.name);

  const expItems = (experience || []).slice(0, 5).map((e, i) => {
    const bullets = (e.description || []).slice(0, 3).map(b => `<div class="line"><span class="prompt">│  ├─</span> <span class="val">${esc(b)}</span></div>`).join('');
    return `<div class="exp-block">
      <div class="line"><span class="prompt">┌─[</span><span class="key">${esc(e.title)}</span><span class="prompt">]─[</span><span class="str">${esc(e.company || 'Company')}</span><span class="prompt">]</span>${e.duration ? `<span class="comment"> # ${esc(e.duration)}</span>` : ''}</div>
      ${bullets}
      <div class="line"><span class="prompt">└──────────────────────</span></div>
    </div>`;
  }).join('');

  const projItems = (projects || []).slice(0, 6).map((p, i) => {
    const desc = Array.isArray(p.description) ? p.description.join(' ') : (p.description || '');
    const techs = (p.technologies || []).slice(0, 5).join(', ');
    return `<div class="proj-block">
      <div class="line"><span class="kw">const </span><span class="var">${esc(p.name.replace(/\s+/g, '_').toLowerCase())}</span><span class="op"> = </span><span class="punc">{</span></div>
      <div class="line">  <span class="key">name</span><span class="punc">: </span><span class="str">"${esc(p.name)}"</span><span class="punc">,</span></div>
      <div class="line">  <span class="key">description</span><span class="punc">: </span><span class="str">"${esc(desc.substring(0, 120))}"</span><span class="punc">,</span></div>
      ${techs ? `<div class="line">  <span class="key">tech</span><span class="punc">: [</span><span class="str">${techs.split(',').map(t => `"${esc(t.trim())}"`).join(', ')}</span><span class="punc">],</span></div>` : ''}
      ${p.link ? `<div class="line">  <span class="key">live</span><span class="punc">: </span><a href="${esc(p.link)}" target="_blank" class="link">"${esc(p.link)}"</a><span class="punc">,</span></div>` : ''}
      ${p.github ? `<div class="line">  <span class="key">repo</span><span class="punc">: </span><a href="${esc(p.github)}" target="_blank" class="link">"${esc(p.github)}"</a><span class="punc">,</span></div>` : ''}
      <div class="line"><span class="punc">};</span></div>
    </div>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(personal.name || 'Portfolio')} // Terminal</title>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#0c0e0c;--bg2:#111311;--text:#d4e8d4;--dim:#5a7a5a;--green:#4ade80;--cyan:#22d3ee;--yellow:#fbbf24;--red:#f87171;--purple:#c084fc;--border:#1e2e1e;--font:'JetBrains Mono',monospace}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--text);overflow-x:hidden;font-size:14px;line-height:1.6}
a{color:var(--cyan);text-decoration:none}a:hover{text-decoration:underline}
::selection{background:rgba(74,222,128,.2)}

/* Scanlines effect */
body::after{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.03) 2px,rgba(0,0,0,.03) 4px);pointer-events:none;z-index:999}

/* Nav = menubar */
nav{position:fixed;top:0;left:0;right:0;z-index:100;background:var(--bg2);border-bottom:1px solid var(--border);padding:0 24px;height:36px;display:flex;align-items:center;gap:0;font-size:.8rem}
.nav-apple{color:var(--green);margin-right:16px;font-size:1rem}
.nav-menu{display:flex;gap:0}
.nav-menu li{list-style:none}
.nav-menu a{display:block;padding:0 16px;height:36px;line-height:36px;color:var(--dim);transition:all .1s}
.nav-menu a:hover{background:rgba(74,222,128,.1);color:var(--green);text-decoration:none}
.nav-right{margin-left:auto;display:flex;gap:16px;align-items:center}
.nav-right span{color:var(--dim);font-size:.75rem}
.hamburger{display:none;background:none;border:none;color:var(--text);cursor:pointer;font-family:var(--font)}

/* Terminal window */
.window{margin:0 auto;max-width:1000px;padding:48px 24px 0}
.window-bar{background:#1a1e1a;border:1px solid var(--border);border-bottom:none;border-radius:8px 8px 0 0;padding:10px 16px;display:flex;align-items:center;gap:8px}
.dot{width:12px;height:12px;border-radius:50%}
.dot-r{background:#f87171}.dot-y{background:#fbbf24}.dot-g{background:#4ade80}
.window-title{margin-left:auto;margin-right:auto;color:var(--dim);font-size:.75rem}
.terminal{background:#0c0e0c;border:1px solid var(--border);border-radius:0 0 8px 8px;padding:24px;min-height:60vh}

/* Hero section = terminal boot */
.boot{padding-bottom:40px;border-bottom:1px solid var(--border)}
.line{margin-bottom:2px;white-space:pre-wrap;word-break:break-all}
.prompt{color:var(--green)}
.comment{color:var(--dim)}
.str{color:var(--yellow)}
.key{color:var(--cyan)}
.kw{color:var(--purple)}
.var{color:var(--text)}
.op{color:var(--dim)}
.punc{color:var(--dim)}
.val{color:var(--text)}
.link{color:var(--cyan)}
.blink{animation:blink .8s step-end infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}

/* Section headers */
.sec-cmd{margin:40px 0 20px;padding-top:40px;border-top:1px solid var(--border)}
.cmd-line{color:var(--green);font-size:.9rem;margin-bottom:12px}
.cmd-line::before{content:'$ '}
.sec-out{padding:0 0 0 2px}

/* Skills table */
.skill-table{width:100%;border-collapse:collapse;margin-bottom:8px}
.skill-table td{padding:4px 8px;font-size:.82rem}
.skill-table td:first-child{color:var(--dim);width:180px}
.skill-table td:nth-child(2){color:var(--green)}
.skill-bar-t{display:flex;align-items:center;gap:8px}
.sb-fill{height:4px;background:var(--green);border-radius:2px;transition:width 1.5s ease}
.sb-empty{flex:1;height:4px;background:var(--border);border-radius:2px}

/* Project / exp blocks */
.proj-block,.exp-block{margin-bottom:24px;padding:16px;background:rgba(255,255,255,.015);border:1px solid var(--border);border-radius:4px;transition:border-color .2s}
.proj-block:hover,.exp-block:hover{border-color:var(--green)}

/* Education */
.edu-item{margin-bottom:16px;padding-left:12px;border-left:2px solid var(--green)}

/* Contact */
.contact-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:8px;margin-top:12px}
.clink{display:flex;align-items:center;gap:12px;padding:12px;border:1px solid var(--border);border-radius:4px;color:var(--text);transition:all .2s}
.clink:hover{border-color:var(--green);background:rgba(74,222,128,.05);text-decoration:none}
.clink-ico{color:var(--green);font-size:1.1rem;flex-shrink:0}

/* Cursor */
.cursor::after{content:'█';color:var(--green);animation:blink .8s step-end infinite}

footer{padding:20px 24px;text-align:center;color:var(--dim);font-size:.75rem;border-top:1px solid var(--border);max-width:1000px;margin:0 auto}

@media(max-width:640px){
  .window{padding:36px 8px 0}
  .terminal{padding:14px}
  nav{overflow-x:auto}
  .nav-menu{gap:0}
  .nav-menu a{padding:0 10px}
}
</style>
</head>
<body>

<nav>
  <span class="nav-apple">◉</span>
  <ul class="nav-menu" id="navLinks">
    <li><a href="#about">~about</a></li>
    <li><a href="#skills">~skills</a></li>
    <li><a href="#projects">~projects</a></li>
    <li><a href="#experience">~experience</a></li>
    <li><a href="#contact">~contact</a></li>
  </ul>
  <div class="nav-right"><span id="clock">${ts()}</span></div>
</nav>

<div class="window">
  <div class="window-bar">
    <div class="dot dot-r"></div><div class="dot dot-y"></div><div class="dot dot-g"></div>
    <span class="window-title">${esc(personal.name || 'portfolio')}@terminal: ~</span>
  </div>
  <div class="terminal">

    <div class="boot" id="about">
      <div class="line"><span class="comment">## ${esc(personal.name || 'Portfolio')} — Resume Terminal v2.0.0</span></div>
      <div class="line"><span class="comment">## Booted at ${ts()}</span></div>
      <div class="line"> </div>
      <div class="line"><span class="prompt">$ </span><span class="key">whoami</span></div>
      <div class="line"><span class="val">${esc(personal.name || 'Your Name')}</span></div>
      <div class="line"> </div>
      <div class="line"><span class="prompt">$ </span><span class="key">cat</span> profile.json</div>
      <div class="line"><span class="punc">{</span></div>
      <div class="line">  <span class="key">"name"</span><span class="punc">: </span><span class="str">"${esc(personal.name || '')}"</span><span class="punc">,</span></div>
      <div class="line">  <span class="key">"role"</span><span class="punc">: </span><span class="str">"${esc(personal.title || experience[0]?.title || 'Software Developer')}"</span><span class="punc">,</span></div>
      ${personal.location ? `<div class="line">  <span class="key">"location"</span><span class="punc">: </span><span class="str">"${esc(personal.location)}"</span><span class="punc">,</span></div>` : ''}
      ${personal.email ? `<div class="line">  <span class="key">"email"</span><span class="punc">: </span><a href="mailto:${esc(personal.email)}" class="link str">"${esc(personal.email)}"</a><span class="punc">,</span></div>` : ''}
      ${personal.github ? `<div class="line">  <span class="key">"github"</span><span class="punc">: </span><a href="${esc(personal.github)}" target="_blank" class="link str">"${esc(personal.github)}"</a><span class="punc">,</span></div>` : ''}
      ${personal.linkedin ? `<div class="line">  <span class="key">"linkedin"</span><span class="punc">: </span><a href="${esc(personal.linkedin)}" target="_blank" class="link str">"${esc(personal.linkedin)}"</a><span class="punc">,</span></div>` : ''}
      <div class="line">  <span class="key">"status"</span><span class="punc">: </span><span class="str">"open_to_work"</span></div>
      <div class="line"><span class="punc">}</span></div>
      <div class="line"> </div>
      <div class="line"><span class="prompt">$ </span><span class="key">cat</span> about.txt</div>
      <div class="line"><span class="val">${esc(about || 'Passionate developer.')}</span></div>
    </div>

    <div class="sec-cmd" id="skills">
      <div class="cmd-line">ls -la skills/</div>
      <div class="sec-out">
        <table class="skill-table">
          ${skills10.slice(0, 18).map((s, i) => {
            const level = Math.floor(Math.random() * 20) + 76;
            const filled = Math.round(level / 5);
            return `<tr>
              <td class="comment">${String(i).padStart(2,'0')}_${s.replace(/\s+/g,'_').toLowerCase()}</td>
              <td>${esc(s)}</td>
              <td><div class="skill-bar-t"><div class="sb-fill" style="width:${filled*3}px"></div><div class="sb-empty"></div></div></td>
              <td class="str">${level}%</td>
            </tr>`;
          }).join('')}
        </table>
      </div>
    </div>

    <div class="sec-cmd" id="projects">
      <div class="cmd-line">cat projects/index.js</div>
      <div class="sec-out">${projItems || '<div class="line comment">// No projects found</div>'}</div>
    </div>

    <div class="sec-cmd" id="experience">
      <div class="cmd-line">git log --oneline --decorate experience/</div>
      <div class="sec-out">${expItems || '<div class="line comment">// No experience entries</div>'}</div>
    </div>

    ${education.length ? `<div class="sec-cmd" id="education">
      <div class="cmd-line">cat education/README.md</div>
      <div class="sec-out">
        ${education.map(e => `<div class="edu-item">
          <div class="line"><span class="str">${esc(e.degree || '')}</span></div>
          <div class="line"><span class="key">${esc(e.institution || '')}</span>${e.year ? `<span class="comment"> // ${esc(e.year)}</span>` : ''}</div>
        </div>`).join('')}
      </div>
    </div>` : ''}

    <div class="sec-cmd" id="contact">
      <div class="cmd-line">contact --all</div>
      <div class="sec-out">
        <div class="line comment"># Available contact channels:</div>
        <div class="contact-grid">
          ${personal.email ? `<a href="mailto:${esc(personal.email)}" class="clink"><span class="clink-ico">📧</span><div><div class="comment" style="font-size:.7rem">email</div><div>${esc(personal.email)}</div></div></a>` : ''}
          ${personal.linkedin ? `<a href="${esc(personal.linkedin)}" target="_blank" class="clink"><span class="clink-ico">💼</span><div><div class="comment" style="font-size:.7rem">linkedin</div><div>View Profile</div></div></a>` : ''}
          ${personal.github ? `<a href="${esc(personal.github)}" target="_blank" class="clink"><span class="clink-ico">⌨</span><div><div class="comment" style="font-size:.7rem">github</div><div>Browse Repos</div></div></a>` : ''}
          ${personal.phone ? `<a href="tel:${esc(personal.phone)}" class="clink"><span class="clink-ico">📱</span><div><div class="comment" style="font-size:.7rem">phone</div><div>${esc(personal.phone)}</div></div></a>` : ''}
        </div>
      </div>
    </div>

    <div style="margin-top:32px">
      <div class="line"><span class="prompt">$ </span><span class="cursor"></span></div>
    </div>

  </div>
</div>

<footer>© ${new Date().getFullYear()} ${esc(personal.name || 'Portfolio')} · Built with Portfolio Pro · ${ts()}</footer>

<script>
// Live clock
setInterval(()=>{
  const el=document.getElementById('clock');
  if(el)el.textContent=new Date().toISOString().replace('T',' ').substring(0,19);
},1000);
// Hamburger
const ham=document.getElementById('ham');
const nl=document.getElementById('navLinks');
if(ham)ham.onclick=()=>nl.classList.toggle('open');
</script>
</body>
</html>`;
};

function esc(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

module.exports = { generateMono };
