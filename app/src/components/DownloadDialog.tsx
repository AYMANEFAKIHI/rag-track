import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import sizes from '../data/downloads.generated.json';
import { apiKeys, pythonRange } from '../data/content';
import { download, type Project, type System } from '../data/projects';
import { formatSize } from '../lib/format';
import { pauseScroll } from '../lib/scroll';
import { CopyCommand } from './CopyCommand';

const names: Record<System, string> = { macos: 'macOS', windows: 'Windows' };
const starter: Record<System, string> = { macos: 'START.command', windows: 'START.bat' };
const tips: Record<System, string> = {
  macos: 'Try once, then open System Settings, Privacy & Security, and choose Open Anyway.',
  windows: 'Choose More info, then Run anyway.',
};

const verify: Record<System, (file: string) => string> = {
  macos: (file) => `shasum -a 256 ${file}`,
  windows: (file) => `certutil -hashfile ${file} SHA256`,
};

export interface Choice {
  project: Project;
  system: System;
}

export default function DownloadDialog({
  choice,
  onClose,
  returnTo,
}: {
  choice: Choice;
  onClose: () => void;
  returnTo: HTMLElement | null;
}) {
  const { project, system } = choice;
  const file = download(project, system);
  const entry = (sizes as Record<string, { bytes: number; sha256: string }>)[file]!;
  useEffect(() => pauseScroll(), []);
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay fixed inset-0 z-20" />
        <Dialog.Content
          data-lenis-prevent
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            returnTo?.focus({ preventScroll: true });
          }}
          className="dialog-panel bg-surface border-line fixed top-1/2 left-1/2 z-30 max-h-[88svh] w-[min(560px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <Dialog.Title className="font-display text-2xl">
              {project.title} for {names[system]}
            </Dialog.Title>
            <Dialog.Close className="btn !size-12 shrink-0 !p-0" aria-label="Close">
              <X size={20} aria-hidden="true" />
            </Dialog.Close>
          </div>
          <p className="text-soft mt-2 text-sm">Your download has started.</p>
          <ol className="colophon-steps border-line mt-4 border-y py-3">
            <li>Unzip the file.</li>
            <li>
              Double-click <code>{starter[system]}</code>.
            </li>
            <li>Choose a provider.</li>
            <li>Paste your API key in the window that appears.</li>
          </ol>
          <h3 className="mt-6 text-lg">Requirements</h3>
          <p className="mt-1">
            Python {pythonRange}. Docker Desktop: {project.docker ? 'needed, open and running' : 'not needed'}.
          </p>
          <h3 className="mt-6 text-lg">Your file</h3>
          <dl className="border-line mt-2 border-y py-3 text-left font-mono text-sm">
            <dt className="text-soft font-sans">Name and size</dt>
            <dd className="font-mono text-xs break-words sm:text-sm">
              {file} · {formatSize(entry.bytes)}
            </dd>
            <dt className="text-soft mt-3 font-sans">SHA-256</dt>
            <dd>
              <CopyCommand command={entry.sha256} label="SHA-256" />
            </dd>
          </dl>
          <h3 className="mt-6 text-lg">Check the file</h3>
          <p className="mt-1">To confirm the download is intact, run this in a terminal and compare the result.</p>
          <p className="mt-2">
            <CopyCommand command={verify[system](file)} label="check command" />
          </p>
          <h3 className="mt-6 text-lg">If the window does not open</h3>
          <p className="mt-1">{tips[system]} Only do this for a file you downloaded from this page.</p>
          <h3 className="mt-6 text-lg">API keys</h3>
          <ul className="mt-1">
            {apiKeys.providers.map((p) => (
              <li key={p.id}>
                <a className="link inline-flex min-h-12 items-center" href={p.href}>
                  {p.link}
                </a>{' '}
                <span className="text-soft">{p.note}</span>
              </li>
            ))}
          </ul>
          <p className="text-soft mt-3 text-sm">
            Your key is saved in a <code>.env</code> file on your computer. This website never receives it.
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
