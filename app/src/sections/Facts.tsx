import { Reveal, Rule } from '../components/Reveal';
import { facts } from '../data/content';

export function Facts() {
  return (
    <section aria-labelledby="facts-title">
      <div className="wrap">
        <Rule />
        <Reveal className="py-10">
          <h2 id="facts-title" className="sr-only">
            At a glance
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 min-[760px]:grid-cols-4">
            {facts.map((f) => (
              <div key={f.text} className="border-ink border-t-[1.5px] pt-3">
                <dt className="font-display text-accent text-[clamp(2.5rem,5vw,3.5rem)] leading-none tabular-nums">
                  {f.n}
                </dt>
                <dd className="text-soft mt-2 max-w-[28ch] text-[15px] leading-snug">{f.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
