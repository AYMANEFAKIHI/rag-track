import { motion, useReducedMotion } from 'motion/react';
import { CitationPage } from '../components/CitationPage';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { hero } from '../data/content';
import { dur, ease } from '../lib/motion';

const wideLines = ['Download, add your own', 'API\u00a0key, ask your documents.'];
// Narrow screens: one block, so the browser can balance the line breaks.
const narrowLines = [wideLines.join(' ')];

export function Hero() {
  const still = useReducedMotion();
  const lines = useMediaQuery('(min-width: 720px)') ? wideLines : narrowLines;
  const rise = (y: number, delay: number, duration: number) => ({
    initial: still ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration, ease: ease.out },
  });
  return (
    <section className="wrap hero-grid pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="[grid-area:h]">
        <h1 className="text-[clamp(2.1rem,5vw,2.6rem)] leading-[1.1] text-balance lg:text-[clamp(2rem,3.3vw,2.6rem)]">
          {lines.map((line, i) => (
            <motion.span key={line} className="block" {...rise(24, i * 0.09, dur.slow)}>
              {line}{' '}
            </motion.span>
          ))}
        </h1>
      </div>
      <div className="[grid-area:t]">
        <motion.p className="max-w-[52ch]" {...rise(24, 0.18, dur.slow)}>
          {hero.text}
        </motion.p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <motion.a href="#projects" className="btn btn-primary" {...rise(24, 0.27, dur.slow)}>
            Choose your project
          </motion.a>
          <motion.a href="#how" className="btn" {...rise(24, 0.36, dur.slow)}>
            How it works
          </motion.a>
        </div>
      </div>
      <div className="[grid-area:p]">
        <CitationPage />
      </div>
    </section>
  );
}
