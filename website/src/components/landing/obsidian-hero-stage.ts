import * as THREE from "three";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

export type Domain = "space" | "robotics" | "healthcare";
export type Mode = "approve" | "hold";

export type HeroStageHandle = {
  setDomain: (domain: Domain) => Promise<void>;
  setMode: (mode: Mode) => void;
  resize: () => void;
  frameStill: () => void;
  dispose: () => void;
};

type DomainConfig = {
  file: string;
  exposure: number;
  envIntensity: number;
  keyIntensity: number;
  fillIntensity: number;
  rimIntensity: number;
  bloom: number;
  targetSize: { desktop: number; mobile: number };
  rotation: [number, number, number];
  position: [number, number, number];
};

const DOMAIN_CONFIG: Record<Domain, DomainConfig> = {
  robotics: {
    file: "/models/amazing-hand.glb",
    exposure: 0.98,
    envIntensity: 0.88,
    keyIntensity: 1.76,
    fillIntensity: 0.74,
    rimIntensity: 1.55,
    bloom: 0.08,
    targetSize: { desktop: 1.98, mobile: 1.82 },
    rotation: [-0.08, 0.56, -0.05],
    position: [0.04, 0.1, 0],
  },
  space: {
    file: "/models/parker-solar-probe.glb",
    exposure: 0.84,
    envIntensity: 0.82,
    keyIntensity: 1.35,
    fillIntensity: 0.5,
    rimIntensity: 1.75,
    bloom: 0.14,
    targetSize: { desktop: 2.85, mobile: 2.48 },
    rotation: [0.26, -0.68, -0.14],
    position: [-0.04, 0.08, 0],
  },
  healthcare: {
    file: "/models/brain-allen.glb",
    exposure: 0.92,
    envIntensity: 0.78,
    keyIntensity: 1.45,
    fillIntensity: 0.5,
    rimIntensity: 1.75,
    bloom: 0.14,
    targetSize: { desktop: 1.98, mobile: 1.82 },
    rotation: [0.08, 0.62, 0.03],
    position: [0, 0.1, 0],
  },
};

