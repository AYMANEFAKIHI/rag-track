import type Lenis from 'lenis';

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Stops smooth scrolling while a dialog is open; returns the undo. */
export function pauseScroll(): () => void {
  lenis?.stop();
  return () => lenis?.start();
}
