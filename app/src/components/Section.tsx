import type { ReactNode } from 'react';
import { Reveal, Rule } from './Reveal';
import { SectionHeading } from './SectionHeading';

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id}>
      <div className="wrap">
        <Rule />
        <div className="py-12 md:py-16">
          <Reveal>
            <SectionHeading>{title}</SectionHeading>
          </Reveal>
          {children}
        </div>
      </div>
    </section>
  );
}
