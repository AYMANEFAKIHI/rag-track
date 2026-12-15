import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Parts } from '../components/Parts';
import { Section } from '../components/Section';
import { StepArt } from '../components/StepArt';
import { beforeStart, firstStartNote, steps } from '../data/content';
import { useMediaQuery } from '../hooks/useMediaQuery';

const LauncherFrame = lazy(() => import('../components/LauncherFrame'));

/** Pinned only where the whole section fits on screen and motion is welcome. */
const pinQuery = '(min-width: 960px) and (min-height: 800px) and (prefers-reduced-motion: no-preference)';

export function HowItWorks() {
  const stage = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  // null: not pinned, so every step is shown as active.
  const [active, setActive] = useState<number | null>(null);

  const pinned = useMediaQuery(pinQuery);

  useEffect(() => {
    let undo = () => {};
    let cancelled = false;
    const start = async () => {
      if (!window.matchMedia(pinQuery).matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      await document.fonts.ready;
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add(pinQuery, () => {
        setActive(0);
        gsap.fromTo(
          line.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stage.current,
              start: 'top 64px',
              end: '+=300%',
              pin: true,
              scrub: true,
              onUpdate: (self) => setActive(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
            },
          },
        );
        return () => setActive(null);
      });
      undo = () => media.revert();
    };
    void start();
    return () => {
      cancelled = true;
      undo();
    };
  }, []);

  return (
    <div ref={stage} className="bg-bg">
      <Section id="how" title="How it works">
        <p className="mt-4 max-w-[66ch]">
          <Parts parts={beforeStart} />
        </p>
        <div className={`mt-8 grid gap-10 ${pinned ? 'grid-cols-[5fr_7fr] gap-16' : ''}`}>
          <div>
            <div className="relative pl-8">
              <div ref={line} aria-hidden="true" className="bg-accent absolute top-0 bottom-0 left-0 w-px origin-top" />
              <ol>
                {steps.map((step, i) => {
                  const on = active === null || i <= active;
                  return (
                    <li
                      key={i}
                      aria-current={active === i ? 'step' : undefined}
                      className={`flex min-h-20 items-center justify-between gap-4 py-2 ${i === 3 ? 'flex-wrap' : ''}`}
                    >
                      <p className={`max-w-[34ch] ${on ? 'text-ink' : 'text-soft'}`}>
                        <sup className="text-accent mr-2 font-mono text-xs tabular-nums">{i + 1}</sup>
                        <Parts parts={step} />
                      </p>
                      {!pinned && <StepArt step={i} />}
                    </li>
                  );
                })}
              </ol>
            </div>
            <p className="text-soft mt-4 max-w-[52ch] text-sm">{firstStartNote}</p>
          </div>
          {pinned && (
            <Suspense fallback={<div className="min-h-[260px]" />}>
              <LauncherFrame step={active ?? 3} />
            </Suspense>
          )}
        </div>
      </Section>
    </div>
  );
}
