"""Layered line drawing of the same cortex, for browsers without WebGL."""
import sys
import numpy as np, trimesh
from scipy.ndimage import gaussian_filter
import contourpy
from shapely.geometry import LineString
d = np.load('/tmp/brain/baked.npz')
v, f, N, ao, sn = (d[k] for k in ('verts', 'faces', 'N', 'ao', 'sn'))
y, p = np.radians(-62), np.radians(12)
Ry = np.array([[np.cos(y), 0, np.sin(y)], [0, 1, 0], [-np.sin(y), 0, np.cos(y)]])
Rx = np.array([[1, 0, 0], [0, np.cos(p), -np.sin(p)], [0, np.sin(p), np.cos(p)]])
R = Rx @ Ry
q = v @ R.T; nr = N @ R.T
m = trimesh.Trimesh(q, f, process=False)
G = 620
xs = np.linspace(-1.08, 1.08, G); ys = np.linspace(-.86, .86, int(G * .8))
X, Y = np.meshgrid(xs, ys)
o = np.stack([X.ravel(), Y.ravel(), np.full(X.size, 3.)], 1)
loc, ray, tri = m.ray.intersects_location(o, np.tile([0, 0, -1.], (len(o), 1)), multiple_hits=False)
bary = trimesh.triangles.points_to_barycentric(m.triangles[tri], loc)
def img(val, fill):
    im = np.full(X.size, fill, float); im[ray] = (val[f[tri]] * bary).sum(1); return im.reshape(X.shape)
mask = np.zeros(X.size); mask[ray] = 1; mask = mask.reshape(X.shape)
key = np.clip(nr @ (np.array([-.55, .78, .62]) / np.linalg.norm([-.55, .78, .62])) * .6 + .4, 0, 1)
tone = img(np.clip(.55 * key + .6 * np.sqrt(ao) - .35 * sn, 0, 1.2), 0)
w = gaussian_filter(mask, 1.6) + 1e-6
tone = np.where(mask > 0, gaussian_filter(tone * mask, 1.6) / w, np.nan)
def path(z, lev, closed=True, eps=.0022):
    cg = contourpy.contour_generator(xs, ys, z, line_type='Separate')
    out = []
    for l in cg.lines(lev):
        if len(l) < 14: continue
        s = np.asarray(LineString(l).simplify(eps).coords)
        pts = np.round(np.stack([500 + s[:, 0] * 500, 410 - s[:, 1] * 500], 1)).astype(int)
        out.append('M' + 'L'.join(f'{a} {b}' for a, b in pts) + ('Z' if closed else ''))
    return ''.join(out)
sil = path(gaussian_filter(mask, 1.5), .5)
t = np.where(np.isnan(tone), 2, tone)          # outside counts as bright, so dark regions close
lv = np.nanpercentile(tone, [62, 40, 22, 9])
cols = ['#dfe6da', '#bfd0c3', '#8cab9b', '#4f7867']
layers = [(c, path(-gaussian_filter(t, .8), -l)) for c, l in zip(cols, lv)]
ts = f"""/**
 * Layered drawing of the cortical surface for browsers without WebGL.
 * Generated from the same mesh as the 3D view (scripts/brain/draw_fallback.py).
 */
export function BrainFallback() {{
  return (
    <svg viewBox="0 0 1000 820" role="img" aria-label="Drawing of the human cerebral cortex, seen from the front left">
      <path fill="#f8f3e6" d="{sil}" />
""" + ''.join(f'      <path fill="{c}" fillRule="evenodd" d="{dd}" />\n' for c, dd in layers) + f"""      <path fill="none" stroke="#1f6a54" strokeWidth="1.4" d="{sil}" />
    </svg>
  )
}}
"""
open(sys.argv[1], 'w').write(ts); print(len(ts))
svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 820"><path fill="#f8f3e6" d="%s"/>' % sil + ''.join(f'<path fill="{c}" fill-rule="evenodd" d="{dd}"/>' for c, dd in layers) + '</svg>'
open('/tmp/brain/fallback.svg', 'w').write(svg)
