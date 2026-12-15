import * as Tooltip from '@radix-ui/react-tooltip';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { answer, caption, credit, file, passages, question } from '../data/citation';

/** Milliseconds from the start of a run. */
const at = { panel: 300, type: 1000, key: 35, mark: 2400, gap: 250, say: 3400, between: 400, end: 4200 };

function Mark({ n, onActive }: { n: number; onActive: (n: number | null) => void }) {
  const [open, setOpen] = useState(false);
  const show = (on: boolean) => {
    setOpen(on);
    onActive(on ? n : null);
  };
  const passage = passages[n - 1]!;
  return (
    <Tooltip.Root open={open}>
      <Tooltip.Trigger asChild>
        <button
          type="button"
          className="cite"
          aria-label={`Citation ${n}: ${file}, ${passage.heading}`}
          onPointerEnter={(e) => e.pointerType === 'mouse' && show(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && show(false)}
          onFocus={(e) => e.currentTarget.matches(':focus-visible') && show(true)}
          onBlur={() => show(false)}
          onClick={() => show(!open)}
          onKeyDown={(e) => e.key === 'Escape' && show(false)}
        >
          [{n}]
        </button>
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          side="top"
          collisionPadding={16}
          className="bg-surface border-line z-30 max-w-[320px] rounded-md border p-3 font-mono text-xs leading-5"
        >
          <span className="block break-all">{file}</span>
          <span className="text-soft block">{passage.label}</span>
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

export function CitationPage() {
  const still = useReducedMotion();
  const [run, setRun] = useState(0);
  const [time, setTime] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  // Wide screens show the panel beside the heading; narrow ones start when half of it is in view.
  const [seen, setSeen] = useState(() => window.matchMedia('(min-width: 1024px)').matches);

  useEffect(() => {
    if (seen || !panel.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.intersectionRatio >= 0.5) setSeen(true);
      },
      { threshold: 0.5 },
    );
    watch.observe(panel.current);
    return () => watch.disconnect();
  }, [seen]);

  useEffect(() => {
    if (still || !seen) return;
    const start = performance.now();
    let frame = 0;
    const tick = () => {
      const now = performance.now() - start;
      setTime(now);
      if (now < at.end) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, still, seen]);

  const now = still ? at.end : time;
  const typed = Math.max(0, Math.min(question.length, Math.floor((now - at.type) / at.key)));
  const typing = typed > 0 && typed < question.length;
  const done = now >= at.end;

  return (
    <Tooltip.Provider>
      <figure className={`citation ${now >= at.panel ? 'is-in' : ''}`}>
        <div ref={panel} className="citation-panel border-line bg-surface border p-4 sm:p-5">
          <p className="border-line text-soft border-b pb-2 font-mono text-xs break-all">{file}</p>
          {passages.map((p, i) => {
            const lit = now >= at.mark + i * at.gap;
            const state = !lit ? '' : active === null ? 'lit' : active === i + 1 ? 'lit again' : 'lit faded';
            return (
              <div key={p.heading} className="mt-3">
                <p className="font-display text-base font-semibold">{p.heading}</p>
                <p className="mt-1 text-[15px] leading-6">
                  {p.before}
                  {/* The key restarts the sweep when its citation is pointed at. */}
                  <span key={active === i + 1 ? 'again' : 'first'} className={`passage ${state}`}>
                    {p.hit}
                  </span>
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-4 font-mono text-sm">
          <span className="sr-only">{question}</span>
          <span aria-hidden="true">
            {question.slice(0, typed)}
            {typing && <span className="caret" />}
            <span className="invisible">{question.slice(typed)}</span>
          </span>
        </p>

        <p className="mt-3">
          {answer.map((sentence, i) => (
            <span key={`${run}-${i}`} className={`say block ${now >= at.say + i * at.between ? 'is-in' : ''}`}>
              {sentence}
              <Mark n={i + 1} onActive={setActive} />
            </span>
          ))}
        </p>

        {/* Empty on load; filled only after Replay, so nothing is announced by itself. */}
        <p className="sr-only" aria-live="polite">
          {run > 0 && done ? answer.join(' ') : ''}
        </p>

        <figcaption className="text-soft mt-3 text-sm">
          {caption} {credit}
        </figcaption>
        {!still && (
          <button
            type="button"
            className={`link min-h-12 text-sm ${done ? '' : 'invisible'}`}
            onClick={() => {
              setTime(0);
              setRun((r) => r + 1);
            }}
          >
            Replay
          </button>
        )}
      </figure>
    </Tooltip.Provider>
  );
}
