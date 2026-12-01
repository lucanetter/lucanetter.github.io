import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, type NavigateFunction } from 'react-router-dom';
import { codingProjects, person, projects } from './content';
import { projectPath } from './workspace';

type Entry = { command: string; output: string[]; links?: { title: string; url: string; external?: boolean }[] };
const commands = ['help', 'desktop', 'cad', 'projects', 'archive', 'clubs', 'open <project-id>', 'about', 'resume', 'contact', 'clear'];
const allProjects = [...projects, ...codingProjects];

export default function Terminal({ visible, navigate }: { visible: boolean; navigate: NavigateFunction }) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const [draft, setDraft] = useState('');
  const [input, setInput] = useState('');
  const transcript = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = transcript.current;
    if (element && visible) element.scrollTop = element.scrollHeight;
  }, [entries, visible]);

  function submit(event: FormEvent) {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;
    const key = value.toLowerCase().replace(/\s+/g, ' ');
    setHistory((previous) => [...previous, value]);
    setCursor(-1);
    setDraft('');
    setInput('');
    const entry: Entry = { command: value, output: [] };
    const project = key.startsWith('open ') ? allProjects.find((item) => item.id === key.slice(5)) : undefined;
    if (key === 'clear') {
      setEntries([]);
      return;
    }
    if (key === 'help') {
      entry.output = commands;
    } else if (key === 'desktop' || key === 'cad') {
      entry.output = [key === 'cad' ? 'CAD Studio opened.' : 'Desktop restored.'];
      navigate(key === 'cad' ? '/cad' : '/');
    } else if (key === 'projects' || key === 'archive') {
      const items = key === 'archive' ? codingProjects : projects;
      entry.output = [key === 'archive' ? 'Coding Archive opened.' : 'Project Explorer opened.'];
      entry.links = items.map((item) => ({ title: item.title, url: projectPath(item.id) }));
      navigate(`/${key}`);
    } else if (project) {
      entry.output = [`Opened ${project.title}.`];
      navigate(projectPath(project.id));
    } else if (key === 'about' || key === 'contact' || key === 'clubs') {
      entry.output = [`Opened ${key}.`];
      navigate(`/${key}`);
    } else if (key === 'resume') {
      window.open(person.links.resume, '_blank', 'noopener,noreferrer');
      entry.links = [{ title: 'Open résumé PDF', url: person.links.resume, external: true }];
    } else {
      entry.output = [`Unknown command: ${value}`, 'Type help for available commands.'];
    }
    setEntries((previous) => [...previous, entry]);
  }

  return <div className="terminal">
    <div className="transcript" ref={transcript} role="log" aria-label="Terminal output" tabIndex={0}>
      <p className="terminal-intro">LAB OS terminal<br />Type <strong>help</strong> to list commands.</p>
      {entries.map((entry, index) => <div className="terminal-entry" key={index}>
        <p className="terminal-command"><span>lab&gt;</span> {entry.command}</p>
        {entry.output.map((line) => <p key={line}>{line}</p>)}
        {entry.links?.map(({ title, url, external }) => external
          ? <a key={url} href={url} target="_blank" rel="noreferrer">{title}</a>
          : <Link key={url} to={url}>{title}</Link>)}
      </div>)}
    </div>
    <form onSubmit={submit} className="terminal-form">
      <label htmlFor="terminal-command">lab&gt;</label>
      <input id="terminal-command" aria-label="Terminal command" value={input} onChange={(event) => setInput(event.target.value)} autoComplete="off" autoCapitalize="off" spellCheck={false}
        onKeyDown={(event) => {
          if ((event.key !== 'ArrowUp' && event.key !== 'ArrowDown') || !history.length) return;
          event.preventDefault();
          if (cursor === -1 && event.key === 'ArrowDown') return;
          if (cursor === -1) setDraft(input);
          const current = cursor === -1 ? history.length : cursor;
          const next = Math.min(history.length, Math.max(0, current + (event.key === 'ArrowUp' ? -1 : 1)));
          setCursor(next === history.length ? -1 : next);
          setInput(history[next] ?? draft);
        }} />
      <button className="bevel" type="submit">Run</button>
    </form>
  </div>;
}
