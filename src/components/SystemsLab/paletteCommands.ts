import {featuredCases} from '../../data/evidence';
import {PERSON_EMAIL} from '../../data/site';

export type PaletteAction =
  | {kind: 'go'; target: string}
  | {kind: 'link'; href: string; download?: string}
  | {kind: 'copy'; text: string}
  | {kind: 'theme'}
  | {kind: 'replay'}
  | {kind: 'resume-view'};

export type PaletteCommand = {
  id: string;
  group: 'Navigate' | 'Case files' | 'Do' | 'Elsewhere';
  label: string;
  hint?: string;
  keywords?: string;
  action: PaletteAction;
};

// Event the incident provider listens for, so the palette can run every fix at once.
export const REPLAY_EVENT = 'lab:replay';

export const paletteCommands: PaletteCommand[] = [
  {
    id: 'experience',
    group: 'Navigate',
    label: 'Deploy log (experience)',
    keywords: 'resume jobs career cake.shop',
    action: {kind: 'go', target: '#experience'},
  },
  {
    id: 'work',
    group: 'Navigate',
    label: 'Postmortems (selected work)',
    keywords: 'cases portfolio',
    action: {kind: 'go', target: '#work'},
  },
  {
    id: 'contact',
    group: 'Navigate',
    label: 'Contact',
    keywords: 'hire email page me',
    action: {kind: 'go', target: '#contact'},
  },
  ...featuredCases.map((item, index) => ({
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
    label: 'Run all fixes',
    hint: 'INC',
    keywords: 'demo replay incident fix',
    action: {kind: 'replay'},
  },
  {
    id: 'resume-view',
    group: 'Do',
    label: 'Open the résumé view',
    hint: 'PLAIN',
    keywords: 'cv recruiter print',
    action: {kind: 'resume-view'},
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
