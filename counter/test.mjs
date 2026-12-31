// Runs the worker with a stand-in KV store and writes two badges, to check it without deploying.
import fs from 'node:fs'
const src = fs.readFileSync(new URL('./worker.js', import.meta.url), 'utf8').replace("import font from './glyphs.json'", `const font = ${fs.readFileSync(new URL('./glyphs.json', import.meta.url), 'utf8')}`)
const mod = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'))
const store = new Map()
const env = { COUNTS: { get: async k => store.get(k) ?? null, put: async (k, v) => { store.set(k, v) } } }
for (let i = 0; i < 3; i++) await mod.default.fetch(new Request('https://x.dev/h55n.svg'), env)
const r = await mod.default.fetch(new Request('https://x.dev/h55n.svg?label=pilgrims'), env)
const svg = await r.text()
fs.writeFileSync(process.argv[2] || '/tmp/counter.svg', svg)
console.log(r.status, r.headers.get('content-type'), r.headers.get('cache-control'), 'count now', store.get('count:h55n'))
const bad = await mod.default.fetch(new Request('https://x.dev/<script>.svg'), env)
console.log('bad name ->', bad.status)
