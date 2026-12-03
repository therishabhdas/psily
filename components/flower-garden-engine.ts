/*
 * FlowerGarden canvas engine
 *
 * The procedural geometry, seven poster animation presets and timing are
 * adapted from the Type Garden source supplied by the user. The original
 * application shell, multiplayer room and export tooling are intentionally
 * excluded; the Visitor preset retains its small Canvas-drawn butterfly.
 */

export type Point = [number, number];
export type GardenLayer = 0 | 1;
export type FlowerGardenMode = "typing" | "preset";
export type FlowerGardenPreset =
  | "breathe"
  | "grow"
  | "typed"
  | "wind"
  | "reach"
  | "scatter"
  | "visit";

export const FLOWER_GARDEN_PRESETS = {
  breathe: { durationMs: 3000, label: "Breathe" },
  grow: { durationMs: 6000, label: "Grow & Wither" },
  typed: { durationMs: 5000, label: "Typed" },
  wind: { durationMs: 4000, label: "Gust" },
  reach: { durationMs: 6000, label: "Reach" },
  scatter: { durationMs: 6000, label: "Scatter" },
  visit: { durationMs: 7000, label: "Visitor" },
} as const satisfies Record<
  FlowerGardenPreset,
  { durationMs: number; label: string }
>;

export interface FlowerGardenColors {
  text: string;
  flower: string;
  stem: string;
  detail: string;
  vein: string;
}

export const FLOWER_GARDEN_PALETTES = {
  "rose-noir": {
    text: "#FFFFFF",
    flower: "#FF1400",
    stem: "#3257FF",
    detail: "#FFB4A8",
    vein: "transparent",
  },
  paper: {
    text: "#111111",
    flower: "#FF3B1F",
    stem: "#1C2B8F",
    detail: "#FFD2C4",
    vein: "transparent",
  },
  midnight: {
    text: "#FFFFFF",
    flower: "#FF5A4E",
    stem: "#9FB4FF",
    detail: "#FFD6CF",
    vein: "transparent",
  },
  citrus: {
    text: "#FFF6E8",
    flower: "#FF8A00",
    stem: "#1FA463",
    detail: "#FFE2B8",
    vein: "transparent",
  },
  orchid: {
    text: "#FFFFFF",
    flower: "#E63CFF",
    stem: "#2FB8A6",
    detail: "#F9D1FF",
    vein: "transparent",
  },
  moss: {
    text: "#F6F1E7",
    flower: "#FFB7C5",
    stem: "#7FD18B",
    detail: "#FFFFFF",
    vein: "transparent",
  },
  tomato: {
    text: "#000000",
    flower: "#FFF1E0",
    stem: "#0B0B0B",
    detail: "#FF1400",
    vein: "transparent",
  },
  butter: {
    text: "#1A1A1A",
    flower: "#E4002B",
    stem: "#0F5132",
    detail: "#FFC2C2",
    vein: "transparent",
  },
  blush: {
    text: "#1A1A1A",
    flower: "#C8102E",
    stem: "#274690",
    detail: "#FFE3E6",
    vein: "transparent",
  },
  mono: {
    text: "#FFFFFF",
    flower: "#F2F2F2",
    stem: "#6E6E6E",
    detail: "#000000",
    vein: "transparent",
  },
} as const satisfies Record<string, FlowerGardenColors>;

export type FlowerGardenPalette = keyof typeof FLOWER_GARDEN_PALETTES;

export interface FlowerGardenSettings {
  font: {
    family: string;
    weight: number;
  };
  colors: FlowerGardenColors;
  layout: {
    maxWidthRatio: number;
    fontSize: number | null;
    baseFontHeightRatio: number;
    lineHeight: number;
    minWrappedFontHeightRatio: number;
    maxWrappedFontHeightRatio: number;
    maxWrappedHeightRatio: number;
    verticalCenterRatio: number;
    baselineOffsetRatio: number;
    hysteresisRatio: number;
  };
  growth: {
    density: number;
    roseProbability: number | null;
    bridgeProbability: number | null;
    branchProbability: number;
    stemLength: number;
    stemWidth: number;
    leafScale: number;
    flowerScale: number;
    maxCharacters: number;
    randomSeed: number | null;
  };
  animation: {
    /** Live typing or one of the original automatically animated compositions. */
    mode: FlowerGardenMode;
    /** The original Type Garden poster animation, used when mode is "preset". */
    preset: FlowerGardenPreset;
    /** Repeat the selected preset using its original cycle duration. */
    loop: boolean;
    speed: number;
    boil: boolean;
    recoil: number;
    witherDurationMs: number;
    growthDurationScale: number;
    showCaret: boolean;
    caretBlinkMs: number;
    caretFadeInMs: number;
    respectReducedMotion: boolean;
  };
  interaction: {
    pointerReaction: boolean;
    pointerReachPx: number;
    pointerStrength: number;
    butterflyOnClick: boolean;
    plantOnDoubleClick: boolean;
  };
  performance: {
    maxDevicePixelRatio: number;
  };
}

export const DEFAULT_FLOWER_GARDEN_SETTINGS: FlowerGardenSettings = {
  font: {
    family: "var(--font-playfair-display), 'Playfair Display', Georgia, serif",
    weight: 700,
  },
  colors: { ...FLOWER_GARDEN_PALETTES["rose-noir"] },
  layout: {
    maxWidthRatio: 0.8,
    fontSize: null,
    baseFontHeightRatio: 0.28,
    lineHeight: 2.1,
    minWrappedFontHeightRatio: 0.01,
    maxWrappedFontHeightRatio: 0.15,
    maxWrappedHeightRatio: 0.82,
    verticalCenterRatio: 0.5,
    baselineOffsetRatio: 0.33,
    hysteresisRatio: 0.14,
  },
  growth: {
    density: 1,
    roseProbability: null,
    bridgeProbability: null,
    branchProbability: 0.3,
    stemLength: 1,
    stemWidth: 1,
    leafScale: 1,
    flowerScale: 1,
    maxCharacters: 60,
    randomSeed: null,
  },
  animation: {
    mode: "typing",
    preset: "breathe",
    loop: true,
    speed: 1,
    boil: true,
    recoil: 20,
    witherDurationMs: 260,
    growthDurationScale: 1,
    showCaret: true,
    caretBlinkMs: 530,
    caretFadeInMs: 600,
    respectReducedMotion: true,
  },
  interaction: {
    pointerReaction: true,
    pointerReachPx: 300,
    pointerStrength: 1,
    butterflyOnClick: true,
    plantOnDoubleClick: true,
  },
  performance: {
    maxDevicePixelRatio: 3,
  },
};

export type GardenElement =
  | {
      t: "stem";
      id: number;
      pts: Point[];
      segs: Array<{ u0: number; u1: number; layer: GardenLayer }>;
      d0: number;
      dur: number;
      w: number;
      thorns: Array<{ u: number; s: number }>;
    }
  | {
      t: "leaf";
      id: number;
      x: number;
      y: number;
      a: number;
      L: number;
      bend: number;
      layer: GardenLayer;
      d0: number;
    }
  | {
      t: "rose";
      id: number;
      x: number;
      y: number;
      R: number;
      rot: number;
      ph1: number;
      ph2: number;
      turns: number;
      layer: GardenLayer;
      d0: number;
    };

interface GardenLetter {
  ch: string;
  id: number;
  birth: number;
  tb: number;
  ws: number;
  wi: number;
  prev: GardenLetter | null;
  x: number;
  y: number;
  tx: number;
  ty: number;
  tw: number;
  line: number;
  dead: number | null;
  cut: number | null;
  els: GardenElement[];
  endEls: GardenElement[] | null;
  tend: Array<Extract<GardenElement, { t: "stem" }>>;
  lean: [number, number];
  /** Per-letter timeline offsets used by the seven automatic presets. */
  presetBirth?: number;
  presetDeath?: number;
  cutRel?: number | null;
}

interface PresetPlayback {
  preset: FlowerGardenPreset;
  text: string;
  loop: boolean;
  startedAt: number;
}

interface LiveFly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  state: "fly" | "wander" | "sit" | "leave";
  perchId: number | null;
  homeX: number;
  homeY: number;
  exitX: number;
  exitY: number;
  startedAt: number;
  phase: number;
  size: number;
  seed: number;
  angle: number;
  openness: number;
}

interface LivePerch {
  id: number;
  x: number;
  y: number;
  radius: number;
}

interface GrowthParameters {
  roseP: number;
  leafy: number;
  dens: number;
  lean: number;
  big: number;
  curvy: number;
  bridgeP: number;
  w: number;
}

interface GrowthOptions {
  base?: Point;
  dir?: number;
  len?: number;
  d0: number;
  tip?: "rose" | "fan" | "leaf" | "curl" | null;
  pts?: Point[];
  layer0?: GardenLayer;
  depth?: boolean;
}

interface DrawBackend {
  fill(points: Point[], color: string): void;
  stroke(points: Point[], color: string, width: number, erase?: boolean): void;
  rect(
    x: number,
    y: number,
    width: number,
    height: number,
    color: string,
  ): void;
  text(
    character: string,
    x: number,
    y: number,
    size: number,
    color: string,
  ): void;
}

