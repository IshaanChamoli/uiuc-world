import * as THREE from 'three';
import { landmarks, INTERACT_DISTANCE } from './landmarks.js';

// ============================================================
// SCENE SETUP
// ============================================================
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0f0c29, 0.008);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 500);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.8;
document.body.appendChild(renderer.domElement);

// ============================================================
// SKYBOX — gradient night sky
// ============================================================
const skyGeo = new THREE.SphereGeometry(200, 32, 32);
const skyMat = new THREE.ShaderMaterial({
  uniforms: {
    topColor: { value: new THREE.Color(0x0a0a1a) },
    midColor: { value: new THREE.Color(0x1a1a3e) },
    bottomColor: { value: new THREE.Color(0x302b63) },
  },
  vertexShader: `
    varying vec3 vWorldPosition;
    void main() {
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPosition = worldPos.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 topColor;
    uniform vec3 midColor;
    uniform vec3 bottomColor;
    varying vec3 vWorldPosition;
    void main() {
      float h = normalize(vWorldPosition).y;
      vec3 color;
      if (h > 0.0) {
        color = mix(midColor, topColor, h);
      } else {
        color = mix(midColor, bottomColor, -h);
      }
      gl_FragColor = vec4(color, 1.0);
    }
  `,
  side: THREE.BackSide,
});
scene.add(new THREE.Mesh(skyGeo, skyMat));

// ============================================================
// STARS
// ============================================================
const starsGeo = new THREE.BufferGeometry();
const starPositions = [];
const starSizes = [];
for (let i = 0; i < 800; i++) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(Math.random() * 0.8 + 0.2); // upper hemisphere
  const r = 180;
  starPositions.push(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
  starSizes.push(Math.random() * 2 + 0.5);
}
starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
starsGeo.setAttribute('size', new THREE.Float32BufferAttribute(starSizes, 1));

const starsMat = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0 },
    color: { value: new THREE.Color(0xffffff) },
  },
  vertexShader: `
    attribute float size;
    uniform float time;
    varying float vAlpha;
    void main() {
      vAlpha = 0.4 + 0.6 * sin(time * 0.5 + position.x * 0.1 + position.z * 0.1);
      vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = size * (200.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 color;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float alpha = vAlpha * (1.0 - d * 2.0);
      gl_FragColor = vec4(color, alpha);
    }
  `,
  transparent: true,
  depthWrite: false,
});
scene.add(new THREE.Points(starsGeo, starsMat));

// ============================================================
// GROUND
// ============================================================
const groundGeo = new THREE.PlaneGeometry(300, 300, 80, 80);
const groundMat = new THREE.ShaderMaterial({
  uniforms: {
    color1: { value: new THREE.Color(0x1a1a2e) },
    color2: { value: new THREE.Color(0x16213e) },
    playerPos: { value: new THREE.Vector2(0, 0) },
  },
  vertexShader: `
    varying vec2 vUv;
    varying vec3 vPos;
    void main() {
      vUv = uv;
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 color1;
    uniform vec3 color2;
    uniform vec2 playerPos;
    varying vec2 vUv;
    varying vec3 vPos;
    void main() {
      // Grid pattern
      vec2 grid = abs(fract(vPos.xz * 0.1) - 0.5);
      float line = min(grid.x, grid.y);
      float gridAlpha = 1.0 - smoothstep(0.0, 0.05, line);

      // Distance fade for grid
      float dist = length(vPos.xz - playerPos);
      float fade = 1.0 - smoothstep(20.0, 60.0, dist);

      vec3 base = mix(color1, color2, vUv.y);
      vec3 gridColor = mix(base, vec3(0.2, 0.2, 0.4), gridAlpha * 0.3 * fade);

      gl_FragColor = vec4(gridColor, 1.0);
    }
  `,
});
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// ============================================================
// PATHS between landmarks (glowing trails)
// ============================================================
function createPath(from, to) {
  const start = new THREE.Vector3(from.x, 0.05, from.z);
  const end = new THREE.Vector3(to.x, 0.05, to.z);
  const mid = new THREE.Vector3(
    (from.x + to.x) / 2 + (Math.random() - 0.5) * 8,
    0.05,
    (from.z + to.z) / 2 + (Math.random() - 0.5) * 8
  );
  const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
  const points = curve.getPoints(40);
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const mat = new THREE.LineBasicMaterial({
    color: 0x6c5ce7,
    transparent: true,
    opacity: 0.25,
  });
  scene.add(new THREE.Line(geo, mat));
}

