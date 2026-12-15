import type { ReactNode } from 'react';

/** A paragraph with its caveat: a margin note from 1100 px up, a footnote under the paragraph below that. */
export function Noted({ note, children }: { note: ReactNode; children: (mark: ReactNode) => ReactNode }) {
  const mark = (
    <sup className="text-accent ml-0.5 font-mono text-xs" aria-hidden="true">
      †
    </sup>
  );
  return (
    <div className="grid gap-x-12 gap-y-3 min-[1100px]:grid-cols-[minmax(0,1fr)_240px]">
      <div>{children(mark)}</div>
      <aside className="border-line text-soft self-start border-t pt-2 text-sm min-[1100px]:mt-6">
        {mark} {note}
      </aside>
    </div>
  );
}
