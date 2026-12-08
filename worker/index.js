// Recibe las respuestas del formulario de las notas y las guarda sin publicarlas.
// Todo lo demás de la web son archivos estáticos que Cloudflare sirve sin pasar por aquí.
//
// Variables (en wrangler.jsonc o en el panel de Cloudflare):
//   RESPUESTAS_ON  "1" para aceptar respuestas; con cualquier otro valor el formulario está cerrado.
//   ADMIN_KEY      secreto para leer las respuestas. Se define en el panel de Cloudflare, nunca en el repositorio.

const MAX = { name: 80, role: 120, contact: 160, message: 3000, note: 120 };
const MIN_MESSAGE = 20;
const MIN_SECONDS = 4; // un formulario enviado más rápido que esto no lo ha rellenado una persona
const PER_HOUR = 3; // respuestas por visitante y hora

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const html = (body, status = 200) =>
  new Response(
    `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Respuestas</title><style>body{font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.5;color:#131313}article{border-top:1px solid #131313;padding:20px 0}small{color:#5c5c5c}pre{white-space:pre-wrap;font:inherit;margin:12px 0}input,button{font:inherit;padding:10px 12px}form.inline{display:inline}</style></head><body>${body}</body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );

const esc = (text) =>
  String(text ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const clean = (value, max) => String(value ?? '').replace(/\u0000/g, '').trim().slice(0, max);

async function sha256(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Compara dos textos sin revelar por el tiempo de respuesta cuánto coinciden.
async function sameSecret(a, b) {
  const [ha, hb] = await Promise.all([sha256(`k:${a}`), sha256(`k:${b}`)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha.charCodeAt(i) ^ hb.charCodeAt(i);
  return diff === 0;
}

async function readFields(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return await request.json();
  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

async function receive(request, env) {
  if (env.RESPUESTAS_ON !== '1') return json({ ok: false, error: 'cerrado' }, 503);
  if (!env.RESPUESTAS) return json({ ok: false, error: 'sin-almacen' }, 503);

  // Solo se aceptan envíos hechos desde la propia web.
  const origin = request.headers.get('origin');
  if (origin) {
    let host = '';
    try {
      host = new URL(origin).host;
    } catch {
      host = '';
    }
    if (host !== new URL(request.url).host) return json({ ok: false, error: 'origen' }, 403);
  }

  let fields;
  try {
    fields = await readFields(request);
  } catch {
    return json({ ok: false, error: 'formato' }, 400);
  }

  // Trampas para robots: un campo que las personas no ven y el tiempo que se tarda en rellenar.
  // Se contesta "ok" para que el robot no aprenda nada.
  if (clean(fields.website, 200) !== '') return json({ ok: true });
  const seconds = Number(fields.seconds);
  if (!Number.isFinite(seconds) || seconds < MIN_SECONDS) return json({ ok: true });

  const entry = {
    note: clean(fields.note, MAX.note),
    lang: fields.lang === 'ca' ? 'ca' : 'es',
    name: clean(fields.name, MAX.name),
    role: clean(fields.role, MAX.role),
    contact: clean(fields.contact, MAX.contact),
    message: clean(fields.message, MAX.message),
    cite: fields.cite === 'on' || fields.cite === true || fields.cite === 'true',
    at: new Date().toISOString(),
  };

  if (fields.consent !== 'on' && fields.consent !== true && fields.consent !== 'true') {
    return json({ ok: false, error: 'consentimiento' }, 400);
  }
  if (!entry.name || !entry.note) return json({ ok: false, error: 'faltan-datos' }, 400);
  if (entry.message.length < MIN_MESSAGE) return json({ ok: false, error: 'corto' }, 400);
  if ((entry.message.match(/https?:\/\//gi) || []).length > 2) return json({ ok: true });

  // Límite por visitante. La dirección IP no se guarda: solo una huella que caduca en una hora.
  const ip = request.headers.get('cf-connecting-ip') || 'local';
  const hour = entry.at.slice(0, 13);
  const limitKey = `limite:${(await sha256(`${ip}|${hour}`)).slice(0, 32)}`;
  const used = Number((await env.RESPUESTAS.get(limitKey)) || 0);
  if (used >= PER_HOUR) return json({ ok: false, error: 'limite' }, 429);
  await env.RESPUESTAS.put(limitKey, String(used + 1), { expirationTtl: 3600 });

  const id = `${entry.at.replace(/[-:.TZ]/g, '')}-${crypto.randomUUID().slice(0, 8)}`;
  await env.RESPUESTAS.put(`respuesta:${id}`, JSON.stringify(entry));
  return json({ ok: true });
}

async function admin(request, env) {
  // Sin secreto configurado, esta página no existe.
  if (!env.ADMIN_KEY || !env.RESPUESTAS) return new Response('No encontrado', { status: 404 });

  const loginForm = (note = '') =>
    html(
      `<h1>Respuestas</h1>${note}<form method="post"><label>Clave <input type="password" name="key" autocomplete="current-password" required></label> <button>Entrar</button></form>`,
      note ? 401 : 200,
    );

  if (request.method !== 'POST') return loginForm();

  const form = await request.formData();
  const key = String(form.get('key') || '');
  if (!(await sameSecret(key, env.ADMIN_KEY))) return loginForm('<p>Clave incorrecta.</p>');

  const remove = String(form.get('delete') || '');
  if (/^respuesta:[0-9]+-[0-9a-f]{8}$/.test(remove)) await env.RESPUESTAS.delete(remove);

  const list = await env.RESPUESTAS.list({ prefix: 'respuesta:', limit: 200 });
  const entries = await Promise.all(
    list.keys.map(async ({ name }) => ({ id: name, ...JSON.parse((await env.RESPUESTAS.get(name)) || '{}') })),
  );
  entries.sort((a, b) => String(b.at).localeCompare(String(a.at)));

  const items = entries
    .map(
      (e) => `<article>
<small>${esc(e.at)} · ${esc(e.lang)} · nota: ${esc(e.note)}</small>
<p><strong>${esc(e.name)}</strong>${e.role ? ` · ${esc(e.role)}` : ''}${e.contact ? ` · ${esc(e.contact)}` : ''}</p>
<pre>${esc(e.message)}</pre>
<small>${e.cite ? 'Permite que se le cite con su nombre.' : 'No ha dado permiso para citarle.'}</small>
<form method="post" class="inline"><input type="hidden" name="key" value="${esc(key)}"><input type="hidden" name="delete" value="${esc(e.id)}"> <button>Borrar</button></form>
</article>`,
    )
    .join('');

  return html(`<h1>Respuestas (${entries.length})</h1>${items || '<p>Todavía no hay ninguna.</p>'}`);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/estado') {
      // Solo cuenta cuántas respuestas hay guardadas y cuándo llegó la última. Nunca su contenido.
      let guardadas = null;
      let ultima = null;
      if (env.RESPUESTAS) {
        const list = await env.RESPUESTAS.list({ prefix: 'respuesta:', limit: 1000 });
        guardadas = list.keys.length;
        // La clave empieza por la fecha de llegada: AAAAMMDDHHMMSSmmm (UTC).
        const stamps = list.keys.map((k) => k.name.slice('respuesta:'.length).split('-')[0]).filter((t) => /^\d{14}/.test(t)).sort();
        const t = stamps[stamps.length - 1];
        if (t) ultima = `${t.slice(0, 4)}-${t.slice(4, 6)}-${t.slice(6, 8)}T${t.slice(8, 10)}:${t.slice(10, 12)}:${t.slice(12, 14)}Z`;
      }
      return json({ ok: true, respuestas: env.RESPUESTAS_ON === '1', almacen: Boolean(env.RESPUESTAS), guardadas, ultima });
    }
    if (pathname === '/api/respuesta') {
      if (request.method !== 'POST') return json({ ok: false, error: 'metodo' }, 405);
      return receive(request, env);
    }
    if (pathname === '/api/respuestas') return admin(request, env);

    if (pathname.startsWith('/api/')) return json({ ok: false, error: 'no-encontrado' }, 404);
    return env.ASSETS.fetch(request);
  },
};
