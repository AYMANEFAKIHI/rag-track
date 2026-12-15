import { ChevronRight } from 'lucide-react';
import { compare } from '../data/content';
import { projects } from '../data/projects';

export function Compare() {
  return (
    <details className="compare border-line mt-10 border-t">
      <summary className="group flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
        Compare the three projects
        <ChevronRight
          size={20}
          aria-hidden="true"
          className="duration-base shrink-0 transition-transform group-open:rotate-90"
        />
      </summary>
      <div className="min-[720px]:hidden">
        {compare.map((r) => (
          <div key={r.row} className="border-line border-t py-4">
            <p className="text-soft pb-2 [font-variant-caps:small-caps]">{r.row}</p>
            <dl>
              {projects.map((p, i) => (
                <div key={p.id} className="grid grid-cols-[6.5rem_1fr] gap-x-4 py-1">
                  <dt className="text-soft">{p.number}</dt>
                  <dd>{r.cells[i]}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <table className="border-line w-full border-collapse border-t text-left max-[719px]:hidden">
        <caption className="sr-only">Comparison of projects 01, 02 and 03</caption>
        <thead>
          <tr className="border-ink border-b">
            <td />
            {projects.map((p) => (
              <th key={p.id} scope="col" className="py-3 pr-4 align-bottom font-semibold">
                <span className="text-soft mr-2 font-mono text-sm font-normal">{p.number}</span>
                {p.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compare.map((r) => (
            <tr key={r.row} className="border-line border-b align-top">
              <th scope="row" className="text-soft py-3 pr-4 font-normal [font-variant-caps:small-caps]">
                {r.row}
              </th>
              {r.cells.map((cell) => (
                <td key={cell} className="py-3 pr-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
