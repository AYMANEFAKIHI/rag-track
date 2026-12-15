import * as Tabs from '@radix-ui/react-tabs';
import { Noted } from '../components/Noted';
import { Parts } from '../components/Parts';
import { Reveal } from '../components/Reveal';
import { Section } from '../components/Section';
import { apiKeys } from '../data/content';

export function ApiKeys() {
  return (
    <Section id="api-keys" title="API keys">
      <Reveal>
        <Noted note={<Parts parts={apiKeys.pricing} />}>
          {(mark) => (
            <>
              <p className="mt-3 max-w-[66ch]">
                {apiKeys.intro}
                {mark}
              </p>
              <Tabs.Root defaultValue="groq" className="mt-4 max-w-[560px]">
                <Tabs.List aria-label="Providers" className="border-line flex flex-wrap border-b">
                  {apiKeys.providers.map((p) => (
                    <Tabs.Trigger
                      key={p.id}
                      value={p.id}
                      className="text-soft data-[state=active]:text-ink data-[state=active]:border-accent -mb-px min-h-12 border-b-2 border-transparent px-3 sm:px-4"
                    >
                      {p.name}
                    </Tabs.Trigger>
                  ))}
                </Tabs.List>
                {apiKeys.providers.map((p) => (
                  <Tabs.Content key={p.id} value={p.id} className="py-2">
                    <a className="link inline-flex min-h-12 items-center" href={p.href}>
                      {p.link}
                    </a>{' '}
                    <span className="text-soft">{p.note}</span>
                  </Tabs.Content>
                ))}
              </Tabs.Root>
            </>
          )}
        </Noted>
      </Reveal>
    </Section>
  );
}
