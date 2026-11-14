// "Built in public" section. Mirrors the Selected Projects block of public/assets/resume.pdf.
export type SideProject = {
  name: string;
  tagline: string;
  status: 'LIVE' | 'CLIENT' | 'CONTRACT';
  points: string[];
  facts: {value: string; label: string}[];
  stack: string[];
  url?: string;
  urlLabel?: string;
  featured?: boolean;
};

export const upanotchTopics = [
  'System design',
  'Cloud',
  'Linux',
  'Docker',
  'Kubernetes',
  'Databases',
  'Networking',
  'Git / CI',
  'App security',
];

export const sideProjects: SideProject[] = [
  {
    name: 'Upanotch',
    tagline: 'Interview drills, written from scratch.',
    status: 'LIVE',
    featured: true,
    points: [
      'A solo side project with 50 original questions per topic, written by hand, not scraped from paid interview banks.',
      'Grading runs on the server with an easy / medium / hard weighting, so correct answers never ship to the client.',
      'Every miss links to primary docs (AWS, Azure, Docker, PostgreSQL, MDN). Auth, progress tracking, and GitHub Sponsors are built in.',
    ],
    facts: [
      {value: '9', label: 'topics'},
      {value: '50', label: 'questions each'},
      {value: '0', label: 'answers sent to the browser'},
    ],
    stack: ['Server-side grading', 'Weighted scoring', 'Auth', 'GitHub Sponsors'],
    url: 'https://upanotch.vercel.app',
    urlLabel: 'Try a drill',
  },
  {
    name: 'Upplai',
    tagline: 'AI-powered résumé platform.',
    status: 'CONTRACT',
    points: [
      'Integrated OpenAI and Gemini into résumé generation, cover letters, and ATS feedback for 500+ user profiles.',
      'Built résumé scoring, document preview, and per-résumé cost tracking so model spend is visible per generation.',
    ],
    facts: [{value: '500+', label: 'user profiles'}],
    stack: ['OpenAI', 'Gemini', 'Vue.js', 'Ruby', 'PostgreSQL'],
    url: 'https://www.upwork.com/freelancers/~01682245c0c04d20d0?p=1931660965484498944',
    urlLabel: 'View the project',
  },
  {
    name: 'Constituent platform',
    tagline: 'Government workflows at AutoBridge Systems.',
    status: 'CLIENT',
    points: [
      'Designed data models and backend APIs for complaints, document approvals, and internal communication.',
      'Found missing indexes behind multi-minute email-record loads; targeted indexing made them 10x+ faster.',
      'Access control and encryption around sensitive constituent data, plus AI threat detection and message classification.',
    ],
    facts: [{value: '10×+', label: 'faster email operations'}],
    stack: ['PostgreSQL', 'Node.js', 'Encryption', 'AI classification'],
  },
];
