import * as THREE from 'three';
import gsap from 'gsap';
import { menuCategories, reviews, timeSlots, cafeInfo } from './menuData.js';
import './style.css';

/* =============================================
   GLOBALS
   ============================================= */
let scene, camera, renderer;
let leftDoorPivot, rightDoorPivot;
let animationDone = false;
let particles = [];

/* =============================================
   LOADING MANAGER
   ============================================= */
const loadingScreen = document.getElementById('loading-screen');
const loaderBar = document.getElementById('loader-bar');

function updateLoader(progress) {
  loaderBar.style.width = progress + '%';
}

/* =============================================
   THREE.JS SCENE SETUP
   ============================================= */
function initScene() {
  const container = document.getElementById('canvas-container');

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a1e3d);
  scene.fog = new THREE.FogExp2(0x0a1e3d, 0.015);

  // Camera
  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.set(0, 2.5, 8);
  camera.lookAt(0, 2, 0);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  updateLoader(20);
}

/* =============================================
   MATERIALS
   ============================================= */
const doorBlueMat = new THREE.MeshStandardMaterial({
  color: 0x1a4b8c,
  roughness: 0.35,
  metalness: 0.1,
});

const doorFrameMat = new THREE.MeshStandardMaterial({
  color: 0x0e3366,
  roughness: 0.4,
  metalness: 0.05,
});

const doorPanelMat = new THREE.MeshStandardMaterial({
  color: 0x1d5599,
  roughness: 0.3,
  metalness: 0.15,
});

const goldMat = new THREE.MeshStandardMaterial({
  color: 0xc5a880,
  roughness: 0.2,
  metalness: 0.8,
  emissive: 0x3a2a10,
  emissiveIntensity: 0.3,
});

const wallMat = new THREE.MeshStandardMaterial({
  color: 0x1a2640,
  roughness: 0.85,
  metalness: 0.0,
});

const floorMat = new THREE.MeshStandardMaterial({
  color: 0x2a1a0e,
  roughness: 0.7,
  metalness: 0.05,
});

const ceilingMat = new THREE.MeshStandardMaterial({
  color: 0x0f1e35,
  roughness: 0.9,
  metalness: 0.0,
});

const tableMat = new THREE.MeshStandardMaterial({
  color: 0x3d2817,
  roughness: 0.5,
  metalness: 0.05,
});

const counterMat = new THREE.MeshStandardMaterial({
  color: 0x1a1a2e,
  roughness: 0.3,
  metalness: 0.2,
});

const warmLightMat = new THREE.MeshStandardMaterial({
  color: 0xffeedd,
  emissive: 0xffcc88,
  emissiveIntensity: 2,
  roughness: 0.1,
});

const chalkboardMat = new THREE.MeshStandardMaterial({
  color: 0x1a2a1a,
  roughness: 0.95,
  metalness: 0.0,
});

/* =============================================
   CREATE DOORS
   ============================================= */
