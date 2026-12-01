import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { asset, codingProjects, projects, type Project, type ProjectId } from './content';
import { PaperReader } from './PaperReader';
import { projectPath } from './workspace';

function Preview({ project }: { project: Project }) {
  if (!project.image) return project.workflow && <figure className="flow-diagram">
    <div className="flow-head"><Icon name={project.icon} size={28} /><span>{project.id === 'space-simulations' ? 'SIMULATION SKETCHES' : 'WORKFLOW'}</span></div>
    <ol>{project.workflow.map(({ label, detail }) => <li key={label}><strong>{label}</strong><span>{detail}</span></li>)}</ol>
  </figure>;
  return <figure className="project-figure">
    <img src={project.image.src} alt={project.image.alt} />
    <figcaption>{project.image.caption}</figcaption>
  </figure>;
}

function ProjectTree({ id, study, items, directory }: { id: ProjectId; study: boolean; items: readonly Project[]; directory: string }) {
  const navigate = useNavigate();
  const pickerId = useId();
  return <nav className="project-tree" aria-label="Project files">
    <div className="pane-heading"><span>Project files</span><span className="file-count">{items.length} ITEMS</span></div>
    <div className="mobile-project-picker">
      <label htmlFor={pickerId}>Project file</label>
      <span>
        <select id={pickerId} value={id} onChange={(event) => {
          const next = items.find((project) => project.id === event.currentTarget.value);
          if (next) navigate(projectPath(next.id));
        }}>
          {items.map((project) => <option value={project.id} key={project.id}>{project.treeName}</option>)}
        </select>
        <Icon name="down" size={15} />
      </span>
    </div>
    <div className="tree-directory"><Icon name="down" size={13} /><Icon name="folder" size={18} />{directory}</div>
    <ul>{items.map((project) => <li key={project.id}>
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
    <div className="pane-heading">{project.publication ? 'Research brief' : 'Project brief'}</div>
    <div className="summary-body">
      <ProjectIntro project={project} className="desktop-project-intro" />
      <dl className="properties">
        {project.publication && <Property label="Publication"><strong>{project.publication.venue}</strong><br />{project.publication.authors}</Property>}
        <Property label="My role">{project.role}</Property>
        {project.publication && <Property label="Key result">{project.objective}</Property>}
        <Property label="Tools"><ul className="tool-list">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></Property>
        <Property label="Status"><span className="project-status"><i />{project.status}</span></Property>
        {!project.publication && <Property label={project.id === 'swvcs' ? 'Key result' : 'Objective'}>{project.objective}</Property>}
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
      <h1 tabIndex={-1}>{project.title}</h1><p>{project.summary}</p>
    </header>
    <div className="study-layout">
      <div>{studySections.map(([field, title]) => project.study[field] && <section key={field}><h2>{title}</h2><p>{project.study[field]}</p></section>)}</div>
      <aside aria-label="Project artifacts">
        {project.publication && <div className="artifact-note publication-note">
          <h2><cite>{project.publication.title}</cite></h2>
          <p>{project.publication.authors}</p>
          <p>{project.publication.venue}</p>
          <a className="action primary" href={project.publication.pdf} target="_blank" rel="noreferrer"><Icon name="file" size={17} />Read paper (PDF)</a>
        </div>}
        {(!project.publication || project.image) && <Preview project={project} />}
        {project.id === 'vehicle-data-analyzer' && <figure className="extra-image"><img loading="lazy" src={asset('images/vehicle_dynamics_2.png')} alt="Example plot produced by the vehicle data dashboard" /></figure>}
        {project.links?.map((link) => <a className="text-link study-file" key={link.href} href={link.href} target="_blank" rel="noreferrer" download={link.download}><Icon name="external" size={16} />{link.label}</a>)}
      </aside>
    </div>
  </article>;
}

export function ProjectExplorer({ id, study, visible, archive = false }: { id?: ProjectId; study: boolean; visible: boolean; archive?: boolean }) {
  const items = archive ? codingProjects : projects;
  const project = items.find((item) => item.id === id) ?? (archive ? undefined : projects[0]);
  const content = useRef<HTMLDivElement>(null);
  const priorStudy = useRef(false);
  useEffect(() => {
    if (content.current) content.current.scrollTop = 0;
    if (visible && study && !priorStudy.current) content.current?.querySelector<HTMLElement>('.case-study h1')?.focus({ preventScroll: true });
    priorStudy.current = study;
  }, [id, study, visible]);

  if (!project) return <div className="explorer">
    <div className="path-bar"><Icon name="archive" size={18} /><span>Coding Archive</span></div>
    <div className="document">
      <nav className="document-links archive-files" aria-label="Coding projects">
        {items.map((item) => <Link to={projectPath(item.id)} key={item.id}>
          <Icon name={item.icon} size={24} />
          <span><strong>{item.title}</strong><small>{item.summary}</small></span>
          <Icon name="chevron" size={16} />
        </Link>)}
      </nav>
    </div>
    <div className="window-status"><span>{items.length} items</span></div>
  </div>;

  return <div className="explorer">
    <div className={`path-bar${study ? ' study-path' : ''}`} aria-label="Current project">
      <Icon name={archive ? 'archive' : 'folder'} size={18} />
      {archive ? <Link to="/archive" className="text-link">Coding Archive</Link> : <span>Projects</span>}
      <Icon name="chevron" size={12} />
      <span className="path-current">{project.title}</span>
      {study && <><Icon name="chevron" size={12} /><span className="path-detail">Case study</span></>}
      <div className={`path-actions${project.publication ? ' has-paper' : ''}`}>
        {!study && <Link className="path-case-link bevel" to={projectPath(project.id, true)}><Icon name="file" size={15} />Case study</Link>}
      </div>
    </div>
    <div className="explorer-content" ref={content} tabIndex={0} aria-label="Project content">
      <div className={`project-layout${study ? ' showing-study' : ''}`}>
        <ProjectTree id={project.id} study={study} items={items} directory={archive ? 'Coding Archive' : 'Portfolio'} />
        {!study && <ProjectIntro project={project} className="mobile-project-intro" />}
        {study ? <CaseStudy project={project} /> : <>
          {project.publication ? <PaperReader key={project.publication.pdf} paper={project.publication} /> : <section className="inspection-pane" aria-label="Project preview">
            <div className="pane-heading">Project preview</div><Preview project={project} />
          </section>}
          <Summary project={project} />
        </>}
      </div>
    </div>
    <div className="window-status"><span><i />{study ? 'Case study open' : 'Project loaded'}</span><span>{project.category}</span></div>
  </div>;
}
