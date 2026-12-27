// Keep standalone report and generator styles isolated from the portfolio.
(() => {
  if (window.self !== window.top) return;
  const host = document.createElement('div');
  const root = host.attachShadow({mode: 'open'});
  const lang = localStorage.getItem('lang') || document.documentElement.lang || 'fr';
  root.innerHTML = `<style>
    :host {display:block}
    nav {background:#101823;color:#e4ecf6;font:13px monospace;padding:14px 3%;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
    a {color:inherit;text-decoration:none}
    a:hover,a:focus-visible,.nav-logo {color:#00e5a0}
    ul {display:flex;flex-wrap:wrap;list-style:none;margin:0;padding:0;gap:18px;font-size:12px;text-transform:uppercase}
    button {display:none;background:none;color:inherit;border:1px solid #687789;border-radius:5px;font-size:20px;padding:6px 10px}
    @media(max-width:1150px) {
      button {display:block}
      ul {width:100%;display:grid;gap:0}
      li a {display:block;padding:12px}
      button[aria-expanded=false]+ul {display:none}
    }
    @media print {:host {display:none}}
  </style><nav><a class="nav-logo" href="/">// hocine.benbara</a>
  <button type="button" class="ctrl-btn menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="site-menu">☰</button>
  <ul class="nav-links" id="site-menu">
    <li><a href="/about.html"><span class="en">About</span><span class="fr">À propos</span></a></li>
    <li><a href="/skills.html"><span class="en">Skills</span><span class="fr">Compétences</span></a></li>
    <li><a href="/projects/index.html"><span class="en">Projects</span><span class="fr">Projets QA</span></a></li>
    <li><a href="/guide.html">Guide</a></li>
    <li><a href="/side.html"><span class="en">Apps</span><span class="fr">Applis</span></a></li>
    <li><a href="/qa-tools.html"><span class="en">QA Tools</span><span class="fr">Outils QA</span></a></li>
    <li><a href="/trailhead.html">Trailhead</a></li>
    <li><a href="/articles/index.html">Articles</a></li>
    <li><a href="/contact.html">Contact</a></li>
  </ul>
  </nav>`;
  root.querySelectorAll(lang.startsWith('fr') ? '.en' : '.fr').forEach(el => el.remove());
  const button = root.querySelector('button');
  const setOpen = open => {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? '×' : '☰';
  };
  button.onclick = () => setOpen(button.getAttribute('aria-expanded') !== 'true');
  root.onkeydown = event => {
    if (event.key === 'Escape') { setOpen(false); button.focus(); }
  };
  document.body.prepend(host);
})();