// Connect landmarks in a network
const lm = landmarks;
createPath(lm[0].position, lm[1].position);
createPath(lm[0].position, lm[2].position);
createPath(lm[0].position, lm[3].position);
createPath(lm[0].position, lm[4].position);
createPath(lm[1].position, lm[4].position);
createPath(lm[2].position, lm[3].position);
createPath(lm[3].position, lm[4].position);

// ============================================================
// LIGHTING
// ============================================================
const ambient = new THREE.AmbientLight(0x6c5ce7, 0.3);
scene.add(ambient);

const moonLight = new THREE.DirectionalLight(0xa29bfe, 0.5);
moonLight.position.set(50, 80, -30);
moonLight.castShadow = true;
moonLight.shadow.mapSize.set(2048, 2048);
moonLight.shadow.camera.far = 200;
moonLight.shadow.camera.left = -80;
moonLight.shadow.camera.right = 80;
moonLight.shadow.camera.top = 80;
moonLight.shadow.camera.bottom = -80;
scene.add(moonLight);

// Point lights at each landmark
const landmarkLights = [];
landmarks.forEach(lm => {
  const light = new THREE.PointLight(
    new THREE.Color(lm.glowColor).getHex(),
    2,
    30
  );
  light.position.set(lm.position.x, 8, lm.position.z);
  scene.add(light);
  landmarkLights.push(light);
});

// ============================================================
// BUILD LANDMARK STRUCTURES
// ============================================================
landmarks.forEach(landmark => {
  const group = new THREE.Group();
  group.position.set(landmark.position.x, 0, landmark.position.z);

  landmark.buildings.forEach(b => {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mat = new THREE.MeshStandardMaterial({
      color: b.color,
      emissive: b.emissive || 0x000000,
      emissiveIntensity: b.emissive ? 0.4 : 0,
      roughness: 0.7,
      metalness: 0.1,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.ox, b.oy, b.oz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  });

  // Floating name label (billboard sprite)
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'transparent';
  ctx.fillRect(0, 0, 512, 64);
  ctx.font = 'bold 28px Courier New';
  ctx.fillStyle = landmark.glowColor;
  ctx.textAlign = 'center';
  ctx.shadowColor = landmark.glowColor;
  ctx.shadowBlur = 15;
  ctx.fillText(landmark.name, 256, 40);

  const texture = new THREE.CanvasTexture(canvas);
  const spriteMat = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.scale.set(16, 2, 1);
  // Find the tallest building to place label above
  const maxH = Math.max(...landmark.buildings.map(b => b.oy + b.h / 2));
  sprite.position.set(0, maxH + 2, 0);
  group.add(sprite);

  // Ground glow ring
  const ringGeo = new THREE.RingGeometry(8, 9, 32);
  const ringMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(landmark.glowColor),
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  group.add(ring);

  scene.add(group);
});

// ============================================================
// TREES (decorative pixel trees scattered around)
// ============================================================
function createTree(x, z) {
  const group = new THREE.Group();
  // Trunk
  const trunkGeo = new THREE.BoxGeometry(0.4, 2, 0.4);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5d4e37, roughness: 0.9 });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = 1;
  trunk.castShadow = true;
  group.add(trunk);
  // Foliage layers
  const colors = [0x2d5016, 0x3a6b1e, 0x4a8525];
  for (let i = 0; i < 3; i++) {
    const size = 2.2 - i * 0.5;
    const leafGeo = new THREE.BoxGeometry(size, 1, size);
    const leafMat = new THREE.MeshStandardMaterial({
      color: colors[i],
      roughness: 0.8,
      emissive: colors[i],
      emissiveIntensity: 0.05,
    });
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.y = 2.2 + i * 0.8;
    leaf.castShadow = true;
    group.add(leaf);
  }
  group.position.set(x, 0, z);
  scene.add(group);
}

