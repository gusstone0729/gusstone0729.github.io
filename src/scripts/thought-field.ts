import * as THREE from "three";

/** Ink cloud: nodes are concepts, edges are relations, five marks are the five methods. */
export type ThoughtField = {
  setProgress: (value: number) => void;
  setPointer: (x: number, y: number) => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
};

type Options = {
  motion: boolean;
};

const COUNT = 48;
const ACCENT_COUNT = 5;
const NEAREST = 2;

export function mountThoughtField(canvas: HTMLCanvasElement, options: Options): ThoughtField {
  const allowMotion = options.motion;
  const pin = canvas.dataset.pin === "fixed" ? "fixed" : "flow";
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xf4f0e6, 5.1, 9.2);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);

  const base = buildCloud(COUNT, 1.48, 11);
  const positions = new Float32Array(base);
  const accents = pickSpread(base, COUNT, ACCENT_COUNT);
  const accentSet = new Set(accents);
  const ring = orderRing(base, accents);
  const ringEdge = ringPairs(ring);
  const ringKeys = new Set(ringEdge.map(([a, b]) => pairKey(a, b)));
  const nearest = linkNearest(base, COUNT, NEAREST, ringKeys);

  const inkLines = makeLines(positions, nearest, 0x1c1915, 0.2);
  const markLines = makeLines(positions, ringEdge, 0x7a2f24, 0.5);
  const texture = makeInkTexture();
  const normalIndex = indicesExcept(COUNT, accentSet);
  const normalPositions = subset(positions, normalIndex);
  const accentPositions = subset(positions, accents);
  const normalPoints = makePoints(normalPositions, texture, 0x1c1915, 0.056, 0.88);
  const accentPoints = makePoints(accentPositions, texture, 0x7a2f24, 0.1, 1);

  const group = new THREE.Group();
  group.add(inkLines, markLines, normalPoints, accentPoints);
  for (const child of group.children) child.frustumCulled = false;
  scene.add(group);

  let baseZ = 6;
  let progress = 0;
  let want = false;
  let raf = 0;
  let spin = 0.85;
  let last = performance.now();
  const pointer = { x: 0, y: 0 };
  const pointerTarget = { x: 0, y: 0 };

  const place = (width: number) => {
    const narrow = width < 768;
    if (pin === "flow") {
      group.position.set(0, narrow ? 0.45 : 0.32, 0);
      group.scale.setScalar(narrow ? 0.78 : 0.92);
      baseZ = 6.35;
      return;
    }
    group.position.set(narrow ? 0 : 1.42, narrow ? 0.62 : 0.02, 0);
    group.scale.setScalar(narrow ? 0.84 : 1);
    baseZ = narrow ? 6.55 : 5.95;
  };

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height, false);
    place(width);
  };

  const draw = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (allowMotion) spin += dt;
    pointer.x += (pointerTarget.x - pointer.x) * 0.05;
    pointer.y += (pointerTarget.y - pointer.y) * 0.05;

    const zScale = 1 - progress * 0.62;
    for (let i = 0; i < COUNT; i += 1) {
      const bob = allowMotion ? Math.sin(spin * 0.85 + i * 0.65) * 0.028 : 0;
      positions[i * 3] = base[i * 3];
      positions[i * 3 + 1] = base[i * 3 + 1] + bob;
      positions[i * 3 + 2] = base[i * 3 + 2] * zScale;
    }
    copySubset(positions, normalIndex, normalPoints.geometry.getAttribute("position").array as Float32Array);
    copySubset(positions, accents, accentPoints.geometry.getAttribute("position").array as Float32Array);
    writeEdges(positions, nearest, inkLines.geometry.getAttribute("position").array as Float32Array);
    writeEdges(positions, ringEdge, markLines.geometry.getAttribute("position").array as Float32Array);
    (inkLines.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (markLines.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (normalPoints.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    (accentPoints.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;

    group.rotation.y = spin * 0.12 + progress * 0.4 + pointer.x * 0.26;
    group.rotation.x = pointer.y * 0.12;
    camera.position.z = baseZ - progress * 1.15;
    renderer.render(scene, camera);
  };

  const startLoop = () => {
    if (!allowMotion || !want || raf !== 0) return;
    raf = requestAnimationFrame(function loop(now: number) {
      raf = 0;
      draw(now);
      if (want) raf = requestAnimationFrame(loop);
    });
  };

  const stopLoop = () => {
    if (raf !== 0) cancelAnimationFrame(raf);
    raf = 0;
  };

  const setRunning = (running: boolean) => {
    if (!allowMotion) {
      draw(performance.now());
      return;
    }
    want = running;
    if (want) startLoop();
    else stopLoop();
  };

  const observer = new ResizeObserver(() => resize());
  observer.observe(canvas.parentElement ?? canvas);
  const abort = new AbortController();
  const { signal } = abort;
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) stopLoop();
      else startLoop();
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextlost",
    (event) => {
      event.preventDefault();
      stopLoop();
    },
    { signal },
  );
  canvas.addEventListener(
    "webglcontextrestored",
    () => {
      resize();
      if (allowMotion && want) startLoop();
      else draw(performance.now());
    },
    { signal },
  );

  resize();
  camera.lookAt(0, 0, 0);
  draw(performance.now());
  setRunning(allowMotion);

  return {
    setProgress(value: number) {
      progress = Math.min(1, Math.max(0, value));
      if (!want) draw(performance.now());
    },
    setPointer(x: number, y: number) {
      pointerTarget.x = x;
      pointerTarget.y = y;
    },
    setRunning,
    dispose() {
      want = false;
      stopLoop();
      abort.abort();
      observer.disconnect();
      inkLines.geometry.dispose();
      markLines.geometry.dispose();
      normalPoints.geometry.dispose();
      accentPoints.geometry.dispose();
      (inkLines.material as THREE.Material).dispose();
      (markLines.material as THREE.Material).dispose();
      (normalPoints.material as THREE.Material).dispose();
      (accentPoints.material as THREE.Material).dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}

function buildCloud(count: number, radius: number, seed: number): Float32Array {
  const rand = mulberry32(seed);
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const steps = Math.max(1, count - 1);
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / steps) * 2;
    const ringRadius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const jitter = 0.8 + rand() * 0.38;
    out[i * 3] = Math.cos(theta) * ringRadius * radius * jitter;
    out[i * 3 + 1] = y * radius * (0.84 + rand() * 0.3);
    out[i * 3 + 2] = Math.sin(theta) * ringRadius * radius * jitter;
  }
  return out;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickSpread(points: Float32Array, count: number, take: number): number[] {
  const chosen = [0];
  while (chosen.length < take) {
    let best = -1;
    let bestDistance = -1;
    for (let i = 0; i < count; i += 1) {
      if (chosen.includes(i)) continue;
      let nearest = Infinity;
      for (const index of chosen) {
        nearest = Math.min(nearest, distance2(points, i, index));
      }
      if (nearest > bestDistance) {
        bestDistance = nearest;
        best = i;
      }
    }
    if (best < 0) break;
    chosen.push(best);
  }
  return chosen;
}

function orderRing(points: Float32Array, indices: number[]): number[] {
  return indices.slice().sort((a, b) => Math.atan2(points[a * 3 + 2], points[a * 3]) - Math.atan2(points[b * 3 + 2], points[b * 3]));
}

function linkNearest(points: Float32Array, count: number, k: number, skip: Set<string>): number[][] {
  const pairs: number[][] = [];
  const seen = new Set(skip);
  for (let i = 0; i < count; i += 1) {
    const ranked: { index: number; distance: number }[] = [];
    for (let j = 0; j < count; j += 1) {
      if (i === j) continue;
      ranked.push({ index: j, distance: distance2(points, i, j) });
    }
    ranked.sort((a, b) => a.distance - b.distance);
    for (let n = 0; n < k; n += 1) {
      const other = ranked[n]?.index;
      if (other === undefined) continue;
      const key = pairKey(i, other);
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push([i, other]);
    }
  }
  return pairs;
}

function ringPairs(ring: number[]): number[][] {
  return ring.map((index, i) => [index, ring[(i + 1) % ring.length]]);
}

function pairKey(a: number, b: number): string {
  return a < b ? `${a}:${b}` : `${b}:${a}`;
}

function distance2(points: Float32Array, a: number, b: number): number {
  const dx = points[a * 3] - points[b * 3];
  const dy = points[a * 3 + 1] - points[b * 3 + 1];
  const dz = points[a * 3 + 2] - points[b * 3 + 2];
  return dx * dx + dy * dy + dz * dz;
}

function indicesExcept(count: number, skip: Set<number>): number[] {
  const indices: number[] = [];
  for (let i = 0; i < count; i += 1) {
    if (!skip.has(i)) indices.push(i);
  }
  return indices;
}

function subset(source: Float32Array, indices: number[]): Float32Array {
  const out = new Float32Array(indices.length * 3);
  copySubset(source, indices, out);
  return out;
}

function copySubset(source: Float32Array, indices: number[], target: Float32Array) {
  for (let i = 0; i < indices.length; i += 1) {
    const from = indices[i] * 3;
    target[i * 3] = source[from];
    target[i * 3 + 1] = source[from + 1];
    target[i * 3 + 2] = source[from + 2];
  }
}

function writeEdges(source: Float32Array, pairs: number[][], target: Float32Array) {
  for (let i = 0; i < pairs.length; i += 1) {
    const [a, b] = pairs[i];
    target.set(source.subarray(a * 3, a * 3 + 3), i * 6);
    target.set(source.subarray(b * 3, b * 3 + 3), i * 6 + 3);
  }
}

function makeLines(source: Float32Array, pairs: number[][], color: number, opacity: number): THREE.LineSegments {
  const array = new Float32Array(pairs.length * 6);
  writeEdges(source, pairs, array);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(array, 3));
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
  });
  return new THREE.LineSegments(geometry, material);
}

function makePoints(
  array: Float32Array,
  map: THREE.Texture,
  color: number,
  size: number,
  opacity: number,
): THREE.Points {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(array, 3));
  const material = new THREE.PointsMaterial({
    color,
    map,
    size,
    transparent: true,
    opacity,
    depthWrite: false,
    sizeAttenuation: true,
  });
  return new THREE.Points(geometry, material);
}

function makeInkTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("无法建立墨点纹理");
  const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.55, "rgba(255,255,255,0.72)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