function createDoors() {
  const doorWidth = 2.2;
  const doorHeight = 5;
  const doorDepth = 0.18;

  // --- LEFT DOOR ---
  leftDoorPivot = new THREE.Group();
  leftDoorPivot.position.set(-doorWidth / 2, 0, 0);

  const leftDoorGroup = new THREE.Group();
  leftDoorGroup.position.set(doorWidth / 2, 0, 0);

  // Main door body
  const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(doorWidth, doorHeight, doorDepth), doorBlueMat);
  leftDoor.position.set(0, doorHeight / 2, 0);
  leftDoor.castShadow = true;
  leftDoor.receiveShadow = true;
  leftDoorGroup.add(leftDoor);

  // Door panels (decorative)
  const panelGeo = new THREE.BoxGeometry(doorWidth * 0.7, doorHeight * 0.3, 0.03);
  for (let i = 0; i < 3; i++) {
    const panel = new THREE.Mesh(panelGeo, doorPanelMat);
    panel.position.set(0, 1.0 + i * 1.5, doorDepth / 2 + 0.015);
    leftDoorGroup.add(panel);

    const panelBack = new THREE.Mesh(panelGeo, doorPanelMat);
    panelBack.position.set(0, 1.0 + i * 1.5, -doorDepth / 2 - 0.015);
    leftDoorGroup.add(panelBack);
  }

  // Gold handle (left door - right side)
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 16), goldMat);
  handleBar.position.set(doorWidth * 0.35, doorHeight * 0.46, doorDepth / 2 + 0.08);
  handleBar.rotation.x = Math.PI / 2;
  leftDoorGroup.add(handleBar);

  const handleMount1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 16), goldMat);
  handleMount1.position.set(doorWidth * 0.35, doorHeight * 0.46, doorDepth / 2 + 0.04);
  handleMount1.rotation.x = Math.PI / 2;
  leftDoorGroup.add(handleMount1);

  // Gold trim line at top
  const trimGeo = new THREE.BoxGeometry(doorWidth + 0.05, 0.06, doorDepth + 0.04);
  const topTrim = new THREE.Mesh(trimGeo, goldMat);
  topTrim.position.set(0, doorHeight, 0);
  leftDoorGroup.add(topTrim);

  leftDoorPivot.add(leftDoorGroup);
  scene.add(leftDoorPivot);

  // --- RIGHT DOOR ---
  rightDoorPivot = new THREE.Group();
  rightDoorPivot.position.set(doorWidth / 2, 0, 0);

  const rightDoorGroup = new THREE.Group();
  rightDoorGroup.position.set(-doorWidth / 2, 0, 0);

  const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(doorWidth, doorHeight, doorDepth), doorBlueMat);
  rightDoor.position.set(0, doorHeight / 2, 0);
  rightDoor.castShadow = true;
  rightDoor.receiveShadow = true;
  rightDoorGroup.add(rightDoor);

  for (let i = 0; i < 3; i++) {
    const panel = new THREE.Mesh(panelGeo, doorPanelMat);
    panel.position.set(0, 1.0 + i * 1.5, doorDepth / 2 + 0.015);
    rightDoorGroup.add(panel);

    const panelBack = new THREE.Mesh(panelGeo, doorPanelMat);
    panelBack.position.set(0, 1.0 + i * 1.5, -doorDepth / 2 - 0.015);
    rightDoorGroup.add(panelBack);
  }

  // Gold handle (right door - left side)
  const handleBar2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 16), goldMat);
  handleBar2.position.set(-doorWidth * 0.35, doorHeight * 0.46, doorDepth / 2 + 0.08);
  handleBar2.rotation.x = Math.PI / 2;
  rightDoorGroup.add(handleBar2);

  const handleMount2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.08, 16), goldMat);
  handleMount2.position.set(-doorWidth * 0.35, doorHeight * 0.46, doorDepth / 2 + 0.04);
  handleMount2.rotation.x = Math.PI / 2;
  rightDoorGroup.add(handleMount2);

  const topTrim2 = new THREE.Mesh(trimGeo, goldMat);
  topTrim2.position.set(0, doorHeight, 0);
  rightDoorGroup.add(topTrim2);

  rightDoorPivot.add(rightDoorGroup);
  scene.add(rightDoorPivot);

  // --- DOOR FRAME ---
  const frameThickness = 0.25;
  const totalWidth = doorWidth * 2 + frameThickness * 2;

  // Top frame
  const topFrame = new THREE.Mesh(
    new THREE.BoxGeometry(totalWidth + 0.3, frameThickness, doorDepth + 0.15),
    doorFrameMat
  );
  topFrame.position.set(0, doorHeight + frameThickness / 2, 0);
  topFrame.castShadow = true;
  scene.add(topFrame);

  // Gold arch decoration on top
  const archTrim = new THREE.Mesh(
    new THREE.BoxGeometry(totalWidth + 0.5, 0.08, doorDepth + 0.2),
    goldMat
  );
  archTrim.position.set(0, doorHeight + frameThickness + 0.04, 0);
  scene.add(archTrim);

  // Left frame pillar
  const pillar = new THREE.Mesh(
    new THREE.BoxGeometry(frameThickness, doorHeight + frameThickness, doorDepth + 0.15),
    doorFrameMat
  );
  pillar.position.set(-doorWidth - frameThickness / 2, (doorHeight + frameThickness) / 2, 0);
  pillar.castShadow = true;
  scene.add(pillar);

  // Right frame pillar
  const pillar2 = pillar.clone();
  pillar2.position.set(doorWidth + frameThickness / 2, (doorHeight + frameThickness) / 2, 0);
  scene.add(pillar2);

  // Wall around the door
  const wallWidth = 8;
  const wallLeft = new THREE.Mesh(
    new THREE.BoxGeometry(wallWidth, doorHeight + 2, 0.3),
    wallMat
  );
  wallLeft.position.set(-doorWidth - frameThickness - wallWidth / 2 + 0.05, (doorHeight + 2) / 2, 0);
  wallLeft.receiveShadow = true;
  scene.add(wallLeft);

  const wallRight = wallLeft.clone();
  wallRight.position.set(doorWidth + frameThickness + wallWidth / 2 - 0.05, (doorHeight + 2) / 2, 0);
  scene.add(wallRight);

  // Top wall above door
  const wallTop = new THREE.Mesh(
    new THREE.BoxGeometry(totalWidth + wallWidth * 2, 3, 0.3),
    wallMat
  );
  wallTop.position.set(0, doorHeight + frameThickness + 1.5, 0);
  scene.add(wallTop);

  updateLoader(50);
}

