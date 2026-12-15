import type { Part } from '../data/content';
import { CopyCommand } from './CopyCommand';

export function Parts({ parts }: { parts: Part[] }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return part;
    if ('code' in part) return <code key={i}>{part.code}</code>;
    if ('cmd' in part) return <CopyCommand key={i} command={part.cmd} />;
    return (
      <a key={i} className="link" href={part.href}>
        {part.link}
      </a>
    );
  });
}
