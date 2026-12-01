import { cadFiles, codingProjects, projects, type ProjectId } from './content';
import type { IconName } from './Icon';

export type AppId = 'projects' | 'cad' | 'clubs' | 'archive' | 'about' | 'terminal' | 'contact';
export type Box = { x: number; y: number; width: number; height: number };
export type Area = Pick<Box, 'width' | 'height'>;
export type WindowState = { box?: Box; mode: 'open' | 'minimized' | 'closed'; maximized: boolean };
type Workbench = { windows: Record<AppId, WindowState>; order: AppId[] };
export const applications: Record<AppId, { title: string; label: string; icon: IconName }> = {
  projects: { title: 'Project Explorer', label: 'Projects', icon: 'folder' },
  cad: { title: 'CAD Studio', label: 'CAD', icon: 'cad' },
  clubs: { title: 'Clubs', label: 'Clubs', icon: 'folder' },
  archive: { title: 'Coding Archive', label: 'Coding Archive', icon: 'archive' },
  about: { title: 'About Luca', label: 'About', icon: 'user' },
  terminal: { title: 'LAB Terminal', label: 'Terminal', icon: 'terminal' },
  contact: { title: 'Contact', label: 'Contact', icon: 'mail' },
};
export const appIds = Object.keys(applications) as AppId[];

export function freshWorkspace(): Workbench {
  return {
    windows: {
      projects: { mode: 'closed', maximized: false },
      cad: { mode: 'closed', maximized: false },
      clubs: { mode: 'closed', maximized: false },
      archive: { mode: 'closed', maximized: false },
      about: { mode: 'closed', maximized: false },
      terminal: { mode: 'closed', maximized: false },
      contact: { mode: 'closed', maximized: false },
    },
    order: [...appIds],
  };
}

type WindowAction =
  | { type: 'open' | 'focus' | 'close' | 'minimize' | 'maximize'; id: AppId }
  | { type: 'bounds'; id: AppId; box: Box }
  | { type: 'reset' };

export function workspaceReducer(state: Workbench, action: WindowAction): Workbench {
  if (action.type === 'reset') return freshWorkspace();
  const id = action.id;
  const previous = state.windows[id];
  let next = previous;
  if (action.type === 'open') next = { ...previous, mode: 'open' };
  if (action.type === 'close') next = { mode: 'closed', maximized: false };
  if (action.type === 'minimize') next = { ...previous, mode: 'minimized' };
  if (action.type === 'maximize') next = { ...previous, maximized: !previous.maximized };
  if (action.type === 'bounds') next = { ...previous, box: action.box };
  const promote = action.type === 'focus' || action.type === 'open' || action.type === 'maximize';
  return {
    windows: { ...state.windows, [id]: next },
    order: promote ? [...state.order.filter((item) => item !== id), id] : state.order,
  };
}

const margin = 10;

export function fitBox(box: Box, area: Area): Box {
  const width = Math.min(box.width, Math.max(1, area.width - margin * 2));
  const height = Math.min(box.height, Math.max(1, area.height - margin * 2));
  return {
    width, height,
    x: Math.round(Math.max(margin, Math.min(box.x, area.width - width - margin))),
    y: Math.round(Math.max(margin, Math.min(box.y, area.height - height - margin))),
  };
}

export function isExplorer(id: AppId) {
  return id === 'projects' || id === 'cad' || id === 'archive';
}

export function initialBox(id: AppId, area: Area): Box {
  if (isExplorer(id)) {
    const x = area.width >= 1200 ? 130 : 104;
    const width = Math.min(1370, area.width - x - (area.width >= 1200 ? 38 : 22));
    const height = Math.min(707, Math.max(400, area.height - 66));
    return fitBox({ width, height, x: Math.max(x, Math.round((area.width - width + 88) / 2)), y: id === 'cad' ? 55 : 47 }, area);
  }
  const width = id === 'terminal' ? 680 : 550;
  const height = id === 'terminal' ? 420 : 500;
  return fitBox({ x: Math.max(105, (area.width - width) * 0.69), y: id === 'terminal' ? 106 : 82, width, height }, area);
}

export function projectPath(id: ProjectId, study = false) {
  const section = codingProjects.some((item) => item.id === id) ? 'archive' : 'projects';
  return `/${section}/${id}${study ? '/case-study' : ''}`;
}

export function cadPath(id: string) {
  return `/cad/${id}`;
}

export function readRoute(pathname: string): { id: AppId | null; project?: ProjectId; study?: boolean; model?: string } {
  const [, section, slug, detail] = pathname.split('/');
  if (!section || section === 'workspace') return { id: null };
  if (section === 'about' || section === 'contact' || section === 'terminal' || section === 'clubs') return { id: section };
  if (section === 'cad' || section === 'models') {
    const model = cadFiles.find((file) => slug === file.id || slug === `luca-netter-${file.id}` || slug === `mortise-lock-${file.id}`);
    return { id: 'cad', model: model?.id };
  }
  if (section === 'projects' && slug === 'baja-sae') return { id: 'clubs' };
  if (section === 'projects' && ['cad-archive', 'vehicle-data-analyzer'].includes(slug)) {
    return { id: 'archive', project: 'vehicle-data-analyzer', study: true };
  }
  const codingProject = codingProjects.find((item) => item.id === slug)?.id;
  if (section === 'archive' || (section === 'projects' && codingProject)) {
    return { id: 'archive', project: codingProject, study: detail === 'case-study' && Boolean(codingProject) };
  }
  const project = projects.find((item) => item.id === slug)?.id;
  return { id: 'projects', project, study: Boolean(project && detail === 'case-study') };
}
