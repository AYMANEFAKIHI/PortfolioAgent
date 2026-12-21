import gsap from 'gsap';
import * as THREE from 'three';
import RAPIER from '@dimforge/rapier2d-compat';
import { FlipFluid, type FluidObstacle } from '../engine/fluid/FlipFluid';
import { BodyWorld, PX, type Body } from '../engine/physics/Bodies';
import { AquaRenderer } from '../engine/render/AquaRenderer';
import { WindowManager } from '../engine/WindowManager';
import { hullSamples, plateGeometry, typeGeometry } from '../engine/render/geometry';
import { Ecosystem } from '../engine/eco/Ecosystem';
import { Effects } from '../engine/fx/Effects';
import { SoftWater } from './SoftWater';
import { drawPage, type PageWords } from './page';
import { ctaPrint } from './extras';

/** OFL font the 3D digits are cut from (public/lost/) */
const DIGIT_FONT = '/lost/anton.woff';

/**
 * The 404 tank. Adapted from "Lost at Sea" by souranyp-stack
 * (https://github.com/souranyp-stack/lost-at-sea).
 */

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const clamp = (x: number, a: number, b: number) => (x < a ? a : x > b ? b : x);

interface DigitDef {
  ch: string;
  /** home centre, fractions of the content (y from the top) */
  fx: number;
  fy: number;
  angle: number;
  density: number;
  /** on a phone, where it rests: its centre this many of its heights above the waterline or the sand */
  rest: Rest;
}

type Rest = ['level' | 'floor', number];

/** placed as in the reference: a 4 riding the surface, a 0 resting low, a 4 half under */
const DIGITS: DigitDef[] = [
  { ch: '4', fx: 0.215, fy: 0.585, angle: 0.2, density: 0.52, rest: ['level', 0] },
  { ch: '0', fx: 0.5, fy: 0.775, angle: 0.42, density: 1.3, rest: ['floor', 0.49] },
  { ch: '4', fx: 0.745, fy: 0.665, angle: -0.06, density: 0.84, rest: ['level', -0.28] },
];

/** travelling swells: wavelength (fraction of the tank), push (px/s²),
 *  direction, phase */
const SWELLS: [number, number, number, number][] = [
  [0.42, 430, 1, 0.0],
  [0.27, 310, -1, 1.7],
  [0.16, 180, 1, 4.1],
];

/**
 * A phone: everything in the tank is drawn at `unit` (1 = a 1582 × 868 tank),
 * from the phone's screen rather than the window, so it keeps its size when
 * the phone turns and only the tank's shape changes.
 */
export interface PhoneProfile {
  unit: number;
}

/** the scale of the page's words: on a phone, set by the narrow side of the tank so they stay legible */
export function pageUnit(W: number, H: number, phone: PhoneProfile | null) {
  return phone ? Math.min(W / 600, H / 700) : Math.min(W / 1582, H / 868);
}

export class SankEngine {
  wm: WindowManager;
  content: HTMLElement;
  canvas: HTMLCanvasElement;
  renderer: AquaRenderer;
  fluid: FlipFluid;
  world: BodyWorld;
  eco: Ecosystem;
  fx: Effects;
  audio: SoftWater;
  digits: Body[] = [];
  /** the call to action and the card */
  extras: Body[] = [];
  g = 7600;
  inertia = 1.1;
  fill = 0.36;
  /** strength of the idle waves (1 = default) */
  ambient = 0.55;
  /** the control panel's gravity slider */
  gravityScale = 1;
  /** the control panel's water level, as a fraction of the tank */
  targetFill = 0.36;
  floor = 60;
  time = 0;
  manual = false;
  stats = { fluidMs: 0, frameMs: 0, fps: 60, substeps: 1 };
  pointer = { x: 0, y: 0, inside: false, vx: 0, vy: 0, down: false, lastT: 0 };
  grab: { body: Body; lx: number; ly: number } | null = null;
  onGrab: ((on: boolean) => void) | null = null;
  /** called right after each frame is drawn (the canvas can be read then) */
  onRendered: ((time: number) => void) | null = null;
  /** the water's own time: it runs slower as the water freezes */
  waterTime = 0;
  /** the effective gravity in the tank (gravity, the window's motion, the idle rocking) */
  gEff = { x: 0, y: -7600 };
  /** set on a phone (see PhoneProfile); null on a desktop */
  readonly phone: PhoneProfile | null;
  /** an explicit `?pr=`: the 2D canvases (page, prints, frost, snow, cracks)
   * are drawn at it too, past their usual caps (for close-up captures) */
  readonly prOverride: number | undefined;

  private obstacles: FluidObstacle[] = [];
  private raf = 0;
  private last = 0;
  private acc = 0;
  private readonly fixed = 1 / 60;
  private gAccel = 0;
  private bubbleAcc = 0;
  private gsapT = 0;
  private simNow = 0;
  private lastTouch = -10;
  private builtW = 0;
  private builtH = 0;
  private rocks: RAPIER.Collider[] = [];
  private pourAcc = 0;
  private rockUnit = 1;
  private bubbleBurst = 0;

