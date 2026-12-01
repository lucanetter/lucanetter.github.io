import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { cadFiles, cadGroups, type CadFile } from './content';
import { Icon } from './Icon';
import type { CameraPosition, Pose } from './OrbitViewport';
import { cadPath } from './workspace';

const CadModelViewer = lazy(() => import('./CadModelViewer'));

class ViewerBoundary extends Component<{ onFailure: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}
const views: Record<string, CameraPosition | undefined> = {
  'Isometric': undefined,
  'Front': [0, 0, 11],
  'Right': [11, 0, 0],
  'Top': [0, 11, 0.23],
};

function CadLibrary({ selected }: { selected: CadFile }) {
  const navigate = useNavigate();
  return <nav className="cad-library" aria-label="CAD model library">
    <div className="pane-heading"><span>Model library</span><span className="file-count">{cadFiles.length} FILES</span></div>
    <div className="cad-model-picker">
      <label htmlFor="cad-model-select">Model</label>
      <div>
        <select id="cad-model-select" value={selected.id} onChange={(event) => navigate(cadPath(event.currentTarget.value))}>
          {cadGroups.map((group) => <optgroup label={group} key={group}>
            {cadFiles.filter((file) => file.group === group).map((file) => <option value={file.id} key={file.id}>{file.label}</option>)}
          </optgroup>)}
        </select>
        <Icon name="down" size={16} />
      </div>
    </div>
    <div className="cad-model-list">
      {cadGroups.map((group) => <section key={group}>
        <h3>{group}</h3>
        <ul>{cadFiles.filter((file) => file.group === group).map((file) => <li key={file.id}>
          <Link className={selected === file ? 'selected' : undefined} aria-current={selected === file ? 'page' : undefined} to={cadPath(file.id)}>
            <span className="cad-thumbnail"><img loading="lazy" src={file.preview} width="72" height="49" alt="" /></span>
            <span>{file.label}</span>
          </Link>
        </li>)}</ul>
      </section>)}
    </div>
  </nav>;
}

function CadWorkpiece({ file, active }: { file: CadFile; active: boolean }) {
  const [mode, setMode] = useState<'Solid' | 'Wireframe'>('Solid');
  const [view, setView] = useState('Isometric');
  const [reset, setReset] = useState(0);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const pose = useRef<Pose | null>(null);
  const loaded = useCallback(() => setReady(true), []);
  const showPreview = useCallback(() => setUnavailable(true), []);
  const interactive = active && ready && !unavailable;

  useEffect(() => { if (!active) setReady(false); }, [active]);

  function setOrientation(name: string) {
    pose.current = null;
    setView(name);
    setReset((value) => value + 1);
  }

  return <section className="cad-workpiece" aria-labelledby="cad-filename">
    <header className="cad-model-header">
      <div><span className="cad-model-group">{file.group} / STL</span><h1 id="cad-filename">{file.label}</h1></div>
      <a className="action bevel" href={file.href} download><Icon name="download" size={17} />Download STL</a>
    </header>
    <div className="model-tools cad-toolbar" aria-label="CAD display controls">
      <div className="mode-buttons" role="group" aria-label="Display mode">
        <button type="button" className="bevel" disabled={unavailable} aria-pressed={mode === 'Solid'} onClick={() => setMode('Solid')}><Icon name="cube" size={17} />Solid</button>
        <button type="button" className="bevel" disabled={unavailable} aria-pressed={mode === 'Wireframe'} onClick={() => setMode('Wireframe')}><Icon name="wire" size={17} />Wireframe</button>
      </div>
      <div className="cad-camera">
        <select aria-label="Camera view" value={view} disabled={unavailable} onChange={(event) => setOrientation(event.currentTarget.value)}>
          {Object.keys(views).map((name) => <option key={name}>{name}</option>)}
        </select>
        <button type="button" className="bevel" disabled={unavailable} aria-label="Reset view" onClick={() => setOrientation('Isometric')}><Icon name="reset" size={17} /><span>Reset<span className="reset-view-suffix"> view</span></span></button>
      </div>
    </div>

    <figure className="viewport-figure cad-figure">
      <div className="viewport cad-viewport" data-renderer={interactive ? 'webgl' : unavailable || !active ? 'static' : 'loading'}>
        <div className="static-preview"><img src={file.preview} width="640" height="440" alt={interactive ? '' : `Render of ${file.label}`} /></div>
        {active && !unavailable && <ViewerBoundary onFailure={showPreview}>
          <Suspense fallback={null}>
            <CadModelViewer file={file} mode={mode} pose={pose} reset={reset} view={views[view]} onReady={loaded} onUnavailable={showPreview} />
          </Suspense>
        </ViewerBoundary>}
        <div className="viewport-overlay">
          <span className="model-name"><i />SOLIDWORKS EXPORT</span>
          <span className="model-projection">{interactive ? '3D VIEW' : 'STATIC PREVIEW'}</span>
        </div>
      </div>
      <figcaption className="viewport-caption">
        <Icon name={unavailable ? 'file' : 'cursor'} size={16} />
        {unavailable ? 'Static preview · original STL available to download' : 'Drag to rotate · pinch or use + / − to zoom'}
      </figcaption>
    </figure>
  </section>;
}

export function CadStudio({ modelId, active }: { modelId: string; active: boolean }) {
  const file = cadFiles.find((item) => item.id === modelId) ?? cadFiles[0];
  return <div className="explorer">
    <div className="path-bar cad-path-bar" aria-label="Current CAD file">
      <Icon name="cad" size={18} /><span>CAD Studio</span><Icon name="chevron" size={12} /><span className="path-current">{file.label}</span>
    </div>
    <div className="cad-studio">
      <CadLibrary selected={file} />
      <CadWorkpiece key={file.id} file={file} active={active} />
    </div>
    <div className="window-status"><span><i />Model library</span><span>{cadFiles.length} SolidWorks exports</span></div>
  </div>;
}