/* =============================================
   CREATE CAFE INTERIOR
   ============================================= */
function createCafeInterior() {
  const roomWidth = 20;
  const roomDepth = 18;
  const roomHeight = 6;

  // Floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomDepth),
    floorMat
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -roomDepth / 2 + 2);
  floor.receiveShadow = true;
  scene.add(floor);

  // Ceiling
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomDepth),
    ceilingMat
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, roomHeight, -roomDepth / 2 + 2);
  scene.add(ceiling);

  // Back wall
  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(roomWidth, roomHeight),
    wallMat
  );
  backWall.position.set(0, roomHeight / 2, -roomDepth + 2);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Side walls
  const sideWallGeo = new THREE.PlaneGeometry(roomDepth, roomHeight);

  const leftWall = new THREE.Mesh(sideWallGeo, wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-roomWidth / 2, roomHeight / 2, -roomDepth / 2 + 2);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(sideWallGeo, wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(roomWidth / 2, roomHeight / 2, -roomDepth / 2 + 2);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // --- COUNTER / BAR ---
  const counter = new THREE.Mesh(
    new THREE.BoxGeometry(6, 1.2, 1.5),
    counterMat
  );
  counter.position.set(0, 0.6, -roomDepth + 4);
  counter.castShadow = true;
  counter.receiveShadow = true;
  scene.add(counter);

  // Counter top (marble effect)
  const counterTop = new THREE.Mesh(
    new THREE.BoxGeometry(6.2, 0.08, 1.7),
    new THREE.MeshStandardMaterial({ color: 0xd4cec5, roughness: 0.2, metalness: 0.3 })
  );
  counterTop.position.set(0, 1.22, -roomDepth + 4);
  scene.add(counterTop);

  // Gold strip on counter front
  const counterStrip = new THREE.Mesh(
    new THREE.BoxGeometry(6, 0.04, 0.04),
    goldMat
  );
  counterStrip.position.set(0, 1.0, -roomDepth + 4 + 0.75);
  scene.add(counterStrip);

  // --- CHALKBOARD on back wall ---
  const chalkboard = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.5, 0.08),
    chalkboardMat
  );
  chalkboard.position.set(0, 3.5, -roomDepth + 2.05);
  scene.add(chalkboard);

  // Chalkboard frame
  const cbFrameMat = new THREE.MeshStandardMaterial({ color: 0x3d2817, roughness: 0.6 });
  const cbFrameTop = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.1, 0.15), cbFrameMat);
  cbFrameTop.position.set(0, 4.8, -roomDepth + 2.05);
  scene.add(cbFrameTop);
  const cbFrameBot = cbFrameTop.clone();
  cbFrameBot.position.y = 2.2;
  scene.add(cbFrameBot);
  const cbFrameL = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.7, 0.15), cbFrameMat);
  cbFrameL.position.set(-2.1, 3.5, -roomDepth + 2.05);
  scene.add(cbFrameL);
  const cbFrameR = cbFrameL.clone();
  cbFrameR.position.x = 2.1;
  scene.add(cbFrameR);

  // "MENU" text on chalkboard using simple geometry
  const menuSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.04, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xffeedd, emissive: 0xffeedd, emissiveIntensity: 0.5 })
  );
  menuSign.position.set(0, 4.2, -roomDepth + 2.1);
  scene.add(menuSign);

  // --- TABLES ---
  function createTable(x, z) {
    const group = new THREE.Group();

    // Table top
    const top = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 0.06, 24),
      tableMat
    );
    top.position.y = 0.85;
    top.castShadow = true;
    top.receiveShadow = true;
    group.add(top);

    // Table leg
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.3, metalness: 0.6 })
    );
    leg.position.y = 0.425;
    leg.castShadow = true;
    group.add(leg);

    // Base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.3, 0.04, 16),
      new THREE.MeshStandardMaterial({ color: 0x1a1a2e, roughness: 0.3, metalness: 0.6 })
    );
    base.position.y = 0.02;
    group.add(base);

    // Chairs
    for (let i = 0; i < 2; i++) {
      const angle = (i / 2) * Math.PI * 2;
      const chairGroup = new THREE.Group();

      // Seat
      const seat = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.04, 0.4),
        new THREE.MeshStandardMaterial({ color: 0x2a4a6a, roughness: 0.6 })
      );
      seat.position.y = 0.5;
      chairGroup.add(seat);

      // Back
      const back = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.5, 0.04),
        new THREE.MeshStandardMaterial({ color: 0x2a4a6a, roughness: 0.6 })
      );
      back.position.set(0, 0.75, -0.18);
      chairGroup.add(back);

      // Chair legs
      for (let lx = -1; lx <= 1; lx += 2) {
        for (let lz = -1; lz <= 1; lz += 2) {
          const cleg = new THREE.Mesh(
            new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8),
            new THREE.MeshStandardMaterial({ color: 0x1a1a2e, metalness: 0.5 })
          );
          cleg.position.set(lx * 0.16, 0.25, lz * 0.16);
          chairGroup.add(cleg);
        }
      }

      chairGroup.position.set(
        Math.sin(angle) * 1.0,
        0,
        Math.cos(angle) * 1.0
      );
      chairGroup.lookAt(new THREE.Vector3(0, 0.5, 0).add(group.position));
      group.add(chairGroup);
    }

    group.position.set(x, 0, z);
    return group;
  }

  // Place tables
  const tablePositions = [
    [-3.5, -4], [3.5, -4],
    [-3.5, -8], [3.5, -8],
    [-1, -6], [1, -10],
    [-5, -10], [5, -10],
  ];

  tablePositions.forEach(([x, z]) => {
    scene.add(createTable(x, z));
  });

  // --- PENDANT LIGHTS ---
  function createPendant(x, z) {
    const group = new THREE.Group();

    // Wire
    const wire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 2.5, 6),
      new THREE.MeshStandardMaterial({ color: 0x333333 })
    );
    wire.position.y = roomHeight - 1.25;
    group.add(wire);

    // Shade
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(0.35, 0.4, 16, 1, true),
      new THREE.MeshStandardMaterial({
        color: 0xc5a880,
        roughness: 0.4,
        metalness: 0.5,
        side: THREE.DoubleSide,
      })
    );
    shade.position.y = roomHeight - 2.5;
    shade.rotation.x = Math.PI;
    group.add(shade);

    // Bulb glow
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 12, 12),
      warmLightMat
    );
    bulb.position.y = roomHeight - 2.6;
    group.add(bulb);

    // Point light
    const light = new THREE.PointLight(0xffcc88, 1.5, 8, 1.5);
    light.position.y = roomHeight - 2.7;
    light.castShadow = true;
    light.shadow.mapSize.set(512, 512);
    group.add(light);

    group.position.set(x, 0, z);
    return group;
  }

  const pendantPositions = [
    [-3, -4], [3, -4],
    [0, -7],
    [-3, -10], [3, -10],
    [0, -13],
  ];

  pendantPositions.forEach(([x, z]) => {
    scene.add(createPendant(x, z));
  });

  // --- DECORATIVE SHELVES on side walls ---
  function createShelf(x, y, z, rotY) {
    const shelf = new THREE.Mesh(
      new THREE.BoxGeometry(2, 0.06, 0.4),
      tableMat
    );
    shelf.position.set(x, y, z);
    shelf.rotation.y = rotY;
    shelf.castShadow = true;
    scene.add(shelf);

    // Items on shelf (bottles/vases)
    for (let i = 0; i < 3; i++) {
      const bottle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04 + Math.random() * 0.04, 0.06, 0.3 + Math.random() * 0.2, 8),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0.55 + Math.random() * 0.15, 0.4, 0.3),
          roughness: 0.3,
          metalness: 0.1,
        })
      );
      const offset = (i - 1) * 0.5;
      bottle.position.set(
        x + Math.cos(rotY) * offset,
        y + 0.2,
        z + Math.sin(rotY) * offset
      );
      bottle.rotation.y = rotY;
      scene.add(bottle);
    }
  }

  createShelf(-9.85, 2.5, -6, Math.PI / 2);
  createShelf(-9.85, 3.5, -10, Math.PI / 2);
  createShelf(9.85, 2.5, -6, -Math.PI / 2);
  createShelf(9.85, 3.5, -10, -Math.PI / 2);

  updateLoader(75);
}

