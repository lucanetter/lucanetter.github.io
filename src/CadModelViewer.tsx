import { useCallback, useEffect, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OrbitViewport, type CameraPosition, type DisplayMode, type OrbitAssembly, type Pose } from './OrbitViewport';
import type { CadFile } from './content';

const cameraSetup = { origin: [0, 0, 0], initial: [8, 8, 8], vertical: 2.12, horizontal: 2.45 } as const;

function createModel(buffer: ArrayBuffer): OrbitAssembly {
  const geometry = new STLLoader().parse(buffer);
  geometry.rotateX(-Math.PI / 2);
  geometry.computeBoundingSphere();
  const sphere = geometry.boundingSphere;
  if (!sphere || !Number.isFinite(sphere.radius) || sphere.radius <= 0) {
    geometry.dispose();
    throw new Error('Invalid STL mesh');
  }
  geometry.translate(-sphere.center.x, -sphere.center.y, -sphere.center.z);
  const scale = 1.94 / sphere.radius;
  geometry.scale(scale, scale, scale);

  const scene = new THREE.Scene();
  const shaded = new THREE.MeshPhongMaterial({ color: '#83adab', shininess: 34, specular: '#b0c5bd', side: THREE.DoubleSide });
  const edgeMaterial = new THREE.LineBasicMaterial({ color: '#244b52', transparent: true, opacity: 0.77 });
  const wireMaterial = new THREE.LineBasicMaterial({ color: '#a6e5df', transparent: true, opacity: 0.62 });
  const mesh = new THREE.Mesh(geometry, shaded);
  const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 24), edgeMaterial);
  const wire = new THREE.LineSegments(new THREE.WireframeGeometry(geometry), wireMaterial);
  const hemisphere = new THREE.HemisphereLight('#ebfff9', '#25384e', 2.15);
  const key = new THREE.DirectionalLight('#f8fff0', 2.7);
  key.position.set(-4, 8, 6);
  const rim = new THREE.DirectionalLight('#93cfff', 1.45);
  rim.position.set(3, 4, -6);
  scene.add(mesh, edges, wire, hemisphere, key, rim);

  return {
    scene,
    setMode(mode) {
      mesh.visible = mode === 'Solid';
      edges.visible = mode === 'Solid';
      wire.visible = mode === 'Wireframe';
    },
    dispose() {
      [geometry, edges.geometry, wire.geometry].forEach((item) => item.dispose());
      [shaded, edgeMaterial, wireMaterial].forEach((material) => material.dispose());
    },
  };
}

type Props = {
  file: CadFile;
  mode: DisplayMode;
  pose: MutableRefObject<Pose | null>;
  reset: number;
  view?: CameraPosition;
  onReady: () => void;
  onUnavailable: () => void;
};

export default function CadModelViewer({ file, onUnavailable, ...props }: Props) {
  const [buffer, setBuffer] = useState<ArrayBuffer>();
  useEffect(() => {
    const controller = new AbortController();
    fetch(file.href, { signal: controller.signal }).then((response) => {
      if (!response.ok) throw new Error('STL file unavailable');
      return response.arrayBuffer();
    }).then((data) => {
      if (!controller.signal.aborted) setBuffer(data);
    }).catch(() => {
      if (!controller.signal.aborted) onUnavailable();
    });
    return () => controller.abort();
  }, [file.href, onUnavailable]);

  const createAssembly = useCallback(() => createModel(buffer!), [buffer]);
  return buffer ? <OrbitViewport {...props} cameraSetup={cameraSetup} createAssembly={createAssembly}
    onUnavailable={onUnavailable} label={`Interactive model of ${file.label}`} /> : null;
}
