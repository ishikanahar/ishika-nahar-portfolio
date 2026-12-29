"""Bake fsaverage6 pial surface -> compact web asset + surface pathways + SVG fallback."""
import base64, gzip, json, re, sys, zlib
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
import trimesh

SRC = '/tmp/brain/fs6/'
OUT = sys.argv[1]
rng = np.random.default_rng(7)

DT = {'NIFTI_TYPE_FLOAT32': '<f4', 'NIFTI_TYPE_INT32': '<i4'}
def gii(name):
    x = gzip.open(SRC + name).read().decode('latin1')
    out = []
    for m in re.finditer(r'<DataArray(.*?)>(.*?)</DataArray>', x, re.S):
        a, body = m.groups()
        g = lambda k: re.search(k + r'="([^"]*)"', a)
        data = re.search(r'<Data>(.*?)</Data>', body, re.S).group(1)
        raw = zlib.decompress(base64.b64decode(data))
        dims = [int(g('Dim0').group(1))] + ([int(g('Dim1').group(1))] if g('Dim1') else [])
        out.append(np.frombuffer(raw, DT[g('DataType').group(1)]).reshape(dims))
    return out

V, F, S = [], [], []
for h in ('left', 'right'):
    v, f = gii(f'pial_{h}.gii.gz')
    s = gii(f'sulc_{h}.gii.gz')[0].ravel()
    V.append(v.astype(np.float64)); F.append(f.astype(np.int64)); S.append(s)
n = len(V[0])
print('verts/hemi', n, 'faces', len(F[0]), 'same topo', np.array_equal(F[0], F[1]))
gap = V[1][:, 0].min() - V[0][:, 0].max()
print('hemi gap', gap, 'x ranges', V[0][:, 0].min(), V[0][:, 0].max(), V[1][:, 0].min(), V[1][:, 0].max())

# RAS mm -> three.js: x = subject's left, y up (S), z = anterior (A). Negating R keeps the mapping a
# proper rotation, so left and right hemispheres are not mirrored.
def conv(v): return np.stack([-v[:, 0], v[:, 2], v[:, 1]], 1)
P = [conv(v) for v in V]
allP = np.vstack(P)
c = (allP.min(0) + allP.max(0)) / 2
scale = 2.0 / (allP.max(0) - allP.min(0)).max()   # longest axis spans 2 units
P = [(p - c) * scale for p in P]
# axis swap flips handedness: fix winding so normals point outward
def outward(p, f):
    a, b, d = p[f[:, 0]], p[f[:, 1]], p[f[:, 2]]
    vol = np.einsum('ij,ij->i', a, np.cross(b, d)).sum()
    return f if vol > 0 else f[:, ::-1]
F = [outward(P[i], F[i]) for i in (0, 1)]
verts = np.vstack(P); faces = np.vstack([F[0], F[1] + n])
sulc = np.concatenate(S)

mesh = trimesh.Trimesh(verts, faces, process=False)
N = np.asarray(mesh.vertex_normals)

# ---- ray traced ambient occlusion
R = 96
g = (1 + 5 ** .5) / 2
k = np.arange(R)
z = 1 - (k + .5) / R          # hemisphere, cosine-ish weighting applied below
r = np.sqrt(1 - z * z); ph = 2 * np.pi * k / g
hemi = np.stack([r * np.cos(ph), r * np.sin(ph), z], 1)
up = np.where(np.abs(N[:, 2:3]) < .9, [[0, 0, 1.]], [[1., 0, 0]])
T = np.cross(up, N); T /= np.linalg.norm(T, axis=1, keepdims=True); B = np.cross(N, T)
org = verts + N * 0.004
occ = np.zeros(len(verts)); w = z / z.sum()
inter = trimesh.ray.ray_pyembree.RayMeshIntersector(mesh) if hasattr(trimesh.ray, 'ray_pyembree') else mesh.ray
print('ray engine', type(inter))
for i in range(R):
    d = T * hemi[i, 0] + B * hemi[i, 1] + N * hemi[i, 2]
    hit = inter.intersects_any(org, d)
    occ += w[i] * hit
ao = 1 - occ
print('ao', np.percentile(ao, [1, 25, 50, 75, 99]))

