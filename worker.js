// Cloudflare Worker: tautan pendek kartu ucapan
const SB = 'https://gnkbrvjjhtinjdhnaajz.supabase.co';
const KEY = 'sb_publishable_EO8yx7H0aDi_WZnm_c8vgw_2MdXzUmk';
const SITE = 'https://kartu-ucapan.github.io/Digital/';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

export default {
  async fetch(req) {
    const slug = new URL(req.url).pathname.replace(/^\/|\/$/g, '').toLowerCase();
    if (!/^[a-z0-9-]{3,40}$/.test(slug)) return Response.redirect(SITE, 302);
    const r = await fetch(`${SB}/rest/v1/tautan?slug=eq.${slug}&select=*`, { headers: { apikey: KEY } });
    const row = r.ok ? (await r.json())[0] : null;
    if (!row) return new Response('Kartu tidak ditemukan', { status: 404 });
    const img = /^sb-[\w-]+\.(jpg|png)$/.test(row.gambar || '')
      ? `${SB}/storage/v1/object/public/kartu/${row.gambar}` : SITE + 'amplop.jpg';
    const target = SITE + '#' + row.hash;
    const html = `<!doctype html><meta charset="utf-8"><title>${esc(row.judul)}</title>
<meta property="og:title" content="${esc(row.judul)}">
<meta property="og:description" content="Ketuk untuk membuka kartunya.">
<meta property="og:image" content="${esc(img)}">
<script>location.replace(${JSON.stringify(target).replace(/</g, '\\u003c')})</script>
<a href="${esc(target)}">Buka kartu</a>`;
    return new Response(html, { headers: { 'content-type': 'text/html;charset=utf-8' } });
  }
};
