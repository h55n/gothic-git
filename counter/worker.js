// The Gothic Git visitor counter: a tiny Cloudflare Worker that adds one for each visit and answers with a small
// illuminated badge. Its letters are the cards' own, written once by the Blood pen into glyphs.json (made by
// `card --glyphs`). A README image cannot count by itself, so this is the one piece that runs on a server.
//
//   /NAME.svg                  adds one and shows the count
//   ?look=candle|bell|plain    a candle in a pointed niche (the default), a bell swinging in its belfry, or text only
//   ?label=pilgrims            the red word, 24 letters at most (default "visitors")
//   ?add=0                     shows the count without adding to it
import font from './glyphs.json'

const PAPER = '#efe6d3', INK = '#2a2220', RED = '#7a1418', GOLD = '#b8862b', LINE = '#8a7a6a', GLAZE = '#e4d3ae', WAX = '#f7f0e1'
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const f = n => n.toFixed(1)

/** One line of writing as polygons, from x along a baseline at y, `scale` times the stored size. */
function write(text, x, y, scale, color) {
  let out = '', at = x
  for (const ch of String(text)) {
    const g = font.glyphs[ch] || font.glyphs[ch.toLowerCase()] || font.glyphs['#']
    for (const p of g.p) out += `<polygon points="${[0, 2, 4, 6].map(i => `${f(at + p[i] * scale)},${f(y + p[i + 1] * scale)}`).join(' ')}"/>`
    at += (g.w + 2) * scale
  }
  return `<g fill="${color}" stroke="${color}" stroke-width=".35" stroke-linejoin="round">${out}</g>`
}
const width = (text, scale) => [...String(text)].reduce((w, ch) => w + ((font.glyphs[ch] || font.glyphs[ch.toLowerCase()] || font.glyphs['#']).w + 2) * scale, 0)
const lozenge = (x, y, r) => `<polygon fill="${GOLD}" points="${f(x - r)},${f(y)} ${f(x)},${f(y - r * 1.3)} ${f(x + r)},${f(y)} ${f(x)},${f(y + r * 1.3)}"/>`

/** A candle burning in a pointed niche: the flame sways and its glow breathes. */
function candle(x, h) {
  const c = x + 15, foot = h - 9
  return `<defs><radialGradient id="glow"><stop offset="0" stop-color="${GOLD}" stop-opacity=".55"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient></defs>
<path d="M${x + 4} ${foot} L${x + 4} 21 Q${x + 4.5} 11 ${c} 6 Q${x + 25.5} 11 ${x + 26} 21 L${x + 26} ${foot} Z" fill="${GLAZE}" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M${x + 7} ${foot - 1} L${x + 7} 21.5 Q${x + 7.5} 14 ${c} 9.5 Q${x + 22.5} 14 ${x + 23} 21.5 L${x + 23} ${foot - 1}" fill="none" stroke="${GOLD}" stroke-width=".8"/>
<circle cx="${c}" cy="22" r="10" fill="url(#glow)"><animate attributeName="r" values="9;11;9.5;10.5;9" dur="2.6s" repeatCount="indefinite"/></circle>
<path d="M${c - 3.2} ${foot} L${c - 3.2} 27.5 Q${c} 26.6 ${c + 3.2} 27.5 L${c + 3.2} ${foot} Z" fill="${WAX}" stroke="${INK}" stroke-width=".8"/>
<path d="M${c + 1.4} 27.4 Q${c + 2.2} 30 ${c + 1.6} 31.2" fill="none" stroke="${INK}" stroke-width=".6"/>
<path d="M${c} 27.2 L${c + 0.3} 25.4" stroke="${INK}" stroke-width=".9"/>
<g transform="translate(${c} 25.6)"><g>
<path d="M0 0 C-3.2 -1.4 -2.6 -6 0.2 -9.4 C2.8 -6 3.2 -1.4 0 0 Z" fill="${GOLD}"/>
<path d="M0 -0.6 C-1.5 -1.6 -1.2 -4.2 0.1 -6 C1.4 -4.2 1.5 -1.6 0 -0.6 Z" fill="${RED}"/>
<animateTransform attributeName="transform" type="scale" values="1 1;.9 1.1;1.06 .94;.96 1.05;1 1" dur="1.7s" repeatCount="indefinite"/>
</g><animateTransform attributeName="transform" type="rotate" values="0;-5;3;-2;0" dur="2.3s" repeatCount="indefinite" additive="sum"/></g>
<path d="M${x + 2} ${foot} L${x + 28} ${foot + 0.3}" stroke="${INK}" stroke-width="1.2"/>`
}