# ---- encode: int16 pos, int8 normal, uint8 ao, uint8 sulc ; delta indices
q = np.round(verts * 32000 / 1.0).astype(np.int32); assert np.abs(q).max() < 32768
q = q.astype('<i2')
nq = np.round(N * 127).astype(np.int8)
sn = np.clip((sulc - np.percentile(sulc, 1)) / (np.percentile(sulc, 99) - np.percentile(sulc, 1)), 0, 1)
def write(fn, idx_v, fcs):
    """idx_v: list of vertex ids retained; fcs: faces indexing into retained"""
    nv, nf = len(idx_v), len(fcs)
    head = np.array([0x4E495242, nv, nf * 3], '<u4').tobytes()
    pos = q[idx_v].T.copy()          # planar -> compresses better
    body = head + pos.tobytes() + nq[idx_v].T.tobytes() + np.round(ao[idx_v] * 255).astype(np.uint8).tobytes() + np.round(sn[idx_v] * 255).astype(np.uint8).tobytes()
    pad = (-len(body)) % 4
    body += b'\0' * pad + fcs.astype('<u4').tobytes()
    z = gzip.compress(body, 9, mtime=0)
    open(f'{OUT}/{fn}', 'wb').write(z)
    print(fn, nv, nf, 'raw', len(body), 'gz', len(z))
write('cortex-high.bin', np.arange(2 * n), faces)

# low detail: ic5 is the first 10242 vertices of ic6
n5 = 10242
import os
SRC5 = '/tmp/brain/'
def gii5(name):
    global SRC
    old = SRC; SRC = SRC5
    try: return gii(name)
    finally: SRC = old
f5l = gii5('pial_left.gii.gz')[1].astype(np.int64)
f5 = [outward(P[i][:n5], f5l) for i in (0, 1)]
write('cortex-low.bin', np.concatenate([np.arange(n5), n + np.arange(n5)]), np.vstack([f5[0], f5[1] + n5]))

# ---- pathways: geodesics that prefer gyral crowns
E = np.vstack([faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 0]]])
L = np.linalg.norm(verts[E[:, 0]] - verts[E[:, 1]], axis=1)
crown = (sn[E[:, 0]] + sn[E[:, 1]]) / 2       # high sulc = buried
cost = L * (1 + 7 * crown ** 2)
G = coo_matrix((np.r_[cost, cost], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(2 * n, 2 * n)).tocsr()

visible = (ao > .55) & (sn < .45)
def near(p, side):
    ids = np.where(visible & ((np.arange(2 * n) < n) == (side < 0)))[0]
    return ids[np.argmin(np.linalg.norm(verts[ids] - np.array([-side * p[0], p[1], p[2]]), axis=1))]
# landmarks as (|x|, y up, z anterior); purely compositional, not anatomical claims
ylo, yhi = verts[:, 1].min(), verts[:, 1].max()
A = {
 'front': (.25, .05, .92), 'frontTop': (.25, .45, .62), 'frontLow': (.35, -.18, .72), 'frontSide': (.55, .12, .55),
 'top': (.15, .66, .0), 'topSide': (.45, .5, .05), 'side': (.72, .15, .05), 'temporal': (.7, -.25, .1), 'temporalFront': (.55, -.35, .42),
 'back': (.2, .1, -.95), 'backTop': (.25, .5, -.6), 'backSide': (.55, .1, -.65), 'temporalBack': (.6, -.15, -.4), 'crest': (.12, .62, .35),
}
routes = [
 ('front', 'topSide'), ('front', 'crest'), ('crest', 'backTop'), ('frontSide', 'backSide'), ('frontTop', 'side'), ('side', 'back'),
 ('temporalFront', 'temporalBack'), ('temporal', 'back'), ('top', 'temporal'), ('topSide', 'backSide'), ('frontLow', 'temporal'),
 ('frontSide', 'top'), ('backTop', 'temporalBack'), ('backTop', 'back'),
]
paths = []
K = 56
for side in (-1, 1):
    for a, b in routes:
        s, t = near(A[a], side), near(A[b], side)
        d, pr = dijkstra(G, indices=s, return_predecessors=True)
        seq = [t]
        while seq[-1] != s: seq.append(pr[seq[-1]])
        seq = seq[::-1]
        pts = verts[seq] + N[seq] * .012; nr = N[seq].copy()
        for _ in range(6):
            pts[1:-1] = .25 * pts[:-2] + .5 * pts[1:-1] + .25 * pts[2:]
            nr[1:-1] = .25 * nr[:-2] + .5 * nr[1:-1] + .25 * nr[2:]
        cum = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pts, axis=0), axis=1))]
        u = np.linspace(0, cum[-1], K)
        rp = np.stack([np.interp(u, cum, pts[:, j]) for j in range(3)], 1)
        rn = np.stack([np.interp(u, cum, nr[:, j]) for j in range(3)], 1); rn /= np.linalg.norm(rn, axis=1, keepdims=True)
        paths.append({'side': 'L' if side < 0 else 'R', 'from': a, 'to': b, 'p': np.round(rp, 3).ravel().tolist(), 'n': np.round(rn, 2).ravel().tolist()})
json.dump({'k': K, 'paths': paths}, open(f'{OUT}/pathways.json', 'w'), separators=(',', ':'))
print('paths', len(paths), os.path.getsize(f'{OUT}/pathways.json'))
np.savez('/tmp/brain/baked.npz', verts=verts, faces=faces, N=N, ao=ao, sn=sn)
