// Runs the worker against a stand-in database and writes each look, to check it without deploying.
import fs from 'node:fs'
const src = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8').replace("import font from './glyphs.json'", `const font = ${fs.readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8')}`)
const mod = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'))
const rows = new Map()
const DB = { prepare: sql => ({ args: [], bind(...a) { this.args = a; return this }, async run() { return {} },
  async first() { const k = this.args[0]; if (sql.startsWith('INSERT')) rows.set(k, (rows.get(k) || 0) + 1); return rows.get(k) ?? null } }) }
const out = process.argv[2] || '/tmp'
for (let i = 0; i < 1236; i++) await mod.default.fetch(new Request('https://x.dev/h55n.svg'), { DB })
for (const look of ['candle', 'bell', 'plain']) {
  const r = await mod.default.fetch(new Request(`https://x.dev/h55n.svg?label=pilgrims&look=${look}`), { DB })
  fs.writeFileSync(`${out}/counter-${look}.svg`, await r.text())
  console.log(look, r.status, r.headers.get('content-type'), r.headers.get('cache-control'))
}
const peek = await mod.default.fetch(new Request('https://x.dev/h55n.svg?add=0'), { DB })
console.log('count now', rows.get('h55n'), 'peek keeps it', (await peek.text()).includes('1,239') && rows.get('h55n') === 1239)
console.log('bad name ->', (await mod.default.fetch(new Request('https://x.dev/<script>.svg'), { DB })).status)