// Scatter trees, avoiding landmark areas
const treePositions = [];
for (let i = 0; i < 60; i++) {
  const tx = (Math.random() - 0.5) * 160;
  const tz = (Math.random() - 0.5) * 160;
  // Check distance from landmarks
  const tooClose = landmarks.some(lm => {
    const dx = tx - lm.position.x;
    const dz = tz - lm.position.z;
    return Math.sqrt(dx * dx + dz * dz) < 15;
  });
  if (!tooClose) {
    createTree(tx, tz);
    treePositions.push({ x: tx, z: tz });
  }
}

// ============================================================
// FLOATING PARTICLES (ambient)
// ============================================================
const particleCount = 200;
const particleGeo = new THREE.BufferGeometry();
const particlePositions = new Float32Array(particleCount * 3);
const particleVelocities = [];
for (let i = 0; i < particleCount; i++) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 120;
  particlePositions[i * 3 + 1] = Math.random() * 15 + 1;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 120;
  particleVelocities.push({
    x: (Math.random() - 0.5) * 0.02,
    y: (Math.random() - 0.5) * 0.01,
    z: (Math.random() - 0.5) * 0.02,
  });
}
particleGeo.setAttribute('position', new THREE.Float32BufferAttribute(particlePositions, 3));
const particleMat = new THREE.PointsMaterial({
  color: 0xa29bfe,
  size: 0.15,
  transparent: true,
  opacity: 0.6,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
});
const particles = new THREE.Points(particleGeo, particleMat);
scene.add(particles);

// ============================================================
// STICKMAN CHARACTER
// ============================================================
const player = new THREE.Group();

// Body
const bodyGeo = new THREE.BoxGeometry(0.5, 1.2, 0.3);
const bodyMat = new THREE.MeshStandardMaterial({
  color: 0xa29bfe,
  emissive: 0x6c5ce7,
  emissiveIntensity: 0.3,
  roughness: 0.5,
});
const body = new THREE.Mesh(bodyGeo, bodyMat);
body.position.y = 1.6;
player.add(body);

// Head
const headGeo = new THREE.BoxGeometry(0.6, 0.6, 0.5);
const headMat = new THREE.MeshStandardMaterial({
  color: 0xfab1a0,
  roughness: 0.6,
});
const head = new THREE.Mesh(headGeo, headMat);
head.position.y = 2.5;
player.add(head);

// Eyes
const eyeGeo = new THREE.BoxGeometry(0.1, 0.1, 0.1);
const eyeMat = new THREE.MeshBasicMaterial({ color: 0x2d3436 });
const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
leftEye.position.set(-0.15, 2.55, 0.25);
player.add(leftEye);
const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
rightEye.position.set(0.15, 2.55, 0.25);
player.add(rightEye);

// Arms
const armGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);
const armMat = new THREE.MeshStandardMaterial({ color: 0x6c5ce7, roughness: 0.6 });
const leftArm = new THREE.Mesh(armGeo, armMat);
leftArm.position.set(-0.45, 1.6, 0);
player.add(leftArm);
const rightArm = new THREE.Mesh(armGeo, armMat);
rightArm.position.set(0.45, 1.6, 0);
player.add(rightArm);

// Legs
const legGeo = new THREE.BoxGeometry(0.2, 0.8, 0.2);
const legMat = new THREE.MeshStandardMaterial({ color: 0x2d3436, roughness: 0.7 });
const leftLeg = new THREE.Mesh(legGeo, legMat);
leftLeg.position.set(-0.15, 0.6, 0);
player.add(leftLeg);
const rightLeg = new THREE.Mesh(legGeo, legMat);
rightLeg.position.set(0.15, 0.6, 0);
player.add(rightLeg);

// Player glow
const playerLight = new THREE.PointLight(0xa29bfe, 1, 8);
playerLight.position.y = 2;
player.add(playerLight);

player.position.set(0, 0, 15);
scene.add(player);

// ============================================================
// CAMERA
// ============================================================
const cameraOffset = new THREE.Vector3(0, 18, 20);
camera.position.copy(player.position).add(cameraOffset);
camera.lookAt(player.position.x, 1, player.position.z);

