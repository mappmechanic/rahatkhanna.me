import * as THREE from "three";

import type { DomainId, SupervisionState } from "@/components/hero/hero-types";

const DOMAIN_INDEX: Record<DomainId, number> = {
  space: 0,
  robotics: 1,
  healthcare: 2,
};

const PALETTES = {
  space: {
    key: new THREE.Color("#9fd4ff"),
    rim: new THREE.Color("#4cc3ff"),
    fill: new THREE.Color("#1b3d6e"),
    accent: new THREE.Color("#7ad4ff"),
    fog: new THREE.Color("#05070d"),
  },
  robotics: {
    key: new THREE.Color("#d7e7f2"),
    rim: new THREE.Color("#5ce1ff"),
    fill: new THREE.Color("#3a2a18"),
    accent: new THREE.Color("#f0b45a"),
    fog: new THREE.Color("#07080d"),
  },
  healthcare: {
    key: new THREE.Color("#b8ffe8"),
    rim: new THREE.Color("#4ee0c0"),
    fill: new THREE.Color("#12352f"),
    accent: new THREE.Color("#6ff0c8"),
    fog: new THREE.Color("#05090c"),
  },
  hold: {
    key: new THREE.Color("#ffe3a3"),
    rim: new THREE.Color("#f0c36a"),
    fill: new THREE.Color("#3a2a10"),
    accent: new THREE.Color("#f6c56b"),
    fog: new THREE.Color("#08070a"),
  },
};

