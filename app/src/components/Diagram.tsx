import { motion, useReducedMotion } from 'motion/react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { ease } from '../lib/motion';

const START = 0.3;

/** Schematic of project 01: documents are split into chunks, searched, and the answer cites a source. */
export function Diagram() {
  const still = useReducedMotion();
  const narrow = !useMediaQuery('(min-width: 720px)');
  const draw = (delay: number, duration = 0.4) => ({
    initial: still ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: { delay: START + delay, duration, ease: ease.inOut, opacity: { delay: START + delay, duration: 0.01 } },
  });
  const appear = (delay: number) => ({
    initial: still ? false : { opacity: 0 },
    animate: { opacity: 1 },
    transition: { delay: START + delay, duration: 0.3 },
  });
  const label = 'Documents are split into chunks, searched, and used to write an answer with a numbered citation.';
  // Narrow screens read top to bottom; wider ones follow the arrows in a loop.
  const at = narrow
    ? {
        docs: 'translate(10 0)',
        chunks: 'translate(-220 126)',
        search: 'translate(-275 68)',
        answer: 'translate(0 222)',
      }
    : { docs: undefined, chunks: undefined, search: undefined, answer: undefined };
  const arrows = narrow
    ? ['M66 134v18 m-6-8 6 8 6-8', 'M66 268v10 m-6-8 6 8 6-8', 'M66 394v22 m-6-8 6 8 6-8']
    : ['M126 80h112 m-8-6 8 6-8 6', 'M335 142v60 m-6-8 6 8 6-8', 'M295 244h-42 m8-6-8 6 8 6'];
  const names: [string, number, number, 'start' | 'middle'][] = narrow
    ? [
        ['Documents', 218, 71, 'start'],
        ['Chunks', 218, 211, 'start'],
        ['Search', 218, 343, 'start'],
        ['Answer', 250, 479, 'start'],
      ]
    : [
        ['Documents', 20, 152, 'start'],
        ['Chunks', 250, 152, 'start'],
        ['Search', 335, 320, 'middle'],
        ['Answer', 20, 326, 'start'],
      ];
  return (
    <figure className={narrow ? 'mx-auto max-w-[360px]' : undefined}>
      <svg viewBox={narrow ? '0 0 320 530' : '0 0 440 330'} className="w-full" role="img" aria-label={label}>
        <g fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <g stroke="var(--soft)" transform={at.docs}>
            <motion.path {...draw(0)} d="M20 30h72l22 22v78H20z M92 30v22h22" />
            <motion.path {...draw(0.1)} d="M36 66h58 M36 84h62 M36 102h44" />
          </g>
          <g stroke="var(--soft)" transform={at.chunks}>
            <motion.path {...draw(0.35)} d="M250 30h170v24H250z M250 68h170v24H250z M250 106h170v24H250z" />
          </g>
          <g stroke="var(--soft)" transform={at.answer}>
            <motion.path {...draw(1.05)} d="M20 200h220v104H20z" />
            <motion.path {...draw(1.15)} d="M38 228h180 M38 248h164 M38 268h110" />
          </g>
          <g stroke="var(--accent)">
            <motion.path {...draw(0.2, 0.3)} d={arrows[0]} />
            <motion.path {...draw(0.55, 0.3)} d={arrows[1]} />
            <motion.path {...draw(0.95, 0.3)} d={arrows[2]} />
            <g transform={at.search}>
              <motion.path {...draw(0.75, 0.3)} d="M335 214a30 30 0 1 0 .1 0 M356 265l22 22" />
            </g>
          </g>
        </g>
        <motion.g {...appear(0.4)}>
          <g transform={at.chunks}>
            <rect x="251" y="69" width="168" height="22" fill="var(--tint)" />
            <path d="M262 80h124" stroke="var(--accent)" strokeWidth="1.5" />
          </g>
        </motion.g>
        <motion.g {...appear(1.3)}>
          <g transform={at.answer}>
            <rect x="158" y="257" width="22" height="22" rx="4" fill="var(--accent)" />
            <text x="169" y="273" textAnchor="middle" fill="var(--on-accent)" className="font-mono text-[14px]">
              1
            </text>
          </g>
        </motion.g>
        <g fill="var(--soft)" className="text-[16px]">
          {names.map(([name, x, y, anchor]) => (
            <text key={name} x={x} y={y} textAnchor={anchor}>
              {name}
            </text>
          ))}
        </g>
      </svg>
      <figcaption className="text-soft mt-2 text-sm">Illustration of how project 01 answers.</figcaption>
    </figure>
  );
}
