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
  {
    id: 'experience',
    group: 'Navigate',
    label: 'Career experience',
    keywords: 'resume jobs',
    action: {kind: 'go', target: '#experience'},
  },
  {
    id: 'work',
    group: 'Navigate',
    label: 'Selected work',
    keywords: 'cases portfolio',
    action: {kind: 'go', target: '#work'},
  },
  {
    id: 'side',
    group: 'Navigate',
    label: 'Side projects',
    keywords: 'upanotch upplai',
    action: {kind: 'go', target: '#side-projects'},
  },
  {
    id: 'play',
    group: 'Navigate',
    label: 'Playground: replay an incident',
    keywords: 'demo replay',
    action: {kind: 'go', target: '#playground'},
  },
  {
    id: 'method',
    group: 'Navigate',
    label: 'How I work',
    keywords: 'process steps',
    action: {kind: 'go', target: '#method'},
  },
  {
    id: 'tools',
    group: 'Navigate',
    label: 'Tools & capabilities',
    keywords: 'skills stack',
    action: {kind: 'go', target: '#tools'},
  },
  {
    id: 'contact',
    group: 'Navigate',
    label: 'Ways to work together',
    keywords: 'hire contact',
    action: {kind: 'go', target: '#contact'},
  },
  {
    id: 'words',
    group: 'Navigate',
    label: 'Kind words',
    keywords: 'testimonials references',
    action: {kind: 'go', target: '#testimonials'},
  },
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
