import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import example from '../input.txt?raw';
import { parseText } from '../parse.ts';
import { expand } from '../expand.ts';
import { bfs } from '../bfs.ts';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  10000,
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const ambientLight = new THREE.AmbientLight('white', 0.6);
const directionalLight = new THREE.DirectionalLight('white', 2);
directionalLight.position.set(10, 20, 5);
scene.add(ambientLight, directionalLight);

const walker = new THREE.Mesh(
  new THREE.SphereGeometry(0.5),
  new THREE.MeshStandardMaterial({ color: 'blue' }),
);
scene.add(walker);

const roomsMap = parseText(example);
let selectedRoom = [...roomsMap.keys()][0];
let depth = 0;

let width = 0;
let height = 0;
let path: Position[] = [];
let floor: THREE.Mesh | null = null;
let walls: THREE.InstancedMesh | null = null;
let trail: THREE.InstancedMesh | null = null;

let startTime = 0;
let now = 0;
let cellsPerSecond = 10;

let follow = true;
const FOLLOW_OFFSET = new THREE.Vector3(0, 12, 10);
const delta = new THREE.Vector3();

const toWorld = (x: number, y: number, elevation: number) =>
  new THREE.Vector3(x - width / 2 + 0.5, elevation, y - height / 2 + 0.5);

const clear = () => {
  const objects: (THREE.Mesh | null)[] = [floor, walls, trail];
  for (const obj of objects) {
    if (!obj) continue;
    scene.remove(obj);
    obj.geometry.dispose();
    (obj.material as THREE.Material).dispose();
  }
  floor = walls = trail = null;
};

const build = () => {
  clear();

  const map = expand(roomsMap, selectedRoom, depth);
  width = map[0].length;
  height = map.length;

  // Floor
  floor = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 1.25, height * 1.25),
    new THREE.MeshStandardMaterial({ color: 'brown' }),
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Walls
  let wallCount = 0;
  for (const row of map) {
    for (const ch of row) if (ch === '#') wallCount++;
  }

  walls = new THREE.InstancedMesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: 'pink' }),
    wallCount,
  );

  const matrix = new THREE.Matrix4();
  let i = 0;
  for (let r = 0; r < height; r++) {
    for (let c = 0; c < width; c++) {
      if (map[r][c] !== '#') continue;
      matrix.setPosition(toWorld(c, r, 0.5));
      walls.setMatrixAt(i++, matrix);
    }
  }
  scene.add(walls);

  path = bfs(map);

  if (path.length) {
    const t = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.6, 0.1, 0.6),
      new THREE.MeshStandardMaterial({ color: 'orange' }),
      path.length,
    );
    path.forEach(([x, y], k) => {
      matrix.setPosition(toWorld(x, y, 0.1));
      t.setMatrixAt(k, matrix);
    });
    t.computeBoundingSphere();
    t.count = 0;
    scene.add(t);
    trail = t;
  }

  walker.visible = path.length > 0;
  console.log(
    `room ${selectedRoom}, depth ${depth}: ${width}x${height}, ` +
      `${wallCount} walls, ${path.length ? path.length - 1 : 'no'} steps`,
  );

  if (follow && path.length) {
    const start = toWorld(path[0][0], path[0][1], 0.5);
    walker.position.copy(start);
    controls.target.copy(start);
    camera.position.copy(start).add(FOLLOW_OFFSET);
  } else {
    controls.target.set(0, 0, 0);
    camera.position.set(0, width, width * 0.8);
  }
  startTime = now;
};

// UI

const roomSelector = document.querySelector<HTMLSelectElement>('#room')!;
for (const roomLabel of roomsMap.keys()) {
  const option = document.createElement('option');
  option.textContent = roomLabel;
  option.selected = roomLabel === selectedRoom;
  roomSelector.appendChild(option);
}
roomSelector.addEventListener('change', () => {
  selectedRoom = roomSelector.value;
  build();
});

const depthInput = document.querySelector<HTMLInputElement>('#depth')!;
depthInput.addEventListener('input', () => {
  depth = depthInput.valueAsNumber;
  build();
});

document.querySelector('#reset')!.addEventListener('click', () => {
  startTime = now;
});

const speedInput = document.querySelector<HTMLInputElement>('#speed')!;
speedInput.addEventListener('input', () => {
  const newSpeed = speedInput.valueAsNumber || 1;
  // keep the walker where it is: shift startTime so the current step stays the same
  const elapsed = (now - startTime) / 1000;
  startTime = now - ((elapsed * cellsPerSecond) / newSpeed) * 1000;
  cellsPerSecond = newSpeed;
});

const followInput = document.querySelector<HTMLInputElement>('#follow')!;
followInput.addEventListener('change', () => {
  follow = followInput.checked;
  if (!follow) {
    // back to the overview of the whole maze
    controls.target.set(0, 0, 0);
    camera.position.set(0, width, width * 0.8);
  } else {
    camera.position.copy(walker.position).add(FOLLOW_OFFSET);
    controls.target.copy(walker.position);
  }
});

// Animation

const animate: XRFrameRequestCallback = time => {
  now = time;

  if (path.length && trail) {
    const elapsed = (time - startTime) / 1000;
    const step = Math.min(
      Math.floor(elapsed * cellsPerSecond),
      path.length - 1,
    );
    trail.count = step + 1;
    const [x, y] = path[step];
    walker.position.copy(toWorld(x, y, 0.5));

    if (follow) {
      delta.copy(walker.position).sub(controls.target).multiplyScalar(0.1);
      controls.target.add(delta);
      camera.position.add(delta);
    }
  }

  controls.update();
  renderer.render(scene, camera);
};

build();
renderer.setAnimationLoop(animate);