/* =============================================
   LIGHTING
   ============================================= */
function createLighting() {
  // Ambient
  const ambient = new THREE.AmbientLight(0x1a2a4a, 0.6);
  scene.add(ambient);

  // Main directional (simulating window light from left)
  const dirLight = new THREE.DirectionalLight(0xffeedd, 0.8);
  dirLight.position.set(-8, 8, 5);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.set(2048, 2048);
  dirLight.shadow.camera.near = 0.5;
  dirLight.shadow.camera.far = 30;
  dirLight.shadow.camera.left = -15;
  dirLight.shadow.camera.right = 15;
  dirLight.shadow.camera.top = 10;
  dirLight.shadow.camera.bottom = -2;
  scene.add(dirLight);

  // Welcome spotlight behind doors (illuminates entryway)
  const spotLight = new THREE.SpotLight(0x88aaff, 3, 15, Math.PI / 4, 0.5, 1);
  spotLight.position.set(0, 5, -2);
  spotLight.target.position.set(0, 0, -5);
  scene.add(spotLight);
  scene.add(spotLight.target);

  // Warm rim light from back
  const backLight = new THREE.PointLight(0xffaa55, 1.0, 25);
  backLight.position.set(0, 4, -14);
  scene.add(backLight);

  // Subtle blue accent from entrance
  const blueAccent = new THREE.PointLight(0x3b82f6, 0.5, 12);
  blueAccent.position.set(0, 4, 3);
  scene.add(blueAccent);

  updateLoader(85);
}