  constructor(wm: WindowManager, content: HTMLElement, canvas: HTMLCanvasElement, maxW: number, maxH: number, mute: boolean, pr?: number, phone: PhoneProfile | null = null) {
    this.wm = wm;
    this.phone = phone;
    this.prOverride = pr && pr > 0 ? pr : undefined;
    // the window's motion is measured on this engine's clock
    wm.now = () => this.clockNow();
    this.content = content;
    this.canvas = canvas;
    const W = wm.contentW;
    const H = wm.contentH;
    const h = Math.max(9, Math.sqrt((W * H) / 7600));
    this.fluid = new FlipFluid(maxW, maxH, h, 40000);
    const ratio = pr ?? Math.min(window.devicePixelRatio || 1, 2);
    // a phone's screen is small and sharp: two samples are enough at its pixel ratio
    this.renderer = new AquaRenderer(canvas, maxW, maxH, 40000, this.fluid.fNumX, ratio, phone ? 2 : 4);
    this.world = new BodyWorld();
    this.world.dragModel = 'physical';
    // water is thick: a floating piece settles, it does not skate or spin
    this.world.linDrag = 3.4;
    this.world.quadDrag = 1.4;
    this.world.angDrag = 9;
    this.world.heaveDrag = 11;
    this.world.dragFromField = true;
    this.eco = new Ecosystem(this.renderer.groups);
    // unhurried life: fish cruise, crabs amble, currents only nudge them
    this.eco.pace = 0.6;
    this.eco.drift = 0.18;
    this.fx = new Effects(this.renderer.overlay, ratio);
    this.audio = new SoftWater(mute);
  }

  get W() {
    return this.wm.contentW;
  }

  /** now, on this engine's clock: the page's own time, or the stepped time of a capture (ms) */
  clockNow() {
    return this.manual ? this.simNow : performance.now();
  }

  /**
   * Where a piece's centre rests (content px, y up): on a desktop at its
   * place in the reference, a fraction of the tank's height; on a phone,
   * where the tank's shape has nothing to do with the pieces' size, by the
   * waterline or the sand.
   */
  private homeY(home: { fy: number; rest: Rest }, h: number, H: number, fill: number) {
    if (!this.phone) return H * (1 - home.fy);
    const [by, k] = home.rest;
    return (by === 'floor' ? this.floor : this.floor + (H - this.floor) * fill) + h * k;
  }

  /** the scale the furniture is drawn at (1 = a 1582 × 868 tank) */
  private unitFor(W: number, H: number) {
    return this.phone ? this.phone.unit : Math.min(W / 1582, H / 868);
  }

  /** the words painted on the back wall of the tank */
  words!: PageWords;

  private drawBackground(W: number, H: number) {
    return drawPage(W, H, Math.min(2, this.renderer.pr), this.words);
  }

  get H() {
    return this.wm.contentH;
  }

  // ---------------------------------------------------------------- build

