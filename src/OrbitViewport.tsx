import { useEffect, useLayoutEffect, useRef, type KeyboardEvent, type MutableRefObject, type ReactNode } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export type Pose = { position: number[]; zoom: number };
export type CameraPosition = readonly [number, number, number];
export type DisplayMode = 'Solid' | 'Wireframe' | 'Deviation';

type CameraSetup = {
  origin: CameraPosition;
  initial: CameraPosition;
  vertical: number;
  horizontal: number;
  maxPolarAngle?: number;
};

export type OrbitAssembly = {
  scene: THREE.Scene;
  setMode: (mode: DisplayMode) => void;
  dispose: () => void;
};

type OrbitProps = {
  createAssembly: () => OrbitAssembly;
  cameraSetup: CameraSetup;
  mode: DisplayMode;
  reset: number;
  view?: CameraPosition;
  pose: MutableRefObject<Pose | null>;
  label: string;
  onReady: () => void;
  onUnavailable: () => void;
  afterDraw?: (camera: THREE.OrthographicCamera, scene: THREE.Scene) => void;
  children?: ReactNode;
};

type OrbitInstance = { update: (props: OrbitProps) => void; key: (key: string) => boolean };

export function OrbitViewport(props: OrbitProps) {
  const host = useRef<HTMLDivElement>(null);
  const model = useRef<OrbitInstance | null>(null);
  const latest = useRef(props);
  latest.current = props;
  const { cameraSetup, createAssembly } = props;

  useLayoutEffect(() => {
    const container = host.current;
    if (!container) return;
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    let renderer: THREE.WebGLRenderer;
    try {
      const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
      if (!context) {
        latest.current.onUnavailable();
        return;
      }
      renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    } catch {
      latest.current.onUnavailable();
      return;
    }

    let assembly: OrbitAssembly;
    try {
      assembly = createAssembly();
    } catch (error) {
      renderer.dispose();
      renderer.forceContextLoss();
      throw error;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0, 0);
    container.prepend(canvas);

    const { initial, vertical, horizontal, maxPolarAngle, origin: target } = cameraSetup;
    const origin = new THREE.Vector3(...target);
    const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 100);
    const startingPose = latest.current.pose.current;
    camera.position.fromArray(startingPose?.position ?? [...(latest.current.view ?? initial)]);
    camera.zoom = startingPose?.zoom ?? 1;
    const controls = new OrbitControls(camera, canvas);
    controls.target.copy(origin);
    controls.enablePan = false;
    controls.enableDamping = false;
    controls.minZoom = 0.6;
    controls.maxZoom = 3.4;
    controls.minPolarAngle = 0.02;
    controls.maxPolarAngle = maxPolarAngle ?? Math.PI - 0.02;
    const scrollWithoutZoom = (event: WheelEvent) => event.stopImmediatePropagation();
    canvas.addEventListener('wheel', scrollWithoutZoom, { capture: true, passive: true });
    controls.update();

    let reset = latest.current.reset;

    function draw() {
      renderer.render(assembly.scene, camera);
      latest.current.afterDraw?.(camera, assembly.scene);
    }

    function resize() {
      if (!container || !container.clientWidth || !container.clientHeight) return;
      const { clientWidth: width, clientHeight: height } = container;
      const aspect = width / height;
      const halfHeight = Math.max(vertical, horizontal / aspect);
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      draw();
    }

    function onOrbit() {
      latest.current.pose.current = { position: camera.position.toArray(), zoom: camera.zoom };
      draw();
    }

    function onContextLoss(event: Event) {
      event.preventDefault();
      latest.current.onUnavailable();
    }

    assembly.setMode(latest.current.mode);
    controls.addEventListener('change', onOrbit);
    canvas.addEventListener('webglcontextlost', onContextLoss);
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();
    latest.current.onReady();

    model.current = {
      update(next) {
        assembly.setMode(next.mode);
        if (next.reset !== reset) {
          reset = next.reset;
          camera.position.set(...(next.view ?? initial));
          camera.zoom = 1;
          camera.updateProjectionMatrix();
          controls.update();
        }
        draw();
      },
      key(key) {
        if (key === '+' || key === '=' || key === '-' || key === '−') {
          camera.zoom = THREE.MathUtils.clamp(camera.zoom * (key === '-' || key === '−' ? 0.88 : 1.14), controls.minZoom, controls.maxZoom);
          camera.updateProjectionMatrix();
          onOrbit();
          return true;
        }
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return false;
        const spherical = new THREE.Spherical().setFromVector3(camera.position.clone().sub(origin));
        if (key === 'ArrowLeft') spherical.theta -= 0.14;
        if (key === 'ArrowRight') spherical.theta += 0.14;
        if (key === 'ArrowUp') spherical.phi -= 0.12;
        if (key === 'ArrowDown') spherical.phi += 0.12;
        spherical.phi = THREE.MathUtils.clamp(spherical.phi, controls.minPolarAngle, controls.maxPolarAngle);
        camera.position.setFromSpherical(spherical).add(origin);
        controls.update();
        return true;
      },
    };

    return () => {
      model.current = null;
      observer.disconnect();
      controls.dispose();
      assembly.dispose();
      canvas.removeEventListener('wheel', scrollWithoutZoom, true);
      canvas.removeEventListener('webglcontextlost', onContextLoss);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [cameraSetup, createAssembly]);

  useEffect(() => { model.current?.update(latest.current); }, [props.mode, props.reset, props.afterDraw]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (model.current?.key(event.key)) event.preventDefault();
  }

  return <div className="render-host" ref={host} tabIndex={0} role="group"
    aria-label={`${props.label}. Arrow keys rotate. Plus and minus zoom.`} onKeyDown={onKeyDown}>{props.children}</div>;
}
