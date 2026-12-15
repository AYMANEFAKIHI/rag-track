/** Illustrations only: no real screen and no key is shown. */
const art = [
  'M48 10v40 m-16-16 16 16 16-16 M16 56v12h64V56',
  'M14 24h24l8 8h36v36H14z M48 32v8 m0 6v8 m0 6v8',
  'M24 8h34l14 14v50H24z M58 8v14h14 M38 36l22 12-22 12z',
];

export function StepArt({ step }: { step: number }) {
  if (step < 3)
    return (
      <svg viewBox="0 0 96 80" className="h-16 w-20" aria-hidden="true" fill="none" stroke="var(--accent)">
        <path d={art[step]} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  // The lines printed by launcher/start.py (ask_key). The dots stand in for input the window does not show.
  return (
    <figure className="min-w-0">
      <div aria-hidden="true" className="border-accent rounded-md border px-3 py-2 font-mono text-[11px] leading-5">
        <p>==&gt; First run: choose your AI provider</p>
        <p>1. Groq (key: console.groq.com/keys)</p>
        <p>2. Google Gemini (key: aistudio.google.com/apikey)</p>
        <p>3. Anthropic Claude (key: platform.claude.com/settings/keys)</p>
        <p>Type 1, 2 or 3 [1]: 1</p>
        <p>Paste your API key (it stays hidden), then press Enter: ••••••••</p>
      </div>
      <figcaption className="text-soft mt-1 text-xs">
        Illustration. The real window shows nothing as you type.
      </figcaption>
    </figure>
  );
}