  async build() {
    const W = this.W;
    const H = this.H;
    this.builtW = W;
    this.builtH = H;
    const ph = this.phone;
    this.floor = Math.round(ph ? 868 * ph.unit * 0.085 : H * 0.085);
    this.fluid.setBounds(W, H, this.floor);
    this.world.setBounds(W, H, this.floor);

    // the page behind the water
    const page = new THREE.CanvasTexture(this.drawBackground(W, H));
    page.colorSpace = THREE.NoColorSpace;
    this.renderer.setBackground(page, W, H);
    this.renderer.renderer.initTexture(page);

    // the seabed: dark sand and a few rocks
    this.eco.layout(W, H, this.floor);
    this.eco.reveal = 1;
    this.eco.fillHint = this.fill;
    const su = this.eco.sandMat.uniforms;
    su.uPebbles.value = 0.12;
    su.uGrate.value = 0;
    su.uBand.value = 34;
    su.uDune.value = 12;
    const cu = this.renderer.composite.uniforms;
    cu.uClarity.value = 0.58;
    this.renderer.surface.visible = true;
    this.renderer.smoothSurface = true;
    cu.uSmooth.value = 1;
    this.renderer.reflections = true;
    cu.uReflect.value = 1;
    cu.uBandH.value = H * 0.055;
    this.renderer.surfaceMat.uniforms.uBand.value = H * 0.055;
    cu.uRays.value = 2.6;
    cu.uFroth.value = 1;
    // the rocks are drawn for a 1582 × 868 tank and scale with it
    const ru = this.unitFor(W, H);
    this.rockUnit = ru;
    this.eco.setRocks([
      { fx: 0.065, w: 190 * ru, h: 100 * ru, seed: 2.1, sink: 12 * ru },
      { fx: 0.3, w: 120 * ru, h: 70 * ru, seed: 5.3, sink: 8 * ru },
      { fx: 0.415, w: 170 * ru, h: 96 * ru, seed: 9.7, sink: 10 * ru },
      { fx: 0.565, w: 80 * ru, h: 48 * ru, seed: 3.3, sink: 5 * ru },
      { fx: 0.905, w: 360 * ru, h: 250 * ru, seed: 6.6, sink: 22 * ru },
    ]);
    this.addRockColliders();
    // the digits: real 3D type cut from Anton's outlines
    const fontSize = ph ? 868 * ph.unit * 0.39 : Math.min(H * 0.39, W * 0.24);
    for (let i = 0; i < DIGITS.length; i++) {
      const d = DIGITS[i];
      const tg = await typeGeometry(DIGIT_FONT, { chars: [{ ch: d.ch, x: 0 }], baseline: 0, fontSize }, fontSize * 0.2, {
        bevel: fontSize * 0.028,
        bevelSegments: 7,
        curveSegments: 18,
      });
      if (!tg) continue;
      const w = tg.maxX - tg.minX;
      const h = tg.maxY - tg.minY;
      const b = this.world.add(
        {
          id: `digit-${i}`,
          kind: 'letter',
          w,
          h,
          homeX: d.fx * W,
          homeY: this.homeY(d, h, H, this.fill),
          density: d.density,
          hull: tg.hull,
          samples: hullSamples(tg.hull, w, h),
          friction: 0.35,
          restitution: 0.12,
          // a digit pushes water aside while it moves (a throw, a drop);
          // at rest the water fills it again, so the 4's triangle and the
          // 0's hole read as water, not as a dry gap
          fluidCore: 0.24,
          fluidWhileMoving: true,
        },
        true,
      );
      // ballast: most of the weight sits low in the digit, placed so that
      // its resting pose is the one in the reference; gravity rights it
      const ballast = 0.62;
      b.collider.setDensity(d.density * (1 - ballast));
      const area = b.collider.volume();
      const bm = d.density * area * ballast;
      const off = (h / PX) * 0.36;
      const com = { x: -Math.sin(d.angle) * off, y: -Math.cos(d.angle) * off };
      b.rb.setAdditionalMassProperties(bm, com, bm * off * off * 0.2, true);
      b.mass = d.density * area;
      b.rb.setRotation(d.angle, true);
      b.angle = d.angle;
      b.z = i;
      b.userData = { solid: 1, tiltX: 0, tiltY: 0, glint: 0, wet: 0, opacity: 1, spin: 0, home: d, index: i } as unknown as Record<string, unknown>;
      this.renderer.addSolid(b, { geometry: tg.geometry, mat: 'ivory', color: new THREE.Color().setRGB(0.93, 0.17, 0.13), depth: fontSize * 0.2, layer: 'mid', alwaysSolid: true });
      // mid-tank: the pieces at the front and the back pass by them
      b.collider.setCollisionGroups((0x0002 << 16) | 0x0006);
      (b.userData as Record<string, unknown>).layer = 'mid';
      this.digits.push(b);
    }
    await this.buildExtras();

    // water, already in: the surface starts piled up against both walls and
    // falls into a lively first slosh, then settles into gentle waves
    const level = this.floor + (H - this.floor) * this.fill;
    this.fluid.numParticles = 0;
    this.fluid.fillRect(0, this.floor, W, level - 10);
    this.fluid.fillRect(0, level - 10, W * 0.16, level + H * 0.03);
    this.fluid.fillRect(W * 0.84, level - 10, W, level + H * 0.035);
    this.fx.seedMotes(W, this.floor, H);
    this.warmup();
  }

  private addRockColliders() {
    for (const c of this.rocks) this.world.world.removeCollider(c, false);
    this.rocks = [];
    for (const r of this.eco.rocks) {
      const cx = this.W * r.x;
      const cy = this.floor + r.h * 0.18 - r.sink;
      const hx = r.w * 0.36;
      const hy = r.h * 0.34;
      const cd = RAPIER.ColliderDesc.roundCuboid(hx / PX, hy / PX, (Math.min(hx, hy) * 0.4) / PX).setTranslation(cx / PX, cy / PX);
      this.rocks.push(this.world.world.createCollider(cd, this.world.wallBody));
    }
  }

  /** one hidden frame so shaders compile and buffers upload before showing */
  private warmup() {
    this.fluid.computeLevel();
    this.renderFrame(0);
  }

  /** the way home: a pill floating at the front */
  private async buildExtras() {
    const W = this.W;
    const H = this.H;
    const u = Math.max(0.62, this.unitFor(W, H));
    const pr = Math.max(0, Math.min(3, this.renderer.pr * 1.5));
    const level = this.floor + (H - this.floor) * this.fill;
    const add = (o: {
      id: string;
      w: number;
      h: number;
      r: number;
      depth: number;
      fx: number;
      y: number;
      density: number;
      layer: 'front' | 'back';
      rest: Rest;
      mat: string;
      color?: THREE.Color;
      print: HTMLCanvasElement;
      angle: number;
    }) => {
      const tex = new THREE.CanvasTexture(o.print);
      tex.colorSpace = THREE.NoColorSpace;
      tex.anisotropy = 4;
      const b = this.world.add(
        {
          id: o.id,
          kind: o.layer === 'front' ? 'button' : 'card',
          w: o.w,
          h: o.h,
          homeX: o.fx * W,
          homeY: o.y,
          density: o.density,
          radius: o.r,
          friction: 0.4,
          restitution: 0.12,
          // floating pieces ride the water without pushing it aside (a flat
          // pill carries a film of water that would read as the surface)
          fluidCore: 0,
        },
        true,
      );
      if (o.layer === 'back') {
        // a sinking card goes down bottom edge first and lands face up
        const ballast = 0.5;
        b.collider.setDensity(o.density * (1 - ballast));
        const bm = o.density * b.collider.volume() * ballast;
        const off = (o.h / PX) * 0.32;
        b.rb.setAdditionalMassProperties(bm, { x: 0, y: -off }, bm * off * off * 0.3, true);
      }
      if (o.layer === 'front') {
        // a buoy: weight low in the pill keeps its face up
        const ballast = 0.7;
        b.collider.setDensity(o.density * (1 - ballast));
        const bm = o.density * b.collider.volume() * ballast;
        const off = (o.h / PX) * 0.4;
        b.rb.setAdditionalMassProperties(bm, { x: 0, y: -off }, bm * off * off * 0.3, true);
        b.rb.setAngularDamping(9);
      }
      const mem = o.layer === 'front' ? 0x0008 : 0x0001;
      b.collider.setCollisionGroups((mem << 16) | (mem | 0x0004));
      b.rb.setRotation(o.angle, true);
      b.angle = o.angle;
      b.z = 10 + this.extras.length;
      b.userData = { solid: 1, tiltX: 0, tiltY: 0, glint: 0, wet: 0, opacity: 1, spin: 0, home: { fx: o.fx, fy: 1 - o.y / H, angle: o.angle, rest: o.rest }, layer: o.layer } as unknown as Record<string, unknown>;
      this.renderer.addSolid(b, {
        geometry: plateGeometry(o.w, o.h, o.r, o.depth),
        mat: o.mat,
        depth: o.depth,
        layer: o.layer,
        color: o.color,
        print: tex,
        alwaysSolid: true,
      });
      this.extras.push(b);
    };
    // a pill of the site's accent red riding the waves
    const bw = Math.round(250 * u);
    const bh = Math.round(64 * u);
    add({ id: 'cta', w: bw, h: bh, r: bh / 2, depth: 22 * u, fx: this.phone ? 0.5 : 0.89, y: level + bh * 0.1, density: 0.58, layer: 'front', rest: ['level', 0.1], mat: 'ivory', color: new THREE.Color().setRGB(1, 0.231, 0.184), print: ctaPrint(bw, bh, u, pr, this.words.cta), angle: 0.04 });
  }

