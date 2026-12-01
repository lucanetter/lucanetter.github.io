import { lazy, Suspense, useEffect, useLayoutEffect, useReducer, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { HashRouter, Link, useLocation, useNavigate } from 'react-router-dom';
import { Rnd } from 'react-rnd';
import { Icon, type IconName } from './Icon';
import { cadFiles, clubs, experience, person, type ProjectId } from './content';
import { CadStudio } from './CadStudio';
import { DesktopHome } from './DesktopHome';
import { ProjectExplorer } from './ProjectExplorer';
import { ShellIcon } from './ShellIcon';
import { ShellMenu, type ShellItem } from './ShellMenu';
import { appIds, applications, cadPath, fitBox, freshWorkspace, initialBox, isExplorer, projectPath, readRoute, workspaceReducer, type AppId, type Area, type Box } from './workspace';

const Terminal = lazy(() => import('./Terminal'));
const mobileQuery = '(max-width: 760px)';

function useSmallScreen() {
  const [mobile, setMobile] = useState(() => window.matchMedia(mobileQuery).matches);
  useEffect(() => {
    const query = window.matchMedia(mobileQuery);
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return mobile;
}

type FrameProps = {
  id: AppId;
  front: boolean;
  layer: number;
  shown: boolean;
  area: Area;
  box?: Box;
  maximized: boolean;
  mobile: boolean;
  focus: () => void;
  minimize: () => void;
  maximize: () => void;
  close: () => void;
  move: (box: Box) => void;
  children: ReactNode;
};

function Frame({ id, front, layer, shown, area, box, maximized, mobile, focus, minimize, maximize, close, move, children }: FrameProps) {
  const app = applications[id];
  const normalBox = box ? fitBox(box, area) : initialBox(id, area);
  const bounds = maximized ? { x: 0, y: 0, width: area.width, height: area.height } : normalBox;
  const minimumWidth = isExplorer(id) ? 625 : 340;
  const movable = !mobile && !maximized;

  function moveWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!movable || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const x = event.key === 'ArrowLeft' ? -16 : event.key === 'ArrowRight' ? 16 : 0;
    const y = event.key === 'ArrowUp' ? -16 : event.key === 'ArrowDown' ? 16 : 0;
    const next = event.shiftKey
      ? { ...bounds, width: Math.max(minimumWidth, bounds.width + x), height: Math.max(250, bounds.height + y) }
      : { ...bounds, x: bounds.x + x, y: bounds.y + y };
    move(fitBox(next, area));
  }

  const frame = (
    <section className={`window surface window--${id}${front ? ' front' : ''}`} aria-labelledby={`title-${id}`} tabIndex={-1} onPointerDownCapture={focus} onFocusCapture={focus}>
      <div className="title-bar">
        <div className="drag-strip" role={movable ? 'group' : undefined} tabIndex={movable ? 0 : undefined}
          aria-label={movable ? `${app.title} window. Arrow keys move. Shift and arrow keys resize.` : undefined}
          onKeyDown={moveWithKeys} onDoubleClick={mobile ? undefined : maximize}>
          <ShellIcon name={app.icon} size={17} />
          <h2 id={`title-${id}`}>{app.title}</h2>
        </div>
        <div className="window-actions">
          {!mobile && <>
            <button className="bevel" aria-label={`Minimize ${app.title}`} title="Minimize" onClick={minimize}><Icon name="minimize" size={15} /></button>
            <button className="bevel" aria-label={`${maximized ? 'Restore' : 'Maximize'} ${app.title}`} title={maximized ? 'Restore' : 'Maximize'} onClick={maximize}><Icon name={maximized ? 'restore' : 'maximize'} size={14} /></button>
          </>}
          <button className="bevel" aria-label={`Close ${app.title}`} title="Close" onClick={close}><Icon name="close" size={15} /></button>
        </div>
      </div>
      {children}
    </section>
  );

  return (
    <Rnd
      className={mobile ? 'mobile-window' : undefined}
      size={mobile ? { width: '100%', height: 'auto' } : { width: Math.max(1, bounds.width), height: Math.max(1, bounds.height) }}
      position={mobile ? { x: 0, y: 0 } : { x: bounds.x, y: bounds.y }}
      bounds="parent"
      style={{ zIndex: layer, display: shown ? undefined : 'none' }}
      minWidth={mobile ? 0 : minimumWidth}
      minHeight={mobile ? 0 : 250}
      maxWidth={mobile || maximized ? undefined : Math.max(1, area.width - 20)}
      maxHeight={mobile || maximized ? undefined : Math.max(1, area.height - 20)}
      dragHandleClassName="drag-strip"
      disableDragging={mobile || maximized}
      enableResizing={!mobile && !maximized}
      resizeHandleClasses={{ bottomRight: 'resize-grip' }}
      onDragStop={(_, data) => move(fitBox({ ...bounds, x: data.x, y: data.y }, area))}
      onResizeStop={(_, __, element, ___, position) => move(fitBox({
        ...position, width: element.offsetWidth, height: element.offsetHeight,
      }, area))}
    >
      {frame}
    </Rnd>
  );
}

function ResumeLink({ className, download = false, children }: { className?: string; download?: boolean; children: ReactNode }) {
  return <a className={className} href={person.links.resume} {...(download ? { download: 'Luca-Netter-Resume.pdf' } : { target: '_blank', rel: 'noreferrer' })}>{children}</a>;
}

function About() {
  return <div className="document">
    <div className="document-mark"><Icon name="user" size={30} /></div>
    <h1>{person.name}</h1>
    <p className="document-lead">Mechanical engineering student at {person.university}, graduating in {person.graduation}.</p>
    <p>I’m interested in how software and design decisions translate into physical systems, from CAD assessment and building services to equipment purchasing.</p>
    <div className="document-actions">
      <ResumeLink className="action primary"><Icon name="file" size={17} />View résumé PDF</ResumeLink>
      <ResumeLink download className="action bevel"><Icon name="download" size={17} />Download PDF</ResumeLink>
    </div>
    <h2>Experience</h2>
    <ul className="experience-list">{experience.map(({ employer, role, dates, summary, project }) => <li key={employer}>
      <h3><Link className="text-link" to={projectPath(project)}>{employer}</Link></h3>
      <p className="experience-role">{role} · {dates}</p>
      <p>{summary}</p>
    </li>)}</ul>
    <h2>Areas of interest</h2>
    <ul className="interest-list">{person.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
  </div>;
}

function Clubs() {
  return <div className="explorer">
    <div className="path-bar"><Icon name="folder" size={18} /><span>Clubs</span></div>
    <div className="document">
      <ul className="experience-list" aria-label="Clubs and extracurriculars">{clubs.map(({ name, role, dates, summary }) => <li key={name}>
        <h3>{name}</h3>
        <p className="experience-role">{role} · {dates}</p>
        <p>{summary}</p>
      </li>)}</ul>
    </div>
    <div className="window-status"><span>{clubs.length} items</span><span>{person.university}</span></div>
  </div>;
}

function Contact() {
  const channels: { name: string; description: string; icon: IconName; href: string }[] = [
    { name: 'Email', description: person.email, icon: 'mail', href: `mailto:${person.email}` },
    { name: 'LinkedIn', description: person.name, icon: 'user', href: person.links.linkedin },
    { name: 'GitHub', description: 'github.com/lucanetter', icon: 'terminal', href: person.links.github },
  ];
  return <div className="document">
    <div className="document-mark"><Icon name="mail" size={30} /></div>
    <h1>Contact</h1>
    <p className="document-lead">Get in touch about engineering work, research, or project collaboration.</p>
    <div className="document-links">
      {channels.map(({ name, description, icon, href }) => <a key={name} href={href} {...(name === 'Email' ? {} : { target: '_blank', rel: 'noreferrer' })}>
        <Icon name={icon} size={22} /><span><strong>{name}</strong><small>{description}</small></span><Icon name="external" size={16} />
      </a>)}
    </div>
  </div>;
}

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000 * 15);
    return () => window.clearInterval(timer);
  }, []);
  const date = now.toLocaleDateString(undefined, { dateStyle: 'full' });
  const time = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
  return <time className="tray-clock" dateTime={now.toISOString()} aria-label={`${date}, ${time}`} title={date}>{time}</time>;
}

