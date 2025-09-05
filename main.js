import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, controls, mclaren, pivot;
let isUserInteracting = false;
const autoRotateSpeed = 0.005; // Rotation speed in radians/frame

function init() {
  scene = new THREE.Scene();

  // Set transparent background
  scene.background = null;

  // Lights
  scene.add(new THREE.HemisphereLight(0xffffff, 0x222244, 1.5));
  const dirLight = new THREE.DirectionalLight(0xffeedd, 1.5);
  dirLight.position.set(40, 80, 80);
  scene.add(dirLight);

  // Camera
  camera = new THREE.PerspectiveCamera(55, 720 / 380, 0.1, 200);
  camera.position.set(0, 2, 8);

  // Renderer with transparent background
  renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById('webgl'),
    antialias: true,
    alpha: true, // Alpha true for transparency
  });
  renderer.setClearColor(0x000000, 0); // Transparent clear color
  renderer.setSize(720, 380);

  // OrbitControls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enablePan = false;
  controls.minDistance = 5;
  controls.maxDistance = 15;
  controls.maxPolarAngle = Math.PI / 2;

  // Detect user interaction to pause auto-rotation
  controls.addEventListener('start', () => { isUserInteracting = true; });
  controls.addEventListener('end', () => { isUserInteracting = false; });

  // Pivot group to rotate model about center
  pivot = new THREE.Group();
  scene.add(pivot);

  // Load and center model
  const loader = new GLTFLoader();
  loader.load('models/mclaren_senna_glb.glb', (gltf) => {
    mclaren = gltf.scene;

    const box = new THREE.Box3().setFromObject(mclaren);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    // Position model so center is at origin
    mclaren.position.x -= center.x;
    mclaren.position.y -= center.y;
    mclaren.position.z -= center.z;

    // Scale model uniformly
    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 6.1 / maxDim;
    mclaren.scale.setScalar(scale);

    // Lift model so base rests on zero Y level
    mclaren.position.y += (size.y * scale / 2);

    pivot.add(mclaren);
  }, undefined, (error) => {
    console.error('Error loading model:', error);
  });
}

function animate() {
  requestAnimationFrame(animate);

  if (!isUserInteracting) {
    pivot.rotation.y += autoRotateSpeed;
  }

  controls.update();
  renderer.render(scene, camera);
}

init();
animate();
