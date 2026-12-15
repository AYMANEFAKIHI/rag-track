import * as Accordion from '@radix-ui/react-accordion';
import { ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Parts } from '../components/Parts';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { questions } from '../data/content';

const hashId = () => {
  const h = window.location.hash.slice(1);
  return h.startsWith('faq-') ? h.slice(4) : null;
};

export function Questions() {
  const [open, setOpen] = useState<string[]>([]);
  // A link such as #faq-docker opens that answer. The browser scrolls to the item itself.
  useEffect(() => {
    const show = () => {
      const id = hashId();
      if (id && questions.some((q) => q.id === id)) setOpen((cur) => (cur.includes(id) ? cur : [...cur, id]));
    };
    show();
    window.addEventListener('hashchange', show);
    return () => window.removeEventListener('hashchange', show);
  }, []);
  const all = open.length === questions.length;
  return (
    <Section id="questions" title="Questions">
      <div className="mt-6 flex max-w-[760px] justify-end">
        <button
          type="button"
          className="btn !px-4 text-sm"
          onClick={() => setOpen(all ? [] : questions.map((q) => q.id))}
        >
          {all ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <Accordion.Root type="multiple" value={open} onValueChange={setOpen} className="mt-2 max-w-[760px]">
        {questions.map(({ id, q, a }, i) => (
          <Reveal key={id} delay={i * 0.08}>
            <Accordion.Item value={id} id={`faq-${id}`} className="border-line scroll-mt-20 border-b">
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
