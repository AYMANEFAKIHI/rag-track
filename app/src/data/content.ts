/** Page copy, carried over from make_site.py. The React sections and the noscript fallback both read it. */
export type Part = string | { code: string } | { cmd: string } | { link: string; href: string };

export const links = {
  python: 'https://www.python.org/downloads/',
  docker: 'https://www.docker.com/products/docker-desktop/',
};

export const beforeStart: Part[] = [
  'Before you start: install ',
  { link: 'Python 3.12', href: links.python },
  '. Projects 02 and 03 also need ',
  { link: 'Docker Desktop', href: links.docker },
  ' (an app that runs the databases they use), open and running.',
];

export const steps: Part[][] = [
  ['Download the project for your system.'],
  ['Unzip it.'],
  ['Double-click ', { code: 'START.command' }, ' (macOS) or ', { code: 'START.bat' }, ' (Windows).'],
  ['Pick a provider and paste your API key once.'],
];

export const firstStartNote =
  'The first start needs an internet connection and takes a while, because it installs packages and downloads models.';

export const apiKeys = {
  intro: 'An API key is a secret password that lets the app use an AI provider under your account. Get one here:',
  providers: [
    { id: 'groq', name: 'Groq', link: 'Groq API keys', href: 'https://console.groq.com/keys', note: '' },
    {
      id: 'gemini',
      name: 'Google Gemini',
      link: 'Google Gemini API keys',
      href: 'https://aistudio.google.com/apikey',
      note: '(sign-in required)',
    },
    {
      id: 'anthropic',
      name: 'Anthropic',
      link: 'Anthropic (Claude) API keys',
      href: 'https://platform.claude.com/settings/keys',
      note: '',
    },
  ],
  pricing: [
    'The provider sets the price and any free limits, so check them before you start. Your key is saved in a ',
    { code: '.env' },
    ' file on your computer. This website never receives it.',
  ] as Part[],
};

export const computer = 'Apple Silicon Mac or 64-bit Intel/AMD Windows';
export const pythonRange = '3.11 to 3.13';
export const requirements = [
  { project: '01 Knowledge', docker: 'No' },
  { project: '02 Papers', docker: 'Yes' },
  { project: '03 Agentic', docker: 'Yes' },
];

export const questions: { id: string; q: string; a: Part[] }[] = [
  {
    id: 'docker',
    q: 'Do I need Docker?',
    a: ['Not for project 01. Projects 02 and 03 need ', { link: 'Docker Desktop', href: links.docker }, ' running.'],
  },
  {
    id: 'data',
    q: 'Is my data uploaded anywhere?',
    a: [
      'Your files are indexed on your computer. Your question and the passages used to answer it are sent to the provider you pick. Check its terms before using private documents.',
    ],
  },
  {
    id: 'provider',
    q: 'Which provider should I pick?',
    a: [
      'Any of the three works with all projects. Pick one you already have an account with, or compare their current prices and limits.',
    ],
  },
  {
    id: 'start',
    q: 'What if START does not open?',
    a: [
      'On macOS, try once, then open System Settings, Privacy & Security, and choose Open Anyway. On Windows, choose More info, then Run anyway. Only do this for a file you downloaded from this page.',
    ],
  },
  {
    id: 'key',
    q: 'How do I change my key?',
    a: [
      'Delete the ',
      { code: '.env' },
      ' file in the project folder (project 03: in ',
      { code: '03-agentic-rag' },
      '), then start again. On macOS, press Cmd+Shift+. in Finder to see it.',
    ],
  },
  {
    id: 'uninstall',
    q: 'How do I uninstall?',
    a: [
      'For projects 02 and 03, open a terminal in each project folder that contains a ',
      { code: 'docker-compose.yml' },
      ' file (',
      { code: '02-research-paper-rag' },
      ', and for project 03 also ',
      { code: '03-agentic-rag' },
      '). From that folder, run ',
      { cmd: 'docker compose down' },
      '. Then delete the unzipped folder. Docker images stay until you remove them in Docker Desktop.',
    ],
  },
  {
    id: 'several',
    q: 'Can several of these run at once?',
    a: [
      'Each uses its own page address. Projects 02 and 03 share one search database, so run only one of those two at a time.',
    ],
  },
];

export const author = {
  name: 'Aymane Fakihi',
  portfolio: 'https://aymanefakihi.vercel.app/',
  github: 'https://github.com/AYMANEFAKIHI',
  linkedin: 'https://www.linkedin.com/in/aymane-fakihi-9a3435335/',
};
export const footer = 'RAG Track · three retrieval-augmented generation projects.';
export const macNote = 'Mac: Apple Silicon (M1 or newer) with macOS 14 or later. Intel Macs are not supported.';
export const hero = {
  title: 'Download, add your own API key, ask your documents.',
  text: 'Three assistants that answer with sources. Each runs on your computer and searches there. To write an answer, it sends your question and the matching passages to the AI provider you choose. The interfaces are partly in French.',
};

/** Counts shown in the facts strip. Each comes from the project copy above and is checked by a unit test. */
export const facts = [
  { n: '3', text: 'assistants, from a Python-only one to an agent' },
  { n: '6', text: 'file types read by project 01: PDF, Word, Markdown, text, CSV and EPUB' },
  { n: '18', text: 'arXiv papers downloaded by project 02 on first start' },
  { n: '3', text: 'providers to choose from: Groq, Google Gemini and Anthropic' },
];

/** Side-by-side comparison, one column per project, worded from the capabilities above. */
export const compare: { row: string; cells: [string, string, string] }[] = [
  { row: 'Needs Docker Desktop', cells: ['No', 'Yes', 'Yes'] },
  {
    row: 'Answers from',
    cells: [
      'Your documents',
      'A set of papers about RAG',
      'The paper library, PDFs you add, a demo table of made-up benchmark results',
    ],
  },
  {
    row: 'What it adds',
    cells: [
      'Sample documents to try',
      'Paper comparison, research gaps and citation links',
      'A plan, tools, a check of its own answer, calculations in an isolated container',
    ],
  },
];