/** A bell swinging under a little belfry roof. */
function bell(x, h) {
  const c = x + 15, foot = h - 9
  return `<path d="M${x + 2} 15 L${c} 5 L${x + 28} 15 Z" fill="${RED}" stroke="${INK}" stroke-width="1" stroke-linejoin="round"/>
<path d="M${x + 5} 15 L${x + 5} ${foot} M${x + 25} 15 L${x + 25} ${foot}" stroke="${INK}" stroke-width="1.6"/>
<path d="M${x + 5} 15.5 L${x + 25} 15.5" stroke="${GOLD}" stroke-width="1.2"/>
<g><path d="M${c} 16 L${c} 18 M${c - 3.6} 19 Q${c} 16.6 ${c + 3.6} 19 L${c + 5.4} 28.5 Q${c} 30 ${c - 5.4} 28.5 Z" fill="${GOLD}" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/>
<path d="M${c - 4.6} 26.4 Q${c} 27.6 ${c + 4.6} 26.4" fill="none" stroke="${INK}" stroke-width=".6"/>
<circle cx="${c}" cy="30.6" r="1.3" fill="${INK}"/>
<animateTransform attributeName="transform" type="rotate" values="-14 ${c} 16;14 ${c} 16;-14 ${c} 16" dur="2.4s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" repeatCount="indefinite"/></g>
<path d="M${x + 1} ${foot} L${x + 29} ${foot + 0.3}" stroke="${INK}" stroke-width="1.2"/>`
}

/** The badge: parchment in a hand-ruled frame, the picture, a red word, and the count inked in as you look. */
export function badge(label, count, look = 'candle') {
  const s = 0.26, h = look === 'plain' ? 40 : 46, pad = 13
  const n = Number(count).toLocaleString('en-US')
  const lw = width(label, s), nw = width(n, s)
  const pic = look === 'plain' ? 0 : 34
  const w = Math.ceil(pad * 3 + pic + lw + nw + 8)
  const base = h / 2 + 7
  const lx = pad + pic, nx = lx + lw + pad + 8, mid = lx + lw + pad / 2 + 4
  const art = look === 'bell' ? bell(pad - 4, h) : look === 'plain' ? '' : candle(pad - 4, h)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}: ${n}">
<title>${esc(label)}: ${n}</title>
<clipPath id="ink"><rect x="${f(nx - 2)}" y="0" width="${f(nw + 6)}" height="${h}"><animate attributeName="width" from="0" to="${f(nw + 6)}" dur="1.1s" begin=".25s" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"/></rect></clipPath>
<rect width="${w}" height="${h}" rx="2" fill="${PAPER}"/>
<path d="M2.5 3.2 L${w - 2.4} 2.8 M2.8 ${h - 2.9} L${w - 2.6} ${h - 3.2} M3.1 2.6 L2.7 ${h - 2.5} M${w - 2.9} 2.5 L${w - 2.6} ${h - 2.4}" stroke="${LINE}" stroke-width="1.3" fill="none"/>
${lozenge(3, 3, 1.8)}${lozenge(w - 3, 3, 1.8)}${lozenge(3, h - 3, 1.8)}${lozenge(w - 3, h - 3, 1.8)}
${art}
${write(label, lx, base, s, RED)}
<path d="M${f(mid)} 9 L${f(mid + 0.4)} ${h - 9}" stroke="${GOLD}" stroke-width="1.1"/>${lozenge(mid, 8, 2)}${lozenge(mid + 0.4, h - 8, 2)}
<g clip-path="url(#ink)">${write(n, nx, base, s, INK)}</g>
</svg>`
}

let ready = false
/** Adds one to a name's count, or only reads it, in the worker's own small database. */
async function count(db, key, add) {
  if (!ready) { await db.prepare('CREATE TABLE IF NOT EXISTS counts (name TEXT PRIMARY KEY, n INTEGER NOT NULL)').run(); ready = true }
  if (!add) return (await db.prepare('SELECT n FROM counts WHERE name = ?').bind(key).first('n')) || 0
  return db.prepare('INSERT INTO counts (name, n) VALUES (?, 1) ON CONFLICT(name) DO UPDATE SET n = n + 1 RETURNING n').bind(key).first('n')
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const name = (url.pathname.replace(/^\/+|\.svg$/g, '') || url.searchParams.get('user') || '').slice(0, 100)
    if (!name) return new Response('Gothic Git visitor counter. Put <img src="' + url.origin + '/YOUR-NAME.svg"> in your README.', { headers: { 'content-type': 'text/plain; charset=utf-8' } })
    if (!/^[A-Za-z0-9-]+(\/[A-Za-z0-9._-]+)?$/.test(name)) return new Response('Use /your-github-name.svg', { status: 400 })
    const label = (url.searchParams.get('label') || 'visitors').replace(/[^\p{L}\p{N} .'-]/gu, '').slice(0, 24) || 'visitors'
    const look = ['candle', 'bell', 'plain'].includes(url.searchParams.get('look')) ? url.searchParams.get('look') : 'candle'
    const n = await count(env.DB, name.toLowerCase(), url.searchParams.get('add') !== '0')
    return new Response(badge(label, n, look), {
      headers: {
        'content-type': 'image/svg+xml; charset=utf-8',
        // GitHub's image proxy keeps pictures unless told not to; every view should count and show the new number.
        'cache-control': 'no-cache, no-store, must-revalidate, max-age=0',
        expires: '0',
      },
    })
  },
}
