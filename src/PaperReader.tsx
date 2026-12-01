import { useLayoutEffect, useRef, useState } from 'react';
import type { Publication } from './content';
import { Icon } from './Icon';

export function PaperReader({ paper }: { paper: Publication }) {
  const [page, setPage] = useState(1);
  const [zoomed, setZoomed] = useState(false);
  const [failed, setFailed] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const count = paper.pages.length;

  useLayoutEffect(() => {
    viewport.current?.scrollTo(0, 0);
  }, [page]);

  function openPage(number: number) {
    setFailed(false);
    setPage(number);
  }

  return <section className="inspection-pane paper-reader" aria-label="Research paper">
    <div className="pane-heading">
      <span>ASEE conference paper</span>
      <a className="paper-open bevel" href={paper.pdf} target="_blank" rel="noreferrer"><Icon name="external" size={15} />Open PDF</a>
    </div>
    <div className="paper-toolbar">
      <div className="paper-pagination" role="group" aria-label="Paper pages">
        <button type="button" className="bevel" aria-label="Previous page" disabled={page === 1} onClick={() => openPage(page - 1)}><Icon name="chevron" size={16} /></button>
        <label htmlFor="paper-page-number">Page</label>
        <select id="paper-page-number" value={page} onChange={(event) => openPage(Number(event.target.value))}>
          {paper.pages.map((_, index) => <option key={index} value={index + 1}>{index + 1}</option>)}
        </select>
        <span className="paper-page-total">of {count}</span>
        <span className="sr-only" role="status">Page {page} of {count}</span>
        <button type="button" className="bevel" aria-label="Next page" disabled={page === count} onClick={() => openPage(page + 1)}><Icon name="chevron" size={16} /></button>
      </div>
      <button type="button" className="bevel paper-zoom" aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}><Icon name="inspect" size={17} />Zoom</button>
    </div>
    <div className={`paper-viewport${zoomed ? ' zoomed' : ''}`} ref={viewport} tabIndex={0} role="region" aria-label={`Paper page ${page} of ${count}`}>
      {failed
        ? <p role="status">Page unavailable. <a className="text-link" href={paper.pdf} target="_blank" rel="noreferrer">Open the full PDF</a>.</p>
        : <img className="paper-page" src={paper.pages[page - 1]} width="1360" height="1760" alt={`Page ${page} of ${paper.title}`} onError={() => setFailed(true)} />}
    </div>
  </section>;
}