  // ---------------------------------------------------------------- loop

  start() {
    const loop = (now: number) => {
      this.raf = requestAnimationFrame(loop);
      if (!this.manual) this.frame(now);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
  }

  manualClock(on = true) {
    if (on === this.manual) return;
    this.manual = on;
    if (on) {
      gsap.ticker.remove(gsap.updateRoot);
      this.gsapT = gsap.ticker.time;
      this.simNow = this.last ? this.last * 1000 : performance.now();
    } else {
      gsap.ticker.add(gsap.updateRoot);
      this.last = 0;
    }
  }

  advance(seconds: number, fps = 60) {
    if (!this.manual) this.manualClock(true);
    const n = Math.max(1, Math.round(seconds * fps));
    for (let i = 0; i < n; i++) {
      this.simNow += 1000 / fps;
      this.gsapT += 1 / fps;
      gsap.updateRoot(this.gsapT);
      this.frame(this.simNow);
    }
  }

  private effectiveGravity() {
    const m = this.wm.motion;
    let ax = -m.ax * this.inertia;
    let ay = -m.ay * this.inertia;
    const a = Math.hypot(ax, ay);
    const aMax = 2.6 * this.g;
    if (a > 1e-3) {
      const k = (aMax * Math.tanh(a / aMax)) / a;
      ax *= k;
      ay *= k;
    }
    this.gAccel = Math.hypot(m.ax, m.ay);
    // a slow, gentle rocking keeps the water alive when nobody touches it;
    // the periods stay well away from the tank's own sloshing period
    // the tank's own first sloshing period, from its length and depth
    // (deep-water dispersion); the idle rocking stays well clear of it so it
    // can never build up into a runaway slosh
    const t = this.time;
    const depth = Math.max(60, this.fluid.levelAt(this.W / 2) - this.floor);
    const k1 = Math.PI / this.W;
    const T1 = (2 * Math.PI) / Math.sqrt(this.g * k1 * Math.tanh(k1 * depth));
    const swell = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin((t * 2 * Math.PI) / 14 - 1.2));
    const A = this.ambient;
    ax += this.g * A * swell * (0.012 * Math.sin((t * 2 * Math.PI) / (T1 * 1.75)) + 0.007 * Math.sin((t * 2 * Math.PI) / (T1 * 0.46) + 1.3));
    const sx = ax;
    const sy = this.g * this.gravityScale + ay;
    const c = Math.cos(-m.angle);
    const s = Math.sin(-m.angle);
    this.gEff.x = c * sx - s * sy;
    this.gEff.y = -(s * sx + c * sy);
    return this.gEff;
  }

