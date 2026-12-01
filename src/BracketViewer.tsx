import { useCallback, useRef } from 'react';
import * as THREE from 'three';
import { bracket } from './content';
import type { ViewerProps } from './GeometryInspector';
import { OrbitViewport, type DisplayMode } from './OrbitViewport';

const cameraSetup = { origin: [0, 1.0, 0], initial: [7.4, 5.7, 9.1], vertical: 2.18, horizontal: 2.91, maxPolarAngle: Math.PI * 0.57 } as const;
const anchors = bracket.regions.map(({ anchor }) => new THREE.Vector3(...anchor));

function circularHole(shape: THREE.Shape, x: number, y: number, radius: number) {
  const hole = new THREE.Path();
  hole.absarc(x, y, radius, 0, 2 * Math.PI, true);
  shape.holes.push(hole);
}

function extrude(shape: THREE.Shape, depth: number, bevel = 0.048) {
  return new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel,
    bevelSegments: 2, curveSegments: 24, steps: 1,
  });
}

function baseGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-2.04, -1.52);
  shape.lineTo(2.04, -1.52);
  shape.quadraticCurveTo(2.29, -1.52, 2.29, -1.27);
  shape.lineTo(2.29, 1.15);
  shape.quadraticCurveTo(2.29, 1.41, 2.04, 1.41);
  shape.lineTo(-2.04, 1.41);
  shape.quadraticCurveTo(-2.29, 1.41, -2.29, 1.15);
  shape.lineTo(-2.29, -1.27);
  shape.quadraticCurveTo(-2.29, -1.52, -2.04, -1.52);
  shape.closePath();
  for (const x of [-1.72, 1.72]) {
    circularHole(shape, x, -1.02, 0.265);
    circularHole(shape, x, 0.97, 0.24);
  }
  return extrude(shape, 0.25).rotateX(-Math.PI / 2);
}

function uprightGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(-1.97, 0.24);
  shape.lineTo(1.97, 0.24);
  shape.lineTo(1.97, 0.94);
  shape.quadraticCurveTo(1.97, 1.14, 1.76, 1.40);
  shape.lineTo(0.98, 2.44);
  shape.quadraticCurveTo(0.76, 2.73, 0.45, 2.73);
  shape.lineTo(-0.45, 2.73);
  shape.quadraticCurveTo(-0.76, 2.73, -0.98, 2.44);
  shape.lineTo(-1.76, 1.40);
  shape.quadraticCurveTo(-1.97, 1.14, -1.97, 0.94);
  shape.closePath();
  circularHole(shape, 0, 1.97, 0.565);
  circularHole(shape, -1.18, 0.94, 0.225);
  circularHole(shape, 1.18, 0.94, 0.225);
  return extrude(shape, 0.31).translate(0, 0, -0.96);
}

function gussetGeometry(x: number) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.11, 0.27);
  shape.lineTo(0.10, 0.27);
  shape.lineTo(0.66, 1.33);
  shape.quadraticCurveTo(0.72, 1.44, 0.70, 1.20);
  shape.lineTo(0.70, 0.27);
  shape.closePath();
  return extrude(shape, 0.22, 0.025).rotateY(Math.PI / 2).translate(x, 0, 0.12);
}

function createDeviationMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      bore: { value: anchors[0] }, mounting: { value: anchors[1] }, gusset: { value: anchors[2] },
      low: { value: new THREE.Color('#28669d') }, middle: { value: new THREE.Color('#55baa5') },
      high: { value: new THREE.Color('#f4a345') },
    },
    vertexShader: `
      varying vec3 point;
      varying vec3 surfaceNormal;
      void main() {
        point = position;
        surfaceNormal = normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 point;
      varying vec3 surfaceNormal;
      uniform vec3 bore, mounting, gusset, low, middle, high;
      float bump(vec3 center, float spread) {
        vec3 delta = point - center;
        return exp(-dot(delta, delta) / spread);
      }
      void main() {
        float sampleValue = max(0.88 * bump(bore, 0.32), max(0.62 * bump(mounting, 0.26), 0.35 * bump(gusset, 0.24)));
        vec3 base = mix(low, middle, smoothstep(0.0, 0.48, sampleValue));
        base = mix(base, high, smoothstep(0.46, 0.9, sampleValue));
        float light = 0.47 + 0.53 * max(0.0, dot(normalize(surfaceNormal), normalize(vec3(-0.4, 0.9, 0.75))));
        gl_FragColor = vec4(base * light, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
}

function createScene() {
  const scene = new THREE.Scene();
  const solid = new THREE.MeshPhongMaterial({ color: '#64a69e', shininess: 36, specular: '#8cb7b4' });
  const deviation = createDeviationMaterial();
  const wireFill = new THREE.MeshBasicMaterial({ color: '#112a3b', transparent: true, opacity: 0.74 });
  const edge = new THREE.LineBasicMaterial({ color: '#234d51' });
  const wireEdge = new THREE.LineBasicMaterial({ color: '#90cfdf', transparent: true, opacity: 0.86 });
  const fineWire = new THREE.LineBasicMaterial({ color: '#55a3b3', transparent: true, opacity: 0.24 });
  const bodies = [baseGeometry(), uprightGeometry(), gussetGeometry(-1.54), gussetGeometry(1.32)].map((geometry) => {
    const mesh = new THREE.Mesh<THREE.BufferGeometry, THREE.Material>(geometry, solid);
    const outline = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 24), edge);
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), fineWire);
    wire.visible = false;
    scene.add(mesh, outline, wire);
    return { mesh, outline, wire };
  });
  const grid = new THREE.GridHelper(18, 36, '#527780', '#39606d');
  grid.position.y = -0.065;
  grid.material.transparent = true;
  grid.material.opacity = 0.31;
  grid.material.depthWrite = false;
  scene.add(grid);
  const light = new THREE.HemisphereLight('#e1fff5', '#28404e', 2.35);
  const key = new THREE.DirectionalLight('#f2ffef', 2.6);
  key.position.set(-4, 7, 5);
  const rim = new THREE.DirectionalLight('#7dbcec', 1.4);
  rim.position.set(3, 3, -4);
  scene.add(light, key, rim);

  function setMode(mode: DisplayMode) {
    for (const { mesh, outline, wire } of bodies) {
      mesh.material = mode === 'Deviation' ? deviation : mode === 'Wireframe' ? wireFill : solid;
      outline.material = mode === 'Wireframe' ? wireEdge : edge;
      wire.visible = mode === 'Wireframe';
    }
  }

  function dispose() {
    for (const { mesh, outline, wire } of bodies) {
      mesh.geometry.dispose();
      outline.geometry.dispose();
      wire.geometry.dispose();
    }
    grid.geometry.dispose();
    grid.material.dispose();
    [solid, deviation, wireFill, edge, wireEdge, fineWire].forEach((material) => material.dispose());
  }

  return { scene, setMode, dispose };
}

export default function BracketViewer({ region, ...props }: ViewerProps) {
  const marker = useRef<HTMLSpanElement>(null);
  const projected = useRef(new THREE.Vector3());
  const raycaster = useRef(new THREE.Raycaster());

  const annotate = useCallback((camera: THREE.OrthographicCamera, scene: THREE.Scene) => {
    const pin = marker.current;
    if (!pin || region === null) return;
    const point = projected.current.copy(anchors[region]).project(camera);
    const ray = raycaster.current;
    ray.setFromCamera(new THREE.Vector2(point.x, point.y), camera);
    const meshes = scene.children.filter((object) => object instanceof THREE.Mesh);
    const hit = ray.intersectObjects(meshes, false)[0];
    const hidden = hit && hit.distance + 0.22 < ray.ray.origin.distanceTo(anchors[region]);
    pin.style.left = `${(point.x + 1) * 50}%`;
    pin.style.top = `${(1 - point.y) * 50}%`;
    pin.dataset.occluded = hidden ? 'true' : 'false';
  }, [region]);

  return <OrbitViewport {...props} cameraSetup={cameraSetup} createAssembly={createScene} label="Interactive mounting bracket" afterDraw={annotate}>
    <span ref={marker} hidden={region === null} className="model-pin" aria-hidden="true">{(region ?? 0) + 1}</span>
  </OrbitViewport>;
}
