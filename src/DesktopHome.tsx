import { Link } from 'react-router-dom';
import { projects, person } from './content';
import { ShellIcon } from './ShellIcon';
import type { ShellItem } from './ShellMenu';
import { projectPath } from './workspace';
import type { MouseEvent } from 'react';

function Shortcut({ item, onMenu }: { item: ShellItem; onMenu: (event: MouseEvent, items: ShellItem[]) => void }) {
  const body = <><ShellIcon name={item.icon} size={33} /><span>{item.label}</span></>;
  const props = {
    id: item.id,
    className: 'desktop-icon',
    onContextMenu: (event: MouseEvent) => onMenu(event, [{ ...item, id: undefined, label: `Open ${item.label}` }]),
  };
  if (item.href) return <a {...props} href={item.href} target="_blank" rel="noreferrer">{body}</a>;
  return <Link {...props} to={item.to ?? '/'}>{body}</Link>;
}

export function DesktopHome({ items, folders, onMenu }: { items: ShellItem[]; folders: ShellItem[]; onMenu: (event: MouseEvent, items: ShellItem[]) => void }) {
  return <>
    <div className="desktop-contents">
      <nav className="desktop-icons" aria-label="Desktop applications">
        {items.map((item) => <Shortcut key={item.label} item={item} onMenu={onMenu} />)}
      </nav>
      <nav className="desktop-icons project-icons" aria-label="Project shortcuts">
        {projects.map((project) => <Shortcut key={project.id}
          item={{ label: project.treeName, icon: project.icon, to: projectPath(project.id) }} onMenu={onMenu} />)}
        {folders.map((item) => <Shortcut key={item.label} item={item} onMenu={onMenu} />)}
      </nav>
    </div>
    <aside className="wallpaper-signature" aria-label="Workstation owner">
      <ShellIcon name="logo" size={45} />
      <div><strong>LAB OS</strong><span>{person.name} · {person.field}</span><span>{person.university}</span></div>
    </aside>
  </>;
}
