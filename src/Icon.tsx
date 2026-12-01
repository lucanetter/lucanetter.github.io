import type { ReactNode } from 'react';

const icons = {
  chart: <path d="M4 4v16h16M8 16l4-5 4 2 4-7"/>,
  logo: <><path d="M12 2.6 21 7.8v8.4l-9 5.2-9-5.2V7.8Z"/><path d="m3 7.8 9 5.2 9-5.2M12 13v8.4M7.5 5.2l9 5.2v3.7"/></>,
  folder: <><path d="M3 7V5h6l2 2h10v11H3Z" fill="currentColor" fillOpacity=".21"/><path d="M3 10h18M5 18l2-8"/></>,
  user: <><rect x="3" y="5" width="18" height="14" fill="currentColor" fillOpacity=".12"/><circle cx="9" cy="10" r="2"/><path d="M5.7 16c.2-3.4 6.4-3.4 6.6 0M15 9h3m-3 4h3"/></>,
  file: <><path d="M6 3h8l4 4v14H6Z" fill="currentColor" fillOpacity=".14"/><path d="M14 3v5h4M9 12h6m-6 4h6"/></>,
  terminal: <><rect x="3" y="5" width="18" height="14" fill="currentColor" fillOpacity=".13"/><path d="m7 9 3 3-3 3m6 0h4"/></>,
  mail: <><rect x="3" y="6" width="18" height="12" fill="currentColor" fillOpacity=".14"/><path d="m3 7 9 6 9-6"/></>,
  cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" fill="currentColor" fillOpacity=".16"/><path d="m4 7.5 8 4.6 8-4.6M12 12v9"/></>,
  cad: <><rect x="2.5" y="3.5" width="19" height="14" fill="currentColor" fillOpacity=".16"/><path d="m12 6 4.5 2.6v4.2L12 15.4l-4.5-2.6V8.6Zm-4.5 2.6 4.5 2.6 4.5-2.6M12 11.2v4.2M12 18v3m-4 0h8"/></>,
  desktop: <><rect x="2.5" y="4" width="19" height="14" fill="currentColor" fillOpacity=".14"/><path d="M3 15h18M12 18v3m-4 0h8M6 7h2m-2 4h2"/></>,
  wire: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Zm-8 4.5 8 4.6 8-4.6M12 12v9m0-18v9m-8 4.5 8-4.5 8 4.5"/></>,
  chip: <><rect x="6" y="6" width="12" height="12" fill="currentColor" fillOpacity=".16"/><path d="M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3"/><path d="M10 10h4v4h-4Z"/></>,
  building: <><path d="M4 21V9h7v12M11 21V3h9v18M2 21h20M14 7h3m-3 4h3m-3 4h3m-10-2h1m-1 4h1"/></>,
  wrench: <path d="M15 4a5 5 0 0 0-6 6l-5 5a3 3 0 0 0 4 4l5-5a5 5 0 0 0 6-6l-3 3-3-3Z"/>,
  layers: <><path d="m12 3 9 5-9 5-9-5Z" fill="currentColor" fillOpacity=".18"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
  archive: <><path d="M5 9v11h14V9M3 4h18v5H3Zm7 9h4"/></>,
  deviation: <><path d="M4 18V6h16v12ZM8 15v-3m4 3V8m4 7v-5"/><path d="M4 18h16"/></>,
  inspect: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5M8 10.5h5m-2.5-2.5v5"/></>,
  reset: <><path d="M5 9a8 8 0 1 1 0 6M5 4v5h5"/></>,
  minimize: <path d="M5 16h14"/>,
  maximize: <path d="M5 5h14v14H5Z"/>,
  restore: <path d="M8 5h11v11h-3m-11-8h11v11H5Z"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  chevron: <path d="m9 5 7 7-7 7"/>,
  down: <path d="m5 9 7 7 7-7"/>,
  download: <><path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/></>,
  cursor: <path d="m5 3 13 10-6 1-3 6Z"/>,
  external: <path d="M13 4h7v7m0-7-9 9m7 0v6H5V6h6"/>,
  keyboard: <><rect x="2.5" y="6" width="19" height="12"/><path d="M6 10h1m4 0h1m4 0h1M7 14h10"/></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof icons;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="square" strokeLinejoin="round">{icons[name]}</svg>;
}
