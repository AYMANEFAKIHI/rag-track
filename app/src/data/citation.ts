/**
 * The hero illustration. Passages are copied word for word from project 01:
 * 01-personal-knowledge-assistant/data/sample/genai-15-rag-and-vector-databases.md
 * (microsoft/generative-ai-for-beginners, MIT; see data/SAMPLE_SOURCES.md).
 * Section labels are the heading paths that rag/chunking.py `location` produces.
 * The question and the answer are scripted.
 */
const root = 'Retrieval Augmented Generation (RAG) and Vector Databases > Retrieval and Vector Search';

export const file = 'genai-15-rag-and-vector-databases.md';
export const credit = 'Sample text: Microsoft, generative-ai-for-beginners (MIT).';
export const question = 'How is similar text found and ordered?';

export const passages = [
  {
    heading: 'Vector Similarity',
    label: `${root} > Vector Similarity`,
    before:
      'In this scenario, when a user submits a query, it is first embedded and then matched with similar embeddings. ',
    hit: 'The most common measurement used to compare vector similarity is cosine similarity, which is based on the angle between two vectors.',
  },
  {
    heading: 'Re-ranking',
    label: `${root} > Re-ranking`,
    before: 'Once you have queried the database, you might need to sort the results from the most relevant. ',
    hit: 'A reranking LLM utilizes Machine Learning to improve the relevance of search results by ordering them from the most relevant.',
  },
] as const;

export const answer = [
  'The most common measure is cosine similarity, based on the angle between two vectors.',
  'The results can then be reranked, so the most relevant come first.',
] as const;

export const caption = 'Illustration with sample text from project 01. Scripted, not a live answer.';
