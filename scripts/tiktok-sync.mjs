// Trae los últimos vídeos de TikTok (@kreox.es) con la API oficial (Display API) y los guarda en la web:
//   - src/data/tiktok.json            id, título, enlace, fecha y duración de cada vídeo
//   - src/assets/img/tiktok/<id>.jpg  portada (TikTok firma sus URLs y caducan: hay que guardarla)
// La web enseña la portada y enlaza a TikTok: no carga nada de TikTok ni pone cookies.
//
// Variables de entorno (secretos de GitHub):
//   TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET  app de TikTok for Developers
//   TIKTOK_REFRESH_TOKEN                     lo guarda el panel al pulsar "Conectar TikTok"
// Si TikTok devuelve un refresh token nuevo, se escribe en $GITHUB_OUTPUT (new_refresh_token) para actualizar el secreto.
import { writeFile, mkdir, readFile, readdir, unlink, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const MAX = 12;
const JSON_PATH = 'src/data/tiktok.json';
const IMG_DIR = 'src/assets/img/tiktok';
const { TIKTOK_CLIENT_KEY: key, TIKTOK_CLIENT_SECRET: secret, TIKTOK_REFRESH_TOKEN: refresh, GITHUB_OUTPUT } = process.env;

if (!key || !secret || !refresh) {
  console.log('TikTok sin configurar (faltan TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET o TIKTOK_REFRESH_TOKEN). No se hace nada.');
  process.exit(0);
}

const tok = await fetch('https://open.tiktokapis.com/v2/oauth/token/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ client_key: key, client_secret: secret, grant_type: 'refresh_token', refresh_token: refresh }),
}).then((r) => r.json());
if (!tok.access_token) {
  console.error('TikTok no ha renovado el acceso:', tok.error_description || tok.error || JSON.stringify(tok));
  console.error('Vuelve a pulsar "Conectar TikTok" en el panel.');
  process.exit(1);
}
if (tok.refresh_token && tok.refresh_token !== refresh && GITHUB_OUTPUT) {
  await appendFile(GITHUB_OUTPUT, `new_refresh_token=${tok.refresh_token}\n`);
}

const fields = 'id,title,video_description,cover_image_url,share_url,create_time,duration';
const res = await fetch(`https://open.tiktokapis.com/v2/video/list/?fields=${fields}`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${tok.access_token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ max_count: 20 }),
}).then((r) => r.json());
if (res.error && res.error.code && res.error.code !== 'ok') {
  console.error('Error de TikTok al leer los vídeos:', res.error.message || res.error.code);
  process.exit(1);
}
const list = (res.data?.videos ?? []).sort((a, b) => b.create_time - a.create_time).slice(0, MAX);

await mkdir(IMG_DIR, { recursive: true });
const videos = [];
for (const v of list) {
  const id = String(v.id).replace(/\D/g, '');
  if (!id || !v.share_url) continue;
  const img = `${IMG_DIR}/${id}.jpg`;
  if (!existsSync(img) && v.cover_image_url) {
    const r = await fetch(v.cover_image_url);
    if (!r.ok) { console.warn(`Sin portada para ${id}`); continue; }
    await writeFile(img, Buffer.from(await r.arrayBuffer()));
  }
  if (!existsSync(img)) continue;
  const text = (v.title || v.video_description || '').replace(/\s+/g, ' ').trim();
  videos.push({ id, title: text.slice(0, 140), url: v.share_url.split('?')[0], date: new Date(v.create_time * 1000).toISOString().slice(0, 10), duration: v.duration || 0 });
}

// Borra portadas de vídeos que ya no se muestran.
const keep = new Set(videos.map((v) => `${v.id}.jpg`));
for (const f of await readdir(IMG_DIR)) if (f.endsWith('.jpg') && !keep.has(f)) await unlink(`${IMG_DIR}/${f}`);

const prev = existsSync(JSON_PATH) ? JSON.parse(await readFile(JSON_PATH, 'utf8')) : { videos: [] };
const same = JSON.stringify(prev.videos) === JSON.stringify(videos);
if (same) { console.log(`Sin cambios (${videos.length} vídeos).`); process.exit(0); }
await writeFile(JSON_PATH, JSON.stringify({ updated: new Date().toISOString().slice(0, 10), videos }, null, 2) + '\n');
console.log(`TikTok actualizado: ${videos.length} vídeos.`);
