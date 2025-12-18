import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
const video = document.getElementById("input");
const canvas = document.getElementById("output");
const wow = document.getElementById("wow");
const startCameraBtn = document.getElementById("startCamera");
const wowctx = wow.getContext("2d");
const ctx = canvas.getContext("2d");
 let land = [];
const landmarkcubes = []
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);


const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(0, 1, 1).normalize();
scene.add(light);

for (let h = 0; h < 21; h++) {
const geometry = new THREE.BoxGeometry(0.1, 0.1, 0.1); 
  const material = new THREE.MeshStandardMaterial({ color: '#ff1100' });
  const cube = new THREE.Mesh(geometry, material);

  // Optional: add edges for clarity
  const edges = new THREE.EdgesGeometry(geometry);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x000000 })
  );
  cube.add(line);

  scene.add(cube);
  landmarkcubes.push(cube);
}


const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setAnimationLoop(animate);
document.body.appendChild(renderer.domElement);
const controls = new OrbitControls(camera, renderer.domElement);




const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: '#ff1100' });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);



camera.position.z = 5;

for (let h = 0; h < land.length; h++) {
  const landmark = JSON.parse(land[h]);
  console.log(landmark);
}

// Detect if device is Apple
function isAppleDevice() {
  const userAgent = navigator.userAgent;
  return /iPad|iPhone|iPod|Macintosh/.test(userAgent);
}

let cam;

function startCamera() {
  cam = new Camera(video, {
    onFrame: async () => {
      await hands.send({ image: video });
    },
    width: 640,
    height: 480,
  });
  cam.start();
}







function onresult(results) {
  ctx.save();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

  if (results.multiHandLandmarks) {
    for (const landmarks of results.multiHandLandmarks) {
      land = landmarks.map((l) => JSON.stringify(l));
      
for (let h = 0; h < land.length; h++) {
const landmark = JSON.parse(land[h]);
const px = (landmark.x - 0.5) * 5;
const py = -(landmark.y - 0.5) * 5;
const pz = -landmark.z * 5;
landmarkcubes[h].position.set(px, py, pz);
scene.add( cube );
}



      drawConnectors(ctx, landmarks, HAND_CONNECTIONS, {
        color: "#00FF00",
        lineWidth: 5,
      });
      drawLandmarks(ctx, landmarks, { color: "#FF0000", lineWidth: 2 });
    }
  }

  ctx.restore();
}

const hands = new Hands({
  locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
  },
});

hands.setOptions({
  maxNumHands: 2,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.5,
});
hands.onResults(onresult);

// Handle Apple device camera start
if (isAppleDevice()) {
  startCameraBtn.style.display = "block";
  startCameraBtn.addEventListener("click", startCamera);
} else {
  startCamera();
}

function animate() {

controls.update();
  renderer.render(scene, camera);
}