// ============================================================
// CONTROLS
// ============================================================
const keys = {};
const SPEED = 0.18;
let playerAngle = 0;
let panelOpen = false;
let currentLandmark = null;

window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Space') {
    e.preventDefault();
    handleInteract();
  }
  if (e.code === 'Escape' && panelOpen) {
    closePanel();
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

function handleInteract() {
  if (panelOpen) {
    closePanel();
    return;
  }
  if (currentLandmark) {
    openPanel(currentLandmark);
  }
}

function openPanel(landmark) {
  panelOpen = true;
  const panel = document.getElementById('info-panel');
  document.querySelector('.panel-tag').textContent = landmark.tag;
  document.getElementById('panel-title').textContent = landmark.title;
  document.getElementById('panel-content').innerHTML = landmark.content;
  panel.classList.add('visible');
  document.getElementById('interact-prompt').classList.remove('visible');
}

function closePanel() {
  panelOpen = false;
  document.getElementById('info-panel').classList.remove('visible');
}

// ============================================================
// MINIMAP
// ============================================================
const minimapCanvas = document.getElementById('minimap-render');
const mctx = minimapCanvas.getContext('2d');

function drawMinimap() {
  const w = 150, h = 150;
  mctx.clearRect(0, 0, w, h);

  // Background
  mctx.fillStyle = 'rgba(15, 12, 41, 0.9)';
  mctx.fillRect(0, 0, w, h);

  const scale = 0.8;
  const cx = w / 2;
  const cy = h / 2;

  // Draw paths
  mctx.strokeStyle = 'rgba(108, 92, 231, 0.3)';
  mctx.lineWidth = 1;
  const connections = [[0,1],[0,2],[0,3],[0,4],[1,4],[2,3],[3,4]];
  connections.forEach(([a, b]) => {
    const la = landmarks[a], lb = landmarks[b];
    mctx.beginPath();
    mctx.moveTo(cx + (la.position.x - player.position.x) * scale, cy + (la.position.z - player.position.z) * scale);
    mctx.lineTo(cx + (lb.position.x - player.position.x) * scale, cy + (lb.position.z - player.position.z) * scale);
    mctx.stroke();
  });

  // Draw landmarks
  landmarks.forEach(lm => {
    const mx = cx + (lm.position.x - player.position.x) * scale;
    const my = cy + (lm.position.z - player.position.z) * scale;
    if (mx < -5 || mx > w + 5 || my < -5 || my > h + 5) return;

    mctx.fillStyle = lm.glowColor;
    mctx.shadowColor = lm.glowColor;
    mctx.shadowBlur = 6;
    mctx.beginPath();
    mctx.arc(mx, my, 4, 0, Math.PI * 2);
    mctx.fill();
    mctx.shadowBlur = 0;

    // Label
    mctx.fillStyle = 'rgba(255,255,255,0.6)';
    mctx.font = '7px Courier New';
    mctx.textAlign = 'center';
    mctx.fillText(lm.name, mx, my + 10);
  });

  // Player dot
  mctx.fillStyle = '#fff';
  mctx.shadowColor = '#a29bfe';
  mctx.shadowBlur = 8;
  mctx.beginPath();
  mctx.arc(cx, cy, 3, 0, Math.PI * 2);
  mctx.fill();
  mctx.shadowBlur = 0;

  // Direction indicator
  mctx.strokeStyle = '#ffeaa7';
  mctx.lineWidth = 1.5;
  mctx.beginPath();
  mctx.moveTo(cx, cy);
  mctx.lineTo(cx + Math.sin(playerAngle) * 8, cy - Math.cos(playerAngle) * 8);
  mctx.stroke();
}

// ============================================================
// ANIMATION LOOP
// ============================================================
const clock = new THREE.Clock();
let walkCycle = 0;
let controlsHintTimer = 0;

// Loading simulation
let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.random() * 15 + 5;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    setTimeout(() => {
      document.getElementById('loading').classList.add('fade-out');
    }, 300);
  }
  document.getElementById('load-progress').style.width = loadProgress + '%';
}, 150);

