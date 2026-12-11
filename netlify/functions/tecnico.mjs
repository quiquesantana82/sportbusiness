// Vista previa para WhatsApp/redes de un director técnico: /tecnico/<id>
// Devuelve las etiquetas Open Graph y redirige al perfil dentro de la web (/#tecnico-<id>).
const SUPABASE_URL = 'https://epvgqigrcyooavgskmzc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_-m_OmQzyG290M3pOaPCd8Q_e58eq4cT';
const EMPRESA = 'sportbusiness';

// Perfiles incluidos en la web (mismos que DT_SEED en tecnicos.js)
const SEED = {
  'memo-lopez': { nombre: 'Diego "Memo" López', desc: 'Director técnico uruguayo. Peñarol campeón uruguayo 2018, Serie A con Cagliari, Universidad de Chile, Barcelona SC y River Plate.', foto: '/img/tecnicos/memo-lopez/retrato.jpg' },
};

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export default async (req) => {
  const url = new URL(req.url);
  const m = url.pathname.match(/\/tecnico\/([^/?#]+)/i);
  const id = decodeURIComponent((m && m[1]) || url.searchParams.get('id') || '').replace(/[^\w-]/g, '');

  let t = null;
  if (id && /^\d+$|^[0-9a-f-]{20,}$/i.test(id)) {
    try {
      const r = await fetch(
        `${SUPABASE_URL}/rest/v1/players?id=eq.${id}&empresa=eq.${EMPRESA}&stats_source=eq.tecnico&select=nombre,foto,bio`,
        { headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY } }
      );
      const d = await r.json();
      const row = Array.isArray(d) ? d[0] : null;
      if (row) t = { nombre: row.nombre, desc: row.bio, foto: row.foto };
    } catch (e) { /* previa genérica */ }
  }
  if (!t && SEED[id]) t = SEED[id];

  const origen = url.origin;
  const titulo = t ? `${t.nombre} — Director técnico · Sport Business` : 'Sport Business';
  let desc = t?.desc || 'Representación de futbolistas y entrenadores.';
  if (desc.length > 155) desc = desc.slice(0, 152).trimEnd() + '…';
  let foto = t?.foto || '';
  if (foto.startsWith('/')) foto = origen + foto;
  if (!/^https?:\/\//i.test(foto)) foto = '';
  const destino = `/#tecnico-${id}`;

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>${esc(titulo)}</title>
<meta property="og:type" content="profile">
<meta property="og:site_name" content="Sport Business">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(origen + '/tecnico/' + id)}">
${foto ? `<meta property="og:image" content="${esc(foto)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(foto)}">` : ''}
<meta http-equiv="refresh" content="0;url=${destino}">
</head>
<body><p>Abriendo el perfil…</p><script>location.replace('${destino}');</script></body>
</html>`;
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
};
