import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PlainDownloads } from './components/PlainDownloads';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallback={<PlainDownloads />}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
