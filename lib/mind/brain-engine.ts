/**
 * WebGL cortex. Owns the renderer, the mesh and its material.
 * It has no opinion about scroll: callers hand it a resolved pose per frame.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  LessEqualDepth,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector4,
  WebGLRenderer,
} from 'three'
import type { CortexData } from './cortex'
import type { BrainPose } from './scenes'

export const FOV = 20
/** camera distance; world height at z=0 is then VIEW_H */
export const CAM_Z = 28
export const VIEW_H = 2 * CAM_Z * Math.tan((FOV * Math.PI) / 360)
export const MAX_PULSES = 12

const vert = /* glsl */ `
attribute vec2 shade;
varying vec3 vN;
varying vec3 vView;
varying vec3 vLocal;
varying vec2 vShade;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vView = -mv.xyz;
  vLocal = position;
  vShade = shade;
  gl_Position = projectionMatrix * mv;
}`

const frag = /* glsl */ `
precision highp float;
varying vec3 vN;
varying vec3 vView;
varying vec3 vLocal;
varying vec2 vShade;
uniform float uGlass, uDark, uAlpha;
uniform vec4 uPulse[${MAX_PULSES}];
uniform float uTint[${MAX_PULSES}];
uniform vec3 uCrown, uMid, uDeep, uCrownD, uMidD, uDeepD;

void main() {
  vec3 N = normalize(vN);
  vec3 V = normalize(vView);
  float ao = vShade.x;
  float depth = vShade.y;              // 0 gyral crown, 1 sulcal floor
  float nv = max(dot(N, V), 0.0);

  // albedo runs from crown to sulcus; two palettes blended by scene
  float cav = clamp(depth * 0.75 + (1.0 - ao) * 0.45, 0.0, 1.0);
  vec3 crown = mix(uCrown, uCrownD, uDark);
  vec3 mid = mix(uMid, uMidD, uDark);
  vec3 deep = mix(uDeep, uDeepD, uDark);
  vec3 alb = mix(crown, mid, smoothstep(0.08, 0.55, cav));
  alb = mix(alb, deep, smoothstep(0.5, 1.0, cav));

  // large soft key from upper left, cool fill, bounce from below
  vec3 Lk = normalize(vec3(-0.55, 0.78, 0.62));
  vec3 Lf = normalize(vec3(0.8, 0.1, 0.55));
  float key = clamp(dot(N, Lk) * 0.6 + 0.4, 0.0, 1.0);
  float fill = clamp(dot(N, Lf) * 0.5 + 0.5, 0.0, 1.0);
  float sky = N.y * 0.5 + 0.5;
  float shadow = mix(mix(0.58, 0.42, uDark), 1.0, smoothstep(0.0, 0.55, ao));
  vec3 lit = vec3(0.40, 0.42, 0.41) * (sky * 0.7 + 0.3)
           + vec3(0.60, 0.58, 0.55) * key
           + vec3(0.13, 0.16, 0.15) * fill;
  vec3 col = alb * lit * shadow;

  // thin tissue lets a little light through at grazing angles
  float fres = pow(1.0 - nv, 2.6);
  col += mix(vec3(0.93, 0.96, 0.92), vec3(0.55, 0.88, 0.74), uDark) * fres * mix(0.20, 0.42, uDark) * (0.35 + 0.65 * ao);

  // damp specular, crowns only
  vec3 H = normalize(Lk + V);
  col += vec3(1.0, 0.99, 0.95) * pow(max(dot(N, H), 0.0), 22.0) * 0.05 * ao;

  // impulses: warm light carried in the tissue around the travelling head
  vec3 glow = vec3(0.0);
  float hot = 0.0;
  for (int i = 0; i < ${MAX_PULSES}; i++) {
    float w = uPulse[i].w;
    if (w < 0.004) continue;
    vec3 d = vLocal - uPulse[i].xyz;
    float r2 = dot(d, d);
    float g = exp(-r2 * 95.0) * w;
    float halo = exp(-r2 * 16.0) * w * 0.26;
    vec3 c = mix(vec3(0.36, 0.80, 0.62), vec3(0.96, 0.56, 0.30), uTint[i]);
    glow += c * (g + halo);
    hot += g + halo * 0.5;
  }
  col = mix(col, glow / max(hot, 0.001), clamp(hot * 0.62, 0.0, 0.8) * step(0.001, hot));
  col += glow * mix(0.10, 0.45, uDark);

  float glassA = mix(0.16, 0.92, pow(1.0 - nv, 1.5)) * mix(0.55, 1.0, cav);
  float a = mix(1.0, clamp(glassA + hot * 0.7, 0.0, 1.0), uGlass) * uAlpha;
  gl_FragColor = vec4(col, a);
}`

const shadowFrag = /* glsl */ `
precision mediump float;
varying vec2 vUv;
uniform float uA;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float d = dot(p, p);
  float a = exp(-d * 4.2) * (1.0 - smoothstep(0.7, 1.0, d));
  gl_FragColor = vec4(0.06, 0.16, 0.13, a * uA);
}`

