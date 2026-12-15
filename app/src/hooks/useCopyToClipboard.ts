import { useState } from 'react';

/** Returns false from copy() when the clipboard is unavailable, so the caller can select the text instead. */
export function useCopyToClipboard() {
  const [copied, setCopied] = useState(false);
  async function copy(text: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return false;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
    return true;
  }
  return { copied, copy };
}
