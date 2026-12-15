import { Check, Copy } from 'lucide-react';
import { useRef } from 'react';
import { useCopyToClipboard } from '../hooks/useCopyToClipboard';

export function CopyCommand({ command, label = command }: { command: string; label?: string }) {
  const { copied, copy } = useCopyToClipboard();
  const ref = useRef<HTMLElement>(null);
  async function onClick() {
    if (!(await copy(command)) && ref.current) window.getSelection()?.selectAllChildren(ref.current);
  }
  return (
    <span className="inline-flex max-w-full flex-wrap items-center gap-2 align-middle">
      <code ref={ref} className="break-all">
        {command}
      </code>
      <button
        type="button"
        onClick={onClick}
        className="btn !flex-row gap-2 !px-3 text-sm"
        aria-label={`Copy ${label}`}
      >
        {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </span>
  );
}
