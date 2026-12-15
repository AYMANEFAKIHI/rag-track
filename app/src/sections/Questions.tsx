import * as Accordion from '@radix-ui/react-accordion';
import { ChevronRight } from 'lucide-react';
import { Parts } from '../components/Parts';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { questions } from '../data/content';

export function Questions() {
  return (
    <Section id="questions" title="Questions">
      <Accordion.Root type="multiple" className="mt-6 max-w-[760px]">
        {questions.map(({ q, a }, i) => (
          <Reveal key={q} delay={i * 0.08}>
            <Accordion.Item value={q} className="border-line border-b">
              <Accordion.Header asChild>
                <h3 className="!font-sans text-[17px] !font-semibold !tracking-normal">
                  <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-4 text-left">
                    {q}
                    <ChevronRight
                      size={20}
                      aria-hidden="true"
                      className="duration-base shrink-0 transition-transform group-data-[state=open]:rotate-90"
                    />
                  </Accordion.Trigger>
                </h3>
              </Accordion.Header>
              <Accordion.Content className="accordion-content overflow-hidden">
                <p className="max-w-[70ch] pb-4">
                  <Parts parts={a} />
                </p>
              </Accordion.Content>
            </Accordion.Item>
          </Reveal>
        ))}
      </Accordion.Root>
    </Section>
  );
}
