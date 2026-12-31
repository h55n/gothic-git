// Holds the Blood card program (card.wasm) and draws cards for the page, off the page's own thread.
// It draws nothing itself: every dot, and every drawing of a card writing itself in, is made by the Blood code in src/card/.
'use strict'

let ink = null
const layers = new Map()            // scene name -> { px: Uint8Array, w }
const enc = new TextEncoder()

const ready = (async () => {
  const module = await WebAssembly.compileStreaming(fetch('card.wasm'))
  ink = (await WebAssembly.instantiate(module, {})).exports
  ink.__wasm_call_ctors?.()
})()

/** A room drawn beforehand, as dots, so the page shows it at once. */
async function layer(name) {
  if (!name || name === 'none') return null
  if (layers.has(name)) return layers.get(name)
  const blob = await (await fetch(`layers/${name}.jpg`)).blob()
  const bmp = await createImageBitmap(blob)
  const c = new OffscreenCanvas(bmp.width, bmp.height).getContext('2d')
  c.drawImage(bmp, 0, 0)
  const got = { px: new Uint8Array(c.getImageData(0, 0, bmp.width, bmp.height).data.buffer), w: bmp.width }
  layers.set(name, got)
  return got
}

function put(data) {
  const n = Math.max(data.length, 1)
  const at = ink.blood_alloc(n, 16) >>> 0
  new Uint8Array(ink.memory.buffer, at, data.length).set(data)
  return [at, data.length, n]
}

onmessage = async ({ data: job }) => {
  try {
    await ready
    const one = await layer(job.scene)
    const two = await layer(job.scene2)
    const s = put(enc.encode(job.settings)), d = put(enc.encode(job.facts))
    const size = ink.gc_size(s[0], s[1], d[0], d[1]) >>> 0
    const w = size >>> 16, h = size & 65535
    const frames = Math.max(1, job.frames | 0)
    const bytes = w * h * 4 * frames
    const o = ink.blood_alloc(bytes, 16) >>> 0
    const l1 = put(one ? one.px : new Uint8Array(0)), l2 = put(two ? two.px : new Uint8Array(0))
    const ok = frames > 1
      ? ink.gc_draw_story(s[0], s[1], d[0], d[1], o, bytes, l1[0], l1[1], one ? one.w : 0, l2[0], l2[1], two ? two.w : 0, frames)
      : ink.gc_draw_layered(s[0], s[1], d[0], d[1], o, bytes, l1[0], l1[1], one ? one.w : 0, l2[0], l2[1], two ? two.w : 0)
    const px = new Uint8ClampedArray(ink.memory.buffer, o, bytes).slice()
    for (const [at, , n] of [s, d, l1, l2]) ink.blood_free(at, n)
    ink.blood_free(o, bytes)
    if (!ok) throw new Error('The card could not be drawn')
    postMessage({ id: job.id, w, h, frames, px }, [px.buffer])
  } catch (e) {
    postMessage({ id: job.id, error: String(e && e.message || e) })
  }
}
