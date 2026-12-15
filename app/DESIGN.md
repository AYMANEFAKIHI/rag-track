# Design notes: "The Citation"

The site is built like a short document with sources. The idea comes from what the projects do: answer from your own
files and show where the answer came from.

## Rules
- Left-aligned text, a column of about 66 characters, hairline rules instead of boxes or shadows.
- Display type: Fraunces. Text: Instrument Sans. Code and file names: JetBrains Mono.
- Light and dark themes, both with the same green accent. The highlighter mark (`--mark`) is used only for the
  hero's cited passages, the chosen project title, and a one-time sweep under section headings.
- Motion uses transform and opacity (plus stroke length and `scaleX`). Reduced motion shows the final state.
  Without JavaScript, or if the script fails, the page falls back to plain download links.

## Pieces
- **Hero:** a labelled illustration. A sample document (project 01 sample text), a typed question, two highlighted
  passages and a scripted answer with citation marks. Starts at load on wide screens and when half visible on narrow ones.
  From 1100 px the heading spans the full width at 56 px.
- **How it works:** four steps as numbered footnotes beside a pinned launcher window (screens at least 960 × 800 px,
  with motion allowed). Smaller screens show a plain list.
- **Projects:** three full-width rows. The diagram opens on hover or focus with a mouse, and is always open on
  touch and narrow screens. The selector above the rows dims the others to 86% opacity (contrast stays above 4.5:1)
  and gives the chosen row an accent outline and a highlighted title.
- **Margin notes:** a column beside the text from 1100 px, a footnote under the paragraph below that.
- **Dialog:** colophon style. File name, size and SHA-256 in monospace, steps as numbered footnotes.
- **Requirements:** a bibliography-style table above 720 px, label and value pairs below.

## Never
No key field, cookies, forms or backend. Page views are counted with Vercel Web Analytics (cookieless, no personal data). The key is typed only in the launcher on the visitor's computer.