  frame(now: number) {
    const f0 = performance.now();
    const t = now / 1000;
    if (!this.last) this.last = t;
    let dt = t - this.last;
    this.last = t;
    if (dt > 0.1) dt = 0.1;
    if (dt <= 0) dt = 1 / 60;
    this.stats.fps += (1 / dt - this.stats.fps) * 0.05;
    this.wm.sampleMotion(now);
    const W = this.W;
    const H = this.H;
    if (Math.abs(W - this.builtW) > 2 || Math.abs(H - this.builtH) > 2) this.relayout();
    this.fluid.setBounds(W, H, this.floor);
    this.world.setBounds(W, H, this.floor);
    this.eco.layout(W, H, this.floor);
    const flow = 1;

    this.acc += dt;
    let steps = 0;
    const tf = performance.now();
    const maxSteps = this.stats.frameMs > 13 ? 1 : 2;
    while (this.acc >= this.fixed && steps < maxSteps) {
      this.acc -= this.fixed;
      steps++;
      this.fixedStep(this.fixed);
    }
    if (steps === maxSteps) this.acc = Math.min(this.acc, this.fixed * 0.5);
    this.stats.fluidMs += (performance.now() - tf - this.stats.fluidMs) * 0.1;

    const g = this.gEff;
    const energy = Math.sqrt(this.fluid.kinetic);
    this.eco.update(dt * flow, {
      fluid: this.fluid,
      bodies: this.world.bodies,
      W,
      H,
      floorY: this.floor,
      pointer: this.pointer,
      energy: clamp(energy / 700, 0, 1),
      shake: this.gAccel,
      gx: g.x,
      gy: g.y,
      waterOn: true,
    });
    // rising bubbles from behind the rocks and the plants, and air still
    // escaping from the sunken digits
    this.bubbleAcc += dt * 12 * flow;
    while (this.bubbleAcc > 1) {
      this.bubbleAcc--;
      const r = Math.random();
      if (r < 0.45 && this.digits.length) {
        const d = this.digits[Math.floor(Math.random() * this.digits.length)];
        const lv = this.fluid.levelAt(d.x);
        const y = Math.min(lv - 20, d.y + rand(-0.3, 0.45) * d.spec.h);
        if (y > this.floor + 10) this.fx.bubble(d.x + rand(-0.35, 0.35) * d.spec.w, y, Math.random() < 0.35 ? rand(6, 13) : rand(2, 5), rand(-20, 20), rand(20, 60));
      } else {
        const src = [0.07, 0.41, 0.88, 0.955][Math.floor(Math.random() * 4)];
        this.fx.bubble(W * src + rand(-10, 10), this.floor + rand(10, 60), Math.random() < 0.2 ? rand(5, 11) : rand(1.6, 4.5));
      }
    }
    this.fx.update(dt, this.fluid, g.x, g.y, W, H, this.floor, true, this.time);
    if (this.fx.pops > 0) {
      if (Math.random() < 0.25) this.audio.bubble();
      this.fx.pops = 0;
    }
    this.updateVisuals(dt);
    this.audio.update(dt, energy, this.surfaceLife());
    this.renderFrame(this.waterTime);
    this.onRendered?.(this.time);
    this.stats.frameMs += (performance.now() - f0 - this.stats.frameMs) * 0.1;
  }

  private renderFrame(time: number) {
    const energy = Math.sqrt(this.fluid.kinetic);
    // the fine ripples grow when the water is stirred
    const rip = (0.9 + 2.2 * clamp(energy / 1200, 0, 1));
    this.renderer.composite.uniforms.uRipple.value = rip;
    this.renderer.surfaceMat.uniforms.uRipple.value = rip;
    this.renderer.render({
      fluid: this.fluid,
      bodies: this.world.bodies,
      spray: this.fx.spray,
      W: this.W,
      H: this.H,
      time,
      water: true,
      waterAmt: 1,
      reveal: 1,
      glass: 0.55,
      agit: clamp(energy / 900, 0, 1),
      floorY: this.floor,
      drain: { x: this.W / 2, amt: 0 },
      dark: 0.6,
      cores: this.obstacles,
    });
  }

  /** how lively the surface is: average |vertical velocity| of surface water */
  private surfaceLife() {
    const f = this.fluid;
    let s = 0;
    let n = 0;
    for (let i = 0; i < f.numParticles; i += 7) {
      const y = f.pos[2 * i + 1];
      if (f.levelAt(f.pos[2 * i]) - y < 30) {
        s += Math.abs(f.vel[2 * i + 1]);
        n++;
      }
    }
    return n ? Math.min(1, s / n / 260) : 0;
  }

