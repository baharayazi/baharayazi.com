/**
 * The plain-text edition of the site, for people who visit from a terminal:
 *
 *   curl baharayazi.com
 *
 * This is a Cloudflare Pages Function. It only answers command-line clients
 * (curl, wget, HTTPie, xh); browsers get the normal site untouched. The text
 * comes from src/content/profile.ts, so it always matches the website.
 */
import { profile } from '../src/content/profile';

interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

const CLI_AGENT = /^(curl|wget|httpie|xh)\//i;
const WIDTH = 78;

/* ------------------------------------------------------------------ */
/* Colors (ANSI, 256-color palette close to the site's theme)          */
/* ------------------------------------------------------------------ */

type Paint = (text: string) => string;

function palette(color: boolean) {
  const make =
    (code: string): Paint =>
    (text) =>
      color && text ? `\u001b[${code}m${text}\u001b[0m` : text;
  return {
    bold: make('1'),
    dim: make('38;5;245'),
    green: make('38;5;114'),
    prompt: make('1;38;5;114'),
    amber: make('38;5;215'),
    pink: make('1;38;5;211'),
    blue: make('38;5;74'),
  };
}

/* ------------------------------------------------------------------ */
/* Layout helpers                                                      */
/* ------------------------------------------------------------------ */

/** Greedy word wrap to the given width. */
function wrap(text: string, width: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    if (!line) line = word;
    else if (line.length + 1 + word.length <= width) line += ` ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Wrap with a first-line prefix and a hanging indent for the rest. */
function hang(text: string, prefix: string, indent: number, paint: Paint = (t) => t): string[] {
  return wrap(text, WIDTH - indent).map((line, i) =>
    i === 0 ? prefix + paint(line) : ' '.repeat(indent) + paint(line)
  );
}

const stripUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

/* ------------------------------------------------------------------ */
/* The resume                                                          */
/* ------------------------------------------------------------------ */

const BLOSSOM = [
  '     _ _',
  '   _{ \' }_',
  '  { `.!.` }',
  "  ',_/Y\\_,'",
  '    {_,_}',
  '      |',
  '    \\ | /',
  '     \\|/',
];

export function renderResume(color: boolean): string {
  const p = palette(color);
  const out: string[] = [];

  const section = (title: string) => {
    out.push('', `${p.dim('──')} ${p.amber(title)} ${p.dim('─'.repeat(WIDTH - title.length - 4))}`, '');
  };

  /** "Left text            right text" on one line when it fits. */
  const spread = (left: string, leftLen: number, right: string) => {
    const gap = WIDTH - leftLen - right.length;
    if (gap >= 2) out.push(left + ' '.repeat(gap) + p.dim(right));
    else out.push(left, ' '.repeat(Math.max(WIDTH - right.length, 0)) + p.dim(right));
  };

  // Header: the blossom on the left, name and title on the right.
  const LEFT = 18;
  const { whoami } = profile;
  const right: string[] = [
    p.pink(whoami.name),
    ...wrap(whoami.line1, WIDTH - LEFT),
    '',
    ...wrap(whoami.line2, WIDTH - LEFT).map(p.dim),
  ];
  const left = [...BLOSSOM, '', '  bahar = spring'];
  const rows = Math.max(left.length, right.length);
  out.push('');
  for (let i = 0; i < rows; i += 1) {
    const art = left[i] ?? '';
    const paintedArt = i < BLOSSOM.length ? (i < 5 ? p.pink(art) : p.green(art)) : p.dim(art);
    const text = right[i] ?? '';
    out.push((paintedArt + ' '.repeat(LEFT - art.length) + text).trimEnd());
  }

  // Quick facts.
  out.push('');
  for (const fact of whoami.facts) {
    out.push(...hang(fact.value, `  ${p.amber(fact.label.padEnd(11))}`, 13));
  }

  section('experience');
  profile.experience.forEach((job, i) => {
    if (i > 0) out.push('');
    const title = `${job.role} · ${job.company}`;
    spread(`${p.bold(job.role)} ${p.dim('·')} ${p.green(job.company)}`, title.length, job.period);
    for (const bullet of job.bullets) out.push(...hang(bullet, `  ${p.dim('›')} `, 4));
  });

  section('projects');
  profile.projects.items.forEach((project, i) => {
    if (i > 0) out.push('');
    out.push(p.bold(project.title));
    if (project.meta) out.push(...hang(project.meta, '  ', 2, p.dim));
    if (project.href) out.push(`  ${p.blue(stripUrl(project.href))}`);
    out.push(...hang(project.description, '  ', 2));
    if (project.highlight) out.push(...hang(project.highlight, `  ${p.green('★')} `, 4, p.green));
    out.push(`  ${p.dim(project.stack.join(' · '))}`);
  });
  if (profile.projects.coursework) out.push('', ...hang(profile.projects.coursework, '', 0, p.dim));

  section('research');
  const { research } = profile;
  spread(p.bold(research.title), research.title.length, research.period);
  for (const bullet of research.bullets) out.push(...hang(bullet, `  ${p.dim('›')} `, 4));

  section('education');
  profile.education.forEach((school, i) => {
    if (i > 0) out.push('');
    const title = `${school.degree} · ${school.institution}`;
    spread(`${p.bold(school.degree)} ${p.dim('·')} ${p.green(school.institution)}`, title.length, school.period);
    for (const detail of school.details ?? []) out.push(...hang(detail, '  ', 2, p.dim));
  });

  for (const group of profile.activities) {
    section(group.label.toLowerCase());
    group.items.forEach((item, i) => {
      if (i > 0) out.push('');
      spread(p.bold(item.role), item.role.length, item.period);
      out.push(...hang(item.org, '  ', 2, p.dim));
      for (const detail of item.details ?? []) out.push(...hang(detail, `  ${p.dim('›')} `, 4));
    });
  }

  section('skills');
  for (const group of profile.skills) {
    out.push(...hang(group.skills, `${p.amber(group.label.padEnd(12))}`, 12));
  }

  section('contact');
  const site = profile.meta.canonicalUrl;
  const links: [string, string][] = [
    ['email', profile.contact.email],
    ['web', site],
    ['linkedin', profile.contact.linkedin],
    ['github', profile.contact.github],
    ['cv', `${site}${profile.cv.href.replace(/^\//, '')}`],
  ];
  for (const [label, value] of links) out.push(`${p.amber(label.padEnd(10))}${p.blue(value)}`);

  out.push(
    '',
    p.dim('─'.repeat(WIDTH)),
    '',
    `This is the plain-text edition of ${p.bold('baharayazi.com')}.`,
    'Open it in a browser for the full terminal, a one-page quick view',
    'and a small security game.',
    '',
    `${p.prompt('$')} ${p.dim('Easier to read in a pager:')} curl -s baharayazi.com | less -R`,
    ''
  );

  return out.join('\n');
}

/* ------------------------------------------------------------------ */
/* Request handler                                                     */
/* ------------------------------------------------------------------ */

export const onRequest = async ({ request, next }: PagesContext): Promise<Response> => {
  const agent = request.headers.get('user-agent') ?? '';
  if (!CLI_AGENT.test(agent) || (request.method !== 'GET' && request.method !== 'HEAD')) {
    return next();
  }

  const url = new URL(request.url);
  // wget saves to a file, where color codes would only get in the way.
  const color = !/^wget\//i.test(agent) && !url.searchParams.has('plain');
  const body = renderResume(color);

  return new Response(request.method === 'HEAD' ? null : body, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'no-store',
      vary: 'User-Agent',
    },
  });
};
