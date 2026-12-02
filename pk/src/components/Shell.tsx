import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects, bySlug, categories, countIn } from '../content/projects';
import { timeline, education } from '../content/timeline';
import { benches } from '../content/skills';
import { roles } from '../content/roles';
import { site, plates } from '../content/site';
import { figures, shown } from '../content/figures';

type Line = { kind: 'in' | 'out' | 'dim'; text: string };

const BANNER: Line[] = [
  { kind: 'dim', text: `${site.name.toLowerCase()}: shell. type help, or exit to close.` },
];

const HELP = [
  'help              this',
  'whoami            the short version',
  'ls                what is here',
  'ls work           every project',
  'cat <slug>        one project',
  'open <slug>       go to its case study, or its repository',
  'go <plate>        work, trace, instruments, marginalia, signal',
  'trace             the internships',
  'skills            the instrument panel',
  'stats             the figures',
  'contact           how to reach him',
  'clear             wipe the screen',
  'exit              close the shell',
];

/**
 * The hidden shell. Nothing lives here that does not also live on a plate:
 * every command reads the same content files the pages do, so this cannot
 * drift from the site and cannot become the only place a fact exists.
 */
type Props = {
  open: boolean;
  onClose: () => void;
  /** Commands to run on open, so a shell with its own page is not an empty box. */
  initial?: string[];
};

export function Shell({ open, onClose, initial }: Props) {
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);

  const say = (...out: string[]) =>
    setLines((l) => [...l, ...out.map((text) => ({ kind: 'out' as const, text }))]);

  const runCommand = (raw: string) => {
    const line = raw.trim();
    setLines((l) => [...l, { kind: 'in', text: line }]);
    if (!line) return;
    setHistory((h) => [line, ...h]);
    setCursor(-1);

    const [cmd, ...rest] = line.split(/\s+/);
    const arg = rest.join(' ').toLowerCase();

    switch (cmd.toLowerCase()) {
      case 'help':
        return say(...HELP);

      case 'whoami':
        return say(
          `${site.name}, ${site.role}, ${site.place}.`,
          site.sentence,
          `${roles.length} roles · ${projects.length} projects · ${timeline.length} internships`,
          `${education.degree}, ${education.school}, from ${education.from}`,
        );

      case 'ls':
        if (arg.startsWith('work') || arg.startsWith('project')) {
          return say(
            ...projects.map(
              (p) => `${p.slug.padEnd(22)} ${String(p.year)}  ${p.caseStudy ? 'case' : '    '}  ${p.category}`,
            ),
          );
        }
        if (arg.startsWith('plate')) {
          return say(...plates.map((p) => `${p.number}  ${p.path.padEnd(14)} ${p.title}`));
        }
        return say(
          'plates/    the eight pages',
          'work/      every project',
          ...categories.map((c) => `  ${c.id.padEnd(18)} ${countIn(c.id)}`),
        );

      case 'cat': {
        const p = bySlug(arg);
        if (!p) return say(`cat: ${arg || '(nothing)'}: no such project. try ls work`);
        return say(
          p.name,
          p.summary,
          `stack: ${p.stack.join(', ')}`,
          p.repo ? `repo:  ${p.repo}` : 'repo:  not public',
          p.caseStudy ? `case:  /work/${p.slug}` : 'case:  none written',
        );
      }

      case 'open': {
        const p = bySlug(arg);
        if (!p) return say(`open: ${arg || '(nothing)'}: no such project.`);
        if (p.caseStudy) {
          onClose();
          navigate(`/work/${p.slug}`);
          return;
        }
        if (p.repo) {
          window.open(p.repo, '_blank', 'noopener');
          return say(`opening ${p.repo}`);
        }
        return say(`${p.name} has no case study and no public repository.`);
      }

      case 'go':
      case 'cd': {
        const target = plates.find(
          (pl) => pl.path.replace('/', '') === arg || pl.title.includes(arg),
        );
        if (!target) return say(`go: ${arg}: no such plate. try ls plates`);
        onClose();
        navigate(target.path);
        return;
      }

      case 'trace':
        return say(
          ...timeline.flatMap((t) => [
            `${t.start} to ${t.end}  ${t.title}`,
            `${' '.repeat(18)}${t.org} · ${t.place}`,
          ]),
        );

      case 'skills':
        return say(
          ...benches.flatMap((b) => [
            b.label,
            ...b.skills.map((s) => `  ${s.name.padEnd(26)} ${s.level}`),
          ]),
          '',
          'these are self-reported. they all land between 83 and 95.',
        );

      case 'stats':
        return say(...shown(figures).map((f) => `${f.value.padEnd(8)} ${f.label.padEnd(24)} # ${f.note}`));

      case 'contact':
        return say(
          `email     ${site.email}`,
          `github    ${site.links.github}`,
          `linkedin  ${site.links.linkedin}`,
          `where     ${site.place}`,
        );

      case 'clear':
        return setLines(BANNER);

      case 'exit':
      case 'close':
      case 'q':
        return onClose();

      default:
        return say(`${cmd}: command not found. try help`);
    }
  };

  const ran = useRef(false);
  useEffect(() => {
    if (!open || !initial?.length || ran.current) return;
    ran.current = true;
    initial.forEach(runCommand);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(value);
      setValue('');
      return;
    }
    if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      setCursor(next);
      setValue(history[next]);
      return;
    }
    if (e.key === 'ArrowDown' && cursor >= 0) {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next < 0 ? '' : history[next]);
    }
  };

  if (!open) return null;

  return (
    <div
      className="shellwin"
      role="dialog"
      aria-modal="true"
      aria-label="Shell"
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
    >
      <div className="shellwin__bar mono">
        <span>shell</span>
        <button type="button" onClick={onClose} className="mono shellwin__close">
          esc to close
        </button>
      </div>

      <div className="shellwin__log mono" ref={log} aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={`shellwin__line shellwin__line--${l.kind}`}>
            {l.kind === 'in' ? `$ ${l.text}` : l.text}
          </p>
        ))}
      </div>

      <label className="shellwin__prompt mono">
        <span aria-hidden="true">$</span>
        <span className="visually-hidden">Shell command</span>
        <input
          ref={input}
          value={value}
          spellCheck={false}
          autoComplete="off"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </label>
    </div>
  );
}
