"""Build the download zips from the projects. Only reads the projects."""
import fnmatch
import zipfile
from pathlib import Path

SITE = Path(__file__).resolve().parent
RAG = SITE.parent
P1, P2, P3 = "01-personal-knowledge-assistant", "02-research-paper-rag", "03-agentic-rag"
# Allow-list: only what is named here is shipped.
KEEP = {
    P1: ["app.py", "requirements.txt", ".streamlit/config.toml",
         "rag/*.py", "ui/*.py", "data/SAMPLE_SOURCES.md", "data/sample/*"],
    P2: ["app.py", "requirements.txt", ".streamlit/config.toml", "docker-compose.yml",
         "rag/*.py", "ui/*.py", "scripts/download_papers.py"],
    P3: ["requirements.txt", ".streamlit/config.toml", "docker-compose.yml",
         "rag/*.py", "ui/*.py", "api/*.py", "db/*.sql", "sandbox/Dockerfile", "data/README.txt"],
}
PACKS = {"1": ("rag-1-knowledge-assistant", [P1]),
         "2": ("rag-2-research-papers", [P2]),
         "3": ("rag-3-agentic", [P2, P3])}

MAC = """#!/bin/bash
cd "$(dirname "$0")" || exit 1
export PATH="/opt/homebrew/bin:/usr/local/bin:/Library/Frameworks/Python.framework/Versions/3.12/bin:$HOME/.docker/bin:$PATH"
for py in python3.12 python3.11 python3.13 python3; do
  command -v "$py" >/dev/null && exec "$py" start.py
done
echo "Python is missing. Install Python 3.12: https://www.python.org/downloads/"
read -r -p "Press Return to close."
"""
WIN = """@echo off
cd /d "%~dp0"
for %%v in (3.12 3.11 3.13) do (
  py -%%v -c "" >nul 2>&1 && (py -%%v start.py & goto end)
)
python -c "" >nul 2>&1 && (python start.py & goto end)
echo Python is missing. Install Python 3.12: https://www.python.org/downloads/
:end
pause
"""


START = {"macos": "START.command", "windows": "START.bat"}
EXCLUDE = {
    "modern-integration-methods-deisenroth.pdf",  # redistribution right not established
    "countries-iso-codes.csv",  # upstream mixes UN-restricted and unclear-licence columns
}

# Third-party notices shipped at the package root, outside data/sample so the indexer never reads them.
NOTICES = {"1": [
    ("data/sample/genai-02/03/04/15-*.md", "github.com/microsoft/generative-ai-for-beginners", "LICENSE-generative-ai-for-beginners.txt"),
    ("data/sample/prompt-engineering-lecture-dair-ai.pdf", "github.com/dair-ai/Prompt-Engineering-Guide", "LICENSE-Prompt-Engineering-Guide.txt"),
]}
PUBLIC = """Public domain, no licence text required:
  data/sample/pep-0008-style-guide.docx, pep-0020-zen-of-python.txt, pep-0257-docstring-conventions.txt
    Python Enhancement Proposals 8, 20 and 257 (repository: github.com/python/peps, as recorded in
    data/SAMPLE_SOURCES.md). Each document states that it has been placed in the public domain.
  data/sample/the-time-machine-hg-wells.epub
    The Time Machine by H. G. Wells, Standard Ebooks edition:
    https://standardebooks.org/ebooks/h-g-wells/the-time-machine
    (source code: https://github.com/standardebooks/h-g-wells_the-time-machine).
    The ebook's metadata gives its sources as https://www.gutenberg.org/ebooks/35 and
    https://books.google.com/books?id=Y0pAAQAAIAAJ. The text is believed to be in the United States public
    domain; the ebook's own contributions are dedicated under CC0 1.0 (see its Uncopyright page).
"""


def notices(number):
    parts = ["THIRD-PARTY NOTICES\n\nThe sample documents in data/sample come from the projects below. Their licence texts are copied\n"
             "unchanged from each upstream repository's licence file.\n"]
    for files_, source, licence in NOTICES[number]:
        text = (SITE / "licences" / licence).read_text(encoding="utf-8").strip("\n")
        parts.append(f"\n{'=' * 70}\n{files_}\nSource: {source}\n{'=' * 70}\n\n{text}\n")
    parts.append(f"\n{'=' * 70}\n{PUBLIC}")
    return "".join(parts)
