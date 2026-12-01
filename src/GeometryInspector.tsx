import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode, type MutableRefObject } from 'react';
import { asset, bracket } from './content';
import { Icon, type IconName } from './Icon';
import type { DisplayMode, Pose } from './OrbitViewport';

const BracketViewer = lazy(() => import('./BracketViewer'));
export type ViewerProps = {
  mode: DisplayMode;
  region: number | null;
  reset: number;
  pose: MutableRefObject<Pose | null>;
  onReady: () => void;
  onUnavailable: () => void;
};

const modes: { label: DisplayMode; icon: IconName }[] = [
  { label: 'Solid', icon: 'cube' }, { label: 'Wireframe', icon: 'wire' }, { label: 'Deviation', icon: 'deviation' },
];

export class ViewerBoundary extends Component<{ onFailure: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function Axes() {
  return <svg className="viewport-axes" viewBox="0 0 74 68" width="67" height="59" aria-hidden="true">
    <path d="M30 45V12" stroke="#79d4ac"/><path d="m30 45 28 9" stroke="#ee987f"/><path d="m30 45-18 11" stroke="#81b8ed"/>
    <circle cx="30" cy="45" r="2" fill="#e5e9da"/>
    <text x="26" y="9" fill="#a1dfc0">Y</text><text x="62" y="60" fill="#ffb099">X</text><text x="1" y="64" fill="#a2c8fa">Z</text>
  </svg>;
}

export function GeometryInspector({ active }: { active: boolean }) {
  const [mode, setMode] = useState<DisplayMode>('Solid');
  const [region, setRegion] = useState<number | null>(null);
  const [reset, setReset] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const pose = useRef<Pose | null>(null);
  const deviationInfo = useRef<HTMLDivElement>(null);
  const selected = region === null ? null : bracket.regions[region];

  useEffect(() => { if (!active) setReady(false); }, [active]);

  useEffect(() => {
    if (active && mode === 'Deviation') deviationInfo.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [active, mode, region]);
  const inspect = () => {
    setRegion((previous) => previous === null ? 0 : (previous + 1) % bracket.regions.length);
    setMode('Deviation');
  };
  const illustration = mode === 'Solid' ? bracket.sketch : asset(`images/mounting-bracket-${mode.toLowerCase()}.webp`);

  return <section className="geometry" aria-label="Geometry inspector">
    <div className="pane-heading geometry-heading"><span>Geometry inspector</span><span className="pane-meta">SAMPLE MODEL</span></div>
    <div className="model-tools" aria-label="Display controls">
      <div className="mode-buttons" role="group" aria-label="Display mode">
        {modes.map(({ label, icon }) => <button type="button" className="bevel" aria-pressed={mode === label} key={label} onClick={() => { setMode(label); if (label !== 'Deviation') setRegion(null); }}><Icon name={icon} size={17} />{label}</button>)}
      </div>
      <button type="button" className="bevel reset-view" onClick={() => { pose.current = null; setRegion(null); setReset((value) => value + 1); }} aria-label="Reset view" title="Reset view"><Icon name="reset" size={17} /><span>Reset<span className="reset-view-suffix"> view</span></span></button>
    </div>
    <figure className="viewport-figure">
      <div className="viewport" data-renderer={failed ? 'static' : active && ready ? 'webgl' : 'loading'}>
        <div className="static-preview">
          <img src={illustration} width="659" height="390" alt={active && ready && !failed ? '' : `Illustrative mounting bracket with bolt holes and reinforcing gussets in ${mode.toLowerCase()} view`} />
          {selected && <span className={`static-pin static-pin--${region}`} aria-hidden="true">{(region ?? 0) + 1}</span>}
        </div>
        {active && !failed && <ViewerBoundary onFailure={() => setFailed(true)}>
          <Suspense fallback={null}>
            <BracketViewer mode={mode} region={region} reset={reset} pose={pose} onReady={() => setReady(true)} onUnavailable={() => setFailed(true)} />
          </Suspense>
        </ViewerBoundary>}
        <div className="viewport-overlay">
          <span className="model-name"><i />MOUNTING BRACKET</span>
          <span className="model-projection">{failed ? 'STATIC VIEW' : '3D VIEW'}</span>
          <Axes />
          <span className="model-demo">ILLUSTRATIVE GEOMETRY</span>
        </div>
      </div>
      <figcaption className="viewport-caption"><Icon name={failed ? 'file' : 'cursor'} size={16} />
        {failed ? 'Static illustration · use the display and inspection controls' : 'Drag to rotate · pinch or use + / − to zoom'}
      </figcaption>
    </figure>
    <div className="inspection-controls">
      <button type="button" className="bevel inspect-button" aria-pressed={selected !== null} onClick={inspect}><Icon name="inspect" size={18} />{selected ? 'Next region' : 'Inspect geometry'}</button>
      <span className="inspection-meta">{selected ? `REGION ${(region ?? 0) + 1} OF ${bracket.regions.length}` : 'BROWSER DEMO'}</span>
    </div>
    {mode === 'Deviation' && <div className="deviation-panel" ref={deviationInfo}>
      <div className="deviation-legend"><span>0 · Low</span><span className="legend-scale" aria-hidden="true" /><span>1 · High</span></div>
      <p>Blue to amber shows increasing normalized sample deviation.</p>
      {selected && <p className="region-detail" aria-live="polite"><strong>{selected.name} · {selected.score}</strong>{selected.description}</p>}
    </div>}
  </section>;
}
