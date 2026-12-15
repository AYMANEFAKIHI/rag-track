import * as Dialog from '@radix-ui/react-dialog';
import * as Toggle from '@radix-ui/react-toggle-group';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme, type Theme } from '../hooks/useTheme';
import { ease } from '../lib/motion';

const themes: Theme[] = ['light', 'dark', 'system'];
const icons: Record<Theme, string> = {
  light:
    'M12 8a4 4 0 1 0 .01 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1.5 1.5 M17.5 17.5 19 19 M5 19l1.5-1.5 M17.5 6.5 19 5',
  dark: 'M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z',
  system: 'M3 5h18v11H3z M9 20h6 M12 16v4',
};

const links = [
  ['#p1', 'Knowledge'],
  ['#p2', 'Papers'],
  ['#p3', 'Agentic'],
] as const;
const ids = ['p1', 'p2', 'p3'] as const;

export function Header() {
  const [theme, setTheme] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(ids);
  const [menu, setMenu] = useState(false);
  const next = themes[(themes.indexOf(theme) + 1) % themes.length]!;
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <header className="bg-bg sticky top-0 z-10">
      <div className="wrap flex min-h-16 items-center gap-x-3 py-2 min-[720px]:gap-x-6">
        <a href="#top" className="font-display mr-auto flex min-h-12 items-center text-xl">
          RAG Track
        </a>
        <nav aria-label="Projects" className="hidden gap-6 text-[15px] min-[720px]:flex">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? 'true' : undefined}
              className="hover:text-accent relative flex min-h-12 items-center"
            >
              {label}
              {active === href.slice(1) && (
                <motion.span
                  layoutId="nav-mark"
                  className="bg-accent absolute inset-x-0 bottom-1 h-0.5"
                  transition={{ duration: 0.3, ease: ease.inOut }}
                />
              )}
            </a>
          ))}
        </nav>
        <Dialog.Root open={menu} onOpenChange={setMenu} modal={false}>
          <Dialog.Trigger className="btn order-last !px-4 min-[720px]:hidden">Menu</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="menu-panel bg-surface border-line fixed inset-x-4 top-[68px] z-30 rounded-xl border p-2 min-[720px]:hidden"
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <nav aria-label="Projects">
                {links.map(([href, label]) => (
                  <a key={href} href={href} onClick={() => setMenu(false)} className="flex min-h-12 items-center px-3">
                    {label}
                  </a>
                ))}
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
        <button
          type="button"
          onClick={() => setTheme(next)}
          aria-label={`Color theme: ${theme}. Switch to ${next}.`}
          className="border-line flex size-12 items-center justify-center rounded-md border min-[720px]:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d={icons[theme]} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <Toggle.Root
          type="single"
          value={theme}
          onValueChange={(v) => v && setTheme(v as Theme)}
          aria-label="Color theme"
          className="border-line hidden rounded-md border text-sm min-[720px]:flex"
        >
          {themes.map((t) => (
            <Toggle.Item
              key={t}
              value={t}
              className="text-soft data-[state=on]:bg-tint data-[state=on]:text-ink min-h-10 px-3 capitalize"
            >
              {t}
            </Toggle.Item>
          ))}
        </Toggle.Root>
      </div>
      <div className="progress" aria-hidden="true" />
      <div className="wrap">
        <div className={`bg-line h-px transition-opacity duration-200 ${scrolled ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    </header>
  );
}
