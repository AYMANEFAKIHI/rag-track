export type ProjectId = 'p1' | 'p2' | 'p3';
export type System = 'macos' | 'windows';

export interface Project {
  id: ProjectId;
  number: string;
  slug: string;
  title: string;
  tag: string;
  summary: string;
  capabilities: string[];
  needs: string;
  docker: boolean;
  /** Each step is confirmed in the project's code; see README, "Diagram sources". */
  flow: string[];
  goal: string;
  reason: string;
}

export const projects: Project[] = [
  {
    id: 'p1',
    number: '01',
    slug: 'rag-1-knowledge-assistant',
    title: 'Knowledge Assistant',
    tag: '01 · Easy',
    summary: 'Ask your own documents and see where each answer comes from.',
    capabilities: [
      'Reads PDF, Word, Markdown, text, CSV and EPUB files',
      'Cites the file and the page or section',
      'Keeps the context of follow-up questions',
      'Includes sample documents to try',
    ],
    needs: 'Python',
    docker: false,
    flow: ['Documents', 'Index', 'Answer with citations'],
    goal: 'My own documents',
    reason: 'Answers questions about your files and shows where each answer comes from.',
  },
  {
    id: 'p2',
    number: '02',
    slug: 'rag-2-research-papers',
    title: 'Research Paper Assistant',
    tag: '02 · Needs Docker',
    summary: 'Question a set of papers about retrieval-augmented generation (RAG).',
    capabilities: [
      'Answers with page-level citations',
      'Compares papers and shows their findings',
      'Suggests research gaps and shows citation links',
      'Downloads 18 papers from arXiv on first start',
    ],
    needs: 'Python and Docker',
    docker: true,
    flow: ['Papers', 'Qdrant', 'Answer with page-level citations'],
    goal: 'Research papers',
    reason: 'Made for questioning and comparing papers. Needs Docker.',
  },
  {
    id: 'p3',
    number: '03',
    slug: 'rag-3-agentic',
    title: 'Agentic Research Assistant',
    tag: '03 · Needs Docker',
    summary:
      "It plans, searches, uses tools, then checks its own answer. Includes the paper library of project 02, so you don't install 02 first.",
    capabilities: [
      'Searches the papers and lets you add PDFs',
      'Queries a demo table of made-up benchmark results',
      'Runs calculations in an isolated container',
      'Web search is off unless you add your own Tavily key to .env',
    ],
    needs: 'Python and Docker',
    docker: true,
    flow: ['Question', 'Plan', 'Tools', 'Verification', 'Answer'],
    goal: 'A multi-step agent',
    reason: 'Plans, uses tools and checks its answer. Needs Docker.',
  },
];

export const download = (p: Project, system: System) => `${p.slug}-${system}.zip`;
