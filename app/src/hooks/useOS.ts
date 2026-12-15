import { useState } from 'react';
import type { System } from '../data/projects';

export type OS = System | 'unknown';

interface Nav {
  userAgent: string;
  maxTouchPoints?: number;
  userAgentData?: { platform?: string };
}

export function detectOS(nav: Nav): OS {
  const text = nav.userAgentData?.platform || nav.userAgent;
  if (/iPhone|iPad|iPod|Android|Linux|CrOS/i.test(text)) return 'unknown';
  if (/Win/i.test(text)) return 'windows';
  // iPadOS Safari calls itself a Macintosh; a Mac has no touch screen.
  if (/mac/i.test(text)) return (nav.maxTouchPoints ?? 0) > 1 ? 'unknown' : 'macos';
  return 'unknown';
}

export function useOS(): OS {
  const [os] = useState(() => detectOS(navigator));
  return os;
}
