// ═══════════════════════════════════════════════════════════════════
//  DIRECTORES TÉCNICOS · Sport Business
//  Se guardan en la misma tabla `players` (empresa = 'sportbusiness'),
//  marcados con stats_source = 'tecnico' y el perfil completo en `stats` (JSON).
//  Así no hace falta tocar la estructura de la base compartida con Scout Fútbol.
// ═══════════════════════════════════════════════════════════════════

const DT_SOURCE = 'tecnico';
const DT_IMG = '/img/tecnicos/';

// Perfil incluido de fábrica: se muestra mientras no haya técnicos guardados en la base.
// Desde el admin se puede "Editar y guardar" para pasarlo a la base y modificarlo.
const DT_SEED = [{
  id: 'memo-lopez',
  _seed: true,
  nombre: 'Diego López',
  apodo: 'Memo',
  nombreCompleto: 'Luis Diego López Breijo',
  nacimiento: '22 de agosto de 1974',
  fechaNac: '1974-08-22',
  lugar: 'Montevideo, Uruguay',
  nacionalidad: 'Uruguaya',
  pasaporte: 'Pasaporte europeo',
  idiomas: 'Español · Italiano · Inglés',
  comoJugador: 'Defensa central / lateral derecho',
  ultimo: 'River Plate (URU) · 2025',
  foto: DT_IMG + 'memo-lopez/retrato.jpg',
  fondo: DT_IMG + 'memo-lopez/estadio.jpg',
  fotoCuerpo: DT_IMG + 'memo-lopez/aplaude.webp',
  fotoIdea: DT_IMG + 'memo-lopez/gesto.webp',
  fotoJugador: DT_IMG + 'memo-lopez/jugador.webp',
  actualizado: 'diciembre de 2026',
  kpis: [
    { n: '252', l: 'Partidos', s: 'como entrenador principal' },
    { n: '8', l: 'Clubes', s: 'dirigidos como DT' },
    { n: '4', l: 'Países', s: 'Italia · Uruguay · Chile · Ecuador' },
    { n: '+400', l: 'Partidos', s: 'como jugador profesional' },
  ],
  carrera: [
    { anios: '2025', club: 'River Plate', pais: 'URU', liga: 'Primera División', escudo: DT_IMG + 'escudos/river.png', nota: 'Último club' },
    { anios: '2023 – 2024', club: 'Barcelona SC', pais: 'ECU', liga: 'LigaPro Serie A · Copa Libertadores', escudo: DT_IMG + 'escudos/barcelona-sc.png' },
    { anios: '2022', club: 'Universidad de Chile', pais: 'CHI', liga: 'Primera División', escudo: DT_IMG + 'escudos/u-de-chile.png' },
    { anios: '2020', club: 'Brescia', pais: 'ITA', liga: 'Serie A y Serie B', escudo: DT_IMG + 'escudos/brescia.png' },
    { anios: '2018 – 2019', club: 'Peñarol', pais: 'URU', liga: 'Primera División', escudo: DT_IMG + 'escudos/penarol.png', nota: 'Campeón uruguayo 2018', destacado: true },
    { anios: '2017 – 2018', club: 'Cagliari', pais: 'ITA', liga: 'Serie A', escudo: DT_IMG + 'escudos/cagliari.png' },
    { anios: '2017', club: 'Palermo', pais: 'ITA', liga: 'Serie A', escudo: DT_IMG + 'escudos/palermo.png' },
    { anios: '2014 – 2015', club: 'Bologna', pais: 'ITA', liga: 'Serie B', escudo: DT_IMG + 'escudos/bologna.png' },
    { anios: '2013 – 2014', club: 'Cagliari', pais: 'ITA', liga: 'Serie A', escudo: DT_IMG + 'escudos/cagliari.png' },
    { anios: '2011 – 2013', club: 'Cagliari', pais: 'ITA', liga: 'Juveniles, Primavera y ayudante', escudo: DT_IMG + 'escudos/cagliari.png' },
  ],
  premio: { titulo: 'Mejor entrenador 2018', org: 'Asociación Uruguaya de Fútbol', img: DT_IMG + 'memo-lopez/premio-auf.jpg' },
  titulos: [
    { anio: '2018', nombre: 'Clausura', club: 'Peñarol' },
    { anio: '2018', nombre: 'Campeón Uruguayo', club: 'Peñarol' },
    { anio: '2019', nombre: 'Apertura', club: 'Peñarol' },
  ],
  jugador: [
    { anios: '1992 – 1996', club: 'River Plate', pais: 'URU', escudo: DT_IMG + 'escudos/river.png' },
    { anios: '1996 – 1998', club: 'Racing Santander', pais: 'ESP', escudo: DT_IMG + 'escudos/racing-santander.png' },
    { anios: '1998 – 2010', club: 'Cagliari', pais: 'ITA', escudo: DT_IMG + 'escudos/cagliari.png' },
    { anios: '1994 – 2005', club: 'Selección Uruguaya', pais: 'URU', escudo: DT_IMG + 'escudos/uruguay.png' },
  ],
  jugadorDatos: [
    { n: '1995', l: 'Campeón Copa América' },
    { n: '39', l: 'Partidos con la selección' },
    { n: '12', l: 'Temporadas en Cagliari' },
  ],
  idea: [
    'Diego López reúne más de dos décadas en la élite, como jugador y como entrenador, con gran experiencia en una de las principales ligas de Europa y en clubes grandes de Latinoamérica como Peñarol, Universidad de Chile y Barcelona de Guayaquil.',
    'Sus equipos se caracterizan por una presión alta, la tenencia de la pelota y transiciones rápidas de defensa a ataque. El objetivo es siempre ganar, con un equipo protagonista y sin descuidar el equilibrio defensivo.',
  ],
  tags: ['Presión alta', 'Tenencia', 'Transiciones rápidas', 'Protagonismo', 'Equilibrio defensivo'],
  tacticas: [
    { sistema: '4-4-2', titulo: 'Sistema base', contexto: 'El dibujo del Peñarol campeón uruguayo 2018: doble cinco y doble nueve. En Barcelona SC (2023) repitió los dos puntas con extremos abiertos por banda.', fuente: 'El Observador (ago. 2018) · ESPN (2023)', url: 'https://www.elobservador.com.uy/nota/dudas-y-certezas-de-diego-lopez-2018814500' },
    { sistema: '3-5-2', titulo: 'Variante con línea de tres', contexto: 'Cagliari 2017-18 en la Serie A: tres centrales, carrileros profundos y dos delanteros.', fuente: 'Formación oficial Cagliari - Inter, 25/11/2017 (inter.it)', url: 'https://www.inter.it/it/notizie/2017-11-25-le-formazioni-ufficiali-di-cagliari-inter' },
  ],
  pedagogicos: ['Conciencia', 'Salud', 'Progresividad', 'Sistematización', 'Motivación', 'Individualización', 'Multilateralidad', 'Variabilidad de las acciones'],
  carga: ['Incremento de la carga', 'Ondulatorio de la carga', 'Repetición', 'Continuidad', 'Especificidad'],
  cargaNota: 'La especificidad permite conocer el alcance de las posibilidades de los deportistas, que viven las acciones propias del deporte y logran una adaptación en lo psicológico y cognitivo, como en lo metabólico y funcional.',
  contactoNombre: 'Pablo Rivero',
  contactoTel: '+598 99 180 056',
  cvPdf: DT_IMG + 'memo-lopez/CV_Diego_Memo_Lopez_2026.pdf',
  cvPdfEn: DT_IMG + 'memo-lopez/CV_Diego_Memo_Lopez_2026_EN.pdf',
}];

const dtEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// links de imágenes/PDF: http(s) o rutas del propio sitio (nunca javascript: ni otros esquemas)
const dtUrl = s => { const v = String(s || '').trim(); return (/^https?:\/\//i.test(v) || (v && !v.includes(':'))) ? dtEsc(v) : ''; };

// ─── DATOS ───
function dtRowToCoach(r) {
  const s = (r.stats && typeof r.stats === 'object' && !Array.isArray(r.stats)) ? r.stats : {};
  return { ...s, id: r.id, nombre: r.nombre || s.nombre || '', foto: r.foto || s.foto || '', _db: true };
}
function dtCoachToRow(c) {
  const { id, _db, _seed, ...perfil } = c;
  return {
    empresa: 'sportbusiness',
    nombre: c.nombre,
    posicion: 'Director Técnico',
    club: c.ultimo || '',
    nacionalidad: c.nacionalidad || '',
    nacimiento: c.nacimiento || '',
    foto: c.foto || '',
    bio: (c.idea || [])[0] || '',
    trayectoria: (c.carrera || []).map(x => `${x.anios} · ${x.club} · ${x.liga}`).join('\n'),
    stats: perfil,
    stats_source: DT_SOURCE,
    stats_updated_at: new Date().toISOString(),
  };
}

let _dtDbPromise = null;
async function dtGetDb(force = false) {
  if (force || !_dtDbPromise) {
    _dtDbPromise = (async () => {
      try {
        const { data, error } = await sb.from('players').select('*')
          .eq('empresa', 'sportbusiness').eq('stats_source', DT_SOURCE)
          .order('created_at', { ascending: true });
        if (error) throw error;
        return data.map(dtRowToCoach);
      } catch (e) { console.warn('Técnicos: no se pudo leer la base', e); return null; }
    })();
  }
  return _dtDbPromise;
}
// Lo que ve el público: los de la base; si todavía no hay ninguno, el perfil incluido.
async function dtGetCoaches(force = false) {
  const db = await dtGetDb(force);
  return (db && db.length) ? db : DT_SEED;
}

// ─── LISTADO ───
let _dtCache = [];
async function renderTecnicos() {
  const grid = document.getElementById('dt-grid');
  const label = document.getElementById('dt-count-label');
  label.textContent = 'Cargando...';
  grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1"><span>⏳</span><p>Cargando técnicos...</p></div>';
  _dtCache = await dtGetCoaches();
  label.textContent = _dtCache.length + (_dtCache.length === 1 ? ' director técnico' : ' directores técnicos');
  grid.innerHTML = _dtCache.map((c, i) => {
    const crests = [...new Set((c.carrera || []).map(x => x.escudo).filter(Boolean))].slice(0, 7);
    const ult = (c.carrera || [])[0];
    return `<div class="dt-card" onclick="showTecnico(${i})">
      <div class="dt-card-foto" style="background-image:url('${dtUrl(c.foto)}')"></div>
      <div class="dt-card-body">
        <span class="dt-chip">Director técnico</span>
        <div class="dt-card-name">${dtEsc(c.nombre)}${c.apodo ? ` <em>“${dtEsc(c.apodo)}”</em>` : ''}</div>
        <div class="dt-card-meta">${dtEsc(c.nacionalidad || '')}${ult ? ' · Último club: ' + dtEsc(ult.club) + ' (' + dtEsc(ult.anios) + ')' : ''}</div>
        <div class="dt-card-crests">${crests.map(u => `<img src="${dtUrl(u)}" alt="" loading="lazy">`).join('')}</div>
      </div>
      <div class="dt-card-cta">→</div>
    </div>`;
  }).join('');
}

// ─── PERFIL ───
function dtAge(c) {
  if (!c.fechaNac) return '';
  const b = new Date(c.fechaNac + 'T12:00:00'); if (isNaN(b)) return '';
  const n = new Date(); let a = n.getFullYear() - b.getFullYear();
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
  return a + ' años';
}
const DT_TROPHY = `<svg viewBox="0 0 40 48"><defs><linearGradient id="dtg" x1="0" x2="1"><stop offset="0" stop-color="#8a6d1c"/><stop offset=".5" stop-color="#f3d77a"/><stop offset="1" stop-color="#8a6d1c"/></linearGradient></defs><path d="M10 4h20v8c0 8-4 14-10 15-6-1-10-7-10-15z" fill="url(#dtg)"/><path d="M10 7H4c0 6 3 9 7 10M30 7h6c0 6-3 9-7 10" fill="none" stroke="#d4ad3a" stroke-width="2"/><rect x="17" y="27" width="6" height="8" fill="#b8932a"/><rect x="11" y="35" width="18" height="5" rx="1" fill="#2a2f36"/><rect x="9" y="40" width="22" height="5" rx="1" fill="#1b1f24"/></svg>`;

function showTecnico(idx) {
  const c = _dtCache[idx];
  if (!c) return;
  window.location.hash = 'tecnico-' + c.id;
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('topbar-title').textContent = c.nombre;
  const sec = document.getElementById('section-tecnico');
  const partes = String(c.nombre || '').trim().split(/\s+/);
  const nombreHTML = partes.length > 1 ? `<span>${dtEsc(partes.slice(0, -1).join(' '))}</span><span>${dtEsc(partes.slice(-1)[0])}</span>` : `<span>${dtEsc(c.nombre)}</span>`;
  const edad = dtAge(c);
  let n = 0; const num = () => String(++n).padStart(2, '0');
  const wa = c.contactoTel ? 'https://wa.me/' + String(c.contactoTel).replace(/\D/g, '') + '?text=' + encodeURIComponent('Hola, quisiera información sobre el entrenador ' + c.nombre + '.') : '';

  sec.innerHTML = `
  <div class="dt-hero">
    <div class="dt-hero-bg" style="background-image:url('${dtUrl(c.fondo)}')"></div>
    <div class="dt-hero-photo" style="background-image:url('${dtUrl(c.foto)}')"></div>
    <div class="dt-hero-inner">
      <span class="dt-chip">Director técnico</span>
      <div class="dt-hero-name">${nombreHTML}</div>
      ${c.apodo ? `<div class="dt-hero-apodo">“${dtEsc(c.apodo)}”</div>` : ''}
      <div class="dt-hero-sub">
        ${c.nacionalidad ? `<span><b>${dtEsc(c.nacionalidad)}</b></span>` : ''}
        ${edad ? `<span>${edad}</span>` : ''}
        ${c.pasaporte ? `<span>${dtEsc(c.pasaporte)}</span>` : ''}
        ${c.ultimo ? `<span>Último club: <b>${dtEsc(c.ultimo)}</b></span>` : ''}
      </div>
      <div class="dt-hero-actions">
        ${wa ? `<a class="dt-btn primary" href="${wa}" target="_blank" rel="noopener">💬 Consultar por WhatsApp</a>` : ''}
        ${c.cvPdf ? `<a class="dt-btn" href="${dtUrl(c.cvPdf)}" target="_blank" rel="noopener">⬇ CV en PDF</a>` : ''}
        ${c.cvPdfEn ? `<a class="dt-btn" href="${dtUrl(c.cvPdfEn)}" target="_blank" rel="noopener">⬇ CV (English)</a>` : ''}
        <button class="dt-btn" onclick="dtShare()">🔗 Compartir perfil</button>
      </div>
    </div>
  </div>

  <div class="dt-wrap">
    ${(c.kpis || []).length ? `<div class="dt-kpis">${c.kpis.map(k => `
      <div class="dt-kpi"><div class="dt-kpi-n" data-count="${dtEsc(k.n)}">${dtEsc(k.n)}</div><div class="dt-kpi-l">${dtEsc(k.l)}</div><div class="dt-kpi-s">${dtEsc(k.s || '')}</div></div>`).join('')}
    </div>${c.actualizado ? `<div class="dt-updated">Datos actualizados a ${dtEsc(c.actualizado)}.</div>` : ''}` : ''}

    ${(c.carrera || []).length ? `<div class="dt-block">
      <div class="dt-eyebrow"><b>${num()}</b><span>Trayectoria</span></div>
      <h2 class="dt-h2">Como entrenador</h2>
      <div class="dt-timeline">${c.carrera.map(x => `
        <div class="dt-step ${x.destacado ? 'hl' : ''}">
          ${x.escudo ? `<img src="${dtUrl(x.escudo)}" alt="${dtEsc(x.club)}" loading="lazy">` : '<div></div>'}
          <div>
            <div class="dt-step-years">${dtEsc(x.anios)}</div>
            <div class="dt-step-club">${dtEsc(x.club)}</div>
            <div class="dt-step-liga">${x.pais ? `<span class="dt-pais">${dtEsc(x.pais)}</span>` : ''}<span>${dtEsc(x.liga || '')}</span>${x.nota ? `<span class="dt-badge ${x.destacado ? '' : 'green'}">${dtEsc(x.nota)}</span>` : ''}</div>
          </div>
        </div>`).join('')}
      </div>
    </div>` : ''}

    ${(c.tacticas || []).length ? `<div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Pizarra</span></div>
      <h2 class="dt-h2">Sistemas tácticos</h2>
      <div class="dt-tac-tabs">${c.tacticas.map((t, i) => `<button class="dt-tac-tab ${i ? '' : 'on'}" onclick="dtSelectTactic(${i}, this)">${dtEsc(t.sistema)}</button>`).join('')}</div>
      <div class="dt-tac" id="dt-tac"></div>
    </div>` : ''}

    ${(c.premio || (c.titulos || []).length) ? `<div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Títulos</span></div>
      <h2 class="dt-h2">Palmarés</h2>
      <div class="dt-honours">
        ${c.premio ? `<div class="dt-award">${c.premio.img ? `<img src="${dtUrl(c.premio.img)}" alt="" loading="lazy">` : ''}<div class="dt-award-t">🏅 ${dtEsc(c.premio.titulo)}</div><div class="dt-award-s">${dtEsc(c.premio.org || '')}</div></div>` : ''}
        <div class="dt-trophies">${(c.titulos || []).map(t => `<div class="dt-trophy">${DT_TROPHY}<div class="dt-trophy-y">${dtEsc(t.anio)}</div><div class="dt-trophy-n">${dtEsc(t.nombre)}</div><div class="dt-trophy-c">${dtEsc(t.club || '')}</div></div>`).join('')}</div>
      </div>
    </div>` : ''}

    ${(c.idea || []).length ? `<div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Metodología</span></div>
      <h2 class="dt-h2">Idea de juego</h2>
      <div class="dt-idea">
        <div class="dt-idea-txt">${c.idea.map(p => `<p>${dtEsc(p)}</p>`).join('')}
          ${(c.tags || []).length ? `<div class="dt-tags">${c.tags.map(t => `<span class="dt-tag">${dtEsc(t)}</span>`).join('')}</div>` : ''}
        </div>
        ${c.fotoIdea ? `<div class="dt-idea-img" style="background-image:url('${dtUrl(c.fotoIdea)}')"></div>` : ''}
      </div>
    </div>` : ''}

    ${((c.pedagogicos || []).length || (c.carga || []).length) ? `<div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Principios del entrenamiento</span></div>
      <h2 class="dt-h2">Cómo entrena</h2>
      <div class="dt-two">
        ${(c.pedagogicos || []).length ? `<div class="dt-list"><h3>Principios pedagógicos</h3><ol>${c.pedagogicos.map(x => `<li>${dtEsc(x)}</li>`).join('')}</ol></div>` : ''}
        ${(c.carga || []).length ? `<div class="dt-list"><h3>Principios de la carga</h3><ol>${c.carga.map(x => `<li>${dtEsc(x)}</li>`).join('')}</ol>${c.cargaNota ? `<p>${dtEsc(c.cargaNota)}</p>` : ''}</div>` : ''}
      </div>
    </div>` : ''}

    ${(c.jugador || []).length ? `<div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Trayectoria</span></div>
      <h2 class="dt-h2">Como futbolista</h2>
      <div class="dt-player">
        ${c.fotoJugador ? `<div class="dt-player-img" style="background-image:url('${dtUrl(c.fotoJugador)}')"></div>` : ''}
        <div>
          <div class="dt-player-clubs">${c.jugador.map(x => `<div class="dt-pclub">${x.escudo ? `<img src="${dtUrl(x.escudo)}" alt="" loading="lazy">` : ''}<b>${dtEsc(x.club)}</b><span>${dtEsc(x.anios)}</span><small>${dtEsc(x.pais || '')}</small></div>`).join('')}</div>
          ${(c.jugadorDatos || []).length ? `<div class="dt-pfacts">${c.jugadorDatos.map(d => `<div class="dt-pfact"><b>${dtEsc(d.n)}</b><span>${dtEsc(d.l)}</span></div>`).join('')}</div>` : ''}
        </div>
      </div>
    </div>` : ''}

    <div class="dt-block dt-reveal">
      <div class="dt-eyebrow"><b>${num()}</b><span>Perfil</span></div>
      <h2 class="dt-h2">Datos personales</h2>
      <div class="dt-data">
        ${[['Nombre completo', c.nombreCompleto], ['Nacimiento', [c.nacimiento, c.lugar].filter(Boolean).join(' · ')], ['Nacionalidad', [c.nacionalidad, c.pasaporte].filter(Boolean).join(' · ')], ['Idiomas', c.idiomas], ['Como jugador', c.comoJugador]]
          .filter(r => r[1]).map(r => `<div class="dt-data-row"><small>${r[0]}</small><div>${dtEsc(r[1])}</div></div>`).join('')}
      </div>
    </div>

    ${c.contactoNombre ? `<div class="dt-contact dt-reveal">
      <small>Representación</small>
      <h3>${dtEsc(c.contactoNombre)}</h3>
      <p>Sport Business${c.contactoTel ? ' · ' + dtEsc(c.contactoTel) : ''}</p>
      ${wa ? `<a class="dt-btn primary" href="${wa}" target="_blank" rel="noopener">💬 Escribir por WhatsApp</a>` : ''}
    </div>` : ''}
  </div>`;

  sec.classList.add('active');
  window.scrollTo(0, 0);
  _dtCurrent = c;
  if ((c.tacticas || []).length) dtMountTactic(c.tacticas[0]);
  dtObserve(sec);
  dtCountUp(sec);
}
let _dtCurrent = null;

function dtShare() {
  const c = _dtCurrent; if (!c) return;
  const url = location.origin + '/tecnico/' + c.id;
  if (navigator.share) navigator.share({ title: c.nombre + ' — Sport Business', url }).catch(() => {});
  else navigator.clipboard?.writeText(url).then(() => showToast('🔗 Link copiado'));
}

// Aparición al hacer scroll
function dtObserve(root) {
  const els = root.querySelectorAll('.dt-step, .dt-reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  els.forEach((e, i) => { if (e.classList.contains('dt-step')) e.style.transitionDelay = (i % 2) * 80 + 'ms'; io.observe(e); });
}
// Números que suben
function dtCountUp(root) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll('[data-count]').forEach(el => {
    const raw = el.dataset.count; const m = raw.match(/^(\D*)(\d+)(\D*)$/); if (!m) return;
    const fin = +m[2]; const t0 = performance.now(); const d = 1200;
    const step = t => { const p = Math.min(1, (t - t0) / d); el.textContent = m[1] + Math.round(fin * (1 - Math.pow(1 - p, 3))) + m[3]; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}

// ═══════════════════════════════════════════════════════════════════
//  PIZARRA TÁCTICA ANIMADA
//  Cancha de 105 x 68. El equipo ataca de izquierda a derecha.
//  Cada sistema se dibuja por líneas (defensa → ataque); las 4 fases
//  (tenencia, presión alta, repliegue, transición) se calculan a partir del dibujo.
// ═══════════════════════════════════════════════════════════════════
const DT_SISTEMAS = {
  '4-4-2':   [[[8, 24, 44, 60], 0], [[9, 26, 42, 59], .5], [[27, 41], 1]],
  '4-3-3':   [[[8, 24, 44, 60], 0], [[22, 34, 46], .45], [[11, 34, 57], 1]],
  '4-2-3-1': [[[8, 24, 44, 60], 0], [[27, 41], .33], [[11, 34, 57], .7], [[34], 1]],
  '4-3-1-2': [[[8, 24, 44, 60], 0], [[19, 34, 49], .4], [[34], .7], [[27, 41], 1]],
  '3-5-2':   [[[20, 34, 48], 0], [[5, 23, 34, 45, 63], .5], [[27, 41], 1]],
  '3-4-3':   [[[20, 34, 48], 0], [[6, 27, 41, 62], .48], [[13, 34, 55], 1]],
  '5-3-2':   [[[6, 21, 34, 47, 62], 0], [[21, 34, 47], .5], [[27, 41], 1]],
  '4-1-4-1': [[[8, 24, 44, 60], 0], [[34], .28], [[9, 26, 42, 59], .62], [[34], 1]],
};

const DT_FASES = [
  { key: 'tenencia', nombre: 'Salida con tenencia', desc: 'Los laterales se abren y suben, el equipo se ensancha y la pelota circula desde el arquero hasta los de arriba.', x0: 26, x1: 76, sy: 1.12, gk: 6, lat: 16, shift: 0 },
  { key: 'presion', nombre: 'Presión alta', desc: 'Pérdida o saque rival: todo el bloque sube, los delanteros cierran la salida y el equipo recupera cerca del arco rival.', x0: 50, x1: 90, sy: .86, gk: 22, lat: 6, shift: .3 },
  { key: 'repliegue', nombre: 'Equilibrio defensivo', desc: 'Si la presión se salta, el bloque se junta en dos líneas compactas y achica espacios por dentro.', x0: 22, x1: 50, sy: .72, gk: 5, lat: 0, shift: .28 },
  { key: 'transicion', nombre: 'Transición rápida', desc: 'Recuperación y salida vertical: pase al espacio y llegada con varios hombres al área rival.', x0: 40, x1: 86, sy: 1.0, gk: 10, lat: 10, shift: 0 },
];

function dtBuildTeam(sistema) {
  const def = DT_SISTEMAS[sistema] || DT_SISTEMAS['4-4-2'];
  const team = [{ n: 1, gk: true, line: -1, d: 0, y: 34 }];
  let n = 2;
  def.forEach(([ys, d], li) => ys.forEach((y, k) => team.push({ n: n++, line: li, d, y, wide: (k === 0 || k === ys.length - 1) && ys.length >= 4 })));
  return team;
}
function dtPhasePos(team, f, ballY) {
  return team.map(p => {
    if (p.gk) return [f.gk, 34];
    let x = f.x0 + p.d * (f.x1 - f.x0);
    if (p.wide && p.line === 0) x += f.lat;          // laterales / carrileros
    if (p.wide && p.line > 0 && f.key === 'tenencia') x += 4;
    let y = 34 + (p.y - 34) * f.sy;
    if (f.shift) y += (ballY - 34) * f.shift;      // basculación hacia la pelota
    if (f.key === 'transicion' && p.d >= .9) x = Math.min(x + 3, 97);
    return [x, Math.max(3, Math.min(65, y))];
  });
}
// Recorrido de la pelota en cada fase (índices de jugadores o puntos fijos)
function dtBallPath(team, f, pos) {
  const last = team.length - 1;
  const byLine = li => team.map((p, i) => ({ p, i })).filter(o => o.p.line === li);
  const lines = Math.max(...team.map(p => p.line));
  const back = byLine(0), mid = byLine(1), top = byLine(lines);
  const pick = (arr, k) => pos[arr[Math.max(0, Math.min(arr.length - 1, k))].i];
  if (f.key === 'tenencia') return [pos[0], pick(back, 1), pick(mid, Math.floor(mid.length / 2)), pick(back, back.length - 1), pick(byLine(Math.min(1, lines)), mid.length - 1), pick(top, 0)];
  if (f.key === 'presion') return [[99, 34], [96, 16], [90, 12], pick(top, 0)];
  if (f.key === 'repliegue') return [[70, 58], [56, 52], [48, 44], pick(mid, mid.length - 1)];
  return [pick(mid, 1), pick(top, top.length - 1), [104.6, 33]];
}

let _dtTac = null; // estado de la animación activa
function dtSelectTactic(i, btn) {
  document.querySelectorAll('.dt-tac-tab').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  if (_dtCurrent) dtMountTactic(_dtCurrent.tacticas[i]);
}

function dtPitchSVG() {
  let s = '';
  for (let i = 0; i < 10; i++) s += `<rect x="${i * 10.5}" y="0" width="10.5" height="68" fill="${i % 2 ? '#14351f' : '#173b23'}"/>`;
  const L = 'fill="none" stroke="rgba(255,255,255,.55)" stroke-width=".3"';
  s += `<rect x=".5" y=".5" width="104" height="67" ${L}/><line x1="52.5" y1=".5" x2="52.5" y2="67.5" ${L}/><circle cx="52.5" cy="34" r="9.15" ${L}/><circle cx="52.5" cy="34" r=".4" fill="rgba(255,255,255,.6)"/>`;
  s += `<rect x=".5" y="13.85" width="16.5" height="40.3" ${L}/><rect x=".5" y="24.85" width="5.5" height="18.3" ${L}/><circle cx="11" cy="34" r=".35" fill="rgba(255,255,255,.6)"/><path d="M17 26.7 A9.15 9.15 0 0 1 17 41.3" ${L}/>`;
  s += `<rect x="88" y="13.85" width="16.5" height="40.3" ${L}/><rect x="99" y="24.85" width="5.5" height="18.3" ${L}/><circle cx="94" cy="34" r=".35" fill="rgba(255,255,255,.6)"/><path d="M88 26.7 A9.15 9.15 0 0 0 88 41.3" ${L}/>`;
  s += `<rect x="-1.2" y="30.34" width="1.7" height="7.32" fill="none" stroke="rgba(255,255,255,.7)" stroke-width=".3"/><rect x="104.5" y="30.34" width="1.7" height="7.32" fill="none" stroke="rgba(255,255,255,.7)" stroke-width=".3"/>`;
  s += `<text x="52.5" y="66" text-anchor="middle" font-size="1.8" fill="rgba(255,255,255,.35)" font-family="DM Mono, monospace" letter-spacing=".3">ATACA →</text>`;
  return s;
}

function dtMountTactic(t) {
  if (_dtTac) cancelAnimationFrame(_dtTac.raf);
  const box = document.getElementById('dt-tac'); if (!box || !t) return;
  const team = dtBuildTeam(t.sistema);
  box.innerHTML = `
    <div class="dt-tac-head"><div><div class="dt-tac-title">${dtEsc(t.titulo || '')}</div><div class="dt-tac-sys">${dtEsc(t.sistema)}</div><div class="dt-tac-ctx">${dtEsc(t.contexto || '')}</div></div></div>
    <div class="dt-pitch-wrap">
      <svg class="dt-pitch" viewBox="-1.5 -0.5 108 69" role="img" aria-label="Animación del sistema ${dtEsc(t.sistema)}">
        ${dtPitchSVG()}
        <g id="dt-runs"></g>
        <path id="dt-pass" class="pass" d=""/>
        <g id="dt-players">${team.map(p => `<g class="pl ${p.gk ? 'gk' : ''}"><circle r="2.1"/><text>${p.n}</text></g>`).join('')}</g>
        <circle id="dt-ball" class="ball" r=".95"/>
      </svg>
      <div class="dt-phase-cap" id="dt-cap"><b></b><span></span></div>
    </div>
    <div class="dt-progress"><i id="dt-prog"></i></div>
    <div class="dt-tac-ctrl">
      <button class="dt-play" id="dt-play" onclick="dtTogglePlay()" aria-label="Pausa">❚❚</button>
      ${DT_FASES.map((f, i) => `<button class="dt-phase-btn" data-f="${i}" onclick="dtGoPhase(${i})">${f.nombre}</button>`).join('')}
    </div>
    ${t.fuente ? `<div class="dt-tac-src">Referencia: ${t.url ? `<a href="${dtUrl(t.url)}" target="_blank" rel="noopener">${dtEsc(t.fuente)}</a>` : dtEsc(t.fuente)}</div>` : ''}`;

  const ballY = [34, 16, 52, 34];
  const phases = DT_FASES.map((f, i) => { const pos = dtPhasePos(team, f, ballY[i]); return { f, pos, path: dtBallPath(team, f, pos) }; });
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  _dtTac = {
    team, phases, i: 0, t0: performance.now(), playing: !reduce, raf: 0,
    els: [...box.querySelectorAll('#dt-players .pl')], ball: box.querySelector('#dt-ball'), pass: box.querySelector('#dt-pass'),
    runs: box.querySelector('#dt-runs'), cap: box.querySelector('#dt-cap'), prog: box.querySelector('#dt-prog'), from: phases[phases.length - 1].pos,
  };
  if (!_dtTac.playing) document.getElementById('dt-play').textContent = '▶';
  dtStartPhase(0, true);
  _dtTac.raf = requestAnimationFrame(dtTick);
}

const DT_MOVE = 1300, DT_HOLD = 3600;
function dtStartPhase(i, first) {
  const T = _dtTac; const prev = T.phases[T.i];
  T.from = first ? T.phases[i].pos : T.els.map((_, k) => T.cur ? T.cur[k] : prev.pos[k]);
  T.i = i; T.t0 = performance.now();
  const ph = T.phases[i];
  T.cap.querySelector('b').textContent = ph.f.nombre;
  T.cap.querySelector('span').textContent = ph.f.desc;
  document.querySelectorAll('.dt-phase-btn').forEach(b => b.classList.toggle('on', +b.dataset.f === i));
  // flechas de movimiento: de dónde a dónde se mueve cada jugador
  T.runs.innerHTML = ph.pos.map((p, k) => {
    const a = T.from[k]; const dx = p[0] - a[0], dy = p[1] - a[1]; const d = Math.hypot(dx, dy);
    if (d < 7) return '';
    const ex = p[0] - dx / d * 2.6, ey = p[1] - dy / d * 2.6;
    const hx = ex - dx / d * 1.6, hy = ey - dy / d * 1.6, nx = -dy / d * .9, ny = dx / d * .9;
    return `<g class="dt-run-g"><line class="run" x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}"/><path d="M${ex.toFixed(1)} ${ey.toFixed(1)} L${(hx + nx).toFixed(1)} ${(hy + ny).toFixed(1)} L${(hx - nx).toFixed(1)} ${(hy - ny).toFixed(1)}Z" fill="#d4ad3a"/></g>`;
  }).join('');
  T.runs.style.opacity = first ? 0 : 1;
}
const dtEase = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
function dtTick(now) {
  const T = _dtTac; if (!T) return;
  if (!document.getElementById('dt-tac')) { _dtTac = null; return; }
  if (!T.playing) { T.t0 = now - (T.pausedAt || 0); }
  const el = now - T.t0; const ph = T.phases[T.i];
  const m = dtEase(Math.min(1, el / DT_MOVE));
  T.cur = ph.pos.map((p, k) => [T.from[k][0] + (p[0] - T.from[k][0]) * m, T.from[k][1] + (p[1] - T.from[k][1]) * m]);
  T.cur.forEach((p, k) => T.els[k].setAttribute('transform', `translate(${p[0].toFixed(2)} ${p[1].toFixed(2)})`));
  // pelota: viaja por su recorrido durante la pausa de la fase
  const path = ph.path; const hold = Math.max(0, el - DT_MOVE * .6) / (DT_HOLD * .85);
  const seg = Math.min(path.length - 1.0001, hold * (path.length - 1));
  const si = Math.floor(seg), st = dtEase(seg - si);
  const A = path[si], B = path[si + 1] || A;
  const bx = A[0] + (B[0] - A[0]) * st, by = A[1] + (B[1] - A[1]) * st;
  T.ball.setAttribute('cx', bx.toFixed(2)); T.ball.setAttribute('cy', by.toFixed(2));
  T.pass.setAttribute('d', `M${A[0].toFixed(1)} ${A[1].toFixed(1)} L${B[0].toFixed(1)} ${B[1].toFixed(1)}`);
  T.runs.style.opacity = Math.max(0, 1 - Math.max(0, el - DT_MOVE) / 900).toFixed(2);
  T.prog.style.width = Math.min(100, el / (DT_MOVE + DT_HOLD) * 100) + '%';
  if (T.playing && el > DT_MOVE + DT_HOLD) dtStartPhase((T.i + 1) % T.phases.length);
  T.raf = requestAnimationFrame(dtTick);
}
function dtTogglePlay() {
  const T = _dtTac; if (!T) return;
  T.playing = !T.playing;
  if (!T.playing) T.pausedAt = performance.now() - T.t0;
  document.getElementById('dt-play').textContent = T.playing ? '❚❚' : '▶';
}
function dtGoPhase(i) {
  const T = _dtTac; if (!T) return;
  dtStartPhase(i);
  if (!T.playing) T.pausedAt = DT_MOVE + DT_HOLD * 0.55; // en pausa: muestra la fase ya armada
}

// ═══════════════════════════════════════════════════════════════════
//  ADMIN · pestaña "Técnicos"
// ═══════════════════════════════════════════════════════════════════
const dtSplit = l => l.split('|').map(s => s.trim());
const dtLines = v => String(v || '').split('\n').map(l => l.trim()).filter(Boolean);

const DT_FORM = [
  ['t-nombre', 'Nombre (como se muestra)', 'Ej: Diego López'],
  ['t-apodo', 'Apodo', 'Ej: Memo'],
  ['t-nombre-completo', 'Nombre completo', 'Ej: Luis Diego López Breijo'],
  ['t-nacimiento', 'Nacimiento (texto)', 'Ej: 22 de agosto de 1974'],
  ['t-fecha-nac', 'Fecha de nacimiento (AAAA-MM-DD, para calcular la edad)', '1974-08-22'],
  ['t-lugar', 'Lugar de nacimiento', 'Ej: Montevideo, Uruguay'],
  ['t-nacionalidad', 'Nacionalidad', 'Ej: Uruguaya'],
  ['t-pasaporte', 'Pasaporte / documentación', 'Ej: Pasaporte europeo'],
  ['t-idiomas', 'Idiomas', 'Ej: Español · Italiano · Inglés'],
  ['t-como-jugador', 'Posición como jugador', 'Ej: Defensa central'],
  ['t-ultimo', 'Último club (texto)', 'Ej: River Plate (URU) · 2025'],
  ['t-actualizado', 'Datos actualizados a', 'Ej: diciembre de 2026'],
  ['t-foto', 'Foto principal (link)', 'https://...'],
  ['t-fondo', 'Foto de fondo del encabezado (link, opcional)', 'https://...'],
  ['t-foto-idea', 'Foto recortada para "Idea de juego" (link, opcional)', 'https://...'],
  ['t-foto-jugador', 'Foto como futbolista (link, opcional)', 'https://...'],
  ['t-kpis', 'Números destacados · una línea por número: valor | título | detalle', '252 | Partidos | como entrenador principal', true],
  ['t-carrera', 'Trayectoria como DT (más reciente primero) · años | club | país | liga | link del escudo | nota. Poné * al principio para resaltarla', '* 2018 – 2019 | Peñarol | URU | Primera División | https://... | Campeón uruguayo 2018', true],
  ['t-premio', 'Premio destacado · título | organización | link de imagen', 'Mejor entrenador 2018 | AUF | https://...'],
  ['t-titulos', 'Títulos · año | título | club', '2018 | Campeón Uruguayo | Peñarol', true],
  ['t-tacticas', 'Sistemas tácticos (se animan solos) · sistema | título | contexto | referencia | link de la referencia. Sistemas: ' + Object.keys(DT_SISTEMAS).join(', '), '4-4-2 | Sistema base | Peñarol campeón 2018 | El Observador | https://...', true],
  ['t-idea', 'Idea de juego · un párrafo por línea', '', true],
  ['t-tags', 'Etiquetas de estilo (separadas por coma)', 'Presión alta, Tenencia, Transiciones rápidas'],
  ['t-pedagogicos', 'Principios pedagógicos · uno por línea', '', true],
  ['t-carga', 'Principios de la carga · uno por línea', '', true],
  ['t-carga-nota', 'Nota de principios de la carga (opcional)', '', true],
  ['t-jugador', 'Trayectoria como futbolista · años | club | país | link del escudo', '1992 – 1996 | River Plate | URU | https://...', true],
  ['t-jugador-datos', 'Datos como futbolista · número | texto', '1995 | Campeón Copa América', true],
  ['t-contacto-nombre', 'Contacto (representante)', 'Ej: Pablo Rivero'],
  ['t-contacto-tel', 'Teléfono / WhatsApp del contacto', 'Ej: +598 99 180 056'],
  ['t-cv-pdf', 'CV en PDF (link, opcional)', 'https://...'],
  ['t-cv-pdf-en', 'CV en inglés, PDF (link, opcional)', 'https://...'],
];

function dtRenderAdminForm() {
  const tab = document.getElementById('tab-tecnicos-admin');
  if (tab.dataset.ready) return;
  tab.dataset.ready = '1';
  tab.innerHTML = `
    <div class="admin-section-title">Directores técnicos</div>
    <div id="dt-admin-list" style="margin-bottom:22px;"></div>
    <div class="admin-section-title" id="dt-form-title">Nuevo técnico</div>
    <input type="hidden" id="t-edit-id">
    ${DT_FORM.map(([id, label, ph, area]) => `<div class="form-group"><label class="form-label">${label}</label>${area
      ? `<textarea class="form-textarea" id="${id}" placeholder="${dtEsc(ph)}" style="min-height:${id === 't-carrera' || id === 't-tacticas' ? 150 : 90}px;"></textarea>`
      : `<input type="text" class="form-input" id="${id}" placeholder="${dtEsc(ph)}">`}</div>`).join('')}
    <button class="btn-primary" onclick="dtSave(this)">💾 Guardar técnico</button>
    <button class="btn-primary" style="margin-top:10px;background:var(--border);" onclick="dtClearForm()">Limpiar formulario</button>`;
}

async function dtRenderAdminList() {
  dtRenderAdminForm();
  const el = document.getElementById('dt-admin-list');
  el.innerHTML = '<div class="empty-state"><span>⏳</span><p>Cargando...</p></div>';
  const db = await dtGetDb(true);
  if (db === null) { el.innerHTML = '<div class="empty-state"><span>⚠️</span><p>No se pudo leer la base.</p></div>'; return; }
  const seeds = DT_SEED.filter(s => !db.some(d => (d.slug || '') === s.id || d.nombre === s.nombre));
  window._dtAdmin = [...db, ...seeds];
  if (!window._dtAdmin.length) { el.innerHTML = '<div class="empty-state"><span>📋</span><p>Sin técnicos aún</p></div>'; return; }
  el.innerHTML = window._dtAdmin.map((c, i) => `
    <div class="admin-player-item">
      <div>
        <div class="admin-player-name">${dtEsc(c.nombre)}${c.apodo ? ' “' + dtEsc(c.apodo) + '”' : ''}</div>
        <div class="admin-player-meta">${c._seed ? 'Perfil incluido · todavía no está guardado en la base' : dtEsc(c.ultimo || 'Director técnico')}</div>
      </div>
      <div class="admin-btn-group">
        <button class="btn-edit" onclick="dtEdit(${i})">✏️ ${c._seed ? 'Editar y guardar' : 'Editar'}</button>
        ${c._seed ? '' : `<button class="btn-danger" onclick="dtDelete(${i})">🗑</button>`}
      </div>
    </div>`).join('');
}

const dtV = id => document.getElementById(id).value.trim();
const dtSet = (id, v) => { document.getElementById(id).value = v || ''; };

function dtEdit(i) {
  const c = window._dtAdmin[i]; if (!c) return;
  dtSet('t-edit-id', c._db ? c.id : '');
  document.getElementById('dt-form-title').textContent = c._db ? 'Editar: ' + c.nombre : 'Guardar en la base: ' + c.nombre;
  dtSet('t-nombre', c.nombre); dtSet('t-apodo', c.apodo); dtSet('t-nombre-completo', c.nombreCompleto);
  dtSet('t-nacimiento', c.nacimiento); dtSet('t-fecha-nac', c.fechaNac); dtSet('t-lugar', c.lugar);
  dtSet('t-nacionalidad', c.nacionalidad); dtSet('t-pasaporte', c.pasaporte); dtSet('t-idiomas', c.idiomas);
  dtSet('t-como-jugador', c.comoJugador); dtSet('t-ultimo', c.ultimo); dtSet('t-actualizado', c.actualizado);
  dtSet('t-foto', c.foto); dtSet('t-fondo', c.fondo); dtSet('t-foto-idea', c.fotoIdea); dtSet('t-foto-jugador', c.fotoJugador);
  dtSet('t-kpis', (c.kpis || []).map(k => [k.n, k.l, k.s].join(' | ')).join('\n'));
  dtSet('t-carrera', (c.carrera || []).map(x => (x.destacado ? '* ' : '') + [x.anios, x.club, x.pais, x.liga, x.escudo, x.nota].map(v => v || '').join(' | ')).join('\n'));
  dtSet('t-premio', c.premio ? [c.premio.titulo, c.premio.org, c.premio.img].map(v => v || '').join(' | ') : '');
  dtSet('t-titulos', (c.titulos || []).map(t => [t.anio, t.nombre, t.club].join(' | ')).join('\n'));
  dtSet('t-tacticas', (c.tacticas || []).map(t => [t.sistema, t.titulo, t.contexto, t.fuente, t.url].map(v => v || '').join(' | ')).join('\n'));
  dtSet('t-idea', (c.idea || []).join('\n'));
  dtSet('t-tags', (c.tags || []).join(', '));
  dtSet('t-pedagogicos', (c.pedagogicos || []).join('\n'));
  dtSet('t-carga', (c.carga || []).join('\n'));
  dtSet('t-carga-nota', c.cargaNota);
  dtSet('t-jugador', (c.jugador || []).map(x => [x.anios, x.club, x.pais, x.escudo].map(v => v || '').join(' | ')).join('\n'));
  dtSet('t-jugador-datos', (c.jugadorDatos || []).map(d => [d.n, d.l].join(' | ')).join('\n'));
  dtSet('t-contacto-nombre', c.contactoNombre); dtSet('t-contacto-tel', c.contactoTel);
  dtSet('t-cv-pdf', c.cvPdf); dtSet('t-cv-pdf-en', c.cvPdfEn);
  window._dtEditSlug = c.slug || (c._seed ? c.id : '');
  document.getElementById('dt-form-title').scrollIntoView({ behavior: 'smooth' });
}

function dtClearForm() {
  DT_FORM.forEach(([id]) => dtSet(id, ''));
  dtSet('t-edit-id', ''); window._dtEditSlug = '';
  document.getElementById('dt-form-title').textContent = 'Nuevo técnico';
}

function dtReadForm() {
  const premio = dtSplit(dtV('t-premio'));
  return {
    slug: window._dtEditSlug || '',
    nombre: dtV('t-nombre'), apodo: dtV('t-apodo'), nombreCompleto: dtV('t-nombre-completo'),
    nacimiento: dtV('t-nacimiento'), fechaNac: dtV('t-fecha-nac'), lugar: dtV('t-lugar'),
    nacionalidad: dtV('t-nacionalidad'), pasaporte: dtV('t-pasaporte'), idiomas: dtV('t-idiomas'),
    comoJugador: dtV('t-como-jugador'), ultimo: dtV('t-ultimo'), actualizado: dtV('t-actualizado'),
    foto: dtV('t-foto'), fondo: dtV('t-fondo'), fotoIdea: dtV('t-foto-idea'), fotoJugador: dtV('t-foto-jugador'),
    kpis: dtLines(dtV('t-kpis')).map(l => { const [n, l2, s] = dtSplit(l); return { n, l: l2 || '', s: s || '' }; }),
    carrera: dtLines(dtV('t-carrera')).map(l => {
      const destacado = l.startsWith('*'); const [anios, club, pais, liga, escudo, nota] = dtSplit(l.replace(/^\*\s*/, ''));
      return { anios, club: club || '', pais: pais || '', liga: liga || '', escudo: escudo || '', nota: nota || '', destacado };
    }),
    premio: premio[0] ? { titulo: premio[0], org: premio[1] || '', img: premio[2] || '' } : null,
    titulos: dtLines(dtV('t-titulos')).map(l => { const [anio, nombre, club] = dtSplit(l); return { anio, nombre: nombre || '', club: club || '' }; }),
    tacticas: dtLines(dtV('t-tacticas')).map(l => { const [sistema, titulo, contexto, fuente, url] = dtSplit(l); return { sistema, titulo: titulo || '', contexto: contexto || '', fuente: fuente || '', url: url || '' }; }),
    idea: dtLines(dtV('t-idea')),
    tags: dtV('t-tags').split(',').map(s => s.trim()).filter(Boolean),
    pedagogicos: dtLines(dtV('t-pedagogicos')), carga: dtLines(dtV('t-carga')), cargaNota: dtV('t-carga-nota'),
    jugador: dtLines(dtV('t-jugador')).map(l => { const [anios, club, pais, escudo] = dtSplit(l); return { anios, club: club || '', pais: pais || '', escudo: escudo || '' }; }),
    jugadorDatos: dtLines(dtV('t-jugador-datos')).map(l => { const [n, l2] = dtSplit(l); return { n, l: l2 || '' }; }),
    contactoNombre: dtV('t-contacto-nombre'), contactoTel: dtV('t-contacto-tel'),
    cvPdf: dtV('t-cv-pdf'), cvPdfEn: dtV('t-cv-pdf-en'),
  };
}

async function dtSave(btn) {
  const c = dtReadForm();
  if (!c.nombre) { showToast('⚠️ Falta el nombre'); return; }
  const malos = c.tacticas.filter(t => !DT_SISTEMAS[t.sistema]).map(t => t.sistema);
  if (malos.length) { showToast('⚠️ Sistema no reconocido: ' + malos.join(', ')); return; }
  btn.disabled = true; btn.textContent = 'Guardando…';
  const id = dtV('t-edit-id');
  const row = dtCoachToRow(c);
  const q = id ? sb.from('players').update(row).eq('id', id) : sb.from('players').insert([row]);
  const { error } = await q;
  btn.disabled = false; btn.textContent = '💾 Guardar técnico';
  if (error) { console.error(error); showToast('❌ Error al guardar: ' + error.message); return; }
  showToast('✅ Técnico guardado');
  dtClearForm();
  await dtRenderAdminList();
}

async function dtDelete(i) {
  const c = window._dtAdmin[i]; if (!c || !c._db) return;
  if (!confirm('¿Eliminar a ' + c.nombre + '?')) return;
  const { error } = await sb.from('players').delete().eq('id', c.id).eq('stats_source', DT_SOURCE);
  if (error) { console.error(error); showToast('⚠️ Error al eliminar'); return; }
  showToast('🗑 Eliminado');
  await dtRenderAdminList();
}

// ─── Enlace directo: /#tecnico-<id> ───
async function dtCheckDeepLink() {
  const h = window.location.hash;
  if (!h.startsWith('#tecnico-')) return;
  const id = decodeURIComponent(h.slice('#tecnico-'.length));
  document.getElementById('splash').style.display = 'none';
  document.getElementById('app').style.display = 'flex';
  _dtCache = await dtGetCoaches();
  const i = _dtCache.findIndex(c => String(c.id) === id || c.slug === id);
  if (i !== -1) showTecnico(i); else showSection('tecnicos');
}
window.addEventListener('DOMContentLoaded', () => { dtGetDb(); dtCheckDeepLink(); });
