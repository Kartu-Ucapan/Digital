const SB_URL='https://gnkbrvjjhtinjdhnaajz.supabase.co';
const SB_KEY='sb_publishable_EO8yx7H0aDi_WZnm_c8vgw_2MdXzUmk';
const SITE='https://kartu-ucapan.github.io/Digital/';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

export default{
  async fetch(req){
    const slug=new URL(req.url).pathname.slice(1).replace(/\/$/,'').toLowerCase();
    if(!/^[a-z0-9-]{3,40}$/.test(slug))return Response.redirect(SITE,302);
    const r=await fetch(SB_URL+'/rest/v1/tautan?slug=eq.'+slug+'&select=gambar,hash,judul',{headers:{apikey:SB_KEY}});
    if(!r.ok)return new Response('Gagal membaca tautan ('+r.status+')',{status:502});
    const [d]=await r.json();
    if(!d)return new Response('Tautan tidak ditemukan',{status:404});
    const tujuan=SITE+'#'+d.hash;
    const gambar=SB_URL+'/storage/v1/object/public/kartu/'+d.gambar;
    return new Response(`<!doctype html><html lang="id"><head><meta charset="utf-8">
<title>${esc(d.judul)}</title>
<meta property="og:title" content="${esc(d.judul)}">
<meta property="og:description" content="Ketuk untuk membuka kartu">
<meta property="og:image" content="${esc(gambar)}">
<meta property="og:type" content="website">
<meta name="viewport" content="width=device-width,initial-scale=1">
</head><body><a href="${esc(tujuan)}">Buka kartu</a>
<script>location.replace(${JSON.stringify(tujuan).replace(/</g,'\\u003c')})</script>
</body></html>`,{headers:{'content-type':'text/html;charset=utf-8'}});
  }
};
