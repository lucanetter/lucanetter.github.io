import type { ReactNode } from 'react';
import type { IconName } from './Icon';

const ink = '#152836';
const mint = '#8cc6c0';
const pale = '#d8eee1';
const navy = '#31516e';
const gold = '#dbab55';
const cream = '#ffdf92';
const paper = '#f3edcf';

const glyphs: Partial<Record<IconName, ReactNode>> = {
  chart: <><path fill={ink} d="M2 3h28v26H2Z"/><path fill={paper} d="M4 5h24v22H4Z"/><path fill={navy} d="M7 8h2v15h16v2H7Z"/><path fill={gold} d="M11 18h3v4h-3Zm5-4h3v8h-3Zm5-5h3v13h-3Z"/></>,
  logo: <><path fill={ink} d="M13 2h6v2h4v2h4v2h2v15h-2v2h-4v2h-4v2h-6v-2H9v-2H5v-2H3V8h2V6h4V4h4Z"/><path fill={cream} d="M13 4h6v2h4v2h4v2h-4v2h-4v2h-6v-2H9v-2H5V8h4V6h4Z"/><path fill={gold} d="M5 12h4v2h4v2h2v11h-2v-2H9v-2H5Z"/><path fill={navy} d="M17 16h2v-2h4v-2h4v11h-4v2h-4v2h-2Z"/><path fill={pale} d="M13 6h4v2h4v2h-4V8h-4Z"/></>,
  folder: <><path fill={ink} d="M2 5h12l3 3h13v19H2Z"/><path fill={gold} d="M4 7h9l3 3h12v14H4Z"/><path fill={cream} d="M4 7h9l2 2H4Zm1 5h24v12H5Z"/><path fill={gold} d="M5 23h24v3H5Z"/><path fill={paper} d="M6 12h22v2H6Z"/></>,
  cad: <><path fill={ink} d="M1 3h30v22H21v2h6v3H5v-3h6v-2H1Z"/><path fill={pale} d="M2 4h28v2H2Zm0 2h2v17H2Z"/><path fill={mint} d="M4 6h25v17H4Zm9 19h7v2h5v2H7v-2h6Z"/><path fill={navy} d="M6 7h21v14H6Z"/><path fill={cream} d="m16 8 7 4v5l-7 4-7-4v-5Z"/><path fill={gold} d="m10 13 6 3v4l-6-4Zm7 3 5-3v4l-5 3Z"/><path fill={ink} d="m10 12 6 3 6-3v1l-5 3v4h-2v-4l-5-3Z"/></>,
  desktop: <><path fill={ink} d="M1 3h30v21H21v3h6v3H5v-3h6v-3H1Z"/><path fill={paper} d="M3 5h26v17H3Zm10 19h6v4h6v1H7v-1h6Z"/><path fill={navy} d="M5 7h22v12H5Z"/><path fill={mint} d="M7 9h4v4H7Zm0 6h4v2H7Z"/><path fill={gold} d="M6 20h20v1H6Z"/></>,
  file: <><path fill={ink} d="M6 1h15v2h2v2h2v2h2v23H6Z"/><path fill={paper} d="M8 3h12v7h5v18H8Z"/><path fill={gold} d="M21 4h1v2h2v2h-3Z"/><path fill={navy} d="M11 13h11v2H11Zm0 4h11v2H11Zm0 4h8v2h-8Z"/><path fill="#b9694c" d="M8 24h17v4H8Z"/></>,
  user: <><path fill={ink} d="M1 5h30v22H1Z"/><path fill={paper} d="M3 7h26v18H3Z"/><path fill={navy} d="M4 8h24v3H4ZM6 13h8v6H6Zm-1 7h10v4H5Z"/><path fill={cream} d="M8 14h4v4H8Z"/><path fill={gold} d="M17 14h9v2h-9Zm0 4h9v2h-9Zm0 4h6v2h-6Z"/></>,
  terminal: <><path fill={ink} d="M1 4h30v24H1Z"/><path fill={mint} d="M3 6h26v20H3Z"/><path fill={navy} d="M4 7h24v4H4Z"/><path fill="#142d33" d="M4 12h24v13H4Z"/><path fill={pale} d="M7 14h2v2h2v2H9v2H7v-2h2v-2H7Zm7 6h7v2h-7Z"/><path fill={paper} d="M24 8h3v2h-3Z"/></>,
  mail: <><path fill={ink} d="M1 6h30v21H1Z"/><path fill={paper} d="M3 8h26v17H3Z"/><path fill={gold} d="M3 8h26L16 19Z"/><path stroke={ink} fill="none" strokeWidth="1.4" d="m3 9 13 11L29 9M3 24l8-8m18 8-8-8"/></>,
  cube: <><path fill={ink} d="m16 2 14 7v15l-14 7-14-7V9Z"/><path fill={pale} d="m16 4 11 6-11 6-11-6Z"/><path fill={mint} d="m4 12 11 6v10L4 23Z"/><path fill={navy} d="m17 18 11-6v11l-11 5Z"/><path fill={gold} d="M21 20h3v3h-3Z"/></>,
  chip: <><path fill={ink} d="M8 2h3v4h4V2h3v4h4V2h3v4h3v3h4v3h-4v3h4v3h-4v3h4v3h-4v4h-3v4h-3v-4h-4v4h-3v-4h-4v4H8v-4H4v-4H0v-3h4v-3H0v-3h4v-3H0V9h4V6h4Z"/><path fill={mint} d="M6 8h20v18H6Z"/><path fill={navy} d="M10 11h12v12H10Z"/><path fill={cream} d="M13 13h6v7h-6Z"/><path fill={pale} d="M6 8h20v2H6Z"/></>,
  building: <><path fill={ink} d="M2 13h9V3h11v6h7v20H2Z"/><path fill={gold} d="M4 15h9V5h7v6h7v16H4Z"/><path fill={paper} d="M6 17h3v3H6Zm0 5h3v3H6Zm9-15h3v3h-3Zm0 5h3v3h-3Zm0 5h3v3h-3Zm0 5h3v5h-3Zm7-9h3v3h-3Zm0 5h3v3h-3Zm0 5h3v3h-3Z"/></>,
  wrench: <><path fill={ink} d="M17 2h10v4h-3v4h4V7h3v9l-5 5h-7L8 31H4l-4-4v-5l12-11V7Z"/><path fill={mint} d="M18 4h5l-3 4v5h5l4-3v5l-4 4h-7L7 28H5l-3-3v-2l12-11V8Z"/><path fill={pale} d="M16 8l4-4h3l-3 4v3h-4ZM5 22l9-8 2 2-9 8H5Z"/><path fill={navy} d="M4 24h4v3H4Z"/></>,
  layers: <><path fill={ink} d="M3 24v-4l3-2-3-2v-4l13-8 13 8v4l-3 2 3 2v4l-13 7Z"/><path fill={mint} d="m5 13 11-7 11 7-11 6Z"/><path fill={cream} d="m5 16 11 6 11-6v3l-11 6-11-6Zm0 6 11 6 11-6v1l-11 6-11-6Z"/></>,
  archive: <><path fill={ink} d="M2 4h28v9h-2v16H4V13H2Z"/><path fill={cream} d="M4 6h24v5H4Z"/><path fill={gold} d="M6 13h20v14H6Z"/><path fill={paper} d="M10 16h12v6H10Z"/><path fill={navy} d="M12 18h8v2h-8Z"/></>,
};

export function ShellIcon({ name, size = 32 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 32 32" shapeRendering="crispEdges">
    {glyphs[name] ?? glyphs.file}
  </svg>;
}
