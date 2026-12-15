# RAG Track site

Run: `npm ci`, then `npm run dev`. Build: `npm run build`. Preview: `npm run preview`.

Built with Node 22.23.5 and npm 10.9.9.

TypeScript is pinned to 6.0.3 because the lint tool (typescript-eslint 8.76.0) does not support TypeScript 7 yet. Strict mode is on.

## Diagram sources

| Card | Step | File and function |
|---|---|---|
| 01 | Documents | `rag/loaders.py` `load_file` |
| 01 | Index | `rag/indexing.py` `ingest_file` |
| 01 | Answer with citations | `rag/generation.py` `generate_answer`, `postprocess` |
| 02 | Papers | `rag/ingest.py` `Ingestor.ingest` |
| 02 | Qdrant | `rag/store.py` `PaperStore.replace_paper` |
| 02 | Answer with page-level citations | `rag/generation.py` `answer`, `citation_for` |
| 03 | Question | `api/main.py` `chat` |
| 03 | Plan | `api/graph.py` `plan` |
| 03 | Tools | `api/graph.py` `use_tools` |
| 03 | Verification | `api/graph.py` `verify` |
| 03 | Answer | `api/graph.py` `finish` |

## Hero illustration

Passages are copied from project 01, `data/sample/genai-15-rag-and-vector-databases.md` (see `src/data/citation.ts`). The question and answer are scripted. Section labels follow `rag/chunking.py` `location`.

`src/components/Diagram.tsx` is the previous hero diagram and is no longer imported.

## Hosting on GitHub Pages (not set up yet)

Nothing is published and no repository exists. When you decide to host:

1. Create a repository, for example `[REPO_NAME]`, under `[GITHUB_USERNAME]`. This is a manual step.
2. The site is served at `https://[GITHUB_USERNAME].github.io/[REPO_NAME]/`, so build with the base path:
   `VITE_BASE=/[REPO_NAME]/ npm run build` (use `/` for a custom domain or a `[GITHUB_USERNAME].github.io` repository).
3. `VITE_BASE` is read by `vite.config.ts` for asset paths, the zip links and the no-JavaScript page.
4. Copy `.github-workflow-example.yml` to `.github/workflows/pages.yml` when you want automatic deploys.
   It is not active where it is. In the repository, set Settings, Pages, Source to GitHub Actions.
5. The six zips are about 3.7 MB, 3.7 MB, 59 KB, 59 KB, 109 KB and 109 KB, far under GitHub's 100 MB per-file limit.
6. If you rebuild the zips with `website/build.py`, run it from the parent folder, then run `npm run build` again so
   the sizes and SHA-256 values in the page are regenerated.

## Third-party notices

The project 01 zips include `THIRD_PARTY_NOTICES.txt` (licence texts copied from upstream). The texts are kept in
`website/licences/` and added by `website/build.py`.