export interface PulseSlot {
  x: number
  y: number
  z: number
  w: number
  tint: number
}

export class BrainEngine {
  readonly renderer: WebGLRenderer
  private scene = new Scene()
  private camera = new PerspectiveCamera(FOV, 1, 1, 80)
  private group = new Group()
  private geo: BufferGeometry | null = null
  private mat: ShaderMaterial
  private pre: ShaderMaterial
  private shadow: Mesh<PlaneGeometry, ShaderMaterial>
  private w = 1
  private h = 1
  private pulses = Array.from({ length: MAX_PULSES }, () => new Vector4())
  private tints = new Array<number>(MAX_PULSES).fill(0)
  private cleared = false
  dpr = 1

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    this.renderer.setClearColor(0x000000, 0)
    this.camera.position.z = CAM_Z

    const c = (hex: string) => {
      // authored directly in display space, so skip three's linear conversion
      const col = new Color()
      col.setRGB(
        parseInt(hex.slice(1, 3), 16) / 255,
        parseInt(hex.slice(3, 5), 16) / 255,
        parseInt(hex.slice(5, 7), 16) / 255,
      )
      return col
    }
    this.mat = new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: true,
      depthFunc: LessEqualDepth,
      uniforms: {
        uGlass: { value: 0 },
        uDark: { value: 0 },
        uAlpha: { value: 1 },
        uPulse: { value: this.pulses },
        uTint: { value: this.tints },
        uCrown: { value: c('#fffaf0') },
        uMid: { value: c('#dbe5da') },
        uDeep: { value: c('#5e8d79') },
        uCrownD: { value: c('#9cc9b5') },
        uMidD: { value: c('#3f7d69') },
        uDeepD: { value: c('#0f3a30') },
      },
    })
    // depth only pass, so the translucent cortex shows one clean surface
    this.pre = new ShaderMaterial({
      vertexShader: vert,
      fragmentShader: 'void main(){gl_FragColor=vec4(0.0);}',
      colorWrite: false,
    })
    this.shadow = new Mesh(
      new PlaneGeometry(1, 1),
      new ShaderMaterial({
        vertexShader:
          'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader: shadowFrag,
        transparent: true,
        depthWrite: false,
        uniforms: { uA: { value: 0 } },
      }),
    )
    this.shadow.renderOrder = -2
    this.scene.add(this.shadow, this.group)
  }

  setMesh(d: CortexData) {
    this.geo?.dispose()
    this.group.clear()
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(d.positions, 3))
    // four-byte stride keeps the attribute aligned on every driver
    const n = new BufferAttribute(d.normals, 4, true)
    g.setAttribute('normal', n)
    g.setAttribute('shade', new BufferAttribute(d.shade, 2, true))
    g.setIndex(new BufferAttribute(d.index, 1))
    g.computeBoundingSphere()
    this.geo = g
    const pre = new Mesh(g, this.pre)
    pre.renderOrder = 0
    const body = new Mesh(g, this.mat)
    body.renderOrder = 1
    this.group.add(pre, body)
  }

  resize(w: number, h: number, dpr: number) {
    this.w = w
    this.h = h
    this.dpr = dpr
    this.renderer.setPixelRatio(dpr)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  /** `px` = length of the brain in CSS pixels, pose angles already final. */
  render(p: BrainPose, px: number, pulses: PulseSlot[]) {
    if (!this.geo) return
    if (p.a < 0.01) {
      if (!this.cleared) this.renderer.clear()
      this.cleared = true
      return
    }
    this.cleared = false
    const k = VIEW_H / this.h
    const s = (px * k) / 2
    this.group.position.set((p.x - 0.5) * this.w * k, (0.5 - p.y) * this.h * k, 0)
    this.group.scale.setScalar(s)
    this.group.rotation.set(p.pitch, p.yaw, 0, 'XYZ')
    const u = this.mat.uniforms
    u.uGlass.value = p.glass
    u.uDark.value = p.dark
    u.uAlpha.value = p.a
    for (let i = 0; i < MAX_PULSES; i++) {
      const q = pulses[i]
      if (q) {
        this.pulses[i].set(q.x, q.y, q.z, q.w * p.pulse)
        this.tints[i] = q.tint
      } else this.pulses[i].w = 0
    }
    const sh = this.shadow
    sh.position.set(this.group.position.x + s * 0.1, this.group.position.y - s * 0.8, -1.5)
    sh.scale.set(s * 2.3, s * 0.34, 1)
    sh.material.uniforms.uA.value = 0.34 * p.a * (1 - p.glass) * (1 - p.dark)
    this.renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.geo?.dispose()
    this.mat.dispose()
    this.pre.dispose()
    this.shadow.geometry.dispose()
    this.shadow.material.dispose()
    this.renderer.dispose()
  }
}
