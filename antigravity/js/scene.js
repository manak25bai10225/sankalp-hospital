// ===================================================
// Three.js Background Scene — Sankalp Hospital
// scene.js
// ===================================================
import * as THREE from 'three';

let scene, camera, renderer, clock;
let particles, nanoParticles;
let scrollY = 0;
const totalSections = 6;

export function initScene() {
  const canvas = document.getElementById('bg');
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x020817, 1);

  clock = new THREE.Clock();

  createStarfield();
  createNanoParticles();
  createFloatingRings();
  createDNAHelix();
  createAmbientOrbs();

  setupLights();

  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', onScroll);

  animate();
}

function setupLights() {
  const ambient = new THREE.AmbientLight(0x001e4d, 0.8);
  scene.add(ambient);

  const neonBlue = new THREE.PointLight(0x00d4ff, 3, 30);
  neonBlue.position.set(-5, 5, 3);
  scene.add(neonBlue);

  const neonPurple = new THREE.PointLight(0x7b61ff, 2, 25);
  neonPurple.position.set(5, -3, 2);
  scene.add(neonPurple);

  const white = new THREE.PointLight(0xffffff, 1, 20);
  white.position.set(0, 0, 5);
  scene.add(white);
}

function createStarfield() {
  const count = 3000;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 80 - 20;

    const c = Math.random();
    if (c < 0.6) {
      colors[i * 3] = 0.3; colors[i * 3 + 1] = 0.7; colors[i * 3 + 2] = 1.0;
    } else if (c < 0.85) {
      colors[i * 3] = 0.8; colors[i * 3 + 1] = 0.8; colors[i * 3 + 2] = 1.0;
    } else {
      colors[i * 3] = 0.5; colors[i * 3 + 1] = 0.3; colors[i * 3 + 2] = 1.0;
    }
    sizes[i] = Math.random() * 2 + 0.5;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 0.06,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true,
  });

  particles = new THREE.Points(geo, mat);
  scene.add(particles);
}

function createNanoParticles() {
  const count = 200;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.12,
    color: 0x00d4ff,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  nanoParticles = new THREE.Points(geo, mat);
  scene.add(nanoParticles);
}

const rings = [];
function createFloatingRings() {
  const ringParams = [
    { r: 3, tube: 0.02, color: 0x00d4ff, x: -4, y: 2, z: -5, rx: 0.9, ry: 0.3 },
    { r: 2, tube: 0.015, color: 0x7b61ff, x: 4, y: -1, z: -8, rx: 0.4, ry: 0.8 },
    { r: 1.5, tube: 0.012, color: 0x00ffed, x: 0, y: 3, z: -6, rx: 1.2, ry: 0.5 },
    { r: 4, tube: 0.018, color: 0x00d4ff, x: 6, y: -3, z: -10, rx: 0.2, ry: 1.1 },
  ];

  ringParams.forEach(p => {
    const geo = new THREE.TorusGeometry(p.r, p.tube, 12, 80);
    const mat = new THREE.MeshStandardMaterial({
      color: p.color,
      emissive: p.color,
      emissiveIntensity: 0.8,
      transparent: true,
      opacity: 0.6,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(p.x, p.y, p.z);
    mesh.rotation.x = p.rx;
    mesh.rotation.y = p.ry;
    mesh.userData = { baseRotX: p.rx, baseRotY: p.ry, speed: Math.random() * 0.3 + 0.1 };
    scene.add(mesh);
    rings.push(mesh);
  });
}

const orbs = [];
function createAmbientOrbs() {
  const orbData = [
    { color: 0x00d4ff, r: 0.15, x: -3, y: 1, z: -3 },
    { color: 0x7b61ff, r: 0.2, x: 3, y: -2, z: -4 },
    { color: 0x00ffed, r: 0.12, x: 1, y: 3, z: -5 },
    { color: 0x00d4ff, r: 0.18, x: -5, y: -1, z: -6 },
    { color: 0xff6b9d, r: 0.1, x: 5, y: 2, z: -3 },
  ];

  orbData.forEach((d, i) => {
    const geo = new THREE.SphereGeometry(d.r, 16, 16);
    const mat = new THREE.MeshStandardMaterial({
      color: d.color,
      emissive: d.color,
      emissiveIntensity: 2,
      transparent: true,
      opacity: 0.9,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(d.x, d.y, d.z);
    mesh.userData = { baseY: d.y, phase: i * 1.1, speed: 0.5 + Math.random() * 0.5 };
    scene.add(mesh);
    orbs.push(mesh);
  });
}

const dnaPoints = [];
function createDNAHelix() {
  const helixGeo = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 200; i++) {
    const t = i / 10;
    const r = 0.5;
    positions.push(Math.cos(t) * r, t * 0.3 - 3, -8 + Math.sin(t * 0.5) * 0.5);
    positions.push(Math.cos(t + Math.PI) * r, t * 0.3 - 3, -8 + Math.sin(t * 0.5) * 0.5);
  }
  helixGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(positions), 3));
  const helixMat = new THREE.PointsMaterial({ size: 0.08, color: 0x00d4ff, transparent: true, opacity: 0.7 });
  const helix = new THREE.Points(helixGeo, helixMat);
  helix.position.set(6, 0, -4);
  helix.userData = { baseY: 0 };
  scene.add(helix);
  dnaPoints.push(helix);
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function onScroll() {
  scrollY = window.scrollY;
}

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  // Parallax camera movement with scroll
  const sectionProgress = scrollY / (window.innerHeight * (totalSections - 1));
  camera.position.y = THREE.MathUtils.lerp(camera.position.y, -sectionProgress * 8, 0.04);
  camera.position.x = Math.sin(t * 0.1) * 0.3;
  camera.lookAt(new THREE.Vector3(Math.sin(t * 0.08) * 0.5, camera.position.y, 0));

  // Rotate starfield slowly
  if (particles) {
    particles.rotation.y = t * 0.01;
    particles.rotation.x = t * 0.005;
  }

  // Drift nanoparticles
  if (nanoParticles) {
    nanoParticles.rotation.y = t * 0.05;
    const pos = nanoParticles.geometry.attributes.position.array;
    for (let i = 0; i < pos.length; i += 3) {
      pos[i + 1] += Math.sin(t + i) * 0.0005;
    }
    nanoParticles.geometry.attributes.position.needsUpdate = true;
  }

  // Animate rings
  rings.forEach((ring, i) => {
    ring.rotation.x += 0.003 * (i % 2 === 0 ? 1 : -1);
    ring.rotation.y += 0.002 * ring.userData.speed;
    ring.rotation.z += 0.001;
    ring.position.y += Math.sin(t * 0.5 + i) * 0.001;
  });

  // Animate orbs
  orbs.forEach((orb, i) => {
    const d = orb.userData;
    orb.position.y = d.baseY + Math.sin(t * d.speed + d.phase) * 0.5;
    orb.position.x += Math.cos(t * 0.3 + d.phase) * 0.002;
  });

  // DNA rotation
  dnaPoints.forEach(h => {
    h.rotation.y = t * 0.3;
  });

  renderer.render(scene, camera);
}
