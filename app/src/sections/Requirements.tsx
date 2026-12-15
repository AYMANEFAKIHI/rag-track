import { motion, useReducedMotion } from 'motion/react';
import { Section } from '../components/Section';
import { computer, pythonRange, requirements } from '../data/content';
import { ease } from '../lib/motion';

function WhyDocker() {
  return (
    <>
      {' '}
      <a href="#faq-docker" className="link inline-flex min-h-12 items-center">
        Why?
      </a>
    </>
  );
}

export function Requirements() {
  const still = useReducedMotion();
  return (
    <Section id="requirements" title="Requirements">
      <div className="border-ink mt-6 border-y min-[720px]:hidden">
        {requirements.map((r) => (
          <dl
            key={r.project}
            className="border-line grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-1 border-b py-4 last:border-b-0"
          >
            <dt className="text-soft [font-variant-caps:small-caps]">Project</dt>
            <dd className="font-semibold">{r.project}</dd>
            <dt className="text-soft [font-variant-caps:small-caps]">Python</dt>
            <dd>{pythonRange}</dd>
            <dt className="text-soft [font-variant-caps:small-caps]">Docker</dt>
            <dd>
              {r.docker}
              {r.docker === 'Yes' && <WhyDocker />}
            </dd>
            <dt className="text-soft [font-variant-caps:small-caps]">Computer</dt>
            <dd>{computer}</dd>
          </dl>
        ))}
      </div>
      <div className="mt-6 max-[719px]:hidden">
        <table className="border-ink w-full border-collapse border-y text-left">
          <thead>
            <tr className="border-line border-b">
              {['Project', 'Python', 'Docker', 'Computer'].map((h) => (
                <th
                  key={h}
                  scope="col"
                  className="py-3 pr-4 font-semibold tracking-wide [font-variant-caps:small-caps]"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {requirements.map((r, i) => (
              <motion.tr
                key={r.project}
                className="border-line hover:bg-tint border-b transition-colors duration-150"
                initial={still ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: ease.out }}
              >
                <th scope="row" className="py-3 pr-4 font-normal">
                  {r.project}
                </th>
                <td className="pr-4 tabular-nums">{pythonRange}</td>
                <td className="pr-4">
                  {r.docker}
                  {r.docker === 'Yes' && <WhyDocker />}
                </td>
                <td>{computer}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
