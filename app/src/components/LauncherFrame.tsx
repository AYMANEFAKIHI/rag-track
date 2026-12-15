import { download, projects } from '../data/projects';

/* What each step looks like. File names come from the zips; the window lines from launcher/start.py. */
const first = projects[0]!;
const folder = first.slug;
const choose = [
  '==> First run: choose your AI provider',
  '1. Groq (key: console.groq.com/keys)',
  '2. Google Gemini (key: aistudio.google.com/apikey)',
  '3. Anthropic Claude (key: platform.claude.com/settings/keys)',
];
const frames = [
  { title: 'Downloads', lines: [download(first, 'macos'), download(first, 'windows')] },
  {
    title: folder,
    lines: ['START.command or START.bat', 'start.py', '01-personal-knowledge-assistant/', 'README.txt'],
  },
  { title: 'Launcher window', lines: [...choose, 'Type 1, 2 or 3 [1]:'] },
  {
    title: 'Launcher window',
    lines: [...choose, 'Type 1, 2 or 3 [1]: 1', 'Paste your API key (it stays hidden), then press Enter: ••••••••'],
  },
];

export default function LauncherFrame({ step }: { step: number }) {
  const frame = frames[step]!;
  return (
    <figure>
      <div aria-hidden="true" className="border-line bg-surface border">
        <p className="border-line text-soft border-b px-5 py-2 font-mono text-sm">{frame.title}</p>
        {/* Every frame sits in the same cell, so the window is as tall as the longest step and never jumps. */}
        <div className="grid p-5 font-mono text-sm leading-7 break-words">
          {frames.map((f, i) => (
            <div key={i} className={`[grid-area:1/1] ${i === step ? 'frame-in' : 'invisible'}`}>
              {f.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
      <figcaption className="text-soft mt-2 text-xs">
        Illustration, using project 01.{step > 1 && ' The real window shows nothing as you type your key.'}
      </figcaption>
    </figure>
  );
}
