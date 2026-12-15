import * as page from '../src/data/citation';
import * as content from '../src/data/content';
import { download, projects } from '../src/data/projects';
import { formatSize } from '../src/lib/format';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function parts(list: content.Part[]): string {
  return list
    .map((p) => {
      if (typeof p === 'string') return esc(p);
      if ('code' in p) return `<code>${esc(p.code)}</code>`;
      if ('cmd' in p) return `<code>${esc(p.cmd)}</code>`;
      return `<a class="link" href="${esc(p.href)}">${esc(p.link)}</a>`;
    })
    .join('');
}

/** The whole page as plain HTML, with direct links to the six zips. */
export function noscriptPage(base: string, sizes: Record<string, { bytes: number }>): string {
  const cards = projects
    .map((p) => {
      const links = (['macos', 'windows'] as const)
        .map((system) => {
          const file = download(p, system);
          const label = system === 'macos' ? 'Download for macOS' : 'Download for Windows';
          return `<p><a class="link" href="${base}downloads/${file}" download>${label}: ${file}, ${formatSize(sizes[file]!.bytes)}</a></p>`;
        })
        .join('');
      return `<h3>${esc(p.tag)}: ${esc(p.title)}</h3><p>${esc(p.summary)}</p><ul>${p.capabilities.map((c) => `<li>${esc(c)}</li>`).join('')}</ul><p>Needs: ${esc(p.needs)}</p>${links}`;
    })
    .join('');
  const { apiKeys } = content;
  const figure = `<figure><p><code>${page.file}</code></p>${page.passages.map((p) => `<h3>${esc(p.heading)}</h3><p>${esc(p.before)}<mark>${esc(p.hit)}</mark></p>`).join('')}<p><code>${esc(page.question)}</code></p><p>${page.answer.map((a, i) => `${esc(a)} <sup>[${i + 1}]</sup>`).join(' ')}</p><ol>${page.passages.map((p) => `<li><code>${page.file}</code>, ${esc(p.label)}</li>`).join('')}</ol><figcaption>${esc(page.caption)} ${esc(page.credit)}</figcaption></figure>`;
  return `<main class="wrap"><h1>${esc(content.hero.title)}</h1><p>${esc(content.hero.text)}</p>${figure}
<h2>How it works</h2><p>${parts(content.beforeStart)}</p><ol>${content.steps.map((s) => `<li>${parts(s)}</li>`).join('')}</ol><p>${esc(content.firstStartNote)}</p>
<h2>Choose your project</h2><p>${esc(content.macNote)}</p>${cards}
<h2>API keys</h2><p>${esc(apiKeys.intro)}</p><ul>${apiKeys.providers.map((p) => `<li><a class="link" href="${p.href}">${esc(p.link)}</a> ${esc(p.note)}</li>`).join('')}</ul><p>${parts(apiKeys.pricing)}</p>
<h2>Requirements</h2><table><tr><th>Project</th><th>Python</th><th>Docker</th><th>Computer</th></tr>${content.requirements.map((r) => `<tr><th>${r.project}</th><td>${content.pythonRange}</td><td>${r.docker}</td><td>${content.computer}</td></tr>`).join('')}</table>
<h2>Questions</h2>${content.questions.map((q) => `<h3>${esc(q.q)}</h3><p>${parts(q.a)}</p>`).join('')}
<p>${esc(content.footer)}</p>
<p>Made by <a href="${content.author.portfolio}" rel="noopener noreferrer">${esc(content.author.name)}</a> · <a href="${content.author.github}" rel="noopener noreferrer">GitHub</a> · <a href="${content.author.linkedin}" rel="noopener noreferrer">LinkedIn</a></p></main>`;
}
