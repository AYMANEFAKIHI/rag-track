import { download, projects } from '../data/projects';

/** Shown when the page fails to render: no animation, no dependencies beyond the project list. */
export function PlainDownloads() {
  return (
    <main className="wrap py-10">
      <h1 className="text-3xl">RAG Track</h1>
      <p className="mt-3">Something went wrong on this page. The downloads still work.</p>
      {projects.map((p) => (
        <section key={p.id} className="mt-8">
          <h2 className="text-2xl">{p.title}</h2>
          <p className="text-soft">{p.tag}</p>
          {(['macos', 'windows'] as const).map((system) => (
            <p key={system}>
              <a
                className="link inline-flex min-h-12 items-center"
                href={`${import.meta.env.BASE_URL}downloads/${download(p, system)}`}
                download
              >
                {system === 'macos' ? 'Download for macOS' : 'Download for Windows'}: {download(p, system)}
              </a>
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}