function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  // Update star twinkle
  starsMat.uniforms.time.value = elapsed;

  // Movement
  let moving = false;
  const moveDir = new THREE.Vector3();

  if (!panelOpen) {
    if (keys['ArrowUp'] || keys['KeyW']) { moveDir.z -= 1; moving = true; }
    if (keys['ArrowDown'] || keys['KeyS']) { moveDir.z += 1; moving = true; }
    if (keys['ArrowLeft'] || keys['KeyA']) { moveDir.x -= 1; moving = true; }
    if (keys['ArrowRight'] || keys['KeyD']) { moveDir.x += 1; moving = true; }
  }

  if (moving) {
    moveDir.normalize().multiplyScalar(SPEED);
    player.position.add(moveDir);
    playerAngle = Math.atan2(moveDir.x, -moveDir.z);
    player.rotation.y = playerAngle;

    // Walk animation
    walkCycle += delta * 10;
    leftArm.rotation.x = Math.sin(walkCycle) * 0.5;
    rightArm.rotation.x = -Math.sin(walkCycle) * 0.5;
    leftLeg.rotation.x = -Math.sin(walkCycle) * 0.5;
    rightLeg.rotation.x = Math.sin(walkCycle) * 0.5;
    // Slight bounce
    player.position.y = Math.abs(Math.sin(walkCycle)) * 0.15;

    // Fade controls hint
    controlsHintTimer += delta;
    if (controlsHintTimer > 3) {
      document.getElementById('controls-hint').style.opacity = '0';
    }
  } else {
    // Idle animation
    leftArm.rotation.x *= 0.9;
    rightArm.rotation.x *= 0.9;
    leftLeg.rotation.x *= 0.9;
    rightLeg.rotation.x *= 0.9;
    player.position.y *= 0.9;
    // Gentle head bob
    head.position.y = 2.5 + Math.sin(elapsed * 1.5) * 0.03;
  }

  // Update ground shader
  groundMat.uniforms.playerPos.value.set(player.position.x, player.position.z);

  // Smooth camera follow
  const targetCamPos = player.position.clone().add(cameraOffset);
  camera.position.lerp(targetCamPos, 0.05);
  const lookTarget = new THREE.Vector3(player.position.x, 1, player.position.z);
  camera.lookAt(lookTarget);

  // Check landmark proximity
  let nearestLandmark = null;
  let nearestDist = Infinity;
  landmarks.forEach(lm => {
    const dx = player.position.x - lm.position.x;
    const dz = player.position.z - lm.position.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearestLandmark = lm;
    }
  });

  // Update location indicator
  if (nearestDist < 25) {
    document.getElementById('loc-name').textContent = nearestLandmark.name;
    document.getElementById('loc-coords').textContent = `${Math.round(nearestDist)}m away`;
  } else {
    document.getElementById('loc-name').textContent = 'EXPLORING';
    document.getElementById('loc-coords').textContent = 'find a landmark...';
  }

  // Interact prompt
  const interactPrompt = document.getElementById('interact-prompt');
  if (nearestDist < INTERACT_DISTANCE && !panelOpen) {
    currentLandmark = nearestLandmark;
    interactPrompt.classList.add('visible');
  } else if (!panelOpen) {
    currentLandmark = null;
    interactPrompt.classList.remove('visible');
  }

  // Pulse landmark lights
  landmarkLights.forEach((light, i) => {
    light.intensity = 2 + Math.sin(elapsed * 1.5 + i * 1.2) * 0.5;
  });

  // Animate particles
  const posArr = particles.geometry.attributes.position.array;
  for (let i = 0; i < particleCount; i++) {
    posArr[i * 3] += particleVelocities[i].x;
    posArr[i * 3 + 1] += particleVelocities[i].y;
    posArr[i * 3 + 2] += particleVelocities[i].z;
    // Wrap around
    if (posArr[i * 3 + 1] > 16) posArr[i * 3 + 1] = 1;
    if (posArr[i * 3 + 1] < 1) posArr[i * 3 + 1] = 16;
  }
  particles.geometry.attributes.position.needsUpdate = true;

  // Player glow pulse
  playerLight.intensity = 1 + Math.sin(elapsed * 2) * 0.3;

  // Minimap
  drawMinimap();

  renderer.render(scene, camera);
}

animate();

// Handle resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
