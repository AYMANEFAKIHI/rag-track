import { useReducedMotion } from 'motion/react';
import { useEffect } from 'react';
import { setLenis } from '../lib/scroll';
import { useMediaQuery } from './useMediaQuery';

/** Lenis on mouse devices only; touch keeps native scrolling. */
export function useSmoothScroll() {
  const still = useReducedMotion();
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  useEffect(() => {
    if (still || !fine) return;
    let stop = () => {};
    let cancelled = false;
    void import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      const instance = new Lenis({ autoRaf: true, anchors: true });
      setLenis(instance);
      stop = () => {
        instance.destroy();
        setLenis(null);
      };
    });
    return () => {
      cancelled = true;
      stop();
    };
  }, [still, fine]);
}
