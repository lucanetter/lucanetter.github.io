import { useEffect, useRef, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { asset, cadFiles, projects, type Project, type ProjectId } from './content';
import { GeometryInspector } from './GeometryInspector';
import { cadPath, projectPath } from './workspace';

function FlowDiagram({ project }: { project: Project }) {
  const hardware = project.id === 'weightless';
  const steps = hardware
    ? [{ label: 'Sense', detail: 'HLK-LD2412 radar' }, { label: 'Process', detail: 'ESP32-C3-MINI · UART' }, { label: 'Report', detail: 'Filtered network updates' }]
    : project.id === 'hdr'
      ? [{ label: 'Survey', detail: 'Field measurements' }, { label: 'Calculate', detail: 'HVAC loads and equipment' }, { label: 'Coordinate', detail: 'Duct, pipe, and drawing layouts' }]
      : [{ label: 'Model', detail: 'SolidWorks chassis work' }, { label: 'Analyze', detail: 'Stress and strain' }, { label: 'Prototype', detail: 'Machining and fit-up' }];
  return <figure className="flow-diagram">
    <div className="flow-head"><Icon name={project.icon} size={28} /><span>{hardware ? 'SIGNAL FLOW' : 'WORKFLOW'}</span></div>
    <ol>{steps.map(({ label, detail }) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol>
    <figcaption>{hardware ? 'System overview · FDM-printed enclosure' : 'Illustrated workflow'}</figcaption>
  </figure>;
}

function Preview({ project }: { project: Project }) {
  if (!project.image) return <FlowDiagram project={project} />;
  return <figure className="project-figure">
    <img src={project.image.src} alt={project.image.alt} />
    <figcaption>{project.image.caption}</figcaption>
  </figure>;
}

function ProjectTree({ id, study }: { id: ProjectId; study: boolean }) {
  const navigate = useNavigate();
  return <nav className="project-tree" aria-label="Project files">
    <div className="pane-heading"><span>Project files</span><span className="file-count">{projects.length} ITEMS</span></div>
    <div className="mobile-project-picker">
      <label htmlFor="project-picker">Project file</label>
      <span>
        <select id="project-picker" value={id} onChange={(event) => {
          const next = projects.find((project) => project.id === event.currentTarget.value);
          if (next) navigate(projectPath(next.id));
        }}>
          {projects.map((project) => <option value={project.id} key={project.id}>{project.treeName}</option>)}
        </select>
        <Icon name="down" size={15} />
      </span>
    </div>
    <div className="tree-directory"><Icon name="down" size={13} /><Icon name="folder" size={18} />Portfolio</div>
    <ul>{projects.map((project) => <li key={project.id}>
      <Link to={projectPath(project.id)} aria-current={project.id === id ? (study ? 'location' : 'page') : undefined} className={project.id === id ? 'selected' : undefined}>
        <Icon name={project.icon} size={19} /><span><strong>{project.treeName}</strong><small>{project.category}</small></span>
      </Link>
    </li>)}</ul>
  </nav>;
}

function Property({ label, children }: { label: string; children: ReactNode }) {
  return <div><dt>{label}</dt><dd>{children}</dd></div>;
}

function Summary({ project }: { project: Project }) {
  return <article className="project-summary" aria-label="Project brief">
    <div className="pane-heading">Project brief</div>
    <div className="summary-body">
      <ProjectIntro project={project} className="desktop-project-intro" />
      <dl className="properties">
        <Property label="My role">{project.role}</Property>
        <Property label="Tools"><ul className="tool-list">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></Property>
        <Property label="Status"><span className="project-status"><i />{project.status}</span></Property>
        <Property label={project.publication || project.id === 'swvcs' ? 'Key result' : 'Objective'}>{project.objective}</Property>
      </dl>
      {!project.publication && <Link className="action primary case-link" to={projectPath(project.id, true)}><Icon name="file" size={17} />Read case study</Link>}
    </div>
  </article>;
}

function ProjectIntro({ project, className }: { project: Project; className: string }) {
  return <header className={className}>
    <span className="category-tag"><Icon name={project.icon} size={15} />{project.category}</span>
    <h1>{project.title}</h1>
    <p className="summary-lead">{project.summary}</p>
  </header>;
}

const studySections = [
  ['problem', 'The problem'], ['constraints', 'Engineering constraints'], ['contribution', 'My contribution'],
  ['evidence', 'Evidence and status'], ['next', 'Next steps'],
] as const;

function CaseStudy({ project }: { project: Project }) {
  return <article className="case-study">
    <Link className="text-link" to={projectPath(project.id)}><Icon name="folder" size={17} />Project overview</Link>
    <header><span className="category-tag"><Icon name={project.icon} size={15} />{project.category}</span>
      <h1 id="project-title" tabIndex={-1}>{project.title}</h1><p>{project.summary}</p>
    </header>
    <div className="study-layout">
      <div>{studySections.map(([field, title]) => <section key={field}><h2>{title}</h2><p>{project.study[field]}</p></section>)}</div>
      <aside aria-label="Project artifacts">
        {project.publication && <div className="artifact-note publication-note">
          <h2><cite>{project.publication.title}</cite></h2>
          <p>{project.publication.authors}</p>
          <p>{project.publication.venue}</p>
          <a className="action primary" href={project.publication.pdf} target="_blank" rel="noreferrer"><Icon name="file" size={17} />Read paper (PDF)</a>
        </div>}
        {project.id === 'cad-grader' ? <>
          {project.image && <Preview project={project} />}
          <div className="artifact-note"><Icon name="inspect" size={24} /><h2>Geometry demonstration</h2><p>Rotate the sample bracket and inspect three regions of normalized surface deviation.</p><Link className="action primary" to={projectPath(project.id)}>Open inspector</Link></div>
        </> : <Preview project={project} />}
        {project.id === 'cad-archive' && <figure className="extra-image"><img loading="lazy" src={asset('images/vehicle_dynamics_2.png')} alt="Example plot produced by the vehicle data dashboard" /></figure>}
        {project.links?.map((link) => <a className="text-link study-file" key={link.href} href={link.href} target="_blank" rel="noreferrer" download={link.download}><Icon name="external" size={16} />{link.label}</a>)}
        {project.id === 'cad-archive' && <details className="cad-files" open>
          <summary>SolidWorks exports · 12 STL files</summary>
          <Link className="action primary" to={cadPath(cadFiles[0].id)}><Icon name="cad" size={17} />Open CAD Studio</Link>
          <ul>{cadFiles.map(({ label, href }) => <li key={href}><a href={href} download><Icon name="download" size={15} />{label}</a></li>)}</ul>
        </details>}
      </aside>
    </div>
  </article>;
}

export function ProjectExplorer({ id, study, visible, active }: { id: ProjectId; study: boolean; visible: boolean; active: boolean }) {
  const project = projects.find((item) => item.id === id) ?? projects[0];
  const content = useRef<HTMLDivElement>(null);
  const priorStudy = useRef(false);
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
    if (visible && study && !priorStudy.current) document.getElementById('project-title')?.focus({ preventScroll: true });
    priorStudy.current = study;
  }, [id, study, visible]);

  return <div className="explorer">
    <div className={`path-bar${study ? ' study-path' : ''}`} aria-label="Current project">
      <Icon name="folder" size={18} /><span>Projects</span><Icon name="chevron" size={12} />
      <span className="path-current">{project.title}</span>
      {study && <><Icon name="chevron" size={12} /><span className="path-detail">Case study</span></>}
      <div className="path-actions">
        {project.publication && <a className="path-paper-link bevel" href={project.publication.pdf} target="_blank" rel="noreferrer" aria-label="Read ASEE paper (PDF)"><Icon name="file" size={15} />Paper PDF</a>}
        {!study && <Link className="path-case-link bevel" to={projectPath(project.id, true)}><Icon name="file" size={15} />Case study</Link>}
      </div>
    </div>
    <div className="explorer-content" ref={content} tabIndex={0} aria-label="Project content">
      <div className={`project-layout${study ? ' showing-study' : ''}`}>
        <ProjectTree id={id} study={study} />
        {!study && <ProjectIntro project={project} className="mobile-project-intro" />}
        <div className="inspection-pane" hidden={study || id !== 'cad-grader'}>
          <GeometryInspector active={active && !study && id === 'cad-grader'} />
        </div>
        {study ? <CaseStudy project={project} /> : <>
          {id !== 'cad-grader' && <section className="inspection-pane" aria-label="Project preview">
            <div className="pane-heading">Project preview</div><Preview project={project} />
          </section>}
          <Summary project={project} />
        </>}
      </div>
    </div>
    <div className="window-status"><span><i />{study ? 'Case study open' : 'Project loaded'}</span><span>{project.category}</span></div>
  </div>;
}
