export type LogTone = 'dim' | 'bad' | 'ok';
export type LogLine = {t: string; text: string; tone?: LogTone};
export type RunMode = 'broken' | 'fixed';

export type ExplorerScript = {
  brokenLabel: string;
  fixedLabel: string;
  broken: LogLine[];
  fixed: LogLine[];
};

// Illustrative replays of the case studies. Kept consistent with the case-file copy in data.tsx.
export const explorerScripts: ExplorerScript[] = [
  {
    brokenLabel: 'Deploy, before the fix',
    fixedLabel: 'Deploy, after the fix',
    broken: [
      {t: '00:00', text: 'deploy started · SIGTERM → 17 workers', tone: 'dim'},
      {t: '00:01', text: 'process exits · Redis connections dropped'},
      {t: '00:02', text: 'repeatable jobs stranded mid-run', tone: 'bad'},
      {t: '00:05', text: 'new release healthy · scheduler idle'},
      {t: '+1 day', text: 'seller: “why is my data a day old?”', tone: 'bad'},
    ],
    fixed: [
      {t: '00:00', text: 'deploy started · SIGTERM → 17 workers', tone: 'dim'},
      {t: '00:00', text: 'shutdown hook · stop taking new jobs'},
      {t: '00:01', text: 'in-flight jobs finish · queues closed'},
      {t: '00:01', text: 'ioredis connections quit cleanly'},
      {t: '00:05', text: 'new release · 17/17 schedules resumed', tone: 'ok'},
    ],
  },
  {
    brokenLabel: 'Report, before',
    fixedLabel: 'Report, after',
    broken: [
      {t: '00:00', text: 'report requested · ~1M records', tone: 'dim'},
      {t: '00:00', text: 'app pulls rows, aggregates in memory'},
      {t: '00:40', text: 'still scanning · no usable index'},
      {t: '01:20', text: 'team waiting on the numbers', tone: 'bad'},
      {t: '02:00', text: 'report ready', tone: 'bad'},
    ],
    fixed: [
      {t: '00:00', text: 'report requested · ~1M records', tone: 'dim'},
      {t: '00:00', text: 'indexed query on read replica'},
      {t: '00:01', text: 'aggregation runs in the database'},
      {t: '00:10', text: 'cached results reused'},
      {t: '<00:30', text: 'report ready', tone: 'ok'},
    ],
  },
  {
    brokenLabel: 'Happy-path only',
    fixedLabel: 'Every state handled',
    broken: [
      {t: '00:00', text: 'pay 500 ETB · provider request sent', tone: 'dim'},
      {t: '00:30', text: 'callback never arrives'},
      {t: '00:30', text: 'client assumes failure · user taps again', tone: 'bad'},
      {t: '00:31', text: 'second request sent'},
      {t: 'later', text: 'two charges · records disagree', tone: 'bad'},
    ],
    fixed: [
      {t: '00:00', text: 'pay 500 ETB · state → PENDING', tone: 'dim'},
      {t: '00:30', text: 'callback timeout · no blind retry'},
      {t: '00:31', text: 'verify with provider → SUCCESS'},
      {t: '00:31', text: 'state → PAID · receipt issued'},
      {t: '00:32', text: 'reconciled · one charge, one receipt', tone: 'ok'},
    ],
  },
];