  private fixedStep(dt: number) {
    this.time += dt;
    this.waterTime += dt;
    const g = this.effectiveGravity();
    const fluid = this.fluid;
    this.levelStep(dt);
    if (this.bubbleBurst > 0) {
      // a burst of air from the sand, rising in a few columns
      const n = Math.min(this.bubbleBurst, 3);
      this.bubbleBurst -= n;
      for (let i = 0; i < n; i++) {
        const x = this.W * [0.25, 0.36, 0.62, 0.71][Math.floor(Math.random() * 4)] + rand(-18, 18);
        this.fx.bubble(x, this.floor + rand(6, 30), Math.random() < 0.3 ? rand(5, 10) : rand(1.5, 4.5), rand(-15, 15), rand(30, 90));
      }
      if (Math.random() < 0.15) this.audio.bubble();
    }
    // the surface is never still: long, soft swells travel along it, both
    // ways (a gentle push on the water just under the surface, moving at
    // the waves' own speed so they build smoothly instead of popping up)
    {
      const W = this.W;
      const depth = Math.max(60, fluid.levelAt(W / 2) - this.floor);
      const t = this.time;
      for (const [lam, amp, dir, ph] of SWELLS) {
        const k = (2 * Math.PI) / (W * lam);
        const om = Math.sqrt(this.g * k * Math.tanh(k * depth));
        const a = amp * this.ambient * (0.6 + 0.4 * Math.sin(t * 0.21 + ph * 3.0));
        for (let p = 0; p < fluid.numParticles; p += 1) {
          const x = fluid.pos[2 * p];
          const below = fluid.levelAt(x) - fluid.pos[2 * p + 1];
          if (below > 60) continue;
          const w = 1 - below / 60;
          fluid.vel[2 * p + 1] += a * w * Math.cos(k * x - dir * om * t + ph) * dt;
        }
      }
    }
    // a slow current carries the digits back toward their places once
    // nobody is playing with them
    const calm = this.time - this.lastTouch > 3 ? 1 : 0;
    for (const b of [...this.digits, ...this.extras]) {
      const home = (b.userData as unknown as { home: DigitDef }).home;
      const dx = home.fx * this.W - b.x;
      (b.userData as Record<string, unknown>).currentX = calm * clamp(dx * 0.7, -110, 110);
      // and a soft spring, so a floating digit drifted off by the swells
      // still finds its place (critically damped, about a second)
      if (calm && b !== this.grab?.body) {
        const v = b.rb.linvel().x * PX;
        if (Math.abs(dx) > 30 && this.time - this.lastTouch > 5 && Math.abs(v) < 60 && b.submerged > 0.85) {
          // well off its place after a while: glide back at a slow, steady
          // pace, sliding over the sand if it rests on it
          const want = clamp(dx * 1.0, -45, 45);
          b.rb.applyImpulse({ x: (b.rb.mass() * (want - v)) / PX, y: 0 }, true);
        } else {
          const ax = clamp(dx * 1.6 - v * 1.6, -240, 240);
          b.rb.applyImpulse({ x: (b.rb.mass() * ax * dt) / PX, y: 0 }, true);
        }
      }
    }
    const sub = clamp(Math.ceil((fluid.maxSpeed * dt) / (fluid.h * 1.6)), 1, 2);
    this.stats.substeps = sub;
    if (this.phone) {
      // a phone's grid is a third of a desktop's across: the pressure settles
      // in fewer sweeps, and the CPU it saves is a phone's
      fluid.pressureIters = sub > 1 ? 16 : 24;
      fluid.separationIters = 1;
    } else {
      fluid.pressureIters = sub > 1 ? 25 : 40;
      fluid.separationIters = sub > 1 ? 1 : 2;
    }
    const sdt = dt / sub;
    this.world.obstacles(this.obstacles, this.fluid);
    for (let k = 0; k < sub; k++) {
      fluid.setSolids(this.obstacles);
      fluid.step(sdt, g.x, g.y, this.obstacles);
    }
    fluid.updateFoam(dt);
    fluid.computeLevel();
    this.grabStep();
    this.world.applyWater(fluid, g.x, g.y);
    this.world.step(g.x, g.y);
    for (const s of this.world.splashes) {
      const k = clamp(s.speed / 2400, 0, 1.5);
      this.fx.splash(s.x, s.y, Math.round(14 + 60 * k), 500 + s.speed * 0.55, Math.min(s.size, 180));
      this.fx.burst(s.x, s.y - 30, Math.round(8 + 24 * k), Math.min(70, s.size * 0.4), 5);
      fluid.blast(s.x, s.y - 10, Math.min(160, 50 + s.size * 0.5), Math.min(900, s.speed * 0.25));
      this.audio.splash(s.size, s.speed);
    }
    this.world.splashes.length = 0;
    const imp = fluid.wallImpactL + fluid.wallImpactR;
    if (imp > 1.2e6) this.audio.knock(Math.min(1, imp / 6e6));
    // water running up the glass throws spray off the top of the run
    for (const [side, im] of [
      [0, fluid.wallImpactL],
      [1, fluid.wallImpactR],
    ] as const) {
      if (im < 4e5) continue;
      const x = side ? this.W - 14 : 14;
      const lv = fluid.levelAt(x);
      const n = Math.min(14, Math.round(im / 2.5e5));
      for (let i = 0; i < n; i++) {
        this.fx.spray.push({ x: x + rand(-6, 6), y: lv + rand(0, 12), vx: (side ? -1 : 1) * rand(60, 360), vy: rand(240, 520) * Math.min(2.2, im / 1e6), life: 0, size: 1 });
      }
      if (im > 1.5e6) this.fx.burst(x + (side ? -30 : 30), lv - 40, 6, 24, 5);
    }
    // crests that rise fast lose a few drops
    for (let k = 0; k < 3; k++) {
      const i = Math.floor(Math.random() * fluid.numParticles);
      const vy = fluid.vel[2 * i + 1];
      if (vy > 260 && fluid.levelAt(fluid.pos[2 * i]) - fluid.pos[2 * i + 1] < 10) {
        this.fx.spray.push({ x: fluid.pos[2 * i], y: fluid.pos[2 * i + 1] + 6, vx: fluid.vel[2 * i] * 0.6 + rand(-60, 60), vy: vy * rand(1.1, 1.7), life: 0, size: 1 });
      }
    }
  }

  private updateVisuals(dt: number) {
    const f = this.fluid;
    for (const b of this.world.bodies) {
      const v = b.userData as unknown as { tiltX: number; tiltY: number; wet: number };
      const lv = b.rb.linvel();
      const slope = (f.levelAt(b.x + 40) - f.levelAt(b.x - 40)) / 80;
      const floating = b.submerged > 0.05 && b.submerged < 0.98 ? 1 : 0;
      const onFloor = b.y - b.spec.h / 2 < this.floor + 10 ? 1 : 0;
      // a slight 3D turn, so the thickness and bevels catch the light
      const tyT = -0.22 + clamp(lv.x * 0.05, -0.4, 0.4) * (1 - onFloor * 0.8) + Math.sin(this.time * 0.6 + b.z * 2) * 0.08 * floating;
      const txT = 0.12 + clamp(-lv.y * 0.04 + slope * 0.7 * floating, -0.35, 0.35) * (1 - onFloor * 0.8);
      const k = Math.min(1, dt * 2.5);
      v.tiltY += (tyT - v.tiltY) * k;
      v.tiltX += (txT - v.tiltX) * k;
      if (b.submerged > 0.6) v.wet = 1;
      else v.wet = Math.max(0, v.wet - dt * 0.25);
    }
  }