function makeRadialGroundTexture(innerRgba: string, midRgba: string) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 8, size / 2, size / 2, size / 2);
  gradient.addColorStop(0.0, innerRgba);
  gradient.addColorStop(0.42, midRgba);
  gradient.addColorStop(1.0, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeSurfaceTexture(kind: "noise" | "brushed") {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4;
      const n = kind === "brushed" ? 236 + ((x * 17 + y * 3) % 18) : 242 + ((x * 13 + y * 29) % 12);
      image.data[i] = n;
      image.data[i + 1] = n;
      image.data[i + 2] = n;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(kind === "brushed" ? 1 : 2.4, kind === "brushed" ? 8 : 2.4);
  texture.colorSpace = THREE.NoColorSpace;
  return texture;
}

function ensureProjectedUVs(mesh: THREE.Mesh) {
  const geometry = mesh.geometry;
  if (geometry.getAttribute("uv")) {
    if (!geometry.getAttribute("tangent")) geometry.computeTangents();
    return;
  }
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uvs = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 1) {
    const nx = Math.abs(normal.getX(i));
    const ny = Math.abs(normal.getY(i));
    const nz = Math.abs(normal.getZ(i));
    if (nx >= ny && nx >= nz) {
      uvs[i * 2] = position.getZ(i) * 0.5 + 0.5;
      uvs[i * 2 + 1] = position.getY(i) * 0.5 + 0.5;
    } else if (ny >= nx && ny >= nz) {
      uvs[i * 2] = position.getX(i) * 0.5 + 0.5;
      uvs[i * 2 + 1] = position.getZ(i) * 0.5 + 0.5;
    } else {
      uvs[i * 2] = position.getX(i) * 0.5 + 0.5;
      uvs[i * 2 + 1] = position.getY(i) * 0.5 + 0.5;
    }
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  try {
    geometry.computeTangents();
  } catch {
    // Tangents are optional; anisotropy falls back cleanly without them.
  }
}

function applyDomainMaterials(root: THREE.Object3D, domain: Domain, rimColor: string) {
  const noiseMap = domain === "robotics" ? makeSurfaceTexture("noise") : null;
  const brushedMap = domain === "robotics" ? makeSurfaceTexture("brushed") : null;

  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    if (domain === "robotics") {
      ensureProjectedUVs(mesh);
      const materialName = ((mesh.material as THREE.Material)?.name || "").toLowerCase();
      if (materialName.includes("graphite")) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: "#1b1d22",
          metalness: 0.44,
          roughness: 0.34,
          roughnessMap: noiseMap,
          clearcoat: 0.08,
          clearcoatRoughness: 0.42,
          envMapIntensity: 0.86,
        });
      } else if (materialName.includes("anodized")) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: "#2a2e36",
          metalness: 0.8,
          roughness: 0.36,
          roughnessMap: noiseMap,
          clearcoat: 0.03,
          clearcoatRoughness: 0.36,
          envMapIntensity: 0.88,
        });
      } else if (materialName.includes("titanium")) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: "#b8c0cc",
          metalness: 0.9,
          roughness: 0.37,
          roughnessMap: brushedMap,
          anisotropy: 0.18,
          anisotropyRotation: Math.PI / 2.4,
          clearcoat: 0,
          clearcoatRoughness: 0.4,
          envMapIntensity: 0.82,
        });
      } else if (materialName.includes("warm")) {
        mesh.material = new THREE.MeshPhysicalMaterial({
          color: "#cfa97a",
          metalness: 0.9,
          roughness: 0.24,
          roughnessMap: noiseMap,
          clearcoat: 0.1,
          clearcoatRoughness: 0.24,
          envMapIntensity: 1.05,
        });
      }
    } else if (domain === "space") {
      const source = mesh.material as THREE.MeshStandardMaterial;
      if (source) {
        const cloned = source.clone();
        if (cloned.color) cloned.color.multiplyScalar(0.74);
        cloned.envMapIntensity = 1.15;
        if (cloned.roughness !== undefined) {
          cloned.roughness = Math.max(0.24, cloned.roughness);
        }
        mesh.material = cloned;
      }
    } else if (domain === "healthcare") {
      mesh.material = new THREE.MeshPhysicalMaterial({
        color: "#7b808a",
        roughness: 0.36,
        metalness: 0.24,
        clearcoat: 0.38,
        clearcoatRoughness: 0.26,
        sheen: 0.45,
        sheenColor: new THREE.Color(rimColor),
        envMapIntensity: 1.05,
      });
    }
  });
}

function fitAndCenter(root: THREE.Object3D, targetSize: number) {
  root.position.set(0, 0, 0);
  root.scale.setScalar(1);
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetSize / maxDim;
  root.scale.setScalar(scale);
  root.position.copy(center).multiplyScalar(-scale);
}

function verticesFit(
  object: THREE.Object3D,
  camera: THREE.Camera,
  margin: number,
  sampleAll = false,
  marginY = margin,
) {
  const vertex = new THREE.Vector3();
  let fits = true;
  object.updateMatrixWorld(true);
  object.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh || !fits) return;
    const position = mesh.geometry.getAttribute("position");
    if (!position) return;
    const step = sampleAll ? 1 : Math.max(1, Math.floor(position.count / 2500));
    for (let i = 0; i < position.count; i += step) {
      vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).project(camera);
      if (Math.abs(vertex.x) > 1 - margin || Math.abs(vertex.y) > 1 - marginY) {
        fits = false;
        return;
      }
    }
  });
  return fits;
}

function shrinkToFit(pivot: THREE.Group, camera: THREE.Camera, margin: number, marginY = margin) {
  let guard = 0;
  while (!verticesFit(pivot, camera, margin, true, marginY) && guard < 36) {
    pivot.scale.multiplyScalar(0.96);
    guard += 1;
  }
}

