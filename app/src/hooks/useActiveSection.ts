import { useEffect, useState } from 'react';

/** The linked section under the header. Side-by-side cards share a row, so the hash breaks the tie. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const update = () => {
      const under = ids.filter((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= 140 && box.bottom > 140;
      });
      const hash = window.location.hash.slice(1);
      setActive(under.includes(hash) ? hash : (under[0] ?? null));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('hashchange', update);
    };
  }, [ids]);
  return active;
}