  /** the window changed size: move the furniture with it */
  private relayout() {
    const W = this.W;
    const H = this.H;
    const sx = W / this.builtW;
    // a phone turned on its side, or upright again
    const turned = !!this.phone && W > H !== this.builtW > this.builtH;
    for (const p of this.eco.plants) p.rootX *= sx;
    // the digits keep their places across the tank too
    for (const d of [...this.digits, ...this.extras]) {
      const t = d.rb.translation();
      d.rb.setTranslation({ x: t.x * sx, y: t.y }, true);
      d.x *= sx;
    }
    for (const c of this.eco.crabs) {
      c.x *= sx;
      c.home *= sx;
      c.target *= sx;
    }
    this.builtW = W;
    this.builtH = H;
    const ru = this.unitFor(W, H);
    for (const r of this.eco.rocks) {
      r.w *= ru / this.rockUnit;
      r.h *= ru / this.rockUnit;
      r.sink *= ru / this.rockUnit;
    }
    this.rockUnit = ru;
    this.eco.layout(W, H, this.floor);
    this.addRockColliders();
    const page = new THREE.CanvasTexture(this.drawBackground(W, H));
    page.colorSpace = THREE.NoColorSpace;
    this.renderer.setBackground(page, W, H);
    if (turned) this.relay(this.targetFill);
  }

  // ---------------------------------------------------------------- controls

  /** a wave from one side: the water is shoved toward the other glass */
  sendWave(fromRight = true) {
    const f = this.fluid;
    const W = this.W;
    const dir = fromRight ? -1 : 1;
    for (let i = 0; i < f.numParticles; i++) {
      const x = fromRight ? f.pos[2 * i] / W : 1 - f.pos[2 * i] / W;
      f.vel[2 * i] += dir * 1500 * x * x * x;
      f.vel[2 * i + 1] += 260 * x * x;
      if (x > 0.75) f.foam[i] = Math.min(1, f.foam[i] + 0.3);
    }
    this.lastTouch = this.time;
    this.audio.unlock();
    if (this.audio.ctx) this.audio.wave(this.audio.ctx.currentTime, 0.9);
  }

  setFill(f: number) {
    this.targetFill = clamp(f, 0.18, 0.5);
  }

  /** pour from above or drain through the sand until the level is reached */
  private levelStep(dt: number) {
    const f = this.fluid;
    const area = this.W * (this.H - this.floor) * this.targetFill;
    const want = Math.min(f.maxParticles - 200, f.particlesForArea(area));
    const diff = want - f.numParticles;
    if (Math.abs(diff) < 40) return;
    if (diff > 0) {
      this.pourAcc += dt * 1800;
      const x0 = this.W * 0.5;
      while (this.pourAcc > 1 && f.numParticles < want) {
        this.pourAcc--;
        f.addParticle(x0 + rand(-12, 12), this.H - 6 - rand(0, 10), rand(-20, 20), -rand(300, 500));
      }
    } else {
      f.drain(this.W * 0.5, dt, 0.12, Math.ceil(dt * 1800));
    }
  }

  /** fling a digit out of the water; it comes back down with a splash */
  tossDigit() {
    const free = this.digits.filter((d) => d !== this.grab?.body);
    if (!free.length) return;
    // the one sitting deepest goes first, so every toss is a big one
    const d = free.sort((a, b) => a.y - b.y)[Math.random() < 0.6 ? 0 : Math.floor(Math.random() * free.length)];
    const up = Math.sqrt(2 * this.g * this.gravityScale * Math.max(120, this.H - d.y - d.spec.h * 0.4) * 0.55);
    d.rb.setLinvel({ x: rand(-180, 180) / PX, y: up / PX }, true);
    d.rb.setAngvel(rand(-3.5, 3.5), true);
    this.lastTouch = this.time;
    this.audio.unlock();
  }

  bubbles() {
    this.bubbleBurst += 60;
  }

  /** calm, refilled water with every digit back in its place */
  reset() {
    this.gravityScale = 1;
    this.targetFill = this.fill;
    this.relay(this.fill);
  }

  /** the water calm at `fill`, every piece at its place, nothing in hand */
  private relay(fill: number) {
    const W = this.W;
    const H = this.H;
    this.grab = null;
    const level = this.floor + (H - this.floor) * fill;
    this.fluid.numParticles = 0;
    this.fluid.fillRect(0, this.floor, W, level);
    for (const b of [...this.digits, ...this.extras]) {
      const home = (b.userData as unknown as { home: DigitDef }).home;
      b.rb.setTranslation({ x: (home.fx * W) / PX, y: this.homeY(home, b.spec.h, H, fill) / PX }, true);
      b.rb.setRotation(home.angle, true);
      b.rb.setLinvel({ x: 0, y: 0 }, true);
      b.rb.setAngvel(0, true);
      b.coreK = 0;
    }
    this.fx.spray.length = 0;
    this.lastTouch = this.time;
  }