function projectedBounds(object: THREE.Object3D, camera: THREE.Camera) {
  const vertex = new THREE.Vector3();
  const bounds = { minX: Infinity, maxX: -Infinity, minY: Infinity, maxY: -Infinity };
  object.updateMatrixWorld(true);
  object.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const position = mesh.geometry.getAttribute("position");
    if (!position) return;
    for (let i = 0; i < position.count; i += 1) {
      vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).project(camera);
      bounds.minX = Math.min(bounds.minX, vertex.x);
      bounds.maxX = Math.max(bounds.maxX, vertex.x);
      bounds.minY = Math.min(bounds.minY, vertex.y);
      bounds.maxY = Math.max(bounds.maxY, vertex.y);
    }
  });
  return bounds;
}

function recenterProjected(pivot: THREE.Group, camera: THREE.Camera) {
  const bounds = projectedBounds(pivot, camera);
  const centerX = (bounds.minX + bounds.maxX) / 2;
  const centerY = (bounds.minY + bounds.maxY) / 2;
  const perspective = camera as THREE.PerspectiveCamera;
  const distance = Math.abs(perspective.position.z);
  const halfHeight = Math.tan(THREE.MathUtils.degToRad(perspective.fov) / 2) * distance;
  const halfWidth = halfHeight * perspective.aspect;
  pivot.position.x -= centerX * halfWidth;
  pivot.position.y -= centerY * halfHeight;
  pivot.updateMatrixWorld(true);
}

function maxProjectedExtent(object: THREE.Object3D, camera: THREE.Camera) {
  const vertex = new THREE.Vector3();
  let maxX = 0;
  let maxY = 0;
  object.updateMatrixWorld(true);
  object.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const position = mesh.geometry.getAttribute("position");
    if (!position) return;
    for (let i = 0; i < position.count; i += 1) {
      vertex.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).project(camera);
      maxX = Math.max(maxX, Math.abs(vertex.x));
      maxY = Math.max(maxY, Math.abs(vertex.y));
    }
  });
  return { maxX, maxY };
}

function fitSpaceInsideFrame(
  pivot: THREE.Group,
  camera: THREE.Camera,
  marginX: number,
  marginY: number,
) {
  const fits = () => verticesFit(pivot, camera, marginX, true, marginY);
  recenterProjected(pivot, camera);
  const extent = maxProjectedExtent(pivot, camera);
  const scaleX = extent.maxX > 0 ? (1 - marginX) / extent.maxX : 1;
  const scaleY = extent.maxY > 0 ? (1 - marginY) / extent.maxY : 1;
  pivot.scale.setScalar(pivot.scale.x * Math.min(scaleX, scaleY));
  pivot.updateMatrixWorld(true);
  recenterProjected(pivot, camera);

  let low = fits() ? pivot.scale.x : pivot.scale.x * 0.7;
  let high = Math.max(low * 1.35, pivot.scale.x * 1.35);
  if (!fits()) {
    shrinkToFit(pivot, camera, marginX, marginY);
    recenterProjected(pivot, camera);
    low = pivot.scale.x;
    high = low * 1.35;
  }
  for (let i = 0; i < 10; i += 1) {
    const mid = (low + high) / 2;
    pivot.scale.setScalar(mid);
    pivot.updateMatrixWorld(true);
    recenterProjected(pivot, camera);
    if (fits()) low = mid;
    else high = mid;
  }
  pivot.scale.setScalar(low);
  pivot.updateMatrixWorld(true);
  recenterProjected(pivot, camera);
  if (!fits()) shrinkToFit(pivot, camera, marginX, marginY);
  recenterProjected(pivot, camera);
}