type OpenMenu = { kind: 'start' } | { kind: 'context'; position: { x: number; y: number }; items: ShellItem[]; opener: HTMLElement };

function Workspace() {
  const navigate = useNavigate();
  const location = useLocation();
  const route = readRoute(location.pathname);
  const mobile = useSmallScreen();
  const stage = useRef<HTMLElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const routedApp = useRef<AppId | null>(null);
  const [menu, setMenu] = useState<OpenMenu | null>(null);
  const [area, setArea] = useState<Area>({ width: 1440, height: 750 });
  const [state, dispatch] = useReducer(workspaceReducer, undefined, freshWorkspace);
  const [lastProject, setLastProject] = useState<ProjectId>('cad-grader');
  const [lastModel, setLastModel] = useState(cadFiles[0].id);
  const [lastStudy, setLastStudy] = useState(false);
  const [lastArchive, setLastArchive] = useState<{ project?: ProjectId; study?: boolean }>({});
  const [resetVersion, setResetVersion] = useState(0);
  const [terminalVisited, setTerminalVisited] = useState(false);
  const projectId = (route.id === 'projects' ? route.project : undefined) ?? lastProject;
  const archivePage = route.id === 'archive' ? route : lastArchive;
  const modelId = route.model ?? lastModel;
  const study = route.id === 'projects' ? Boolean(route.study) : lastStudy;
  const home = route.id === null;
  const stack = [...state.order].reverse();
  const front = stack.find((id) => state.windows[id].mode === 'open');
  const activeApp = home ? null : mobile ? route.id : front;

  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const measure = () => setArea({ width: element.clientWidth, height: element.clientHeight });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const next = readRoute(location.pathname);
    const entering = next.id !== routedApp.current;
    routedApp.current = next.id;
    if (next.id) dispatch({ type: 'open', id: next.id });
    if (next.id === 'terminal') setTerminalVisited(true);
    if (next.model) setLastModel(next.model);
    if (next.id === 'projects') {
      if (next.project) setLastProject(next.project);
      setLastStudy(Boolean(next.study));
    }
    if (next.id === 'archive') setLastArchive({ project: next.project, study: next.study });
    if (entering && next.id) {
      const frame = requestAnimationFrame(() => {
        stage.current?.querySelector<HTMLElement>(`.window--${next.id}`)?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [location.key, location.pathname]);

  useEffect(() => {
    if (mobile) window.scrollTo(0, 0);
  }, [location.pathname, mobile]);

  useEffect(() => {
    function clickOutside(event: PointerEvent) {
      if (!(event.target instanceof Element) || event.target.closest('[data-shell-menu], #start-button')) return;
      setMenu(null);
    }
    if (!menu) return;
    document.addEventListener('pointerdown', clickOutside);
    return () => document.removeEventListener('pointerdown', clickOutside);
  }, [menu]);

  useEffect(() => {
    function openStart(event: globalThis.KeyboardEvent) {
      if (event.key !== 'Escape' || !event.ctrlKey || event.altKey || event.metaKey) return;
      event.preventDefault();
      setMenu({ kind: 'start' });
    }
    window.addEventListener('keydown', openStart);
    return () => window.removeEventListener('keydown', openStart);
  }, []);

  function pathFor(id: AppId, preserveCase = false) {
    if (id === 'projects') return projectPath(projectId, preserveCase && study);
    if (id === 'cad') return cadPath(modelId);
    if (id === 'archive' && preserveCase && archivePage.project) return projectPath(archivePage.project, archivePage.study);
    return `/${id}`;
  }

  function dismiss(id: AppId, type: 'minimize' | 'close') {
    dispatch({ type, id });
    if (!home && (mobile ? route.id === id : front === id)) {
      const next = stack.find((candidate) => candidate !== id && state.windows[candidate].mode === 'open');
      navigate(next ? pathFor(next, true) : '/workspace', { replace: true });
    }
    requestAnimationFrame(() => {
      const returnTo = document.getElementById(type === 'minimize' ? `task-${id}` : `shortcut-${id}`)
        ?? startButton.current;
      if (returnTo?.getClientRects().length) returnTo.focus({ preventScroll: true });
      else startButton.current?.focus({ preventScroll: true });
    });
  }

  function resetWorkspace() {
    dispatch({ type: 'reset' });
    setResetVersion((version) => version + 1);
    setLastProject('cad-grader');
    setLastStudy(false);
    setLastArchive({});
    setLastModel(cadFiles[0].id);
    navigate('/');
    startButton.current?.focus({ preventScroll: true });
  }

  function dismissMenu(returnFocus: boolean) {
    if (returnFocus) (menu?.kind === 'context' ? menu.opener : startButton.current)?.focus({ preventScroll: true });
    setMenu(null);
  }

  function contextMenu(event: MouseEvent, items: ShellItem[]) {
    event.preventDefault();
    event.stopPropagation();
    if (!(event.currentTarget instanceof HTMLElement)) return;
    const anchor = event.currentTarget.getBoundingClientRect();
    setMenu({ kind: 'context', items, opener: event.currentTarget, position: {
      x: event.clientX || anchor.left,
      y: event.clientY || anchor.bottom,
    } });
  }

  function taskMenu(event: MouseEvent, id: AppId) {
    const entry = state.windows[id];
    const open = () => navigate(pathFor(id, true));
    const items: ShellItem[] = entry.mode === 'minimized' || home || activeApp !== id
      ? [{ label: 'Show window', icon: 'restore', run: open }]
      : [];
    if (!mobile && entry.mode === 'open' && !home) {
      items.push({ label: 'Minimize', icon: 'minimize', run: () => dismiss(id, 'minimize') });
      items.push({ label: entry.maximized ? 'Restore size' : 'Maximize', icon: entry.maximized ? 'restore' : 'maximize', run: () => {
        open();
        dispatch({ type: 'maximize', id });
        requestAnimationFrame(() => document.getElementById(`task-${id}`)?.focus());
      } });
    }
    items.push({ label: 'Close', icon: 'close', separator: items.length > 0, run: () => dismiss(id, 'close') });
    contextMenu(event, items);
  }

  const resumeItem: ShellItem = { label: 'Résumé.pdf', icon: 'file', href: person.links.resume };
  const desktopItems: ShellItem[] = [
    { id: 'shortcut-projects', label: 'Projects', icon: 'folder', to: pathFor('projects') },
    { id: 'shortcut-cad', label: 'CAD Studio', icon: 'cad', to: pathFor('cad') },
    resumeItem,
    { id: 'shortcut-about', label: 'About Luca', icon: 'user', to: '/about' },
    { id: 'shortcut-terminal', label: 'LAB Terminal', icon: 'terminal', to: '/terminal' },
    { id: 'shortcut-contact', label: 'Contact', icon: 'mail', to: '/contact' },
  ];
  const folders: ShellItem[] = [
    { id: 'shortcut-clubs', label: 'Clubs', icon: 'folder', to: '/clubs', separator: true },
    { id: 'shortcut-archive', label: 'Coding Archive', icon: 'archive', to: '/archive' },
  ];
  const desktopItem: ShellItem = { label: 'Show desktop', icon: 'desktop', to: '/' };
  const resetItem: ShellItem = { label: 'Reset workspace', icon: 'reset', run: resetWorkspace };

  return <>
    <main className={`desktop${home ? ' desktop-idle' : ''}`} ref={stage} aria-label="LAB OS desktop" tabIndex={-1}
      onContextMenu={(event) => {
        if (!(event.target instanceof Element) || event.target.closest('.window')) return;
        contextMenu(event, [desktopItems[0], desktopItems[1], { ...resetItem, separator: true }]);
      }}>
      {(!mobile || home) && <DesktopHome items={desktopItems} folders={folders} onMenu={contextMenu} />}
      {appIds.map((id) => {
        const entry = state.windows[id];
        const shown = !home && (mobile ? id === route.id : entry.mode === 'open');
        const render3D = shown && activeApp === id;
        if (id !== 'terminal' && !shown && (!isExplorer(id) || entry.mode === 'closed')) return null;
        if (id === 'terminal' && !terminalVisited) return null;
        return <Frame key={id} id={id} area={area} shown={shown} mobile={mobile} box={entry.box} maximized={entry.maximized}
          front={mobile || front === id} layer={10 + state.order.indexOf(id)}
          focus={() => { if (!mobile && entry.mode === 'open' && front !== id) dispatch({ type: 'focus', id }); }}
          move={(box) => dispatch({ type: 'bounds', id, box })}
          maximize={() => dispatch({ type: 'maximize', id })}
          minimize={() => dismiss(id, 'minimize')}
          close={() => dismiss(id, 'close')}>
          {id === 'projects' && <ProjectExplorer key={resetVersion} id={projectId} study={study} visible={shown} />}
          {id === 'archive' && <ProjectExplorer key={resetVersion} id={archivePage.project} study={Boolean(archivePage.study)} visible={shown} archive />}
          {id === 'cad' && <CadStudio modelId={modelId} active={render3D} />}
          {id === 'clubs' && <Clubs />}
          {id === 'about' && <About />}
          {id === 'contact' && <Contact />}
          {id === 'terminal' && <Suspense fallback={<p className="terminal-loading">Opening terminal…</p>}>
            <Terminal visible={shown} navigate={navigate} />
          </Suspense>}
        </Frame>;
      })}
    </main>
    <footer className="taskbar" aria-label="Workspace taskbar">
      <button id="start-button" ref={startButton} className="start-button bevel" type="button" aria-haspopup="menu"
        aria-expanded={menu?.kind === 'start'} aria-controls={menu?.kind === 'start' ? 'start-menu' : undefined}
        onClick={() => setMenu(menu?.kind === 'start' ? null : { kind: 'start' })}>
        <ShellIcon name="logo" size={22} /><strong>Start</strong>
      </button>
      <nav className="quick-launch" aria-label="Quick launch">
        <Link to={home && front ? pathFor(front, true) : '/'} aria-label={home && front ? 'Restore windows' : 'Show desktop'} title={home && front ? 'Restore windows' : 'Show desktop'}><ShellIcon name="desktop" size={18} /></Link>
        <Link to={pathFor('cad')} aria-label="Launch CAD Studio" title="CAD Studio"><ShellIcon name="cad" size={18} /></Link>
        <ResumeLink className="quick-resume"><span className="sr-only">View résumé PDF</span><ShellIcon name="file" size={18} /></ResumeLink>
      </nav>
      <div className="task-list" aria-label="Open windows">
        {appIds.filter((id) => state.windows[id].mode !== 'closed').map((id) => {
          const app = applications[id];
          return <Link id={`task-${id}`} key={id} className={`task-item bevel${activeApp === id ? ' selected' : ''}`} to={pathFor(id, true)}
            aria-current={activeApp === id ? 'true' : undefined} aria-label={app.title} title={app.title} onContextMenu={(event) => taskMenu(event, id)}
            onClick={(event) => {
              if (mobile || activeApp !== id || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              dismiss(id, 'minimize');
            }}>
            <ShellIcon name={app.icon} size={17} /><span>{app.title}</span>
          </Link>;
        })}
      </div>
      <div className="system-tray"><Link to="/about" title="About Luca Netter" aria-label="Workstation profile"><ShellIcon name="user" size={16} /></Link><Clock /></div>
    </footer>
    {menu?.kind === 'start' && <ShellMenu items={[...desktopItems, ...folders, { ...desktopItem, separator: true }, resetItem]} onDismiss={dismissMenu} />}
    {menu?.kind === 'context' && <ShellMenu items={menu.items} position={menu.position} onDismiss={dismissMenu} />}
  </>;
}

export default function App() {
  return <HashRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Workspace /></HashRouter>;
}
