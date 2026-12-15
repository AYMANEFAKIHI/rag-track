import * as Toggle from '@radix-ui/react-toggle-group';
import { lazy, Suspense, useState } from 'react';
import { ErrorBoundary } from '../components/ErrorBoundary';
import type { Choice } from '../components/DownloadDialog';
import { FlowList } from '../components/FlowList';
import { Noted } from '../components/Noted';
import { Reveal } from '../components/Reveal';
import { Compare } from '../components/Compare';
import { Section } from '../components/Section';
import { macNote } from '../data/content';
import { download, projects, type Project, type ProjectId, type System } from '../data/projects';
import sizes from '../data/downloads.generated.json';
import { useOS } from '../hooks/useOS';
import { formatSize } from '../lib/format';

const loadDialog = () => import('../components/DownloadDialog');
const DownloadDialog = lazy(loadDialog);
const labels: Record<System, string> = { macos: 'Download for macOS', windows: 'Download for Windows' };

function DownloadButton({
  project,
  system,
  primary,
  onDownload,
}: {
  project: Project;
  system: System;
  primary: boolean;
  onDownload: (button: HTMLElement) => void;
}) {
  const file = download(project, system);
  const entry = (sizes as Record<string, { bytes: number }>)[file];
  return (
    <div>
      <a
        className={`btn w-full !px-2 ${primary ? 'btn-primary' : ''}`}
        href={`${import.meta.env.BASE_URL}downloads/${file}`}
        download
        onClick={(e) => onDownload(e.currentTarget)}
        onPointerEnter={() => void loadDialog()}
      >
        {labels[system]}
        <span className="font-mono text-xs font-medium whitespace-nowrap">{file}</span>
        <span className="text-xs font-normal whitespace-nowrap tabular-nums">{formatSize(entry?.bytes ?? 0)}</span>
      </a>
      {system === 'macos' && (
        <p className="text-soft mt-1 text-sm">Apple Silicon, macOS 14 or later. Not for Intel Macs.</p>
      )}
    </div>
  );
}

export function Projects() {
  const os = useOS();
  const [goal, setGoal] = useState<ProjectId | ''>('');
  const [dialog, setDialog] = useState<(Choice & { from: HTMLElement }) | null>(null);
  const reason = projects.find((p) => p.id === goal)?.reason;
  return (
    <Section id="projects" title="Choose your project">
      <Noted note={macNote}>
        {(mark) => (
          <div className="mt-6">
            <p id="goal-label" className="font-semibold">
              Which one is right for you?{mark}
            </p>
            <Toggle.Root
              type="single"
              value={goal}
              onValueChange={(v) => setGoal(v as ProjectId | '')}
              aria-labelledby="goal-label"
              className="mt-3 flex flex-wrap gap-3"
            >
              {projects.map((p) => (
                <Toggle.Item key={p.id} value={p.id} className="btn data-[state=on]:bg-tint w-full sm:w-auto">
                  {p.goal}
                </Toggle.Item>
              ))}
            </Toggle.Root>
            <p className="text-soft mt-3 min-h-[3.2em] sm:min-h-[1.6em]" aria-live="polite">
              {reason}
            </p>
          </div>
        )}
      </Noted>
      <div className="border-line mt-10 border-t">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <article
              id={p.id}
              tabIndex={-1}
              data-state={goal === '' ? 'idle' : goal === p.id ? 'picked' : 'dimmed'}
              className="card grid gap-x-8 gap-y-4 py-10 md:grid-cols-[150px_minmax(0,1fr)] lg:grid-cols-[150px_minmax(0,1fr)_280px]"
            >
              <p className="text-soft font-mono text-sm md:pt-2">{p.tag}</p>
              <div>
                <h3 className="text-[clamp(1.75rem,3.4vw,2.5rem)]">
                  <span className="title-mark">{p.title}</span>
                </h3>
                <p className="mt-3 max-w-[66ch]">{p.summary}</p>
                <ul className="mt-4 list-disc gap-x-8 pl-5 md:columns-2">
                  {p.capabilities.map((c) => (
                    <li key={c} className="mb-1 break-inside-avoid">
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="expand">
                  <div className="overflow-hidden">
                    <FlowList steps={p.flow} label={`How project ${p.number} works, as an illustration`} />
                  </div>
                </div>
              </div>
              <div className="md:col-start-2 lg:col-start-3">
                <p className="text-soft text-sm">Needs: {p.needs}</p>
                <div className="mt-3 max-w-[360px] space-y-3">
                  {(['macos', 'windows'] as const).map((system) => (
                    <DownloadButton
                      key={system}
                      project={p}
                      system={system}
                      primary={os === system}
                      onDownload={(from) => setDialog({ project: p, system, from })}
                    />
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Compare />
      {dialog && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <DownloadDialog choice={dialog} returnTo={dialog.from} onClose={() => setDialog(null)} />
          </Suspense>
        </ErrorBoundary>
      )}
    </Section>
  );
}
