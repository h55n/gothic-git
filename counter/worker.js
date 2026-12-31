// The Gothic Git visitor counter: a tiny Cloudflare Worker that counts each visit and answers with a badge whose
// letters are the cards' own, written by the Blood pen (see glyphs.json, made by `card --glyphs`). A README image
// cannot count by itself, so this is the one piece that runs on a server: it adds one and draws the number.
import font from './glyphs.json'

const PAPER = '#efe6d3', INK = '#2a2220', RED = '#7a1418', GOLD = '#b8862b', LINE = '#8a7a6a'
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

/** One line of writing as polygons, starting at x, with its baseline at y, `scale` times the stored size. */
function write(text, x, y, scale, color) {
  let out = '', at = x
  for (const ch of String(text)) {
    const g = font.glyphs[ch] || font.glyphs[ch.toLowerCase()] || font.glyphs['#']
    for (const p of g.p) out += `<polygon points="${[0, 2, 4, 6].map(i => `${(at + p[i] * scale).toFixed(1)},${(y + p[i + 1] * scale).toFixed(1)}`).join(' ')}"/>`
    at += (g.w + 2) * scale
  }
  return { svg: `<g fill="${color}">${out}</g>`, end: at }
}
const width = (text, scale) => [...String(text)].reduce((w, ch) => w + ((font.glyphs[ch] || font.glyphs['#']).w + 2) * scale, 0)

/** The badge: a red label and the count in black, on parchment, inside a hand-ruled frame with gold lozenges. */
function badge(label, count) {
  const s = 0.24, h = 40, pad = 14
  const n = Number(count).toLocaleString('en-US')
  const lw = width(label, s), nw = width(n, s)
  const w = Math.ceil(pad * 3 + lw + nw + 10)
  const base = 27
  const a = write(label, pad, base, s, RED)
  const b = write(n, pad * 2 + lw + 10, base, s, INK)
  const mid = pad * 1.5 + lw + 5
  const loz = (x, y, r) => `<polygon fill="${GOLD}" points="${x - r},${y} ${x},${y - r * 1.3} ${x + r},${y} ${x},${y + r * 1.3}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}: ${n}">
<title>${esc(label)}: ${n}</title>
<rect width="${w}" height="${h}" rx="2" fill="${PAPER}"/>
<path d="M2.5 3.2 L${w - 2.4} 2.8 M2.8 ${h - 2.9} L${w - 2.6} ${h - 3.2} M3.1 2.6 L2.7 ${h - 2.5} M${w - 2.9} 2.5 L${w - 2.6} ${h - 2.4}" stroke="${LINE}" stroke-width="1.3" fill="none"/>
<path d="M${mid} 8 L${mid + 0.4} ${h - 8}" stroke="${GOLD}" stroke-width="1.2"/>
${loz(mid, 7, 2.2)}${loz(mid, h - 7, 2.2)}
${a.svg}${b.svg}
</svg>`
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const name = (url.pathname.replace(/^\/+|\.svg$/g, '') || url.searchParams.get('user') || '').slice(0, 100)
    if (!/^[A-Za-z0-9-]+(\/[A-Za-z0-9._-]+)?$/.test(name)) return new Response('Use /your-github-name.svg', { status: 400 })
    const label = (url.searchParams.get('label') || 'visitors').slice(0, 24)
    const key = `count:${name.toLowerCase()}`
    let count = Number(await env.COUNTS.get(key)) || 0
    if (url.searchParams.get('add') !== '0') {
      count += 1
      await env.COUNTS.put(key, String(count))
    }
    return new Response(badge(label, count), {
      headers: {
        'content-type': 'image/svg+xml; charset=utf-8',
        // GitHub's image proxy keeps pictures unless told not to; every view should count and show the new number.
        'cache-control': 'no-cache, no-store, must-revalidate, max-age=0',
        expires: '0',
      },
    })
  },
}
