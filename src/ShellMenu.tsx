import { useLayoutEffect, useRef, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import type { IconName } from './Icon';
import { ShellIcon } from './ShellIcon';
import { Icon } from './Icon';

export type ShellItem = {
  id?: string;
  label: string;
  icon: IconName;
  to?: string;
  href?: string;
  run?: () => void;
  separator?: boolean;
};

type MenuProps = {
  items: ShellItem[];
  position?: { x: number; y: number };
  onDismiss: (returnFocus: boolean) => void;
};

export function ShellMenu({ items, position, onDismiss }: MenuProps) {
  const menu = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const element = menu.current;
    if (!element) return;
    if (position) {
      const padding = 4;
      element.style.left = `${Math.max(padding, Math.min(position.x, window.innerWidth - element.offsetWidth - padding))}px`;
      element.style.top = `${Math.max(padding, Math.min(position.y, window.innerHeight - element.offsetHeight - padding))}px`;
    }
    element.querySelector<HTMLElement>('[role="menuitem"]')?.focus({ preventScroll: true });
  }, [position]);

  function handleKey(event: KeyboardEvent<HTMLElement>) {
    const actions = Array.from(menu.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const index = actions.indexOf(document.activeElement as HTMLElement);
    const end = actions.length - 1;
    if (event.key === 'ArrowDown') actions[index === end ? 0 : index + 1]?.focus();
    else if (event.key === 'ArrowUp') actions[index <= 0 ? end : index - 1]?.focus();
    else if (event.key === 'Home') actions[0]?.focus();
    else if (event.key === 'End') actions[end]?.focus();
    else if (event.key === 'Escape') onDismiss(true);
    else if (event.key === 'Tab') { onDismiss(true); return; }
    else if (event.key === ' ' && document.activeElement instanceof HTMLAnchorElement) document.activeElement.click();
    else return;
    event.preventDefault();
  }

  const start = !position;
  return <nav ref={menu} id={start ? 'start-menu' : undefined} aria-label={start ? 'Start menu' : 'Context menu'}
    className={`shell-menu ${start ? 'start-menu' : 'context-menu'}`} role="menu" data-shell-menu="" onKeyDown={handleKey}>
    {start && <div className="start-banner" aria-hidden="true"><strong>LAB OS</strong></div>}
    <div className="shell-menu-items" role="none">
      {items.map(({ label, icon, to, href, run, separator }) => {
        const decoration = ['reset', 'minimize', 'maximize', 'restore', 'close'].includes(icon);
        const body = <>{decoration ? <Icon name={icon} size={18} /> : <ShellIcon name={icon} size={start ? 25 : 19} />}<span>{label}</span></>;
        const dismiss = () => onDismiss(Boolean(href));
        return <div key={label} role="none" className={separator ? 'menu-section' : undefined}>
          {href ? <a role="menuitem" tabIndex={-1} href={href} target="_blank" rel="noreferrer" onClick={dismiss}>{body}</a>
            : to ? <Link role="menuitem" tabIndex={-1} to={to} onClick={dismiss}>{body}</Link>
              : <button role="menuitem" tabIndex={-1} type="button" onClick={() => { dismiss(); run?.(); }}>{body}</button>}
        </div>;
      })}
    </div>
  </nav>;
}
