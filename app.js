let apps = [];

async function load(){
  let res = await fetch('apps.json');
  apps = await res.json();
  render();
}

function flathubBadge(a){
  if(!a.flathub_id) return '';
  return `<a href="https://flathub.org/apps/${a.flathub_id}" target="_blank" rel="noopener" class="flathub-badge">
    <img width="180" alt="Get it on Flathub" src="https://flathub.org/api/badge?locale=en">
  </a>`;
}

function render(){
  let q = (document.getElementById('search').value || '').toLowerCase();
  let shown = apps.filter(a =>
    a.name.toLowerCase().includes(q) || a.beschreibung.toLowerCase().includes(q) || a.autor.toLowerCase().includes(q)
  );

  document.getElementById('list').innerHTML = shown.map(a => `
  <div class="card">
    <div class="card-top">
      ${a.icon ? `<img src="${a.icon}" onerror="this.style.display='none'">` : '<div class="icon-placeholder">📦</div>'}
      <div>
        <b>${a.name}</b>
        <small>${a.autor}</small>
      </div>
    </div>
    <p>${a.beschreibung}</p>
    <div class="row">
      ${flathubBadge(a)}
      ${a.webseite && !a.flathub_id ? `<a class="btn" href="${a.webseite}" target="_blank" rel="noopener">Go to the website</a>` : ''}
      ${a.webseite && a.flathub_id ? `<a class="btn ghost" href="${a.webseite}" target="_blank" rel="noopener">Go to the website</a>` : ''}
    </div>
  </div>`).join('') || '<p style="text-align:center;opacity:.5;padding:2rem">No app found.</p>';
}

load();
