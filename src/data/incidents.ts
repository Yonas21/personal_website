// The page opens with three incidents. Each one gates a section and is fixed by replaying a real case.
// `script` indexes explorerScripts, so the fix log is the same text as the case it comes from.

export type IncidentId = 'inc-001' | 'inc-002' | 'inc-003';

export type Incident = {
  id: IncidentId;
  code: string;
  area: string;
  /** What a visitor sees while the section is broken. */
  alert: string;
  symptom: string;
  /** Index into explorerScripts. */
  script: number;
  /** Where the real fix happened, shown once it is resolved. */
  provenance: string;
};

export const incidents: Incident[] = [
  {
    id: 'inc-001',
    code: 'INC-001',
    area: 'Reliability',
    alert: 'Career log stopped syncing after the last deploy.',
    symptom: 'data is 1 day old · 17 jobs stranded',
    script: 0,
    provenance: 'Same fix as TPK Synergy: SIGTERM drain across 17 cron processes.',
  },
  {
    id: 'inc-002',
    code: 'INC-002',
    area: 'Performance',
    alert: 'Case files are taking two hours to load.',
    symptom: 'seq scan · ~1M rows · team waiting',
    script: 1,
    provenance: 'Same fix as Mereb: indexes, read replica, aggregation in the database.',
  },
  {
    id: 'inc-003',
    code: 'INC-003',
    area: 'Payments',
    alert: 'Messages to Yonas: callback never arrives.',
    symptom: 'retry storm · duplicate charges · records disagree',
    script: 2,
    provenance: 'Same fix as EagleLion: every payment state handled, idempotent retries.',
  },
];

export const incidentIds = incidents.map(incident => incident.id);