export async function mountHeroStage({
  container,
  domain = "robotics",
  mode = "approve",
  isMobile = false,
  reducedMotion = false,
  still = false,
  getDomain,
}: {
  container: HTMLElement;
  domain?: Domain;
  mode?: Mode;
  isMobile?: boolean;
  reducedMotion?: boolean;
  still?: boolean;
  getDomain?: () => Domain;
}): Promise<HeroStageHandle> {
  const width = container.clientWidth || 720;
  const height = container.clientHeight || 720;

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
    preserveDrawingBuffer: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x07080b, 0);
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = null;

  const fov = isMobile ? 34 : 31;
  const camera = new THREE.PerspectiveCamera(fov, width / height, 0.05, 100);
  camera.position.set(0, 0.14, isMobile ? 4.45 : 4.35);
  camera.lookAt(0, 0.04, 0);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRaw = await new RGBELoader().loadAsync("/models/studio_small_09_1k.hdr");
  const envRT = pmrem.fromEquirectangular(envRaw);
  scene.environment = envRT.texture;
  envRaw.dispose();
  pmrem.dispose();

  const key = new THREE.DirectionalLight("#f4f7fc", 2.3);
  key.position.set(3.4, 4.4, 3.4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0005;
  scene.add(key);

  const fill = new THREE.DirectionalLight("#7b93ba", 0.75);
  fill.position.set(-3.6, 1.0, 2.2);
  scene.add(fill);

  const rim = new THREE.DirectionalLight("#7dd3fc", 2.2);
  rim.position.set(-3.4, 2.3, -3.4);
  scene.add(rim);

  const under = new THREE.PointLight("#7dd3fc", 0.45, 7);
  under.position.set(0.3, -1.6, 0.9);
  scene.add(under);

  let groundTex = makeRadialGroundTexture("rgba(96,165,250,0.11)", "rgba(96,165,250,0.022)");
  const groundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 2.05),
    new THREE.MeshBasicMaterial({ map: groundTex, transparent: true, depthWrite: false }),
  );
  groundPlane.rotation.x = -Math.PI / 2;
  groundPlane.position.y = -0.84;
  scene.add(groundPlane);

  const holdGroundTex = makeRadialGroundTexture("rgba(245,158,11,0.11)", "rgba(245,158,11,0.024)");
  const holdGroundPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 2.05),
    new THREE.MeshBasicMaterial({ map: holdGroundTex, transparent: true, depthWrite: false, opacity: 0 }),
  );
  holdGroundPlane.rotation.x = -Math.PI / 2;
  holdGroundPlane.position.y = -0.839;
  scene.add(holdGroundPlane);

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath("/draco/");
  loader.setDRACOLoader(draco);

  const cache = new Map<Domain, THREE.Group>();
  const loading = new Map<Domain, Promise<THREE.Group>>();
  const warmed = new Set<Domain>();
  const warming = new Map<Domain, Promise<void>>();

  const pivot = new THREE.Group();
  scene.add(pivot);

  let activeDomain: Domain = domain;
  let activeMode: Mode = mode;
  let disposed = false;
  let frameId = 0;
  let switching = false;
  let dragYaw = 0;
  let dragPitch = 0;
  let targetYaw = 0;
  let targetPitch = 0;
  let pointerDown = false;
  let lastX = 0;
  let lastY = 0;
  let idleTime = 0;
  let modelOpacity = 1;
  let fittedScale = 1;
  let modeBlend = mode === "hold" ? 1 : 0;
  let modeTarget = modeBlend;
  let requestedDomain: Domain = domain;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(width, height), 0.08, 0.32, 0.98);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function rimColor() {
    return activeMode === "hold" ? "#f59e0b" : "#7dd3fc";
  }

  function applyModeLighting() {
    const color = rimColor();
    rim.color.set(color);
    under.color.set(color);
    (groundPlane.material as THREE.MeshBasicMaterial).opacity = 1 - modeBlend;
    (holdGroundPlane.material as THREE.MeshBasicMaterial).opacity = modeBlend;

    const healthcareMats: THREE.MeshPhysicalMaterial[] = [];
    pivot.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.isMesh && (mesh.material as THREE.MeshPhysicalMaterial).sheenColor) {
        healthcareMats.push(mesh.material as THREE.MeshPhysicalMaterial);
      }
    });
    healthcareMats.forEach((material) => material.sheenColor.set(color));
  }

  function applyDomainLighting(next: Domain) {
    const config = DOMAIN_CONFIG[next];
    renderer.toneMappingExposure = config.exposure;
    scene.environmentIntensity = config.envIntensity;
    key.intensity = config.keyIntensity;
    fill.intensity = config.fillIntensity;
    rim.intensity = config.rimIntensity;
    bloom.strength = config.bloom;
  }

  function poseFor(next: Domain) {
    const config = DOMAIN_CONFIG[next];
    const holdOffset = -0.14 * modeBlend;
    return {
      rotation: [config.rotation[0], config.rotation[1] + holdOffset, config.rotation[2]] as [
        number,
        number,
        number,
      ],
      position: config.position,
    };
  }

  async function loadDomain(next: Domain) {
    const cached = cache.get(next);
    if (cached) return cached;
    const inflight = loading.get(next);
    if (inflight) return inflight;

    const task = (async () => {
      const gltf = await loader.loadAsync(DOMAIN_CONFIG[next].file);
      const root = gltf.scene;
      applyDomainMaterials(root, next, rimColor());
      const group = new THREE.Group();
      group.add(root);
      cache.set(next, group);
      loading.delete(next);
      return group;
    })();
    loading.set(next, task);
    return task;
  }

  function placeModel(group: THREE.Group, next: Domain) {
    const config = DOMAIN_CONFIG[next];
    const root = group.children[0];
    fitAndCenter(root, isMobile ? config.targetSize.mobile : config.targetSize.desktop);
    const pose = poseFor(next);
    pivot.clear();
    pivot.scale.setScalar(1);
    group.visible = true;
    pivot.add(group);
    pivot.rotation.set(...pose.rotation);
    pivot.position.set(...pose.position);
    pivot.updateMatrixWorld(true);
    camera.updateMatrixWorld(true);
    if (next === "space") {
      const size = renderer.getSize(new THREE.Vector2());
      const marginPx = 24;
      const marginX = (marginPx / Math.max(size.x, 1)) * 2;
      const marginY = (marginPx / Math.max(size.y, 1)) * 2;
      fitSpaceInsideFrame(pivot, camera, marginX, marginY);
    }
    fittedScale = pivot.scale.x;
  }

  function initGroupTextures(group: THREE.Group) {
    group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        for (const value of Object.values(material)) {
          if (value && typeof value === "object" && (value as THREE.Texture).isTexture) {
            renderer.initTexture(value as THREE.Texture);
          }
        }
      });
    });
  }

  async function warmupDomain(next: Domain) {
    if (warmed.has(next) || disposed) return;
    const inflight = warming.get(next);
    if (inflight) return inflight;

    const task = (async () => {
      const group = await loadDomain(next);
      if (disposed) return;
      initGroupTextures(group);
      const attachedToPivot = group.parent === pivot;
      if (!attachedToPivot) {
        group.visible = false;
        scene.add(group);
      }
      try {
        if (typeof renderer.compileAsync === "function") {
          await renderer.compileAsync(scene, camera);
        } else {
          renderer.compile(scene, camera);
        }
      } finally {
        if (!attachedToPivot && group.parent === scene) {
          scene.remove(group);
        }
        group.visible = true;
      }
      warmed.add(next);
      warming.delete(next);
    })();
    warming.set(next, task);
    return task;
  }

  function setStageLoading(loadingNow: boolean) {
    container.classList.toggle("is-loading", loadingNow);
    (window as Window & { __HERO_LOADING?: boolean }).__HERO_LOADING = loadingNow;
  }

  function setModelOpacity(opacity: number) {
    modelOpacity = opacity;
    pivot.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        const stored = material.userData.heroBase as
          | { transparent: boolean; opacity: number; depthWrite: boolean }
          | undefined;
        if (!stored) {
          material.userData.heroBase = {
            transparent: material.transparent,
            opacity: material.opacity,
            depthWrite: material.depthWrite,
          };
        }
        const base = material.userData.heroBase as {
          transparent: boolean;
          opacity: number;
          depthWrite: boolean;
        };
        if (opacity >= 0.999) {
          material.transparent = base.transparent;
          material.opacity = base.opacity;
          material.depthWrite = base.depthWrite;
          return;
        }
        material.transparent = true;
        material.opacity = base.opacity * opacity;
        material.depthWrite = false;
      });
    });
  }

  async function showDomain(next: Domain, animate: boolean) {
    const group = await loadDomain(next);
    if (disposed) return;
    await warmupDomain(next);
    if (disposed) return;
    applyDomainLighting(next);
    placeModel(group, next);
    applyModeLighting();
    activeDomain = next;
    (window as Window & { __HERO_ACTIVE_DOMAIN?: Domain }).__HERO_ACTIVE_DOMAIN = next;
    setStageLoading(false);
    pivot.visible = true;
    if (!animate || reducedMotion || still) {
      setModelOpacity(1);
      return;
    }
    setModelOpacity(0);
    const start = performance.now();
    await new Promise<void>((resolve) => {
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 520);
        const eased = 1 - Math.pow(1 - t, 3);
        setModelOpacity(eased);
        pivot.scale.setScalar(fittedScale * (0.94 + 0.06 * eased));
        if (t < 1) requestAnimationFrame(tick);
        else {
          setModelOpacity(1);
          pivot.scale.setScalar(fittedScale);
          pivot.visible = true;
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
  }

  function resize() {
    const nextWidth = container.clientWidth || width;
    const nextHeight = container.clientHeight || height;
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight);
    composer.setSize(nextWidth, nextHeight);
    bloom.setSize(nextWidth, nextHeight);
    if (activeDomain === "space" && pivot.children[0]) {
      placeModel(pivot.children[0] as THREE.Group, "space");
    }
  }

  function onPointerDown(event: PointerEvent) {
    if (reducedMotion || still) return;
    pointerDown = true;
    lastX = event.clientX;
    lastY = event.clientY;
    renderer.domElement.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent) {
    if (!pointerDown) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.005, -0.55, 0.55);
    targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.004, -0.28, 0.28);
  }

  function onPointerUp(event: PointerEvent) {
    pointerDown = false;
    try {
      renderer.domElement.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already be released.
    }
  }

  renderer.domElement.style.touchAction = "none";
  renderer.domElement.style.cursor = still || reducedMotion ? "default" : "grab";
  renderer.domElement.addEventListener("pointerdown", onPointerDown);
  renderer.domElement.addEventListener("pointermove", onPointerMove);
  renderer.domElement.addEventListener("pointerup", onPointerUp);
  renderer.domElement.addEventListener("pointercancel", onPointerUp);

  const clock = new THREE.Clock();

  function renderFrame() {
    if (disposed) return;
    const delta = clock.getDelta();
    idleTime += delta;

    if (!pointerDown) {
      targetYaw *= 0.92;
      targetPitch *= 0.92;
    }
    dragYaw += (targetYaw - dragYaw) * 0.12;
    dragPitch += (targetPitch - dragPitch) * 0.12;

    const pose = poseFor(activeDomain);
    const idleYaw = reducedMotion || still ? 0 : Math.sin(idleTime * 0.35) * 0.045;
    const idlePitch = reducedMotion || still ? 0 : Math.sin(idleTime * 0.27) * 0.02;
    pivot.rotation.x = pose.rotation[0] + dragPitch + idlePitch;
    pivot.rotation.y = pose.rotation[1] + dragYaw + idleYaw;
    pivot.rotation.z = pose.rotation[2];

    if (reducedMotion || still) modeBlend = modeTarget;
    else modeBlend += (modeTarget - modeBlend) * 0.12;
    const approveRim = new THREE.Color("#7dd3fc");
    const holdRim = new THREE.Color("#f59e0b");
    rim.color.copy(approveRim).lerp(holdRim, modeBlend);
    under.color.copy(rim.color);
    (groundPlane.material as THREE.MeshBasicMaterial).opacity = 1 - modeBlend;
    (holdGroundPlane.material as THREE.MeshBasicMaterial).opacity = modeBlend;
    pivot.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = mesh.material as THREE.MeshPhysicalMaterial;
      if (material.sheenColor) material.sheenColor.copy(rim.color);
    });

    const renderStart = performance.now();
    composer.render();
    (window as Window & { __HERO_FRAME_MS?: number }).__HERO_FRAME_MS = performance.now() - renderStart;
    frameId = requestAnimationFrame(renderFrame);
  }

  applyDomainLighting(domain);
  applyModeLighting();
  const bootDomain = getDomain?.() ?? domain;
  await showDomain(bootDomain, false);
  composer.render();
  composer.render();
  renderFrame();

  (window as Window & { __HERO_ACTIVE_DOMAIN?: Domain }).__HERO_ACTIVE_DOMAIN = bootDomain;
  (window as Window & { __HERO_MODELS_READY?: boolean }).__HERO_MODELS_READY = false;
  if (still) {
    (window as Window & { __RENDER_DOMAIN_STILL?: typeof renderDomainStill }).__RENDER_DOMAIN_STILL =
      renderDomainStill;
  }

  const idleLoad = (Object.keys(DOMAIN_CONFIG) as Domain[]).filter((item) => item !== bootDomain);
  void (async () => {
    for (const item of idleLoad) {
      if (disposed) return;
      await warmupDomain(item);
    }
    if (!disposed) {
      warmed.add(bootDomain);
      (window as Window & { __HERO_MODELS_READY?: boolean }).__HERO_MODELS_READY = true;
    }
  })();

  function hideCurrentModel() {
    setModelOpacity(0);
    pivot.visible = false;
    composer.render();
  }

  async function setDomain(next: Domain) {
    requestedDomain = next;
    if (next !== activeDomain) {
      hideCurrentModel();
      if (!cache.has(next) || !warmed.has(next)) setStageLoading(true);
    }
    if (switching) return;
    if (next === activeDomain) return;
    switching = true;
    try {
      while (!disposed && requestedDomain !== activeDomain) {
        const target = requestedDomain;
        hideCurrentModel();
        if (!cache.has(target) || !warmed.has(target)) {
          setStageLoading(true);
        }
        await showDomain(target, true);
        if (disposed) return;
        if (requestedDomain === target) {
          pivot.visible = true;
          setStageLoading(false);
        }
      }
    } finally {
      switching = false;
      if (!disposed && requestedDomain === activeDomain) {
        pivot.visible = true;
        setStageLoading(false);
      }
    }
  }

  const latestDomain = getDomain?.() ?? bootDomain;
  if (latestDomain !== activeDomain) {
    await setDomain(latestDomain);
  }

  (window as Window & { __HERO_READY?: boolean }).__HERO_READY = true;

  return {
    setDomain,
    setMode(next: Mode) {
      activeMode = next;
      modeTarget = next === "hold" ? 1 : 0;
      if (reducedMotion || still) {
        modeBlend = modeTarget;
        applyModeLighting();
      }
    },
    resize,
    frameStill() {
      const size = renderer.getSize(new THREE.Vector2());
      const marginPx = Math.max(36, Math.round(Math.min(size.x, size.y) * 0.12));
      const marginX = (marginPx / Math.max(size.x, 1)) * 2;
      const marginY = (marginPx / Math.max(size.y, 1)) * 2;
      pivot.scale.setScalar(1);
      pivot.position.set(0, 0.04, 0);
      pivot.updateMatrixWorld(true);
      fitSpaceInsideFrame(pivot, camera, marginX, marginY);
      fittedScale = pivot.scale.x;
      composer.render();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frameId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("pointercancel", onPointerUp);
      draco.dispose();
      groundTex.dispose();
      holdGroundTex.dispose();
      envRT.dispose();
      composer.dispose();
      renderer.dispose();
      container.innerHTML = "";
      (window as Window & { __HERO_READY?: boolean }).__HERO_READY = false;
    },
  };
}

export async function renderDomainStill({
  domain,
  width,
  height,
}: {
  domain: Domain;
  width: number;
  height: number;
}): Promise<string> {
  const container = document.createElement("div");
  container.style.width = `${width}px`;
  container.style.height = `${height}px`;
  container.style.position = "fixed";
  container.style.left = "-9999px";
  document.body.appendChild(container);
  const stage = await mountHeroStage({
    container,
    domain,
    mode: "approve",
    isMobile: false,
    reducedMotion: true,
    still: true,
  });
  stage.frameStill();
  await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
  const canvas = container.querySelector("canvas");
  const dataUrl = canvas ? canvas.toDataURL("image/webp", 0.9) : "";
  stage.dispose();
  container.remove();
  return dataUrl;
}
