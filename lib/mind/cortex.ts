/** Loads the baked cortical surface and the decorative surface paths. */

export interface CortexData {
  positions: Float32Array
  normals: Int8Array
  /** ambient occlusion, sulcal depth */
  shade: Uint8Array
  index: Uint32Array
}

export interface Pathways {
  k: number
  count: number
  /** count * k * 3 */
  p: Float32Array
  n: Float32Array
  from: string[]
  to: string[]
}

const MAGIC = 0x4e495242

async function gunzip(res: Response): Promise<ArrayBuffer> {
  const raw = await res.arrayBuffer()
  const b = new Uint8Array(raw, 0, 2)
  // some hosts transparently decompress
  if (b[0] !== 0x1f || b[1] !== 0x8b) return raw
  const stream = new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).arrayBuffer()
}

export async function loadCortex(detail: 'high' | 'low', signal?: AbortSignal): Promise<CortexData> {
  const res = await fetch(`/brain/cortex-${detail}.bin`, { signal })
  if (!res.ok) throw new Error(`cortex ${res.status}`)
  const buf = await gunzip(res)
  const head = new Uint32Array(buf, 0, 3)
  if (head[0] !== MAGIC) throw new Error('cortex: bad header')
  const nv = head[1]
  const ni = head[2]
  let o = 12
  const q = new Int16Array(buf, o, nv * 3)
  o += nv * 6
  const nq = new Int8Array(buf, o, nv * 3)
  o += nv * 3
  const ao = new Uint8Array(buf, o, nv)
  o += nv
  const su = new Uint8Array(buf, o, nv)
  o += nv
  o += (4 - (o % 4)) % 4
  const index = new Uint32Array(buf, o, ni).slice()

  // stored planar (x… y… z…) because it compresses better
  const positions = new Float32Array(nv * 3)
  const normals = new Int8Array(nv * 4)
  const shade = new Uint8Array(nv * 2)
  for (let i = 0; i < nv; i++) {
    positions[i * 3] = q[i] / 32000
    positions[i * 3 + 1] = q[i + nv] / 32000
    positions[i * 3 + 2] = q[i + 2 * nv] / 32000
    normals[i * 4] = nq[i]
    normals[i * 4 + 1] = nq[i + nv]
    normals[i * 4 + 2] = nq[i + 2 * nv]
    shade[i * 2] = ao[i]
    shade[i * 2 + 1] = su[i]
  }
  return { positions, normals, shade, index }
}

export async function loadPathways(signal?: AbortSignal): Promise<Pathways> {
  const res = await fetch('/brain/pathways.json', { signal })
  const j = (await res.json()) as {
    k: number
    paths: { side: string; from: string; to: string; p: number[]; n: number[] }[]
  }
  const count = j.paths.length
  const p = new Float32Array(count * j.k * 3)
  const n = new Float32Array(count * j.k * 3)
  j.paths.forEach((path, i) => {
    p.set(path.p, i * j.k * 3)
    n.set(path.n, i * j.k * 3)
  })
  return {
    k: j.k,
    count,
    p,
    n,
    from: j.paths.map((x) => x.side + x.from),
    to: j.paths.map((x) => x.side + x.to),
  }
}