/* =============================================
   DOOR OPENING ANIMATION
   ============================================= */
function animateDoorOpening() {
  const tl = gsap.timeline({
    onComplete: () => {
      animationDone = true;
      showUI();
    }
  });

  // Phase 1: Slight pause with subtle camera breath
  tl.to(camera.position, {
    z: 7.5,
    duration: 1,
    ease: 'power1.inOut',
  });

  // Phase 2: Doors swing open
  tl.to(leftDoorPivot.rotation, {
    y: Math.PI / 2.2,
    duration: 2.5,
    ease: 'power3.inOut',
  }, '+=0.3');

  tl.to(rightDoorPivot.rotation, {
    y: -Math.PI / 2.2,
    duration: 2.5,
    ease: 'power3.inOut',
  }, '<');

  // Phase 3: Camera glides through the doorway
  tl.to(camera.position, {
    x: 0,
    y: 3.0,
    z: -2,
    duration: 3,
    ease: 'power2.inOut',
  }, '-=1.5');

  tl.to(camera.rotation, {
    x: -0.15,
    duration: 3,
    ease: 'power2.inOut',
  }, '<');

  // Phase 4: Camera settles looking into the room
  tl.to(camera.position, {
    x: 1.5,
    y: 3.5,
    z: -5,
    duration: 2.5,
    ease: 'power2.out',
  });

  tl.to(camera.rotation, {
    x: -0.1,
    y: 0.1,
    duration: 2.5,
    ease: 'power2.out',
  }, '<');
}

/* =============================================
   SHOW UI OVERLAY
   ============================================= */
function showUI() {
  const overlay = document.getElementById('ui-overlay');
  overlay.classList.remove('hidden');

  gsap.from('#navbar', {
    y: -80,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2,
  });

  gsap.from('.hero-content > *', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: 'power3.out',
    delay: 0.5,
  });
}

/* =============================================
   AMBIENT CAMERA MOVEMENT
   ============================================= */
let mouseX = 0;
let mouseY = 0;

function onMouseMove(e) {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
}