type FingerRig = {
  joints: THREE.Group[];
  rest: number[];
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash(n: number) {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

function makeGlowTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return new THREE.Texture();
  }
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.55)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function fresnelMaterial(color: THREE.Color, rim: THREE.Color, opacity = 1) {
  return new THREE.ShaderMaterial({
    transparent: opacity < 1,
    uniforms: {
      uColor: { value: color.clone() },
      uRim: { value: rim.clone() },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
      uPulse: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vNormal = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - world.xyz);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform vec3 uRim;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uPulse;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.35);
        float pulse = 0.5 + 0.5 * sin(uTime * 1.6 + fresnel * 4.0);
        vec3 color = uColor * (0.28 + fresnel * 0.35) + uRim * fresnel * (0.85 + uPulse * pulse);
        gl_FragColor = vec4(color, uOpacity * (0.55 + fresnel * 0.45));
      }
    `,
  });
}

function metalMaterial(color: string, metalness: number, roughness: number, emissive?: string) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    emissive: emissive ?? "#000000",
    emissiveIntensity: emissive ? 0.35 : 0,
  });
}

export class HeroScene {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private lastTick = 0;
  private elapsed = 0;
  private root = new THREE.Group();
  private spaceGroup = new THREE.Group();
  private roboticsGroup = new THREE.Group();
  private healthcareGroup = new THREE.Group();
  private particleGeometry: THREE.BufferGeometry;
  private particleMaterial: THREE.PointsMaterial;
  private particles: THREE.Points;
  private glowTexture: THREE.Texture;
  private stars: THREE.Points;
  private keyLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private fillLight: THREE.PointLight;
  private ambient: THREE.AmbientLight;
  private spaceRings: THREE.Mesh[] = [];
  private satellite = new THREE.Group();
  private fingers: FingerRig[] = [];
  private healthNodes: THREE.Mesh[] = [];
  private healthFilaments: THREE.Line[] = [];
  private pulseBeads: THREE.Mesh[] = [];
  private spaceTargets: Float32Array;
  private roboticsTargets: Float32Array;
  private healthTargets: Float32Array;
  private particleCount: number;
  private domain: DomainId = "space";
  private supervision: SupervisionState = "approve";
  private morph = 0;
  private holdAmount = 0;
  private reducedMotion = false;
  private dragging = false;
  private lastPointer = { x: 0, y: 0 };
  private orbit = { x: 0.18, y: -0.35 };
  private orbitTarget = { x: 0.18, y: -0.35 };
  private parallax = { x: 0, y: 0 };
  private frame = 0;
  private disposed = false;
  private canvas: HTMLCanvasElement;
  private onPointerDown: (event: PointerEvent) => void;
  private onPointerMove: (event: PointerEvent) => void;
  private onPointerUp: () => void;
  private onResize: () => void;

  constructor(canvas: HTMLCanvasElement, reducedMotion: boolean) {
    this.canvas = canvas;
    this.reducedMotion = reducedMotion;
    this.particleCount = window.innerWidth < 768 ? 900 : 1600;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });
    this.renderer.setClearColor(0x05070d, 1);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x05070d, 0.045);

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    this.camera.position.set(0, 0.55, 8.2);

    this.ambient = new THREE.AmbientLight(0x8fb4d8, 0.28);
    this.keyLight = new THREE.DirectionalLight(0x9fd4ff, 1.35);
    this.keyLight.position.set(4.2, 5.4, 3.2);
    this.rimLight = new THREE.DirectionalLight(0x4cc3ff, 1.1);
    this.rimLight.position.set(-5.2, 1.4, -3.4);
    this.fillLight = new THREE.PointLight(0x1b3d6e, 8, 18, 2);
    this.fillLight.position.set(0, -1.6, 2.4);
    this.scene.add(this.ambient, this.keyLight, this.rimLight, this.fillLight);

    this.glowTexture = makeGlowTexture();
    this.spaceTargets = new Float32Array(this.particleCount * 3);
    this.roboticsTargets = new Float32Array(this.particleCount * 3);
    this.healthTargets = new Float32Array(this.particleCount * 3);
    this.buildTargets();

    this.particleGeometry = new THREE.BufferGeometry();
    this.particleGeometry.setAttribute("position", new THREE.BufferAttribute(this.spaceTargets.slice(), 3));
    this.particleMaterial = new THREE.PointsMaterial({
      size: 0.035,
      map: this.glowTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0x8ec8ff,
      opacity: 0.85,
      sizeAttenuation: true,
    });
    this.particles = new THREE.Points(this.particleGeometry, this.particleMaterial);

    this.stars = this.buildStarfield();
    this.buildSpace();
    this.buildRobotics();
    this.buildHealthcare();

    this.root.add(this.spaceGroup, this.roboticsGroup, this.healthcareGroup, this.particles);
    this.scene.add(this.stars, this.root);
    this.root.position.y = -0.55;
    this.root.scale.setScalar(window.innerWidth < 768 ? 0.72 : 0.92);

    this.onPointerDown = (event) => {
      this.dragging = true;
      this.lastPointer = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    };
    this.onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      this.parallax.x = nx;
      this.parallax.y = ny;
      if (!this.dragging) return;
      const dx = event.clientX - this.lastPointer.x;
      const dy = event.clientY - this.lastPointer.y;
      this.lastPointer = { x: event.clientX, y: event.clientY };
      this.orbitTarget.y += dx * 0.005;
      this.orbitTarget.x = THREE.MathUtils.clamp(this.orbitTarget.x + dy * 0.004, -0.7, 0.85);
    };
    this.onPointerUp = () => {
      this.dragging = false;
    };
    this.onResize = () => this.resize();

    canvas.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("pointermove", this.onPointerMove);
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("resize", this.onResize);

    this.resize();
    this.tick = this.tick.bind(this);
    this.frame = requestAnimationFrame(this.tick);
  }

  setDomain(domain: DomainId) {
    this.domain = domain;
  }

  setSupervision(state: SupervisionState) {
    this.supervision = state;
  }

  setReducedMotion(value: boolean) {
    this.reducedMotion = value;
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("resize", this.onResize);
    this.scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else if (material) material.dispose();
    });
    this.glowTexture.dispose();
    this.renderer.dispose();
  }

  private resize() {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / Math.max(height, 1);
    this.camera.updateProjectionMatrix();
    this.root.scale.setScalar(width < 768 ? 0.72 : 0.92);
  }

  private buildStarfield() {
    const count = 700;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 12 + hash(i + 3) * 18;
      const theta = hash(i + 11) * Math.PI * 2;
      const phi = Math.acos(2 * hash(i + 19) - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({
      size: 0.045,
      map: this.glowTexture,
      color: 0xcfe6ff,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return new THREE.Points(geometry, material);
  }

  private buildTargets() {
    for (let i = 0; i < this.particleCount; i += 1) {
      const t = i / this.particleCount;
      const ring = i % 5;
      const angle = t * Math.PI * 10 + ring;
      const radius = 1.15 + ring * 0.28 + hash(i) * 0.08;
      this.spaceTargets[i * 3] = Math.cos(angle) * radius;
      this.spaceTargets[i * 3 + 1] = Math.sin(angle * 0.7) * 0.22 + (ring - 2) * 0.08;
      this.spaceTargets[i * 3 + 2] = Math.sin(angle) * radius * 0.72;

      const finger = i % 5;
      const along = (i % 40) / 40;
      const curl = 0.35 + hash(i + 4) * 0.2;
      this.roboticsTargets[i * 3] = (finger - 2) * 0.28 + Math.sin(along * 3) * 0.04;
      this.roboticsTargets[i * 3 + 1] = -0.55 + along * 1.7 - curl * along * along;
      this.roboticsTargets[i * 3 + 2] = Math.cos(along * 2.2) * 0.18 + (hash(i + 8) - 0.5) * 0.12;

      const cluster = i % 7;
      const a = hash(i + 21) * Math.PI * 2;
      const r = 0.25 + hash(i + 27) * 1.35;
      this.healthTargets[i * 3] = Math.cos(a) * r + (cluster - 3) * 0.08;
      this.healthTargets[i * 3 + 1] = (hash(i + 31) - 0.5) * 1.6;
      this.healthTargets[i * 3 + 2] = Math.sin(a) * r * 0.85;
    }
  }

  private buildSpace() {
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(0.78, 64, 64),
      new THREE.MeshPhysicalMaterial({
        color: "#16345c",
        metalness: 0.15,
        roughness: 0.38,
        emissive: "#0d2748",
        emissiveIntensity: 0.45,
        clearcoat: 0.6,
        clearcoatRoughness: 0.3,
      }),
    );
    planet.position.set(-1.55, -0.55, -0.8);
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.9, 48, 48),
      fresnelMaterial(new THREE.Color("#16375f"), new THREE.Color("#7ad4ff"), 0.62),
    );
    atmosphere.position.copy(planet.position);

    this.satellite.position.set(0.15, 0.12, 0.1);
    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.22, 0.38, 24),
      new THREE.MeshPhysicalMaterial({
        color: "#d5e4f2",
        metalness: 0.92,
        roughness: 0.18,
        emissive: "#4cc3ff",
        emissiveIntensity: 0.28,
        clearcoat: 0.8,
      }),
    );
    core.rotation.z = Math.PI / 2;
    const coreBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.23, 0.018, 10, 40),
      new THREE.MeshStandardMaterial({ color: "#7ad4ff", emissive: "#4cc3ff", emissiveIntensity: 1.1 }),
    );
    coreBand.rotation.y = Math.PI / 2;
    const glowCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 20, 20),
      new THREE.MeshBasicMaterial({ color: "#d7f4ff" }),
    );
    const dish = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2),
      metalMaterial("#eef6fc", 0.78, 0.16, "#9fd4ff"),
    );
    dish.rotation.x = Math.PI;
    dish.position.set(0, 0.26, 0);
    const makePanel = (side: number) => {
      const panel = new THREE.Group();
      const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.78, 0.018, 0.34),
        new THREE.MeshPhysicalMaterial({
          color: "#163e6e",
          metalness: 0.55,
          roughness: 0.22,
          emissive: "#1d5f9c",
          emissiveIntensity: 0.35,
        }),
      );
      panel.add(plate);
      for (let i = 0; i < 4; i += 1) {
        const cell = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.022, 0.28),
          new THREE.MeshStandardMaterial({
            color: "#2f7ec4",
            emissive: "#4cc3ff",
            emissiveIntensity: 0.45,
            metalness: 0.4,
            roughness: 0.25,
          }),
        );
        cell.position.x = -0.27 + i * 0.18;
        panel.add(cell);
      }
      panel.position.set(side * 0.62, 0, 0);
      return panel;
    };
    const antenna = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.48, 8),
      metalMaterial("#e8f4ff", 0.6, 0.2, "#7ad4ff"),
    );
    antenna.position.set(0.12, 0.38, 0.08);
    this.satellite.add(core, coreBand, glowCore, dish, makePanel(-1), makePanel(1), antenna);

    const ringSpecs = [
      { radius: 1.22, tube: 0.018, tilt: 0.2, color: "#7ad4ff" },
      { radius: 1.52, tube: 0.014, tilt: -0.45, color: "#4cc3ff" },
      { radius: 1.82, tube: 0.012, tilt: 0.85, color: "#9fd4ff" },
      { radius: 0.58, tube: 0.02, tilt: 1.2, color: "#d7f1ff" },
    ];
    ringSpecs.forEach((spec, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 12, 128),
        new THREE.MeshStandardMaterial({
          color: spec.color,
          emissive: spec.color,
          emissiveIntensity: 0.7,
          metalness: 0.4,
          roughness: 0.25,
          transparent: true,
          opacity: 0.9,
        }),
      );
      ring.rotation.x = spec.tilt;
      ring.rotation.y = index * 0.4;
      this.spaceRings.push(ring);
      this.spaceGroup.add(ring);
    });

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.2, -0.4, 0.6),
      new THREE.Vector3(-0.8, 0.7, 1.1),
      new THREE.Vector3(0.9, 0.2, 0.4),
      new THREE.Vector3(2.1, -0.5, -0.7),
    ]);
    const arc = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 80, 0.012, 8, false),
      new THREE.MeshStandardMaterial({
        color: "#7ad4ff",
        emissive: "#4cc3ff",
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.75,
      }),
    );

    this.spaceGroup.add(planet, atmosphere, this.satellite, arc);
  }

  private buildRobotics() {
    const palm = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 32, 24),
      new THREE.MeshPhysicalMaterial({
        color: "#d5dee6",
        metalness: 0.9,
        roughness: 0.2,
        clearcoat: 0.7,
        emissive: "#1a2a33",
        emissiveIntensity: 0.2,
      }),
    );
    palm.scale.set(1.15, 0.38, 0.82);
    palm.position.y = -0.42;
    const palmRim = new THREE.Mesh(
      new THREE.SphereGeometry(0.66, 28, 20),
      fresnelMaterial(new THREE.Color("#8aa0b0"), new THREE.Color("#5ce1ff"), 0.32),
    );
    palmRim.scale.copy(palm.scale);
    palmRim.position.copy(palm.position);

    const wrist = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.26, 0.46, 24),
      metalMaterial("#9aa7b2", 0.92, 0.18, "#f0b45a"),
    );
    wrist.position.set(0, -0.82, 0);

    this.roboticsGroup.add(palm, palmRim, wrist);

    const spreads = [-0.46, -0.23, 0, 0.23, 0.46];
    spreads.forEach((x, fingerIndex) => {
      const base = new THREE.Group();
      base.position.set(x, -0.28, fingerIndex === 0 ? 0.18 : 0.28);
      if (fingerIndex === 0) {
        base.rotation.z = 0.7;
        base.rotation.y = -0.35;
      }
      const lengths = fingerIndex === 0 ? [0.28, 0.22, 0.16] : [0.34, 0.26, 0.2];
      const joints: THREE.Group[] = [];
      let parent: THREE.Object3D = base;
      lengths.forEach((length, jointIndex) => {
        const joint = new THREE.Group();
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(jointIndex === 0 ? 0.07 : 0.055, 16, 16),
          new THREE.MeshStandardMaterial({
            color: "#f0b45a",
            emissive: "#f0b45a",
            emissiveIntensity: 0.85,
            metalness: 0.4,
            roughness: 0.28,
          }),
        );
        const bone = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.042, Math.max(length - 0.08, 0.08), 6, 12),
          new THREE.MeshPhysicalMaterial({
            color: "#e4edf4",
            metalness: 0.88,
            roughness: 0.18,
            clearcoat: 0.65,
            emissive: "#5ce1ff",
            emissiveIntensity: 0.12,
          }),
        );
        bone.position.y = length / 2;
        const wire = new THREE.Mesh(
          new THREE.CylinderGeometry(0.05, 0.042, length, 8),
          new THREE.MeshBasicMaterial({
            color: "#5ce1ff",
            wireframe: true,
            transparent: true,
            opacity: 0.28,
          }),
        );
        wire.position.y = length / 2;
        joint.add(sphere, bone, wire);
        joint.position.y = jointIndex === 0 ? 0 : lengths[jointIndex - 1];
        parent.add(joint);
        joints.push(joint);
        parent = joint;
      });
      const tip = new THREE.Mesh(
        new THREE.SphereGeometry(0.04, 12, 12),
        metalMaterial("#eef5fa", 0.7, 0.18, "#5ce1ff"),
      );
      tip.position.y = lengths[lengths.length - 1];
      parent.add(tip);
      this.fingers.push({ joints, rest: [0.12, 0.18, 0.16] });
      this.roboticsGroup.add(base);
    });
  }

  private buildHealthcare() {
    const nodePositions: THREE.Vector3[] = [];
    for (let i = 0; i < 28; i += 1) {
      const cluster = i % 4;
      const origin = [
        new THREE.Vector3(-0.7, 0.25, 0.1),
        new THREE.Vector3(0.65, 0.35, -0.15),
        new THREE.Vector3(-0.15, -0.55, 0.25),
        new THREE.Vector3(0.2, 0.05, 0.55),
      ][cluster];
      const position = origin
        .clone()
        .add(
          new THREE.Vector3(
            (hash(i + 2) - 0.5) * 0.7,
            (hash(i + 5) - 0.5) * 0.7,
            (hash(i + 9) - 0.5) * 0.7,
          ),
        );
      nodePositions.push(position);
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(i % 5 === 0 ? 0.1 : 0.06, 24, 24),
        new THREE.MeshPhysicalMaterial({
          color: "#c9fff0",
          emissive: "#4ee0c0",
          emissiveIntensity: 0.95,
          metalness: 0.15,
          roughness: 0.22,
          clearcoat: 0.8,
        }),
      );
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.glowTexture,
          color: "#6ff0c8",
          transparent: true,
          opacity: 0.55,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      halo.scale.setScalar(i % 5 === 0 ? 0.42 : 0.28);
      node.add(halo);
      node.position.copy(position);
      this.healthNodes.push(node);
      this.healthcareGroup.add(node);
    }

    for (let i = 0; i < nodePositions.length; i += 1) {
      for (let j = i + 1; j < nodePositions.length; j += 1) {
        if (nodePositions[i].distanceTo(nodePositions[j]) > 0.72) continue;
        const geometry = new THREE.BufferGeometry().setFromPoints([nodePositions[i], nodePositions[j]]);
        const line = new THREE.Line(
          geometry,
          new THREE.LineBasicMaterial({
            color: "#6ff0c8",
            transparent: true,
            opacity: 0.55,
          }),
        );
        this.healthFilaments.push(line);
        this.healthcareGroup.add(line);

        if (this.pulseBeads.length < 18) {
          const bead = new THREE.Mesh(
            new THREE.SphereGeometry(0.028, 10, 10),
            new THREE.MeshBasicMaterial({ color: "#d8fff2" }),
          );
          bead.userData = { a: nodePositions[i].clone(), b: nodePositions[j].clone(), offset: hash(i * 13 + j) };
          this.pulseBeads.push(bead);
          this.healthcareGroup.add(bead);
        }
      }
    }

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.28, 1),
      fresnelMaterial(new THREE.Color("#1a4a40"), new THREE.Color("#6ff0c8"), 0.7),
    );
    this.healthcareGroup.add(core);
  }

  private applyGroupVisibility(group: THREE.Group, amount: number) {
    const visible = amount > 0.02;
    group.visible = visible;
    group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (!material) return;
      const list = Array.isArray(material) ? material : [material];
      list.forEach((item) => {
        item.transparent = true;
        if ("opacity" in item) {
          const base = (item.userData.baseOpacity as number | undefined) ?? item.opacity ?? 1;
          item.userData.baseOpacity = base;
          item.opacity = base * amount;
        }
        if (item instanceof THREE.ShaderMaterial && item.uniforms.uOpacity) {
          const base = (item.userData.baseOpacity as number | undefined) ?? 1;
          item.userData.baseOpacity = base;
          item.uniforms.uOpacity.value = base * amount;
        }
      });
    });
    group.scale.setScalar(0.86 + amount * 0.14);
  }

  private tick() {
    if (this.disposed) return;
    this.frame = requestAnimationFrame(this.tick);
    const now = performance.now();
    const dt = this.lastTick === 0 ? 0.016 : Math.min((now - this.lastTick) / 1000, 0.033);
    this.lastTick = now;
    this.elapsed += dt;
    const elapsed = this.elapsed;
    const motion = this.reducedMotion ? 0 : 1;
    const targetMorph = DOMAIN_INDEX[this.domain];
    this.morph = lerp(this.morph, targetMorph, this.reducedMotion ? 1 : 1 - Math.pow(0.001, dt));
    this.holdAmount = lerp(this.holdAmount, this.supervision === "hold" ? 1 : 0, 1 - Math.pow(0.0008, dt));

    const spaceAmt = 1 - smoothstep(0, 1, Math.abs(this.morph - 0));
    const robotAmt = 1 - smoothstep(0, 1, Math.abs(this.morph - 1));
    const healthAmt = 1 - smoothstep(0, 1, Math.abs(this.morph - 2));
    this.applyGroupVisibility(this.spaceGroup, spaceAmt);
    this.applyGroupVisibility(this.roboticsGroup, robotAmt);
    this.applyGroupVisibility(this.healthcareGroup, healthAmt);

    const positions = this.particleGeometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < this.particleCount; i += 1) {
      const ix = i * 3;
      const sx = this.spaceTargets[ix];
      const sy = this.spaceTargets[ix + 1];
      const sz = this.spaceTargets[ix + 2];
      const rx = this.roboticsTargets[ix];
      const ry = this.roboticsTargets[ix + 1];
      const rz = this.roboticsTargets[ix + 2];
      const hx = this.healthTargets[ix];
      const hy = this.healthTargets[ix + 1];
      const hz = this.healthTargets[ix + 2];
      let x = sx;
      let y = sy;
      let z = sz;
      if (this.morph <= 1) {
        const t = this.morph;
        x = lerp(sx, rx, t);
        y = lerp(sy, ry, t);
        z = lerp(sz, rz, t);
      } else {
        const t = this.morph - 1;
        x = lerp(rx, hx, t);
        y = lerp(ry, hy, t);
        z = lerp(rz, hz, t);
      }
      const drift = motion * (1 - this.holdAmount) * 0.03;
      positions.setXYZ(
        i,
        x + Math.sin(elapsed * 0.7 + i) * drift,
        y + Math.cos(elapsed * 0.5 + i * 0.2) * drift,
        z,
      );
    }
    positions.needsUpdate = true;

    const paletteDomain = this.morph < 0.5 ? PALETTES.space : this.morph < 1.5 ? PALETTES.robotics : PALETTES.healthcare;
    const accent = paletteDomain.accent.clone().lerp(PALETTES.hold.accent, this.holdAmount);
    const key = paletteDomain.key.clone().lerp(PALETTES.hold.key, this.holdAmount);
    const rim = paletteDomain.rim.clone().lerp(PALETTES.hold.rim, this.holdAmount);
    this.keyLight.color.copy(key);
    this.rimLight.color.copy(rim);
    this.fillLight.color.copy(paletteDomain.fill.clone().lerp(PALETTES.hold.fill, this.holdAmount));
    this.particleMaterial.color.copy(accent);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(paletteDomain.fog);
    }

    const spin = motion * (1 - this.holdAmount * 0.92);
    this.spaceRings.forEach((ring, index) => {
      ring.rotation.z += dt * (0.18 + index * 0.05) * spin;
      ring.rotation.y += dt * 0.04 * spin;
      const material = ring.material as THREE.MeshStandardMaterial;
      material.color.copy(accent);
      material.emissive.copy(accent);
      material.emissiveIntensity = lerp(0.85, 1.25, this.holdAmount);
    });
    this.satellite.rotation.y += dt * 0.25 * spin;
    this.satellite.position.x = 0.15 + Math.sin(elapsed * 0.35 * spin + this.holdAmount) * 0.18;
    this.satellite.position.y = 0.12 + Math.cos(elapsed * 0.28 * spin) * 0.08;

    this.fingers.forEach((finger, fingerIndex) => {
      finger.joints.forEach((joint, jointIndex) => {
        const curl =
          this.holdAmount > 0.5
            ? 0.08 + jointIndex * 0.04
            : 0.18 + Math.sin(elapsed * 1.1 + fingerIndex * 0.4 + jointIndex) * 0.28 * spin;
        joint.rotation.x = lerp(joint.rotation.x, curl, 0.08);
      });
    });

    this.healthNodes.forEach((node, index) => {
      const material = node.material as THREE.MeshPhysicalMaterial;
      const pulse = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 1.7 - index * 0.35));
      material.emissive.copy(accent);
      material.emissiveIntensity = lerp(0.35 + pulse * 0.9, 0.7, this.holdAmount);
    });
    this.pulseBeads.forEach((bead) => {
      const data = bead.userData as { a: THREE.Vector3; b: THREE.Vector3; offset: number };
      const t = this.holdAmount > 0.6 ? 0.5 : (elapsed * 0.25 * spin + data.offset) % 1;
      bead.position.lerpVectors(data.a, data.b, t);
    });

    this.healthcareGroup.traverse((object) => {
      const mesh = object as THREE.Mesh;
      const material = mesh.material;
      if (material instanceof THREE.ShaderMaterial) {
        material.uniforms.uTime.value = elapsed;
        material.uniforms.uPulse.value = 1 - this.holdAmount;
        material.uniforms.uRim.value.copy(accent);
      }
    });
    this.spaceGroup.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (mesh.material instanceof THREE.ShaderMaterial) {
        mesh.material.uniforms.uTime.value = elapsed;
        mesh.material.uniforms.uRim.value.copy(accent);
      }
    });

    if (!this.dragging && !this.reducedMotion) {
      this.orbitTarget.y += dt * 0.08 * (1 - this.holdAmount * 0.7);
    }
    this.orbit.x = lerp(this.orbit.x, this.orbitTarget.x + this.parallax.y * 0.08, 0.08);
    this.orbit.y = lerp(this.orbit.y, this.orbitTarget.y + this.parallax.x * 0.12, 0.08);
    this.root.rotation.x = this.orbit.x;
    this.root.rotation.y = this.orbit.y;
    this.stars.rotation.y += dt * 0.01 * motion;

    this.camera.position.x = lerp(this.camera.position.x, this.parallax.x * 0.18, 0.05);
    this.camera.position.y = lerp(this.camera.position.y, 0.55 + this.parallax.y * -0.12, 0.05);
    this.camera.lookAt(0, -0.35, 0);

    this.renderer.render(this.scene, this.camera);
  }
}

export function canCreateWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}