# Text changes applied to the packaged copy only. {start} is the OS start file.
PATCHES = {
    f"{P1}/ui/settings_page.py": [
        ("Ouvre le fichier `.env` du projet, choisis une option de `.env.example` ",
         "Supprime le fichier `.env` du projet, "),
        ("(Groq gratuit avec clé, Kilo gratuit sans clé, ou Anthropic), puis relance `run_app.bat`.",
         "puis relance `{start}` : le fournisseur et la clé te seront redemandés."),
        ("Pour changer de modèle : modifie `.env`, puis relance `run_app.bat` ",
         "Pour changer de modèle : modifie `.env`, puis relance `{start}` "),
        ("Valeurs par défaut lues dans `.env` (voir `.env.example`).", "Valeurs par défaut lues dans `.env`."),
        (" (voir README).", "."),
    ],
    f"{P1}/app.py": [("double-clique sur `START.command`", "double-clique sur `{start}`")],
    f"{P2}/app.py": [("double-clique sur `START.command`", "double-clique sur `{start}`")],
    f"{P3}/ui/app.py": [("double-click **START.command** again", "double-click **{start}** again")],
    f"{P1}/data/SAMPLE_SOURCES.md": [],
}


def content(path, system):
    name = path.relative_to(RAG).as_posix()
    if name not in PATCHES:
        return path.read_bytes()
    text = path.read_text(encoding="utf-8")
    for old, new in PATCHES[name]:
        if old not in text:
            raise SystemExit(f"Patch no longer matches in {name}: {old}")
        text = text.replace(old, new.replace("{start}", START[system]))
    if name.endswith("SAMPLE_SOURCES.md"):
        text = "\n".join(l for l in text.splitlines() if not any(x in l for x in EXCLUDE)) + "\n"
    return text.encode("utf-8")


def guide(slug, number, system):
    docker = "" if number == "1" else "Also install Docker Desktop and keep it running: https://www.docker.com/products/docker-desktop/\n"
    return (f"{slug}\n\n1. Install Python 3.12: https://www.python.org/downloads/\n{docker}"
            f"2. Double-click {START[system]}.\n3. Choose Groq, Gemini or Anthropic and paste your API key.\n\n"
            "Change the key: delete the .env file in the project folder (project 3: in 03-agentic-rag), then start again.\n"
            "On macOS, press Cmd+Shift+. in Finder to see .env files.\n")


def files(project):
    base = RAG / project
    for pattern in KEEP[project]:
        for path in sorted(base.glob(pattern)):
            if path.is_file() and not path.is_symlink() and path.name != ".DS_Store" and path.name not in EXCLUDE:
                yield path


def add(archive, name, data, executable=False):
    info = zipfile.ZipInfo(name, (2026, 12, 14, 0, 0, 0))
    info.create_system = 3
    info.external_attr = (0o100755 if executable else 0o100644) << 16
    info.compress_type = zipfile.ZIP_DEFLATED
    archive.writestr(info, data)


launcher = (SITE / "launcher" / "start.py").read_text()
for number, (slug, projects) in PACKS.items():
    for system in ("macos", "windows"):
        target = SITE / "downloads" / f"{slug}-{system}.zip"
        with zipfile.ZipFile(target, "w") as z:
            add(z, f"{slug}/start.py", launcher.replace("@PROJECT@", number))
            if system == "macos":
                add(z, f"{slug}/START.command", MAC, executable=True)
            else:
                add(z, f"{slug}/START.bat", WIN.replace("\n", "\r\n"))
            for project in projects:
                for path in files(project):
                    add(z, f"{slug}/{path.relative_to(RAG).as_posix()}", content(path, system))
            add(z, f"{slug}/README.txt", guide(slug, number, system))
            if number in NOTICES:
                add(z, f"{slug}/THIRD_PARTY_NOTICES.txt", notices(number))
        print(f"{target.name}  {target.stat().st_size / 1e6:.1f} MB")
