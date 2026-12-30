# RAG Track

Three RAG projects you can download and run on your own computer with your own API key.

**Live:** https://rag-track.vercel.app · **Case study:** https://www.aymanefakihi.com/projects/rag-track

![RAG Track](https://www.aymanefakihi.com/projects/rag-track.png)

## The three projects

1. **Knowledge Assistant**: answers from your own PDF, Word, Markdown, text, CSV and EPUB files and cites the page or section.
2. **Research Paper Assistant**: answers with page-level citations over 18 arXiv papers.
3. **Agentic Research Assistant**: plans, uses tools and checks its own answer.

Projects 2 and 3 use Docker. The launchers have not been tested on every platform yet.

## Your API key

The key is typed only in the launcher (`START.command` on macOS, `START.bat` on Windows) on your own machine. The website never asks for it, and no key is committed to this repository.

## Run the site locally

```
cd app
npm ci
npm run dev
```

## Folders

- `app/`: the website (Vite, React, TypeScript). Tests are in `app/tests/`; run the browser tests with `npm run test:e2e`.
- `downloads/`: the six zips (three projects, for macOS and Windows) that the site links to. The site build reads them from here.
- `launcher/`: `start.py`, the launcher added to each zip.
- `licences/`: licence texts of third-party sample documents.
- `build.py`: builds the zips from the three project folders, which it only reads.

Third-party notices are in `THIRD_PARTY_NOTICES.txt` inside the project 01 zip.