export type DeepPartial<T> = {
  [Key in keyof T]?: T[Key] extends object ? DeepPartial<T[Key]> : T[Key];
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function mergeSettings(
  base: FlowerGardenSettings,
  next: DeepPartial<FlowerGardenSettings>,
): FlowerGardenSettings {
  return {
    font: { ...base.font, ...next.font },
    colors: { ...base.colors, ...next.colors },
    layout: { ...base.layout, ...next.layout },
    growth: { ...base.growth, ...next.growth },
    animation: { ...base.animation, ...next.animation },
    interaction: { ...base.interaction, ...next.interaction },
    performance: { ...base.performance, ...next.performance },
  };
}

export class FlowerGardenEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly host: HTMLElement;
  private readonly ctx: CanvasRenderingContext2D;
  private settings: FlowerGardenSettings;
  private letters: GardenLetter[] = [];
  private uid = 1;
  private cache: Record<string, number> = {};
  private width = 0;
  private height = 0;
  private dpr = 1;
  private size = 0;
  private targetSize = 0;
  private caretX = 0;
  private caretY = 0;
  private targetCaretX = 0;
  private targetCaretY = 0;
  private wrapped = false;
  private startTime = performance.now();
  private lastKeyTime = 0;
  private lastFrameTime = 0;
  private pointer: Point | null = null;
  private random: () => number;
  private now = performance.now();
  private reducedMotion = false;
  private currentColors: FlowerGardenColors;
  private resolvedFontFamily = "\'Playfair Display\', Georgia, serif";
  private playback: PresetPlayback | null = null;
  private presetWarp:
    | ((x: number, y: number, letter: GardenLetter) => Point)
    | null = null;
  private presetRotation:
    | ((element: Exclude<GardenElement, { t: "stem" }>) => number)
    | null = null;
  private presetPerches: Array<{
    id: number;
    x: number;
    y: number;
    radius: number;
  }> = [];
  private livePerches: LivePerch[] = [];
  private liveFlies: LiveFly[] = [];
  private lastFlyFrame = 0;
  private presetLight: Point | null = null;
  private presetCaretVisible = false;
  private presetCaretBlink = false;
  private gifts: Array<{
    x: number;
    y: number;
    time: number;
    rotation: number;
    ph1: number;
    ph2: number;
    turns: number;
    id: number;
  }> = [];
  private lastTap: { time: number; x: number; y: number } | null = null;
  private lastPlantAt = Number.NEGATIVE_INFINITY;

  constructor(
    canvas: HTMLCanvasElement,
    host: HTMLElement,
    settings: DeepPartial<FlowerGardenSettings> = {},
  ) {
    const paletteSettings = mergeSettings(
      DEFAULT_FLOWER_GARDEN_SETTINGS,
      settings,
    );
    this.canvas = canvas;
    this.host = host;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) throw new Error("FlowerGarden requires a 2D canvas context.");
    this.ctx = context;
    this.settings = this.normalizeSettings(paletteSettings);
    this.currentColors = this.settings.colors;
    this.resolvedFontFamily = this.resolveFontFamily();
    this.random =
      paletteSettings.growth.randomSeed == null
        ? Math.random
        : this.rng(paletteSettings.growth.randomSeed);
  }

  private normalizeSettings(
    settings: FlowerGardenSettings,
  ): FlowerGardenSettings {
    return {
      ...settings,
      font: {
        ...settings.font,
        weight: clamp(Math.round(settings.font.weight), 100, 900),
      },
      layout: {
        ...settings.layout,
        maxWidthRatio: clamp(settings.layout.maxWidthRatio, 0.35, 0.98),
        fontSize:
          settings.layout.fontSize == null
            ? null
            : clamp(settings.layout.fontSize, 1, 200),
        baseFontHeightRatio: clamp(
          settings.layout.baseFontHeightRatio,
          0.01,
          0.5,
        ),
        lineHeight: clamp(settings.layout.lineHeight, 1, 3),
        minWrappedFontHeightRatio: clamp(
          settings.layout.minWrappedFontHeightRatio,
          0.01,
          0.2,
        ),
        maxWrappedFontHeightRatio: clamp(
          settings.layout.maxWrappedFontHeightRatio,
          0.03,
          0.35,
        ),
        maxWrappedHeightRatio: clamp(
          settings.layout.maxWrappedHeightRatio,
          0.4,
          0.95,
        ),
        verticalCenterRatio: clamp(
          settings.layout.verticalCenterRatio,
          0.1,
          0.9,
        ),
        baselineOffsetRatio: clamp(settings.layout.baselineOffsetRatio, 0, 0.8),
        hysteresisRatio: clamp(settings.layout.hysteresisRatio, 0.05, 0.3),
      },
      growth: {
        ...settings.growth,
        density: clamp(settings.growth.density, 0.5, 1.6),
        roseProbability:
          settings.growth.roseProbability == null
            ? null
            : clamp(settings.growth.roseProbability, 0, 1),
        bridgeProbability:
          settings.growth.bridgeProbability == null
            ? null
            : clamp(settings.growth.bridgeProbability, 0, 1),
        branchProbability: clamp(settings.growth.branchProbability, 0, 1),
        stemLength: clamp(settings.growth.stemLength, 0.25, 3),
        stemWidth: clamp(settings.growth.stemWidth, 0.25, 3),
        leafScale: clamp(settings.growth.leafScale, 0.25, 3),
        flowerScale: clamp(settings.growth.flowerScale, 0.25, 3),
        maxCharacters: Math.round(clamp(settings.growth.maxCharacters, 1, 300)),
      },
      animation: {
        ...settings.animation,
        speed: clamp(settings.animation.speed, 0.1, 5),
        recoil: clamp(settings.animation.recoil, 0, 80),
        witherDurationMs: clamp(settings.animation.witherDurationMs, 80, 2000),
        growthDurationScale: clamp(
          settings.animation.growthDurationScale,
          0.2,
          4,
        ),
        caretBlinkMs: clamp(settings.animation.caretBlinkMs, 100, 2000),
        caretFadeInMs: clamp(settings.animation.caretFadeInMs, 100, 2000),
        respectReducedMotion: settings.animation.respectReducedMotion,
      },
      interaction: {
        ...settings.interaction,
        pointerReachPx: clamp(settings.interaction.pointerReachPx, 40, 1000),
        pointerStrength: clamp(settings.interaction.pointerStrength, 0, 2),
      },
      performance: {
        ...settings.performance,
        maxDevicePixelRatio: clamp(
          settings.performance.maxDevicePixelRatio,
          1,
          4,
        ),
      },
    };
  }

  getText(): string {
    // Preset playback may temporarily fade individual letters, but the logical
    // composition must remain stable across a loop and through ref reads.
    if (this.playback) return this.playback.text;
    return this.letters
      .filter((letter) => letter.dead == null)
      .map((letter) => letter.ch)
      .join("");
  }

  setOptions(next: DeepPartial<FlowerGardenSettings>): void {
    const previousFont = this.settings.font;
    const previousSeed = this.settings.growth.randomSeed;
    const previousLayout = JSON.stringify(this.settings.layout);
    const previousGrowth = JSON.stringify(this.settings.growth);
    this.settings = this.normalizeSettings(mergeSettings(this.settings, next));
    this.currentColors = this.settings.colors;

    if (
      previousFont.family !== this.settings.font.family ||
      previousFont.weight !== this.settings.font.weight
    ) {
      this.cache = {};
      this.resolvedFontFamily = this.resolveFontFamily();
    }
    if (
      previousLayout !== JSON.stringify(this.settings.layout) ||
      previousFont.family !== this.settings.font.family ||
      previousFont.weight !== this.settings.font.weight
    ) {
      this.layout(true);
    }

    if (previousSeed !== this.settings.growth.randomSeed) {
      this.random =
        this.settings.growth.randomSeed == null
          ? Math.random
          : this.rng(this.settings.growth.randomSeed);
    }
    if (
      this.playback &&
      previousGrowth !== JSON.stringify(this.settings.growth)
    ) {
      this.buildPreset(this.playback.text, this.playback.startedAt);
    }
  }

  setReducedMotion(reduced: boolean): void {
    const next = reduced && this.settings.animation.respectReducedMotion;
    if (next === this.reducedMotion) return;
    this.reducedMotion = next;
    if (next && !this.playback) {
      this.size = this.targetSize;
      this.caretX = this.targetCaretX;
      this.caretY = this.targetCaretY;
      for (const letter of this.letters) {
        if (letter.dead == null) {
          letter.x = letter.tx;
          letter.y = letter.ty;
        }
      }
      this.letters = this.letters.filter((letter) => letter.dead == null);
    }
    if (this.playback) this.presetFrame(performance.now());
    else this.paint(performance.now());
  }

  refreshFont(): void {
    this.resolvedFontFamily = this.resolveFontFamily();
    this.cache = {};
    if (this.playback)
      this.buildPreset(this.playback.text, this.playback.startedAt);
    else this.layout(true);
    this.paint(performance.now());
  }

  resize(width: number, height: number, devicePixelRatio: number): void {
    if (width <= 0 || height <= 0) return;
    this.width = width;
    this.height = height;
    this.dpr = Math.min(
      Math.max(1, devicePixelRatio || 1),
      this.settings.performance.maxDevicePixelRatio,
    );

    const pixelWidth = Math.max(1, Math.round(width * this.dpr));
    const pixelHeight = Math.max(1, Math.round(height * this.dpr));
    if (
      this.canvas.width !== pixelWidth ||
      this.canvas.height !== pixelHeight
    ) {
      this.canvas.width = pixelWidth;
      this.canvas.height = pixelHeight;
    }
    if (this.playback)
      this.buildPreset(this.playback.text, this.playback.startedAt);
    else this.layout(true);
  }

  setPointer(clientX: number, clientY: number): void {
    if (!this.settings.interaction.pointerReaction) return;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer = [clientX - rect.left, clientY - rect.top];
  }

  clearPointer(): void {
    this.pointer = null;
  }

  /** Pointer interaction from the live Type Garden mode. */
  handlePointerDown(clientX: number, clientY: number): void {
    if (this.playback || !this.width || !this.height) return;
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const now = performance.now();

    if (this.settings.interaction.butterflyOnClick) this.spawnFly(x, y, now);
    if (!this.settings.interaction.plantOnDoubleClick) return;

    const previous = this.lastTap;
    this.lastTap = { time: now, x, y };
    if (
      !previous ||
      now - previous.time >= 340 ||
      Math.hypot(x - previous.x, y - previous.y) >= 40 ||
      now - this.lastPlantAt <= 1800
    )
      return;

    this.lastTap = null;
    this.lastPlantAt = now;
    const seed = Math.floor(Math.random() * 1e6);
    const random = this.rng(seed || 1);
    this.gifts.push({
      x: clamp(x / this.width, 0, 1),
      y: clamp(y / this.height, 0, 1),
      time: now,
      rotation: (random() - 0.5) * 0.8,
      ph1: random() * Math.PI * 2,
      ph2: random() * Math.PI * 2,
      turns: 1.4 + random() * 0.5,
      id: 1000000 + seed,
    });
    if (this.gifts.length > 14) this.gifts.shift();
  }

  private spawnFly(x: number, y: number, now: number): void {
    if (this.liveFlies.length >= 6) {
      const oldest = this.liveFlies.find((fly) => fly.state !== "leave");
      if (oldest) this.flyOff(oldest);
    }
    const taken = new Set(
      this.liveFlies
        .filter((fly) => fly.state !== "leave")
        .map((fly) => fly.perchId),
    );
    let target: LivePerch | null = null;
    let closest = Number.POSITIVE_INFINITY;
    for (const perch of this.livePerches) {
      if (taken.has(perch.id)) continue;
      const distance = Math.hypot(perch.x - x, perch.y - y);
      if (distance < closest) {
        closest = distance;
        target = perch;
      }
    }
    const random = Math.random;
    const left = x < this.width / 2;
    this.liveFlies.push({
      x: left ? -40 : this.width + 40,
      y: y + (random() - 0.5) * this.height * 0.4,
      vx: 0,
      vy: 0,
      state: target ? "fly" : "wander",
      perchId: target?.id ?? null,
      homeX: x,
      homeY: y,
      exitX: left ? -80 : this.width + 80,
      exitY: y - this.height * 0.3,
      startedAt: now,
      phase: random() * Math.PI * 2,
      size: Math.max(9, this.size * 0.09),
      seed: random() * 100,
      angle: 0,
      openness: 0,
    });
  }

  private flyOff(fly: LiveFly): void {
    fly.state = "leave";
    fly.perchId = null;
    fly.exitX = fly.x < this.width / 2 ? -80 : this.width + 80;
    fly.exitY = fly.y - this.height * 0.3;
  }

  private drawLiveFlies(now: number): void {
    if (!this.liveFlies.length) return;
    const delta = Math.min(48, now - (this.lastFlyFrame || now));
    this.lastFlyFrame = now;
    const perches = new Map(this.livePerches.map((perch) => [perch.id, perch]));
    const backend = this.backend();

    this.liveFlies = this.liveFlies.filter((fly) => {
      const elapsed = (now - fly.startedAt) / 1000;
      let targetX = fly.homeX;
      let targetY = fly.homeY;
      if (fly.state === "fly" || fly.state === "sit") {
        const perch =
          fly.perchId == null ? undefined : perches.get(fly.perchId);
        if (!perch) this.flyOff(fly);
        else {
          targetX = perch.x + perch.radius * 0.05;
          targetY = perch.y - perch.radius * 0.55;
        }
      }
      if (fly.state === "wander") {
        targetX = fly.homeX + Math.sin(elapsed * 1.3 + fly.seed) * 70;
        targetY = fly.homeY + Math.sin(elapsed * 2.1 + fly.seed) * 40;
        if (elapsed > 3.5) this.flyOff(fly);
      }
      if (fly.state === "leave") {
        targetX = fly.exitX;
        targetY = fly.exitY;
      }

      if (fly.state === "sit") {
        fly.x += (targetX - fly.x) * 0.35;
        fly.y += (targetY - fly.y) * 0.35;
        fly.angle *= 0.85;
        fly.phase += delta * 0.004;
        const burst = Math.sin((now / 1000) * 0.9 + fly.seed) > 0.75;
        fly.openness = burst
          ? 0.2 + 0.8 * Math.abs(Math.cos((now / 1000) * 9 + fly.seed))
          : 0.25 + 0.15 * Math.sin(fly.phase);
      } else {
        const dx = targetX - fly.x;
        const dy = targetY - fly.y;
        const distance = Math.hypot(dx, dy) || 1;
        const speed =
          fly.state === "leave"
            ? 0.42
            : Math.min(0.34, 0.06 + distance * 0.0016);
        const flutter = Math.sin(elapsed * 7 + fly.seed) * 0.12;
        const wobble = Math.cos(elapsed * 4.3 + fly.seed) * 0.1;
        const ax = (dx / distance) * speed + wobble - fly.vx;
        const ay = (dy / distance) * speed + flutter - fly.vy;
        fly.vx += (ax * 0.06 * delta) / 16;
        fly.vy += (ay * 0.06 * delta) / 16;
        fly.x += fly.vx * delta;
        fly.y += fly.vy * delta + Math.sin(elapsed * 13 + fly.seed) * 0.6;
        fly.angle += (clamp(fly.vx * 1.4, -0.5, 0.5) - fly.angle) * 0.1;
        fly.openness = Math.abs(Math.cos(elapsed * 17 + fly.seed));
        if (fly.state === "fly" && distance < 5) {
          fly.state = "sit";
          fly.phase = 0;
        }
        if (
          fly.state === "leave" &&
          (fly.x < -60 || fly.x > this.width + 60 || fly.y < -60)
        )
          return false;
      }

      this.drawButterfly(
        backend,
        fly.x,
        fly.y,
        fly.size,
        fly.angle,
        fly.openness,
      );
      return true;
    });
  }

  seedText(text: string): void {
    if (this.settings.animation.mode === "preset") {
      this.buildPreset(text);
      return;
    }
    this.playback = null;
    this.seedTypingText(text);
  }

  /** Configure the selected rendering mode without exposing the Canvas engine to React. */
  configureAnimation(text = this.getText()): void {
    const mode = this.settings.animation.mode;
    if (mode === "preset") {
      const preset = this.settings.animation.preset;
      const loop = this.settings.animation.loop;
      if (
        !this.playback ||
        this.playback.preset !== preset ||
        this.playback.text !== text ||
        this.playback.loop !== loop
      ) {
        this.buildPreset(text);
      }
    } else if (this.playback) {
      this.playback = null;
      this.seedTypingText(text);
    } else if (this.getText() !== text) {
      this.seedTypingText(text);
    }
  }

  private seedTypingText(text: string): void {
    this.letters = [];
    this.uid = 1;
    this.random =
      this.settings.growth.randomSeed == null
        ? Math.random
        : this.rng(this.settings.growth.randomSeed);
    const chars = Array.from(text).slice(0, this.settings.growth.maxCharacters);
    const now = performance.now();
    chars.forEach((character, index) => {
      this.add(character, now - (chars.length - index - 1) * 75);
    });
    this.layout(true);
  }

  add(character: string, time = performance.now()): void {
    if (!character || this.playback) return;
    const active = this.letters.filter((letter) => letter.dead == null);
    if (active.length >= this.settings.growth.maxCharacters) return;
    const last = active[active.length - 1];

    if (character === " ") {
      if (last && last.ch !== " ") {
        last.cut = time;
        this.genEnd(last, time - last.birth);
      }
      this.letters.push(this.createSpaceLetter(time));
      this.layout();
      return;
    }

    const sameWord = !!last && last.ch !== " ";
    const letter: GardenLetter = {
      ch: character,
      id: this.uid++,
      birth: time,
      tb: time,
      ws: sameWord ? last.ws : Math.floor(this.random() * 1e9),
      wi: sameWord ? last.wi + 1 : 0,
      prev: sameWord ? last : null,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      tw: 0,
      line: 0,
      dead: null,
      cut: null,
      els: [],
      endEls: null,
      tend: [],
      lean: [0, 0],
    };
    this.gen(letter);
    this.letters.push(letter);
    this.layout();
  }

  witherLast(time = performance.now()): void {
    if (this.playback) return;
    const active = this.letters.filter((letter) => letter.dead == null);
    const last = active[active.length - 1];
    if (!last) return;
    last.dead = time;
    const previous = active[active.length - 2];
    if (previous && previous.ch !== " ") {
      previous.cut = null;
      previous.endEls = null;
      previous.tb = time;
    }
    this.layout();
  }

  clear(): void {
    this.playback = null;
    this.presetWarp = null;
    this.presetRotation = null;
    this.presetPerches = [];
    this.letters = [];
    this.layout();
  }

  private createSpaceLetter(time: number): GardenLetter {
    return {
      ch: " ",
      id: this.uid++,
      birth: time,
      tb: time,
      ws: 0,
      wi: 0,
      prev: null,
      x: 0,
      y: 0,
      tx: 0,
      ty: 0,
      tw: 0,
      line: 0,
      dead: null,
      cut: null,
      els: [],
      endEls: null,
      tend: [],
      lean: [0, 0],
    };
  }

  private resolveFontFamily(): string {
    const configured = this.settings.font.family;
    return configured.replace(
      /var\((--[\w-]+)(?:\s*,\s*[^)]*)?\)/g,
      (_match, name: string) => {
        const value = getComputedStyle(this.host).getPropertyValue(name).trim();
        return value || "'Playfair Display', Georgia, serif";
      },
    );
  }

  private setFont(size: number): void {
    this.ctx.font = `${this.settings.font.weight} ${size}px ${this.resolvedFontFamily}`;
  }

  private measureWidth(character: string): number {
    if (this.cache[character] != null) return this.cache[character];
    this.setFont(100);
    let width = this.ctx.measureText(character).width / 100;
    if (character === " ") width *= 1.4;
    this.cache[character] = width;
    return width;
  }

  private layoutCore(
    letters: GardenLetter[],
    width: number,
    height: number,
    previousWrapped: boolean,
  ): { size: number; wrapped: boolean; lines: number } {
    const config = this.settings.layout;
    const maxWidth = width * config.maxWidthRatio;
    const initialSize =
      config.fontSize ?? height * config.baseFontHeightRatio;
    const widths = letters.map((letter) => this.measureWidth(letter.ch));
    const words: Array<{ space?: boolean; indices: number[] }> = [];
    let currentWord: { indices: number[] } | null = null;

    letters.forEach((letter, index) => {
      if (letter.ch === " ") {
        if (currentWord) {
          words.push(currentWord);
          currentWord = null;
        }
        words.push({ space: true, indices: [index] });
      } else {
        if (!currentWord) currentWord = { indices: [] };
        currentWord.indices.push(index);
      }
    });
    if (currentWord) words.push(currentWord);

    const lineWidth = (indices: number[], size: number): number => {
      let end = indices.length;
      while (end > 0 && letters[indices[end - 1]].ch === " ") end -= 1;
      let total = 0;
      for (let index = 0; index < end; index += 1)
        total += widths[indices[index]];
      return total * size;
    };

    const wrapAt = (size: number): number[][] => {
      const lines: number[][] = [[]];
      let currentWidth = 0;
      const startLine = (): void => {
        lines.push([]);
        currentWidth = 0;
      };

      for (const word of words) {
        const wordWidth =
          word.indices.reduce((sum, index) => sum + widths[index], 0) * size;

        if (word.space) {
          lines[lines.length - 1].push(...word.indices);
          currentWidth += wordWidth;
          continue;
        }

        if (currentWidth > 0 && currentWidth + wordWidth > maxWidth) {
          startLine();
        }

        if (wordWidth > maxWidth) {
          for (const index of word.indices) {
            const characterWidth = widths[index] * size;
            if (currentWidth > 0 && currentWidth + characterWidth > maxWidth) {
              startLine();
            }
            lines[lines.length - 1].push(index);
            currentWidth += characterWidth;
          }
          continue;
        }

        lines[lines.length - 1].push(...word.indices);
        currentWidth += wordWidth;
      }
      return lines;
    };

    let lines: number[][] = [letters.map((_letter, index) => index)];
    const unscaledWidth = lineWidth(lines[0], 1);
    let size =
      config.fontSize ??
      (unscaledWidth > 0
        ? Math.min(initialSize, maxWidth / unscaledWidth)
        : initialSize);
    const multipleWords = words.filter((word) => !word.space).length > 1;
    let wrapped =
      (multipleWords || letters.length > 1) &&
      (config.fontSize !== null
        ? unscaledWidth * size > maxWidth
        : size < height * 0.1 ||
          (previousWrapped && size < height * config.hysteresisRatio));

    if (wrapped) {
      if (config.fontSize === null) {
        let low = height * config.minWrappedFontHeightRatio;
        let high = height * config.maxWrappedFontHeightRatio;
        for (let iteration = 0; iteration < 22; iteration += 1) {
          const middle = (low + high) / 2;
          const candidateLines = wrapAt(middle);
          const fitsWidth = candidateLines.every(
            (line) => lineWidth(line, middle) <= maxWidth,
          );
          const fitsHeight =
            candidateLines.length * config.lineHeight * middle <=
            height * config.maxWrappedHeightRatio;
          if (fitsWidth && fitsHeight) low = middle;
          else high = middle;
        }
        size = low;
      }
      lines = wrapAt(size);
      if (lines.length < 2) wrapped = false;
    }

    const lineHeight = config.lineHeight * size;
    lines.forEach((line, lineIndex) => {
      let x = width / 2 - lineWidth(line, size) / 2;
      const y =
        height * config.verticalCenterRatio +
        (lineIndex - (lines.length - 1) / 2) * lineHeight +
        config.baselineOffsetRatio * size;
      line.forEach((letterIndex) => {
        const letter = letters[letterIndex];
        const characterWidth = widths[letterIndex] * size;
        letter.tx = x + characterWidth / 2;
        letter.ty = y;
        letter.tw = characterWidth;
        letter.line = lineIndex;
        x += characterWidth;
      });
    });

    return { size, wrapped, lines: lines.length };
  }

  private layout(snap = false): void {
    if (!this.width || !this.height) return;
    const active = this.letters.filter((letter) => letter.dead == null);
    const result = this.layoutCore(
      active,
      this.width,
      this.height,
      this.wrapped,
    );
    this.wrapped = result.wrapped;
    active.forEach((letter) => {
      if (
        !Number.isFinite(letter.x) ||
        !Number.isFinite(letter.y) ||
        (letter.x === 0 && letter.y === 0)
      ) {
        letter.x = letter.tx;
        letter.y = letter.ty;
      }
    });

    const last = active[active.length - 1];
    this.targetSize = result.size;
    this.targetCaretX = last
      ? last.tx + last.tw / 2 + 0.07 * result.size
      : this.width / 2;
    this.targetCaretY = last ? last.ty - 0.33 * result.size : this.height / 2;

    if (snap || !this.size) {
      this.size = result.size;
      this.caretX = this.targetCaretX;
      this.caretY = this.targetCaretY;
      active.forEach((letter) => {
        letter.x = letter.tx;
        letter.y = letter.ty;
      });
    }
  }

  private wordParams(wordSeed: number): GrowthParameters {
    const random = this.rng(wordSeed * 7 + 13);
    const density = clamp(this.settings.growth.density, 0, 2.5);
    const roseProbability = this.settings.growth.roseProbability;
    const bridgeProbability = this.settings.growth.bridgeProbability;
    return {
      roseP:
        roseProbability == null
          ? 0.3 + random() * 0.3
          : clamp(roseProbability, 0, 1),
      leafy: (0.6 + random() * 0.8) * density,
      dens: density,
      lean: (random() - 0.5) * 0.6,
      big: 0.85 + random() * 0.45,
      curvy: 0.8 + random() * 0.6,
      bridgeP:
        bridgeProbability == null
          ? Math.min(0.95, (0.45 + random() * 0.35) * density)
          : clamp(bridgeProbability, 0, 1),
      w: 0.5,
    };
  }

  private grow(
    random: () => number,
    elements: GardenElement[],
    nextId: () => number,
    parameters: GrowthParameters,
    options: GrowthOptions,
  ): Point[] {
    const tip =
      options.tip ||
      (random() < parameters.roseP
        ? "rose"
        : random() < 0.45
          ? "fan"
          : random() < 0.6
            ? "leaf"
            : "curl");
    let points =
      options.pts ||
      this.vine(
        options.base || [0, 0],
        options.dir || 0,
        (options.len || 0.8) * this.settings.growth.stemLength,
        (0.35 + random() * 0.45) * parameters.curvy,
        1 + random() * 1.6,
        random() * 6.28,
        (random() - 0.5) * 1.2,
        40,
      );

    if (tip === "curl")
      points = this.curl(
        points,
        random() < 0.5 ? -1 : 1,
        0.05 + random() * 0.05,
      );
    const segments = this.weave(
      random,
      options.layer0 != null ? options.layer0 : random() < 0.5 ? 0 : 1,
    );
    const duration = Math.max(
      320,
      (options.len || 0.8) * 620 * this.settings.animation.growthDurationScale,
    );
    const thorns: Array<{ u: number; s: number }> = [];
    const thornCount = Math.floor(random() * 2.5);
    for (let index = 0; index < thornCount; index += 1) {
      thorns.push({
        u: 0.15 + random() * 0.65,
        s: random() < 0.5 ? -1 : 1,
      });
    }
    elements.push({
      t: "stem",
      id: nextId(),
      pts: points,
      segs: segments,
      d0: options.d0,
      dur: duration,
      w: options.depth ? 0.82 : 1,
      thorns,
    });

    const leafCount = Math.floor(random() * 2.8 * parameters.leafy);
    let side = random() < 0.5 ? -1 : 1;
    for (let index = 0; index < leafCount; index += 1) {
      const u = 0.25 + random() * 0.6;
      const [point, angle] = this.at(points, u);
      side = -side;
      elements.push({
        t: "leaf",
        id: nextId(),
        x: point[0],
        y: point[1],
        a: angle + side * (0.55 + random() * 0.5),
        L:
          (0.14 + random() * 0.2) *
          (options.depth ? 0.8 : 1) *
          this.settings.growth.leafScale,
        bend: (random() - 0.5) * 1.2,
        layer: this.layerAt(segments, u),
        d0: options.d0 + duration * u,
      });
    }

    const [tipPoint, tipAngle] = this.at(points, 1);
    const tipDelay = options.d0 + duration * 0.8;
    const tipLayer = this.layerAt(segments, 1);

    if (tip === "rose") {
      const radius =
        (0.13 + random() * 0.15) *
        parameters.big *
        (options.depth ? 0.75 : 1) *
        this.settings.growth.flowerScale;
      const overlapsLetter =
        tipPoint[1] > -0.78 &&
        tipPoint[1] < 0.05 &&
        Math.abs(tipPoint[0]) < parameters.w * 0.5;
      const layer = overlapsLetter
        ? random() < 0.22
          ? 1
          : 0
        : random() < 0.6
          ? 1
          : tipLayer;
      elements.push({
        t: "rose",
        id: nextId(),
        x: tipPoint[0],
        y: tipPoint[1],
        R: radius,
        rot: (random() - 0.5) * 1,
        ph1: random() * 6.28,
        ph2: random() * 6.28,
        turns: 1.8 + random(),
        layer,
        d0: tipDelay,
      });
      if (random() < 0.2) {
        const angle = tipAngle + (random() < 0.5 ? 1 : -1) * 1.3;
        elements.push({
          t: "rose",
          id: nextId(),
          x: tipPoint[0] + Math.cos(angle) * radius * 1.4,
          y: tipPoint[1] + Math.sin(angle) * radius * 1.4,
          R: radius * (0.6 + random() * 0.3),
          rot: (random() - 0.5) * 1.2,
          ph1: random() * 6.28,
          ph2: random() * 6.28,
          turns: 1.8 + random(),
          layer,
          d0: tipDelay + 120,
        });
      }
    } else if (tip === "fan") {
      const spread = 0.6 + random() * 0.3;
      for (let index = 0; index < 2; index += 1) {
        elements.push({
          t: "leaf",
          id: nextId(),
          x: tipPoint[0],
          y: tipPoint[1],
          a: tipAngle + (index - 0.5) * spread,
          L: (0.2 + random() * 0.2) * this.settings.growth.leafScale,
          bend: (index - 0.5) * 0.8,
          layer: tipLayer,
          d0: tipDelay + index * 60,
        });
      }
    } else if (tip === "leaf") {
      elements.push({
        t: "leaf",
        id: nextId(),
        x: tipPoint[0],
        y: tipPoint[1],
        a: tipAngle + (random() - 0.5) * 0.3,
        L: (0.16 + random() * 0.16) * this.settings.growth.leafScale,
        bend: random() - 0.5,
        layer: tipLayer,
        d0: tipDelay,
      });
    }

    if (!options.depth && random() < this.settings.growth.branchProbability) {
      const u = 0.35 + random() * 0.35;
      const [point, angle] = this.at(points, u);
      this.grow(random, elements, nextId, parameters, {
        base: point,
        dir: angle + (random() < 0.5 ? -1 : 1) * (0.7 + random() * 0.4),
        len: (options.len || 0.8) * (0.35 + random() * 0.2),
        d0: options.d0 + duration * u,
        depth: true,
        layer0: this.layerAt(segments, u),
      });
    }
    return points;
  }

  private gen(letter: GardenLetter): void {
    const random = this.rng(
      (letter.ws ^ Math.imul(letter.wi + 1, 2654435761)) +
        Math.floor(this.random() * 1e6),
    );
    const parameters = this.wordParams(letter.ws);
    const elements: GardenElement[] = [];
    let elementIndex = 0;
    const nextId = () => letter.id * 100 + elementIndex++;
    const width = this.measureWidth(letter.ch);
    const inX = () => (random() - 0.5) * width * 0.7;
    parameters.w = width;

    const upwardCount = 1 + (random() < 0.45 * parameters.dens ? 1 : 0);
    for (let index = 0; index < upwardCount; index += 1) {
      this.grow(random, elements, nextId, parameters, {
        base: [inX(), -random() * 0.3],
        dir: -Math.PI / 2 + parameters.lean * 0.5 + (random() - 0.5) * 0.7,
        len: 0.6 + random() * 0.5,
        d0: 40 + index * 130,
        tip: letter.wi === 0 && index === 0 ? "rose" : null,
      });
    }

    if (random() < 0.4 * parameters.dens) {
      this.grow(random, elements, nextId, parameters, {
        base: [inX(), -0.1 - random() * 0.35],
        dir: Math.PI / 2 + (random() - 0.5) * 0.8,
        len: 0.35 + random() * 0.35,
        d0: 160,
      });
    }

    if (letter.prev && random() < parameters.bridgeP) {
      const previousX = -(this.measureWidth(letter.prev.ch) + width) / 2;
      const start = [inX(), -0.05 - random() * 0.55] as Point;
      const end = [
        previousX + (random() - 0.5) * 0.25,
        -0.05 - random() * 0.55,
      ] as Point;
      const bulge = (random() < 0.55 ? -1 : 1) * (0.4 + random() * 0.4);
      const dx = end[0] - start[0];
      let points = this.bez(
        start,
        [start[0] + dx * 0.15, start[1] + bulge],
        [end[0] - dx * 0.15, end[1] + bulge * 0.9],
        end,
        40,
      );
      if (random() < 0.45) {
        points = points.slice(
          0,
          Math.floor(points.length * (0.7 + random() * 0.2)),
        );
      }
      this.grow(random, elements, nextId, parameters, {
        pts: points,
        len: Math.abs(dx) + Math.abs(bulge),
        d0: 90,
        tip: random() < 0.5 ? "curl" : random() < 0.5 ? "leaf" : "rose",
      });
    }

    if (letter.wi === 0) {
      this.grow(random, elements, nextId, parameters, {
        base: [-width * 0.3, -0.15 - random() * 0.4],
        dir: Math.PI + (random() - 0.5) * 1.2,
        len: 0.45 + random() * 0.3,
        d0: 120,
        tip: "curl",
      });
    }

    letter.els = elements;
    letter.endEls = null;

    const tendrils: GardenElement[] = [];
    const tendrilRandom = this.rng(
      letter.id * 977 + Math.floor(this.random() * 1e6),
    );
    this.grow(
      tendrilRandom,
      tendrils,
      () => letter.id * 100 + 90 + tendrils.length,
      parameters,
      {
        base: [width * 0.25, -0.1 - tendrilRandom() * 0.45],
        dir: (tendrilRandom() - 0.5) * 1.4,
        len: 0.45 + tendrilRandom() * 0.25,
        d0: 0,
        tip: "curl",
        depth: true,
      },
    );
    letter.tend = tendrils
      .filter(
        (element): element is Extract<GardenElement, { t: "stem" }> =>
          element.t === "stem",
      )
      .slice(0, 1);
  }

  private genEnd(letter: GardenLetter, relativeTime: number): void {
    const random = this.rng(
      letter.ws + letter.wi * 31 + Math.floor(this.random() * 1e6),
    );
    const parameters = this.wordParams(letter.ws);
    const elements: GardenElement[] = [];
    let elementIndex = 50;
    const nextId = () => letter.id * 100 + elementIndex++;
    const width = this.measureWidth(letter.ch);
    const count = 1 + Math.floor(random() * 2.5);
    parameters.w = width;

    for (let index = 0; index < count; index += 1) {
      const direction =
        -Math.PI / 2 +
        0.6 +
        (index - (count - 1) / 2) * 0.9 +
        (random() - 0.5) * 0.4;
      this.grow(random, elements, nextId, parameters, {
        base: [(random() - 0.2) * width * 0.6, -random() * 0.5],
        dir: direction,
        len: 0.4 + random() * 0.45,
        d0: relativeTime + 40 + index * 90,
        depth: true,
        tip: index === 0 || random() < 0.5 ? "rose" : "fan",
      });
    }
    letter.endEls = elements;
  }

  private strokeRange(
    backend: DrawBackend,
    points: Point[],
    start: number,
    end: number,
    color: string,
    width: number,
  ): void {
    const count = points.length - 1;
    if (count < 1) return;
    const startPoint = start * count;
    const endPoint = end * count;
    const interpolate = (value: number): Point => {
      const index = Math.min(count - 1, Math.max(0, Math.floor(value)));
      const fraction = value - index;
      return [
        points[index][0] + (points[index + 1][0] - points[index][0]) * fraction,
        points[index][1] + (points[index + 1][1] - points[index][1]) * fraction,
      ];
    };
    const path: Point[] = [interpolate(startPoint)];
    for (let index = Math.floor(startPoint) + 1; index < endPoint; index += 1) {
      path.push(points[index]);
    }
    path.push(interpolate(endPoint));
    if (path.length >= 2) backend.stroke(path, color, width);
  }

  private thorn(
    backend: DrawBackend,
    points: Point[],
    position: number,
    side: number,
    size: number,
  ): void {
    const [point, angle] = this.at(points, position);
    const direction = angle + side * 2.3;
    const length = size * 0.045;
    backend.stroke(
      [
        point,
        [
          point[0] + Math.cos(direction) * length,
          point[1] + Math.sin(direction) * length,
        ],
      ],
      this.currentColors.stem,
      size * 0.022,
    );
  }

  private leaf(
    backend: DrawBackend,
    baseX: number,
    baseY: number,
    angle: number,
    length: number,
    bend: number,
  ): void {
    if (length < 0.5) return;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const perpX = -sin;
    const perpY = cos;
    const axis = (u: number): Point => {
      const bendOffset = Math.sin(Math.PI * u) * bend * 0.15 * length;
      return [
        baseX + cos * u * length + perpX * bendOffset,
        baseY + sin * u * length + perpY * bendOffset,
      ];
    };
    const halfWidth = (u: number): number =>
      length * 0.18 * Math.sin(Math.PI * Math.pow(u, 0.8));
    const count = 12;
    const sideA: Point[] = [];
    const sideB: Point[] = [];
    for (let index = 0; index <= count; index += 1) {
      const u = index / count;
      const center = axis(u);
      const width = halfWidth(u);
      sideA.push([center[0] + perpX * width, center[1] + perpY * width]);
      sideB.push([center[0] - perpX * width, center[1] - perpY * width]);
    }
    const tip = axis(1);
    const base = axis(0);
    backend.fill(
      [
        base,
        ...sideA.slice(1, count),
        tip,
        tip,
        ...sideB.slice(1, count).reverse(),
        base,
      ],
      this.currentColors.stem,
    );
    if (length > 6) {
      const vein: Point[] = [];
      for (let index = 0; index <= 8; index += 1)
        vein.push(axis(0.08 + (0.72 * index) / 8));
      const veinWidth = Math.max(0.8, length * 0.03);
      if (this.currentColors.vein === "transparent") {
        backend.stroke(vein, "#000000", veinWidth, true);
      } else {
        backend.stroke(vein, this.currentColors.vein, veinWidth);
      }
    }
  }

  private rose(
    backend: DrawBackend,
    centerX: number,
    centerY: number,
    radius: number,
    rotation: number,
    element: Extract<GardenElement, { t: "rose" }>,
    age: number,
    tilt: Point | null,
  ): void {
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    const tiltMagnitude = tilt ? Math.hypot(tilt[0], tilt[1]) : 0;
    const tiltX = tiltMagnitude ? (tilt as Point)[0] / tiltMagnitude : 0;
    const tiltY = tiltMagnitude ? (tilt as Point)[1] / tiltMagnitude : 0;
    const squash = -0.28 * tiltMagnitude;
    const transform = (x: number, y: number, depth = 0): Point => {
      let dx = x * cos - y * sin;
      let dy = x * sin + y * cos;
      if (tiltMagnitude) {
        const amount = (dx * tiltX + dy * tiltY) * squash;
        dx += amount * tiltX + (tilt as Point)[0] * radius * depth;
        dy += amount * tiltY + (tilt as Point)[1] * radius * depth;
      }
      return [centerX + dx, centerY + dy];
    };

    // Petals are drawn from back to front, matching the source composition.
    const petals = [
      [0, -0.36, 0.56, 0.54, 0, 0, 0],
      [-0.5, -0.06, 0.6, 0.6, -0.35, 0, 0],
      [0.52, -0.06, 0.6, 0.6, 0.35, 0, 0],
      [-0.42, 0.3, 0.62, 0.48, 0.2, 0.12, 1],
      [0.47, 0.3, 0.62, 0.48, -0.2, 0.12, 1],
      [0.05, 0.42, 0.56, 0.38, 0, 0.14, 0],
    ];
    const originX = 0;
    const originY = 0.5;
    const lineWidth = Math.max(0.8, radius * 0.045);
    const stagger = 85;

    petals.forEach((petal, index) => {
      const scale = this.spr((age - index * stagger) / 1000, 8, 14);
      if (scale <= 0.001) return;
      const open = (1 - Math.min(1, scale)) * (petal[0] < 0 ? 0.5 : -0.5);
      const angle = petal[4] + open;
      const petalCos = Math.cos(angle);
      const petalSin = Math.sin(angle);
      const pointAt = (theta: number): Point => {
        const irregularity =
          1 +
          0.08 * Math.sin(3 * theta + element.ph1 + index) +
          0.04 * Math.sin(5 * theta + element.ph2);
        const localX = Math.cos(theta) * petal[2] * irregularity;
        const localY = Math.sin(theta) * petal[3] * irregularity;
        const x = petal[0] + localX * petalCos - localY * petalSin;
        const y = petal[1] + localX * petalSin + localY * petalCos;
        return transform(
          (originX + (x - originX) * scale) * radius,
          (originY + (y - originY) * scale) * radius,
          petal[5],
        );
      };
      const outline: Point[] = [];
      for (let index = 0; index < 26; index += 1) {
        outline.push(pointAt((index / 26) * Math.PI * 2));
      }
      backend.fill(outline, this.currentColors.flower);

      if (petal[6] && radius >= 12 && scale > 0.4) {
        const arc: Point[] = [];
        for (let index = 0; index <= 14; index += 1) {
          arc.push(pointAt(Math.PI * (1.18 + (0.64 * index) / 14)));
        }
        this.strokeRange(
          backend,
          arc,
          0,
          Math.min(1, (scale - 0.4) / 0.5),
          this.currentColors.detail,
          lineWidth * 0.8,
        );
      }
    });

    const detailProgress = this.eo((age - petals.length * stagger - 80) / 520);
    if (detailProgress > 0 && radius > 3) {
      const spiral: Point[] = [];
      const centerline: Point[] = [];
      const turns =
        radius < 20
          ? Math.min(element.turns, 1.3)
          : radius < 32
            ? element.turns * 0.8
            : element.turns;
      for (let index = 0; index <= 70; index += 1) {
        const u = index / 70;
        const theta = element.ph1 + u * turns * Math.PI * 2;
        const currentRadius = radius * (0.08 + 0.57 * u);
        spiral.push(
          transform(
            Math.cos(theta) * currentRadius * 1.05,
            Math.sin(theta) * currentRadius * 0.72 - 0.12 * radius,
            0.34 - 0.24 * u,
          ),
        );
      }
      this.strokeRange(
        backend,
        spiral,
        0,
        detailProgress,
        this.currentColors.detail,
        lineWidth,
      );

      if (radius >= 14) {
        for (let index = 0; index <= 36; index += 1) {
          const u = index / 36;
          centerline.push(
            transform(
              (-0.72 + 1.5 * u) * radius,
              0.36 * radius +
                0.16 * radius * Math.abs(Math.sin(u * Math.PI * 3)),
              0.18,
            ),
          );
        }
        this.strokeRange(
          backend,
          centerline,
          0,
          detailProgress,
          this.currentColors.detail,
          lineWidth,
        );
      }
    }
  }

  private buildPreset(text: string, startedAt = performance.now()): void {
    const preset = this.settings.animation.preset;
    const loop = this.settings.animation.loop;
    const seed = this.settings.growth.randomSeed ?? 7;
    this.playback = { preset, text, loop, startedAt };
    this.random = this.rng(seed * 7919 + 1);
    this.letters = [];
    this.uid = 1;

    const characters = Array.from(text).slice(
      0,
      this.settings.growth.maxCharacters,
    );
    let previous: GardenLetter | null = null;
    characters.forEach((character) => {
      if (character === " ") {
        const space = this.createSpaceLetter(startedAt);
        space.id = 9000 + this.uid++;
        this.letters.push(space);
        previous = space;
        return;
      }
      const sameWord = Boolean(previous && previous.ch !== " ");
      const letter: GardenLetter = {
        ch: character,
        id: 9000 + this.uid++,
        birth: startedAt,
        tb: startedAt,
        ws: sameWord
          ? (previous as GardenLetter).ws
          : Math.floor(this.random() * 1e9),
        wi: sameWord ? (previous as GardenLetter).wi + 1 : 0,
        prev: sameWord ? previous : null,
        x: 0,
        y: 0,
        tx: 0,
        ty: 0,
        tw: 0,
        line: 0,
        dead: null,
        cut: null,
        els: [],
        endEls: null,
        tend: [],
        lean: [0, 0],
        presetBirth: 0,
        presetDeath: 0,
        cutRel: null,
      };
      this.gen(letter);
      this.letters.push(letter);
      previous = letter;
    });

    const count = Math.max(1, this.letters.length);
    const step =
      preset === "grow"
        ? Math.min(110, 3000 / count)
        : preset === "typed"
          ? Math.min(85, 3600 / count)
          : 0;
    const offset = preset === "grow" ? 200 : preset === "typed" ? 300 : 0;
    this.letters.forEach((letter, index) => {
      letter.presetBirth = offset + index * step;
      if (preset === "scatter") {
        // Match the source's seeded, staggered scatter timing.
        letter.presetBirth = 150 + this.random() * 2400;
      }
      const witherDelay = Math.min(60, 900 / count);
      letter.presetDeath =
        preset === "scatter"
          ? 4700 + index * 8
          : 4200 + (count - 1 - index) * witherDelay;
      const next = this.letters[index + 1];
      if (preset !== "scatter" && letter.ch !== " " && next?.ch === " ") {
        letter.cutRel = Math.max(
          30,
          (next.presetBirth ?? 0) - (letter.presetBirth ?? 0),
        );
        this.genEnd(letter, letter.cutRel);
      }
    });

    this.layout(true);
    this.fitPresetComposition();
    this.presetWarp = null;
    this.presetRotation = null;
    this.presetPerches = [];
    this.presetLight = null;
  }

  private fitPresetComposition(): void {
    if (
      !this.width ||
      !this.height ||
      !this.letters.length ||
      this.targetSize <= 0
    )
      return;
    const size = this.targetSize;
    let minX = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    let textMinX = Number.POSITIVE_INFINITY;
    let textMaxX = Number.NEGATIVE_INFINITY;
    let textMinY = Number.POSITIVE_INFINITY;
    let textMaxY = Number.NEGATIVE_INFINITY;

    const include = (x: number, y: number, radius = 0): void => {
      minX = Math.min(minX, x - radius);
      maxX = Math.max(maxX, x + radius);
      minY = Math.min(minY, y - radius);
      maxY = Math.max(maxY, y + radius);
    };

    for (const letter of this.letters) {
      if (letter.ch === " ") continue;
      const left = letter.tx - letter.tw / 2;
      const right = letter.tx + letter.tw / 2;
      const top = letter.ty - 0.78 * size;
      include(left, top);
      include(right, letter.ty + 0.08 * size);
      textMinX = Math.min(textMinX, left);
      textMaxX = Math.max(textMaxX, right);
      textMinY = Math.min(textMinY, top);
      textMaxY = Math.max(textMaxY, letter.ty);

      for (const element of [...letter.els, ...(letter.endEls ?? [])]) {
        if (element.t === "stem") {
          for (const point of element.pts) {
            include(
              letter.tx + point[0] * size,
              letter.ty + point[1] * size,
              size * 0.025,
            );
          }
        } else if (element.t === "leaf") {
          include(
            letter.tx + element.x * size,
            letter.ty + element.y * size,
            element.L * size * 0.75,
          );
        } else {
          include(
            letter.tx + element.x * size,
            letter.ty + element.y * size,
            element.R * size * 1.2,
          );
        }
      }
    }

    if (!Number.isFinite(minX) || !Number.isFinite(textMinX)) return;
    const centerX = (textMinX + textMaxX) / 2;
    const centerY = (textMinY + textMaxY) / 2;
    const halfWidth = Math.max(centerX - minX, maxX - centerX, 1);
    const halfHeight = Math.max(centerY - minY, maxY - centerY, 1);
    const fit = Math.min(
      1.25,
      (this.width * 0.44) / halfWidth,
      (this.height * 0.4) / halfHeight,
    );
    if (!Number.isFinite(fit) || fit <= 0) return;

    for (const letter of this.letters) {
      letter.tx = this.width / 2 + (letter.tx - centerX) * fit;
      letter.ty = this.height / 2 + (letter.ty - centerY) * fit;
      letter.x = letter.tx;
      letter.y = letter.ty;
      letter.tw *= fit;
    }
    this.size *= fit;
    this.targetSize *= fit;
    this.targetCaretX = this.width / 2;
    this.targetCaretY = this.height / 2;
    this.caretX = this.targetCaretX;
    this.caretY = this.targetCaretY;
  }

  private presetFrame(time: number): void {
    const playback = this.playback;
    if (!playback) return;
    const duration = FLOWER_GARDEN_PRESETS[playback.preset].durationMs;
    const elapsed =
      Math.max(0, time - playback.startedAt) * this.settings.animation.speed;
    const phase = this.reducedMotion
      ? duration * 0.55
      : playback.loop
        ? elapsed % duration
        : Math.min(elapsed, duration - 1);
    const base = 100000;
    const preset = playback.preset;
    const isTimelinePreset =
      preset === "grow" || preset === "scatter" || preset === "typed";

    for (const letter of this.letters) {
      const birthOffset = letter.presetBirth ?? 0;
      letter.birth = this.reducedMotion
        ? base - 10000
        : isTimelinePreset
          ? base + birthOffset
          : base - 100000;
      letter.tb = letter.birth;
      letter.dead = null;
      letter.cut = null;
      if (!this.reducedMotion && (preset === "grow" || preset === "scatter")) {
        const death = letter.presetDeath ?? duration;
        if (phase >= death) letter.dead = base + death;
      }
      if (!this.reducedMotion && letter.cutRel != null) {
        letter.cut = letter.birth + letter.cutRel;
      }
    }

    this.presetWarp = null;
    this.presetRotation = null;
    this.presetLight = null;
    this.presetPerches = [];
    const swayPhase = (phase / duration) * Math.PI * 2;
    const width = this.width;
    const height = this.height;
    const size = this.size;

    if (!this.reducedMotion && preset === "breathe") {
      this.presetWarp = (x, y, letter) => {
        const heightFactor = Math.max(0, (letter.y - y) / Math.max(1, size));
        return [
          x +
            Math.sin(swayPhase + letter.x * 0.004 + heightFactor * 1.1) *
              size *
              0.03 *
              heightFactor,
          y + Math.cos(swayPhase + x * 0.003) * size * 0.008 * heightFactor,
        ];
      };
      this.presetRotation = (element) =>
        Math.sin(swayPhase + element.id * 0.7) * 0.12;
    } else if (!this.reducedMotion && preset === "wind") {
      const front = -0.35 + (phase / duration) * 1.9;
      const gust = (x: number): number => {
        const distance = x / Math.max(1, width) - front;
        return distance < 0
          ? Math.exp(distance * 2.2) * Math.cos(-distance * 9)
          : Math.exp(-distance * distance * 30);
      };
      this.presetWarp = (x, y, letter) => {
        const heightFactor = Math.max(0, (letter.y - y) / Math.max(1, size));
        const force = gust(letter.x);
        const idle = Math.sin((phase / 1000) * 1.6 + letter.x * 0.01) * 0.012;
        const sway = force * 0.13 + idle;
        return [
          x +
            sway * size * heightFactor * 0.6 +
            sway * size * heightFactor * 0.4,
          y + Math.abs(force) * 0.02 * size * heightFactor,
        ];
      };
      this.presetRotation = (element) => gust(element.x) * 0.35;
    } else if (!this.reducedMotion && preset === "reach") {
      const lightX = width / 2 + Math.sin(swayPhase) * width * 0.398;
      const lightY = height / 2 + Math.sin(swayPhase * 2) * height * 0.241;
      this.presetLight = [lightX, lightY];
      this.presetWarp = (x, y, letter) => {
        const dx = lightX - letter.x;
        const dy = lightY - (letter.y - size * 0.6);
        const distance = Math.hypot(dx, dy) || 1;
        const weight = Math.max(
          0,
          1 - distance / Math.max(1, (560 * Math.min(width, height)) / 1080),
        );
        const strength = weight * weight * (3 - 2 * weight);
        const heightFactor = Math.min(
          2.5,
          Math.max(0, (letter.y - y) / Math.max(1, size)),
        );
        const factor = heightFactor * heightFactor * 0.5 + heightFactor * 0.5;
        return [
          x + (dx / distance) * strength * size * 0.12 * factor,
          y + (dy / distance) * strength * size * 0.06 * factor,
        ];
      };
      this.presetRotation = (element) =>
        Math.sin(Math.atan2(lightY - element.y, lightX - element.x)) * 0.15;
    } else if (!this.reducedMotion && preset === "visit") {
      this.presetWarp = (x, y, letter) => {
        const heightFactor = Math.max(0, (letter.y - y) / Math.max(1, size));
        return [
          x +
            Math.sin(swayPhase + letter.x * 0.004 + heightFactor) *
              size *
              0.015 *
              heightFactor,
          y,
        ];
      };
    }

    const renderTime = base + phase;
    const typedVisible = preset === "typed";
    const visibleLetters = this.letters.filter(
      (letter) =>
        letter.ch !== " " && (!typedVisible || renderTime >= letter.birth),
    );
    const lastVisible = visibleLetters[visibleLetters.length - 1];
    this.presetCaretVisible =
      typedVisible && this.settings.animation.showCaret && !this.reducedMotion;
    this.presetCaretBlink =
      Math.floor(phase / 400) % 2 === 0 ||
      Boolean(lastVisible && renderTime - lastVisible.birth < 300);
    this.caretX = lastVisible
      ? lastVisible.tx + lastVisible.tw / 2 + 0.07 * this.size
      : this.width / 2;
    this.caretY = lastVisible
      ? lastVisible.ty - 0.33 * this.size
      : this.height / 2;

    const context = this.ctx;
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, this.width, this.height);
    // The original Typed loop holds an empty frame for its final 600 ms.
    if (preset === "typed" && !this.reducedMotion && phase >= 4400) return;
    this.render(renderTime, typedVisible);

    if (preset === "reach" && this.presetLight) {
      const radius = this.size * 0.09;
      const circle: Point[] = [];
      for (let index = 0; index < 20; index += 1) {
        const angle = (index / 20) * Math.PI * 2;
        circle.push([
          this.presetLight[0] + Math.cos(angle) * radius,
          this.presetLight[1] + Math.sin(angle) * radius,
        ]);
      }
      this.backend().fill(circle, this.currentColors.detail);
    }
    if (
      preset === "visit" &&
      !this.reducedMotion &&
      this.presetPerches.length
    ) {
      this.drawPresetButterfly(renderTime - base, duration);
    }
    if (this.presetCaretVisible && this.presetCaretBlink) {
      const caretWidth = Math.max(2, this.size * 0.03);
      context.fillStyle = this.currentColors.text;
      context.fillRect(
        this.caretX - caretWidth / 2,
        this.caretY - this.size * 0.4,
        caretWidth,
        this.size * 0.8,
      );
    }
  }

  private drawPresetButterfly(elapsed: number, _duration: number): void {
    const perches = [...this.presetPerches].sort((a, b) => a.x - b.x);
    if (!perches.length) return;
    const first = perches[Math.floor(perches.length * 0.25)];
    const second =
      perches[Math.min(perches.length - 1, Math.floor(perches.length * 0.75))];
    const start: Point = [-80, this.height * 0.28];
    const stop: Point = [this.width + 80, this.height * 0.24];
    const firstPerch: Point = [first.x, first.y - first.radius * 0.55];
    const secondPerch: Point = [second.x, second.y - second.radius * 0.55];
    const t = elapsed / 1000;
    const ease = (value: number): number => this.eo(clamp(value, 0, 1));
    const leg = (a: Point, b: Point, progress: number, lift: number): Point => {
      const p = ease(progress);
      return [
        a[0] + (b[0] - a[0]) * p,
        a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * lift,
      ];
    };
    let position: Point;
    let flying = true;
    let direction = 1;
    if (t < 1.8) position = leg(start, firstPerch, t / 1.8, this.height * 0.15);
    else if (t < 3.4) {
      position = firstPerch;
      flying = false;
    } else if (t < 4.6) {
      position = leg(
        firstPerch,
        secondPerch,
        (t - 3.4) / 1.2,
        this.height * 0.13,
      );
      direction = secondPerch[0] > firstPerch[0] ? 1 : -1;
    } else if (t < 5.8) {
      position = secondPerch;
      flying = false;
    } else
      position = leg(secondPerch, stop, (t - 5.8) / 1.2, this.height * 0.06);

    let openness: number;
    let angle = 0;
    if (flying) {
      openness = Math.abs(Math.cos(t * 17));
      position = [
        position[0] + Math.sin(t * 7) * 6,
        position[1] + Math.sin(t * 13) * 4,
      ];
      angle = direction * 0.3;
    } else {
      const burst = (t > 2.4 && t < 2.8) || (t > 5 && t < 5.3);
      openness = burst
        ? 0.2 + 0.8 * Math.abs(Math.cos(t * 9))
        : 0.3 + 0.1 * Math.sin(t * 3);
    }
    const size = Math.max(9, this.size * 0.09);
    this.drawButterfly(
      this.backend(),
      position[0],
      position[1],
      size,
      angle,
      openness,
    );
  }

  private drawButterfly(
    backend: DrawBackend,
    x: number,
    y: number,
    size: number,
    angle: number,
    openness: number,
  ): void {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const transform = (px: number, py: number): Point => [
      x + (px * cos - py * sin) * size,
      y + (px * sin + py * cos) * size,
    ];
    const wing = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      rotation: number,
      side: number,
    ): Point[] => {
      const points: Point[] = [];
      const c = Math.cos(rotation);
      const s = Math.sin(rotation);
      for (let index = 0; index < 22; index += 1) {
        const theta = (index / 22) * Math.PI * 2;
        const irregular = 1 + 0.08 * Math.sin(theta * 3);
        const lx = Math.cos(theta) * rx * irregular;
        const ly = Math.sin(theta) * ry * irregular;
        points.push(
          transform(
            side * (cx + lx * c - ly * s) * (0.12 + 0.88 * openness),
            cy + lx * s + ly * c,
          ),
        );
      }
      return points;
    };
    for (const side of [-1, 1]) {
      backend.fill(
        wing(0.46, 0.28, 0.36, 0.3, 0.5, side),
        this.currentColors.text,
      );
      backend.fill(
        wing(0.55, -0.32, 0.55, 0.36, -0.55, side),
        this.currentColors.text,
      );
      if (openness > 0.35) {
        backend.fill(
          wing(0.66, -0.4, 0.13, 0.11, 0, side),
          this.currentColors.flower,
        );
      }
    }
    const body: Point[] = [];
    for (let index = 0; index < 18; index += 1) {
      const theta = (index / 18) * Math.PI * 2;
      body.push(transform(Math.cos(theta) * 0.08, Math.sin(theta) * 0.48));
    }
    backend.fill(body, this.currentColors.stem);
    backend.stroke(
      [transform(0, -0.42), transform(-0.14, -0.72), transform(-0.24, -0.86)],
      this.currentColors.stem,
      Math.max(0.8, size * 0.05),
    );
    backend.stroke(
      [transform(0, -0.42), transform(0.14, -0.72), transform(0.24, -0.86)],
      this.currentColors.stem,
      Math.max(0.8, size * 0.05),
    );
  }

  private render(now: number, revealByBirth = false): void {
    const size = this.size;
    const visibleAtTime = (letter: GardenLetter): boolean =>
      !revealByBirth || now >= letter.birth;
    const active = this.letters.filter(
      (letter) => letter.dead == null && visibleAtTime(letter),
    );
    const keepPresetText =
      this.playback?.preset === "grow" || this.playback?.preset === "scatter";
    this.now = now;
    this.livePerches = [];

    if (
      !this.playback &&
      this.settings.interaction.pointerReaction &&
      !this.reducedMotion
    ) {
      for (const letter of this.letters) {
        let targetX = 0;
        let targetY = 0;
        const pointer =
          letter.dead == null && letter.ch !== " "
            ? this.near(letter.x, letter.y - size * 0.6)
            : null;
        if (pointer) {
          const dx = pointer[0] - letter.x;
          const dy = pointer[1] - (letter.y - size * 0.6);
          const distance = Math.hypot(dx, dy);
          const reach = Math.max(
            this.settings.interaction.pointerReachPx,
            size * 3.2,
          );
          if (distance < reach && distance > 1) {
            const weight = 1 - distance / reach;
            const strength =
              weight *
              weight *
              (3 - 2 * weight) *
              this.settings.interaction.pointerStrength;
            targetX = (dx / distance) * strength;
            targetY = (dy / distance) * strength;
          }
        }
        letter.lean[0] += (targetX - letter.lean[0]) * 0.07;
        letter.lean[1] += (targetY - letter.lean[1]) * 0.07;
      }
    }

    const jitterEnabled = this.settings.animation.boil && !this.reducedMotion;
    const jitterFrame = jitterEnabled ? Math.floor(now / 120) : 0;
    const jitterAmplitude = jitterEnabled ? Math.max(0.8, size * 0.01) : 0;
    const witherDuration = this.playback
      ? 600
      : this.settings.animation.witherDurationMs;
    const deathOpacity = (letter: GardenLetter): number =>
      letter.dead == null || this.reducedMotion
        ? 1
        : 1 - this.eo((now - letter.dead) / witherDuration);

    const backend = this.backend();
    const drawLayer = (layer: GardenLayer): void => {
      for (const letter of this.letters) {
        if (letter.ch === " " || !letter.els || !visibleAtTime(letter))
          continue;
        const age =
          (now - letter.birth) *
          (this.playback ? 1 : this.settings.animation.speed);
        const opacity = deathOpacity(letter);
        const drawElement = (element: GardenElement): void => {
          if (element.t === "stem") {
            this.drawStem(
              backend,
              element,
              letter,
              age,
              opacity,
              jitterFrame,
              jitterAmplitude,
              layer,
            );
          } else if (element.layer === layer) {
            this.drawElement(
              backend,
              element,
              letter,
              age,
              opacity,
              jitterFrame,
              jitterAmplitude,
            );
          }
        };
        letter.els.forEach(drawElement);
        if (letter.endEls) letter.endEls.forEach(drawElement);

        const activeIndex = active.indexOf(letter);
        const next = activeIndex >= 0 ? active[activeIndex + 1] : null;
        if (
          letter.tend.length &&
          (letter.dead != null || !next || next.ch === " ")
        ) {
          let progress = this.reducedMotion
            ? 1
            : this.eo(
                ((now - letter.tb) * this.settings.animation.speed - 150) / 450,
              );
          if (letter.cut != null) {
            progress *= this.reducedMotion
              ? 0
              : 1 -
                this.eo(
                  ((now - letter.cut) *
                    (this.playback ? 1 : this.settings.animation.speed)) /
                    150,
                ) *
                  Math.min(0.85, this.settings.animation.recoil / (0.6 * size));
          }
          for (const element of letter.tend) {
            this.drawStem(
              backend,
              element,
              letter,
              age,
              opacity,
              jitterFrame,
              jitterAmplitude,
              layer,
              progress * opacity,
            );
          }
        }
      }
    };

    drawLayer(0);
    for (const letter of this.letters) {
      if (
        letter.ch !== " " &&
        visibleAtTime(letter) &&
        (letter.dead == null || keepPresetText)
      ) {
        backend.text(
          letter.ch,
          letter.x,
          letter.y,
          size,
          this.currentColors.text,
        );
      }
    }
    drawLayer(1);
  }

  private drawStem(
    backend: DrawBackend,
    element: Extract<GardenElement, { t: "stem" }>,
    letter: GardenLetter,
    age: number,
    opacity: number,
    jitterFrame: number,
    jitterAmplitude: number,
    layer: GardenLayer,
    overrideProgress?: number,
  ): void {
    const progress =
      overrideProgress != null
        ? overrideProgress
        : (this.reducedMotion ? 1 : this.eo((age - element.d0) / element.dur)) *
          opacity;
    if (progress <= 0) return;
    const jitter = this.jit(element.id, jitterFrame, jitterAmplitude);
    const points = element.pts.map((point) =>
      this.wpt(
        letter,
        letter.x + point[0] * this.size + jitter[0],
        letter.y + point[1] * this.size + jitter[1],
      ),
    );

    for (const segment of element.segs) {
      if (segment.layer !== layer) continue;
      const end = Math.min(segment.u1, progress);
      if (end <= segment.u0) continue;
      backend.stroke(
        this.strokePathSlice(points, segment.u0, end),
        this.currentColors.stem,
        this.size * 0.022 * element.w * this.settings.growth.stemWidth,
      );
    }
    for (const thorn of element.thorns) {
      if (progress > thorn.u && this.layerAt(element.segs, thorn.u) === layer) {
        this.thorn(backend, points, thorn.u, thorn.s, this.size);
      }
    }
  }

  private drawElement(
    backend: DrawBackend,
    element: Exclude<GardenElement, { t: "stem" }>,
    letter: GardenLetter,
    age: number,
    opacity: number,
    jitterFrame: number,
    jitterAmplitude: number,
  ): void {
    const jitter = this.jit(element.id, jitterFrame, jitterAmplitude);
    const warp = (x: number, y: number): Point =>
      this.wpt(
        letter,
        letter.x + x * this.size + jitter[0],
        letter.y + y * this.size + jitter[1],
      );

    const presetRotation = this.presetRotation?.(element) ?? 0;
    if (element.t === "leaf") {
      const scale =
        (this.reducedMotion ? 1 : this.spr((age - element.d0) / 1000, 7, 15)) *
        opacity;
      if (scale <= 0) return;
      const point = warp(element.x, element.y);
      this.leaf(
        backend,
        point[0],
        point[1],
        element.a + jitter[2] + presetRotation,
        element.L * this.size * scale,
        element.bend,
      );
      return;
    }

    const roseAge = this.reducedMotion ? 10000 : age - element.d0;
    if (roseAge < 0 || opacity <= 0.001) return;
    const point = warp(element.x, element.y);
    if (
      this.playback?.preset === "visit" &&
      !this.reducedMotion &&
      !letter.dead &&
      age > 700 &&
      !this.presetPerches.some((perch) => perch.id === element.id)
    ) {
      this.presetPerches.push({
        id: element.id,
        x: point[0],
        y: point[1],
        radius: element.R * this.size * opacity,
      });
    }
    if (
      !this.playback &&
      !this.reducedMotion &&
      !letter.dead &&
      age > 700 &&
      !this.livePerches.some((perch) => perch.id === element.id)
    ) {
      this.livePerches.push({
        id: element.id,
        x: point[0],
        y: point[1],
        radius: element.R * this.size * opacity,
      });
    }
    const tilt =
      !this.playback &&
      this.settings.interaction.pointerReaction &&
      !this.reducedMotion
        ? this.faceTurn(element.id, point[0], point[1])
        : null;
    this.rose(
      backend,
      point[0],
      point[1],
      element.R * this.size * opacity,
      element.rot + jitter[2] + presetRotation + (tilt ? tilt[0] * 0.22 : 0),
      element,
      roseAge,
      tilt,
    );
  }

  private wpt(letter: GardenLetter, x: number, y: number): Point {
    const time =
      ((this.now - letter.birth) *
        (this.playback ? 1 : this.settings.animation.speed)) /
      1000;
    if (!this.reducedMotion && time > 0 && time < 2.5) {
      const height = Math.max(0, (letter.y - y) / this.size);
      const damping = Math.exp(-time * 3.2);
      const direction = letter.id % 2 ? 1 : -1;
      x +=
        this.size * 0.07 * height * damping * Math.sin(time * 11) * direction;
      y += this.size * 0.035 * height * damping * Math.sin(time * 11 + 1.2);
    }
    if (this.settings.interaction.pointerReaction && !this.reducedMotion) {
      const height = Math.min(2.5, Math.max(0, (letter.y - y) / this.size));
      const factor = height * height * 0.5 + height * 0.5;
      x += letter.lean[0] * this.size * 0.1 * factor;
      y += letter.lean[1] * this.size * 0.05 * factor;
    }
    return this.presetWarp ? this.presetWarp(x, y, letter) : [x, y];
  }

  private faceTurn(elementId: number, x: number, y: number): Point {
    let targetX = 0;
    let targetY = 0;
    const pointer = this.near(x, y);
    if (pointer) {
      const dx = pointer[0] - x;
      const dy = pointer[1] - y;
      const distance = Math.hypot(dx, dy);
      const reach = this.settings.interaction.pointerReachPx;
      if (distance < reach && distance > 0.001) {
        const weight = 1 - distance / reach;
        const strength =
          weight *
          weight *
          (3 - 2 * weight) *
          Math.min(1, distance / 40) *
          this.settings.interaction.pointerStrength;
        targetX = (dx / distance) * strength;
        targetY = (dy / distance) * strength;
      }
    }
    const current = this.faceAngles.get(elementId) || [0, 0];
    current[0] += (targetX - current[0]) * 0.09;
    current[1] += (targetY - current[1]) * 0.09;
    this.faceAngles.set(elementId, current);
    return current;
  }

  private faceAngles = new Map<number, Point>();

  private near(x: number, y: number): Point | null {
    if (!this.pointer) return null;
    const distance = Math.hypot(this.pointer[0] - x, this.pointer[1] - y);
    return distance <
      Math.max(300, this.settings.interaction.pointerReachPx * 1.5)
      ? this.pointer
      : null;
  }

  private drawGiftRoses(now: number): void {
    if (!this.gifts.length) return;
    const life = 60000;
    this.gifts = this.gifts.filter((gift) => now - gift.time < life);
    const context = this.ctx;
    const backend = this.backend();
    for (const gift of this.gifts) {
      const age = now - gift.time;
      const opacity = 1 - this.eo((age - (life - 2200)) / 2200);
      if (opacity <= 0) continue;
      const element: Extract<GardenElement, { t: "rose" }> = {
        t: "rose",
        id: gift.id,
        x: 0,
        y: 0,
        R: 1,
        rot: gift.rotation,
        ph1: gift.ph1,
        ph2: gift.ph2,
        turns: gift.turns,
        layer: 1,
        d0: 0,
      };
      context.globalAlpha = opacity;
      this.rose(
        backend,
        gift.x * this.width,
        gift.y * this.height + (1 - opacity) * this.size * 0.3,
        this.size * 0.24 * (0.65 + 0.35 * opacity),
        gift.rotation + (1 - opacity) * 0.6,
        element,
        age,
        null,
      );
    }
    context.globalAlpha = 1;
  }

  private paint(now: number): void {
    const context = this.ctx;
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    // Clear to transparency on every frame. The host page's background remains visible.
    context.clearRect(0, 0, this.width, this.height);
    this.render(now);
    if (!this.playback) {
      this.drawGiftRoses(now);
      this.drawLiveFlies(now);
    }

    if (this.settings.animation.showCaret) {
      const visible =
        this.reducedMotion ||
        now - this.lastKeyTime < 500 ||
        Math.floor(now / this.settings.animation.caretBlinkMs) % 2 === 0;
      const fade = this.reducedMotion
        ? 1
        : this.eo(
            (now - this.startTime) / this.settings.animation.caretFadeInMs,
          );
      if (visible && fade > 0) {
        const height = 0.8 * this.size * fade;
        const width = Math.max(2, this.size * 0.03);
        context.globalAlpha = 1;
        context.fillStyle = this.currentColors.text;
        context.fillRect(
          this.caretX - width / 2,
          this.caretY - height / 2,
          width,
          height,
        );
      }
    }
  }

  frame(time: number): void {
    const now = Number.isFinite(time) ? time : performance.now();
    if (this.playback) {
      this.presetFrame(now);
      return;
    }
    const delta = Math.min(64, now - (this.lastFrameTime || now));
    this.lastFrameTime = now;
    const interpolation = this.reducedMotion ? 1 : 1 - Math.exp(-delta / 80);
    this.size += (this.targetSize - this.size) * interpolation;
    this.caretX += (this.targetCaretX - this.caretX) * interpolation;
    this.caretY += (this.targetCaretY - this.caretY) * interpolation;

    for (const letter of this.letters) {
      if (letter.dead == null) {
        letter.x += (letter.tx - letter.x) * interpolation;
        letter.y += (letter.ty - letter.y) * interpolation;
      }
    }
    this.letters = this.letters.filter(
      (letter) =>
        letter.dead == null ||
        (!this.reducedMotion &&
          now - letter.dead <= this.settings.animation.witherDurationMs + 16),
    );
    this.paint(now);
  }

  private backend(): DrawBackend {
    const context = this.ctx;
    return {
      fill: (points, color) => {
        if (points.length < 3) return;
        context.beginPath();
        this.path(context, points, true);
        context.fillStyle = color;
        context.fill();
      },
      stroke: (points, color, width, erase = false) => {
        if (points.length < 2) return;
        context.save();
        if (erase) context.globalCompositeOperation = "destination-out";
        context.beginPath();
        this.path(context, points, false);
        context.strokeStyle = color;
        context.lineWidth = width;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.stroke();
        context.restore();
      },
      rect: (x, y, width, height, color) => {
        context.fillStyle = color;
        context.fillRect(x, y, width, height);
      },
      text: (character, x, y, size, color) => {
        this.setFont(size);
        context.textAlign = "center";
        context.textBaseline = "alphabetic";
        context.fillStyle = color;
        context.fillText(character, x, y);
      },
    };
  }

  private vine(
    base: Point,
    direction: number,
    length: number,
    amplitude: number,
    waves: number,
    phase: number,
    bend: number,
    count = 40,
  ): Point[] {
    const points: Point[] = [[base[0], base[1]]];
    const step = length / count;
    let x = base[0];
    let y = base[1];
    for (let index = 1; index <= count; index += 1) {
      const u = index / count;
      const angle =
        direction +
        bend * u +
        amplitude * Math.sin(u * Math.PI * waves + phase) * Math.min(1, u * 3);
      x += Math.cos(angle) * step;
      y += Math.sin(angle) * step;
      points.push([x, y]);
    }
    return points;
  }

  private curl(points: Point[], sign: number, radius: number): Point[] {
    const count = points.length;
    const end = points[count - 1];
    const angle = Math.atan2(
      end[1] - points[count - 2][1],
      end[0] - points[count - 2][0],
    );
    const center: Point = [
      end[0] - Math.sin(angle) * sign * radius,
      end[1] + Math.cos(angle) * sign * radius,
    ];
    const startAngle = Math.atan2(end[1] - center[1], end[0] - center[0]);
    for (let index = 1; index <= 14; index += 1) {
      const u = index / 14;
      const theta = startAngle + sign * u * Math.PI * 1.6;
      const currentRadius = radius * (1 - 0.5 * u);
      points.push([
        center[0] + Math.cos(theta) * currentRadius,
        center[1] + Math.sin(theta) * currentRadius,
      ]);
    }
    return points;
  }

  private weave(
    random: () => number,
    startLayer: GardenLayer,
  ): Array<{ u0: number; u1: number; layer: GardenLayer }> {
    const cuts: number[] = [];
    const cutCount = 1 + Math.floor(random() * 3);
    for (let index = 0; index < cutCount; index += 1)
      cuts.push(0.15 + random() * 0.7);
    cuts.sort((a, b) => a - b);
    const segments: Array<{ u0: number; u1: number; layer: GardenLayer }> = [];
    let start = 0;
    let layer = startLayer;
    for (const cut of cuts) {
      if (cut <= start) continue;
      segments.push({ u0: start, u1: cut, layer });
      if (random() < 0.3) {
        const gap = 0.02 + random() * 0.03;
        start = Math.min(0.98, cut + gap);
      } else {
        start = cut;
      }
      layer = layer === 0 ? 1 : 0;
    }
    segments.push({ u0: start, u1: 1, layer });
    return segments;
  }

  private layerAt(
    segments: Array<{ u0: number; u1: number; layer: GardenLayer }>,
    position: number,
  ): GardenLayer {
    for (const segment of segments) {
      if (position >= segment.u0 && position <= segment.u1)
        return segment.layer;
    }
    return segments[segments.length - 1]?.layer ?? 0;
  }

  private at(points: Point[], position: number): [Point, number] {
    const count = points.length;
    const index = Math.min(
      count - 2,
      Math.max(1, Math.round(position * (count - 1))),
    );
    return [
      points[index],
      Math.atan2(
        points[index + 1][1] - points[index - 1][1],
        points[index + 1][0] - points[index - 1][0],
      ),
    ];
  }

  private bez(
    start: Point,
    control1: Point,
    control2: Point,
    end: Point,
    count: number,
  ): Point[] {
    const points: Point[] = [];
    for (let index = 0; index <= count; index += 1) {
      const t = index / count;
      const u = 1 - t;
      points.push([
        u * u * u * start[0] +
          3 * u * u * t * control1[0] +
          3 * u * t * t * control2[0] +
          t * t * t * end[0],
        u * u * u * start[1] +
          3 * u * u * t * control1[1] +
          3 * u * t * t * control2[1] +
          t * t * t * end[1],
      ]);
    }
    return points;
  }

  private path(
    context: CanvasRenderingContext2D,
    points: Point[],
    closed: boolean,
  ): void {
    if (points.length < 2) return;
    const midpoint = (a: Point, b: Point): Point => [
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
    ];

    if (closed) {
      const start = midpoint(points[points.length - 1], points[0]);
      context.moveTo(start[0], start[1]);
      for (let index = 0; index < points.length; index += 1) {
        const next = midpoint(
          points[index],
          points[(index + 1) % points.length],
        );
        context.quadraticCurveTo(
          points[index][0],
          points[index][1],
          next[0],
          next[1],
        );
      }
      context.closePath();
      return;
    }

    context.moveTo(points[0][0], points[0][1]);
    for (let index = 1; index < points.length - 1; index += 1) {
      const next = midpoint(points[index], points[index + 1]);
      context.quadraticCurveTo(
        points[index][0],
        points[index][1],
        next[0],
        next[1],
      );
    }
    context.lineTo(points[points.length - 1][0], points[points.length - 1][1]);
  }

  private strokePathSlice(
    points: Point[],
    start: number,
    end: number,
  ): Point[] {
    const count = points.length - 1;
    if (count < 1) return [];
    const interpolate = (value: number): Point => {
      const index = Math.min(count - 1, Math.max(0, Math.floor(value)));
      const fraction = value - index;
      return [
        points[index][0] + (points[index + 1][0] - points[index][0]) * fraction,
        points[index][1] + (points[index + 1][1] - points[index][1]) * fraction,
      ];
    };
    const from = start * count;
    const to = end * count;
    const slice: Point[] = [interpolate(from)];
    for (let index = Math.floor(from) + 1; index < to; index += 1)
      slice.push(points[index]);
    slice.push(interpolate(to));
    return slice;
  }

  private jit(
    id: number,
    frame: number,
    amplitude: number,
  ): [number, number, number] {
    if (!amplitude) return [0, 0, 0];
    return [
      (this.hash(id * 1.37 + frame * 7.13) * 2 - 1) * amplitude,
      (this.hash(id * 2.71 + frame * 3.11) * 2 - 1) * amplitude,
      (this.hash(id * 5.3 + frame * 1.7) * 2 - 1) * 0.035,
    ];
  }

  private hash(value: number): number {
    const x = Math.sin(value) * 43758.5453;
    return x - Math.floor(x);
  }

  private spr(time: number, stiffness = 7, frequency = 16): number {
    if (time <= 0) return 0;
    return 1 - Math.exp(-time * stiffness) * Math.cos(time * frequency);
  }

  private eo(value: number): number {
    if (value <= 0) return 0;
    if (value >= 1) return 1;
    return 1 - Math.pow(1 - value, 3);
  }

  private rng(seed: number): () => number {
    let state = seed | 0;
    return () => {
      state = (state + 0x6d2b79f5) | 0;
      let value = Math.imul(state ^ (state >>> 15), 1 | state);
      value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
      return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
    };
  }
}
