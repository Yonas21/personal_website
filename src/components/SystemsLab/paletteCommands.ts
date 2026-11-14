import {supportedCases} from '../../data/evidence';
import {PERSON_EMAIL} from '../../data/site';

export type PaletteAction =
  | {kind: 'go'; target: string}
  | {kind: 'link'; href: string; download?: string}
  | {kind: 'copy'; text: string}
  | {kind: 'theme'}
  | {kind: 'replay'};

export type PaletteCommand = {
  id: string;
  group: 'Navigate' | 'Case files' | 'Do' | 'Elsewhere';
  label: string;
  hint?: string;
  keywords?: string;
  action: PaletteAction;
};

// Event the System Explorer listens for, so the palette can trigger a replay.
export const REPLAY_EVENT = 'lab:replay';

export const paletteCommands: PaletteCommand[] = [
  {id: 'work', group: 'Navigate', label: 'Selected work', hint: '01', action: {kind: 'go', target: '#portfolio'}},
  {id: 'built', group: 'Navigate', label: 'Built in public', hint: '02', action: {kind: 'go', target: '#projects'}},
  {id: 'about', group: 'Navigate', label: 'The engineer', hint: '03', action: {kind: 'go', target: '#about'}},
  {
    id: 'log',
    group: 'Navigate',
    label: 'Experience timeline',
    keywords: 'resume career jobs',
    action: {kind: 'go', target: '#resume'},
  },
  {id: 'contact', group: 'Navigate', label: 'Get in touch', hint: '04', action: {kind: 'go', target: '#contact'}},
  ...supportedCases.map((item, index) => ({
    id: `case-${index + 1}`,
    group: 'Case files' as const,
    label: item.title,
    hint: `CASE 0${index + 1}`,
    keywords: `${item.subtitle} ${item.kind} ${(item.technologies ?? []).join(' ')}`,
    action: {kind: 'go' as const, target: `#case-0${index + 1}`},
  })),
  {
    id: 'replay',
    group: 'Do',
    label: 'Break a deploy (replay)',
    hint: 'SYS.01',
    keywords: 'demo simulate cron',
    action: {kind: 'replay'},
  },
  {
    id: 'resume',
    group: 'Do',
    label: 'Download résumé',
    hint: 'PDF',
    keywords: 'cv',
    action: {kind: 'link', href: '/assets/resume.pdf', download: 'Yonas_Alem_Senior_Software_Engineer_Resume.pdf'},
  },
  {
    id: 'email',
    group: 'Do',
    label: 'Copy email address',
    hint: PERSON_EMAIL,
    action: {kind: 'copy', text: PERSON_EMAIL},
  },
  {id: 'theme', group: 'Do', label: 'Toggle light / dark', keywords: 'theme mode', action: {kind: 'theme'}},
  {
    id: 'gh',
    group: 'Elsewhere',
    label: 'GitHub',
    hint: '↗',
    action: {kind: 'link', href: 'https://github.com/Yonas21'},
  },
  {
    id: 'li',
    group: 'Elsewhere',
    label: 'LinkedIn',
    hint: '↗',
    action: {kind: 'link', href: 'https://www.linkedin.com/in/yonasalem21/'},
  },
  {
    id: 'upanotch',
    group: 'Elsewhere',
    label: 'Upanotch, live',
    hint: '↗',
    keywords: 'interview drills side project',
    action: {kind: 'link', href: 'https://upanotch.vercel.app'},
  },
];

export const filterCommands = (query: string): PaletteCommand[] => {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!terms.length) {
    return paletteCommands;
  }
  return paletteCommands.filter(cmd => {
    const haystack = `${cmd.label} ${cmd.group} ${cmd.hint ?? ''} ${cmd.keywords ?? ''}`.toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
};