/* =============================================
   FLOATING PARTICLES
   ============================================= */
function createParticles() {
  const count = 50;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = Math.random() * 5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 16 - 5;
    sizes[i] = Math.random() * 0.04 + 0.01;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const particleMat = new THREE.PointsMaterial({
    color: 0xc5a880,
    size: 0.04,
    transparent: true,
    opacity: 0.4,
    sizeAttenuation: true,
  });

  const particleSystem = new THREE.Points(geo, particleMat);
  scene.add(particleSystem);
  particles.push({ system: particleSystem, positions, count });
}

function animateParticles() {
  particles.forEach(p => {
    const pos = p.positions;
    for (let i = 0; i < p.count; i++) {
      pos[i * 3 + 1] += 0.003;
      if (pos[i * 3 + 1] > 6) {
        pos[i * 3 + 1] = 0;
      }
    }
    p.system.geometry.attributes.position.needsUpdate = true;
  });
}

/* =============================================
   RENDER LOOP
   ============================================= */
function animate() {
  requestAnimationFrame(animate);

  // Ambient camera sway when animation is done
  if (animationDone) {
    const time = Date.now() * 0.0003;
    camera.position.x += (mouseX * 0.3 + Math.sin(time) * 0.2 - camera.position.x + 1.5) * 0.02;
    camera.position.y += (-mouseY * 0.15 + Math.cos(time * 0.7) * 0.1 - camera.position.y + 3.5) * 0.02;
  }

  animateParticles();
  renderer.render(scene, camera);
}

/* =============================================
   WINDOW RESIZE
   ============================================= */
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/* =============================================
   UI INTERACTIONS
   ============================================= */
function initUI() {
  // --- MENU TABS ---
  const tabsContainer = document.getElementById('menu-tabs');
  const gridContainer = document.getElementById('menu-grid');

  menuCategories.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.className = `menu-tab${idx === 0 ? ' active' : ''}`;
    btn.textContent = `${cat.icon} ${cat.name}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      renderMenuItems(idx);
    });
    tabsContainer.appendChild(btn);
  });

  function renderMenuItems(categoryIndex) {
    const cat = menuCategories[categoryIndex];
    gridContainer.innerHTML = '';
    cat.items.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.style.animationDelay = `${i * 0.08}s`;
      card.innerHTML = `
        <div class="menu-card-header">
          <span class="menu-card-name">${item.name}</span>
          <span class="menu-card-price">₹${item.price}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
        ${item.popular ? '<span class="menu-card-popular"><i class="fas fa-fire"></i> Popular</span>' : ''}
      `;
      gridContainer.appendChild(card);

      // Animate in
      gsap.from(card, {
        y: 30,
        opacity: 0,
        duration: 0.5,
        delay: i * 0.08,
        ease: 'power2.out',
      });
    });
  }

  renderMenuItems(0);

  // --- TIME SLOTS ---
  const slotsContainer = document.getElementById('time-slots');
  let selectedSlot = null;

  timeSlots.forEach(slot => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'time-slot';
    btn.textContent = slot;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('selected'));
      btn.classList.add('selected');
      selectedSlot = slot;
    });
    slotsContainer.appendChild(btn);
  });

  // Set default date to today
  const dateInput = document.getElementById('res-date');
  const today = new Date().toISOString().split('T')[0];
  dateInput.value = today;
  dateInput.min = today;

  // --- RESERVATION FORM ---
  const form = document.getElementById('reserve-form');
  const modal = document.getElementById('confirm-modal');
  const modalClose = document.getElementById('modal-close');
  const confirmDetails = document.getElementById('confirm-details');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('res-name').value;
    const date = document.getElementById('res-date').value;
    const guests = document.getElementById('res-guests').value;
    const time = selectedSlot || '7:00 PM';

    confirmDetails.innerHTML = `
      Dear <strong>${name}</strong>, your table for <strong>${guests}</strong> is confirmed on
      <strong>${new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
      at <strong>${time}</strong>.<br/><br/>
      📍 #66, Khan Market, 1st Floor<br/>
      📞 099100 05124
    `;
    modal.classList.remove('hidden');
    createConfetti();
  });

  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  // --- REVIEWS ---
  const reviewsContainer = document.getElementById('reviews-carousel');
  reviews.forEach((review, i) => {
    const card = document.createElement('div');
    card.className = 'review-card';
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    card.innerHTML = `
      <div class="review-card-header">
        <div class="review-author">
          <div class="review-avatar">${review.name.charAt(0)}</div>
          <div>
            <div class="review-name">${review.name}</div>
            <div class="review-date">${review.date}</div>
          </div>
        </div>
        <div class="review-stars">${stars}</div>
      </div>
      <p class="review-text">${review.text}</p>
    `;
    reviewsContainer.appendChild(card);
  });

  // --- NAV LINKS & SCROLLING ---
  const scrollContainer = document.getElementById('scroll-container');
  const allLinks = document.querySelectorAll('[data-section]');

  allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.section;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }

      // Update active nav
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      const navLink = document.querySelector(`.nav-link[data-section="${targetId}"]`);
      if (navLink) navLink.classList.add('active');

      // Close mobile menu
      document.getElementById('mobile-menu').classList.remove('open');
      document.getElementById('nav-hamburger').classList.remove('open');
    });
  });

  // --- HAMBURGER ---
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // --- SCROLL SPY ---
  const sectionIds = ['hero', 'menu', 'reserve', 'reviews', 'contact'];

  scrollContainer.addEventListener('scroll', () => {
    const scrollTop = scrollContainer.scrollTop;
    const navBar = document.getElementById('navbar');

    if (scrollTop > 80) {
      navBar.classList.add('scrolled');
    } else {
      navBar.classList.remove('scrolled');
    }

    // Find active section
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      const sec = document.getElementById(sectionIds[i]);
      if (sec && sec.offsetTop - 200 <= scrollTop) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[data-section="${sectionIds[i]}"]`);
        if (active) active.classList.add('active');
        break;
      }
    }
  });

  // --- INTERSECTION OBSERVER for section animations ---
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
      }
    });
  }, { root: scrollContainer, threshold: 0.15 });

  document.querySelectorAll('.section-inner').forEach(el => observer.observe(el));

  // --- ROTATING OFFERS ---
  const offerEl = document.getElementById('rotating-offer');
  let currentOffer = 0;
  setInterval(() => {
    currentOffer = (currentOffer + 1) % cafeInfo.offers.length;
    gsap.to(offerEl, {
      opacity: 0,
      y: -10,
      duration: 0.3,
      onComplete: () => {
        offerEl.textContent = cafeInfo.offers[currentOffer];
        gsap.to(offerEl, { opacity: 1, y: 0, duration: 0.3 });
      }
    });
  }, 4000);
}

