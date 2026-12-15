import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** The hero's highlighter, swept once under the heading as it enters the view, then faded. Off with reduced motion. */
export function SectionHeading({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  const box = useRef<HTMLHeadingElement>(null);
  const [swept, setSwept] = useState(false);

  useEffect(() => {
    if (still || !box.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSwept(true);
          watch.disconnect();
        }
      },
      { threshold: 1 },
    );
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [still]);

  return (
    <h2 ref={box} className="text-3xl">
      <span className={`heading-mark ${swept ? 'is-swept' : ''}`}>{children}</span>
    </h2>
  );
}
