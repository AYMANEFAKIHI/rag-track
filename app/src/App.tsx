import { Analytics } from '@vercel/analytics/react';
import { Header } from './components/Header';
import { Rule } from './components/Reveal';
import { author, footer } from './data/content';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { ApiKeys } from './sections/ApiKeys';
import { Facts } from './sections/Facts';
import { Hero } from './sections/Hero';
import { HowItWorks } from './sections/HowItWorks';
import { Projects } from './sections/Projects';
import { Questions } from './sections/Questions';
import { Requirements } from './sections/Requirements';

export function App() {
  useSmoothScroll();
  return (
    <div id="top">
      <a href="#main" className="bg-surface sr-only focus:not-sr-only focus:absolute focus:z-40 focus:p-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Facts />
        <HowItWorks />
        <Projects />
        <ApiKeys />
        <Requirements />
        <Questions />
      </main>
      <footer className="wrap">
        <Rule />
        <div className="text-soft flex flex-wrap items-center gap-x-5 gap-y-1 py-8 text-sm">
          <p>{footer}</p>
          <p>
            Made by{' '}
            <a className="link inline-flex min-h-11 items-center" href={author.portfolio} rel="noopener noreferrer">
              {author.name}
            </a>
            <span aria-hidden="true"> · </span>
            <a className="link inline-flex min-h-11 items-center" href={author.github} rel="noopener noreferrer">
              GitHub
            </a>
            <span aria-hidden="true"> · </span>
            <a className="link inline-flex min-h-11 items-center" href={author.linkedin} rel="noopener noreferrer">
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}