/* =============================================
   CONFETTI EFFECT
   ============================================= */
function createConfetti() {
  const colors = ['#3b82f6', '#c5a880', '#4ade80', '#f87171', '#fbbf24', '#a78bfa'];

  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: fixed;
      width: ${Math.random() * 10 + 5}px;
      height: ${Math.random() * 10 + 5}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}vw;
      top: -20px;
      z-index: 30000;
      pointer-events: none;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      opacity: 0.9;
    `;
    document.body.appendChild(confetti);

    gsap.to(confetti, {
      y: window.innerHeight + 50,
      x: (Math.random() - 0.5) * 300,
      rotation: Math.random() * 720,
      duration: 2 + Math.random() * 2,
      ease: 'power1.out',
      delay: Math.random() * 0.5,
      onComplete: () => confetti.remove(),
    });
  }
}

/* =============================================
   CSS PARTICLE OVERLAY (ambient)
   ============================================= */
function createCSSParticles() {
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.width = (2 + Math.random() * 3) + 'px';
    p.style.height = p.style.width;
    document.body.appendChild(p);
  }
}

/* =============================================
   INIT
   ============================================= */
function init() {
  updateLoader(10);

  initScene();
  createDoors();
  createCafeInterior();
  createLighting();
  createParticles();

  updateLoader(90);

  initUI();
  createCSSParticles();

  updateLoader(100);

  // Hide loading screen after a short delay
  setTimeout(() => {
    loadingScreen.classList.add('fade-out');
    setTimeout(() => {
      loadingScreen.style.display = 'none';
      // Start door animation
      animateDoorOpening();
    }, 800);
  }, 600);

  // Event listeners
  window.addEventListener('resize', onResize);
  window.addEventListener('mousemove', onMouseMove);

  // Start render loop
  animate();
}

// Go!
init();