  // ---------------------------------------------------------------- pointer

  private toContent(clientX: number, clientY: number) {
    const sp = this.wm.clientToStage(clientX, clientY);
    const c = this.wm.stageToContent(sp.x, sp.y);
    return { x: c.x, y: this.H - c.y };
  }

  pointerDown(clientX: number, clientY: number) {
    this.audio.unlock();
    const p = this.toContent(clientX, clientY);
    this.pointer.down = true;
    this.pointer.x = p.x;
    this.pointer.y = p.y;
    this.pointer.vx = 0;
    this.pointer.vy = 0;
    this.pointer.lastT = this.clockNow();
    // a fingertip is not a cursor: on a phone a piece is picked from a little further off
    const b = this.world.pick(p.x, p.y, this.phone ? 18 : 8);
    if (b) {
      const c = Math.cos(-b.angle);
      const s = Math.sin(-b.angle);
      const dx = p.x - b.x;
      const dy = p.y - b.y;
      this.grab = { body: b, lx: c * dx - s * dy, ly: s * dx + c * dy };
      this.lastTouch = this.time;
      this.onGrab?.(true);
      return true;
    }
    if (p.y < this.fluid.levelAt(p.x)) {
      this.eco.click(p.x, p.y);
      this.fluid.blast(p.x, p.y, 60, 200);
      this.fx.burst(p.x, p.y, 6, 10, 3);
      this.audio.bubble();
    }
    return true;
  }

  pointerMove(clientX: number, clientY: number) {
    const p = this.toContent(clientX, clientY);
    const now = this.clockNow();
    const dt = Math.max(1, now - this.pointer.lastT) / 1000;
    const k = 1 - Math.exp(-dt / 0.05);
    this.pointer.vx += ((p.x - this.pointer.x) / dt - this.pointer.vx) * k;
    this.pointer.vy += ((p.y - this.pointer.y) / dt - this.pointer.vy) * k;
    this.pointer.x = p.x;
    this.pointer.y = p.y;
    this.pointer.lastT = now;
    this.pointer.inside = p.x >= 0 && p.x <= this.W && p.y >= 0 && p.y <= this.H;
    if (this.grab) return;
    const sp = Math.hypot(this.pointer.vx, this.pointer.vy);
    if (this.pointer.inside && sp > 30 && p.y < this.fluid.levelAt(p.x) + 10) {
      this.fluid.stir(p.x, p.y, 46, this.pointer.vx * 0.9, this.pointer.vy * 0.9, Math.min(0.35, sp / 6000));
      if (Math.random() < sp / 9000) this.fx.bubble(p.x + rand(-6, 6), p.y + rand(-6, 6), rand(1, 2.5));
    }
  }

  pointerUp() {
    this.pointer.down = false;
    if (!this.grab) return;
    const b = this.grab.body;
    const sp = Math.hypot(this.pointer.vx, this.pointer.vy);
    const k = sp > 3600 ? 3600 / sp : 1;
    b.rb.setLinvel({ x: (this.pointer.vx * k) / PX, y: (this.pointer.vy * k) / PX }, true);
    this.grab = null;
    this.lastTouch = this.time;
    this.onGrab?.(false);
  }

  private grabStep() {
    const gr = this.grab;
    if (!gr) return;
    const b = gr.body;
    if (b.removed) {
      // a chunk of ice that melted away in the hand
      this.grab = null;
      this.onGrab?.(false);
      return;
    }
    const c = Math.cos(b.angle);
    const s = Math.sin(b.angle);
    const ax = b.x + c * gr.lx - s * gr.ly;
    const ay = b.y + s * gr.lx + c * gr.ly;
    const tx = clamp(this.pointer.x, 4, this.W - 4);
    const ty = clamp(this.pointer.y, this.floor + 4, this.H - 4);
    let dvx = (tx - ax) / 0.06;
    let dvy = (ty - ay) / 0.06;
    const dl = Math.hypot(dvx, dvy);
    if (dl > 4200) {
      dvx *= 4200 / dl;
      dvy *= 4200 / dl;
    }
    const pv = this.world.velocityAt(b, ax, ay);
    b.rb.applyImpulseAtPoint({ x: (b.mass * (dvx - pv.x) * 0.45) / PX, y: (b.mass * (dvy - pv.y) * 0.45) / PX }, { x: ax / PX, y: ay / PX }, true);
    b.rb.setAngvel(b.rb.angvel() * 0.92, true);
  }

  isOverDigit(clientX: number, clientY: number) {
    const p = this.toContent(clientX, clientY);
    const b = this.world.pick(p.x, p.y, this.phone ? 18 : 8);
    return !!b;
  }

  debugState() {
    return {
      particles: this.fluid.numParticles,
      level: +this.fluid.levelAt(this.W / 2).toFixed(1),
      digits: this.digits.map((d) => ({ x: Math.round(d.x), y: Math.round(d.y), a: +d.angle.toFixed(2), sub: +d.submerged.toFixed(2) })),
      stats: Object.fromEntries(Object.entries(this.stats).map(([k, v]) => [k, +(+v).toFixed(2)])),
      W: this.W,
      H: this.H,
    };
  }
}
