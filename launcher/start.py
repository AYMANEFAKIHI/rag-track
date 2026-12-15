"""One launcher for macOS and Windows: environment, API key, services, app."""
import getpass
import hashlib
import os
import shutil
import subprocess
import sys
import time
import urllib.request
import venv
import webbrowser
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PROJECT = "@PROJECT@"
P1 = ROOT / "01-personal-knowledge-assistant"
P2 = ROOT / "02-research-paper-rag"
P3 = ROOT / "03-agentic-rag"
ENV = dict(os.environ, PYTHONUTF8="1", HF_HOME=str(ROOT / ".hf_cache"),
           STREAMLIT_BROWSER_GATHER_USAGE_STATS="false")

PROVIDERS = {
    "1": ("Groq (key: console.groq.com/keys)", ["LLM_PROVIDER=openai",
          "LLM_BASE_URL=https://api.groq.com/openai/v1", "LLM_MODEL=openai/gpt-oss-120b"], "LLM_API_KEY"),
    "2": ("Google Gemini (key: aistudio.google.com/apikey)", ["LLM_PROVIDER=openai",
          "LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai",
          "LLM_MODEL=gemini-3.5-flash-lite"], "LLM_API_KEY"),
    "3": ("Anthropic Claude (key: platform.claude.com/settings/keys)", ["LLM_PROVIDER=anthropic", "LLM_MODEL=claude-haiku-5-5"],
          "ANTHROPIC_API_KEY"),
}


def say(text):
    print(f"\n==> {text}", flush=True)


def fail(text):
    print(f"\nPROBLEM: {text}")
    input("Press Enter to close.")
    sys.exit(1)


def run(args, cwd, what):
    if subprocess.call([str(a) for a in args], cwd=cwd, env=ENV):
        fail(what)


def ask_key(folder):
    target = folder / ".env"
    if target.exists():
        print(f"Using the saved key. To change it, delete {target} and start again.")
        return
    say("First run: choose your AI provider")
    for number, (label, _, _) in PROVIDERS.items():
        print(f"  {number}. {label}")
    choice = input("Type 1, 2 or 3 [1]: ").strip() or "1"
    while choice not in PROVIDERS:
        choice = input("Type 1, 2 or 3: ").strip()
    _, lines, key_name = PROVIDERS[choice]
    key = ""
    while not key:
        key = getpass.getpass("Paste your API key (it stays hidden), then press Enter: ").strip()
    target.write_text("\n".join(lines + [f"{key_name}={key}"]) + "\n", encoding="utf-8")
    target.chmod(0o600)
    print(f"Saved on this computer only, in {target}. Delete that file to change the key.")


def python_env(folder, name):
    home = ROOT / ".venvs" / name
    py = home / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
    if not py.exists():
        say("Creating the Python environment (first time only)")
        venv.create(home, with_pip=True)
    stamp = home / (".req-" + hashlib.sha1((folder / "requirements.txt").read_bytes()).hexdigest()[:12])
    if not stamp.exists():
        say("Installing packages (first time only, several minutes)")
        run([py, "-m", "pip", "install", "-r", "requirements.txt"], folder, "Package install failed.")
        stamp.touch()
    return py


def reachable(url, timeout=3):
    try:
        with urllib.request.urlopen(url, timeout=timeout) as reply:
            return reply.status == 200
    except OSError:
        return False


def docker_ready():
    link = "https://www.docker.com/products/docker-desktop/"
    if not shutil.which("docker"):
        fail(f"Docker Desktop is missing. Install it from {link} then start again.")
    if subprocess.call(["docker", "info"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL):
        fail("Docker Desktop is not running. Open it, wait until it is ready, then start again.")


def papers_ready():
    py = python_env(P2, "rag02")
    run(["docker", "compose", "up", "-d"], P2, "The search database (Qdrant) did not start.")
    for _ in range(30):
        if reachable("http://localhost:6333/collections"):
            break
        time.sleep(2)
    marker = P2 / "storage" / ".indexed"
    if not marker.exists() or not reachable("http://localhost:6333/collections/papers"):
        say("Downloading the research papers from arXiv (first time only)")
        run([py, "scripts/download_papers.py"], P2, "Some papers could not be downloaded. Start again.")
        say("Indexing the papers (first time only, can take a long time)")
        run([py, "-m", "rag.cli", "ingest"], P2, "Indexing failed.")
        marker.parent.mkdir(exist_ok=True)
        marker.touch()
    return py


def streamlit(py, folder, script, port):
    say("Starting. Your browser opens by itself. Close this window to stop.")
    run([py, "-m", "streamlit", "run", script, "--server.port", port], folder, "The app stopped.")


def project1():
    ask_key(P1)
    py = python_env(P1, "rag01")
    marker = P1 / "storage" / ".indexed"
    if not marker.exists():
        say("Indexing the sample documents (first time only)")
        run([py, "-m", "rag.cli", "ingest"], P1, "Indexing failed.")
        marker.parent.mkdir(exist_ok=True)
        marker.touch()
    streamlit(py, P1, "app.py", 8501)


def project2():
    ask_key(P2)
    docker_ready()
    streamlit(papers_ready(), P2, "app.py", 8502)


def project3():
    ask_key(P3)
    shutil.copy(P3 / ".env", P2 / ".env")  # one key to manage
    docker_ready()
    papers_ready()
    py = python_env(P3, "rag03")
    say("Starting the database")
    run(["docker", "compose", "up", "-d", "--wait"], P3, "PostgreSQL did not start.")
    if subprocess.call(["docker", "build", "-t", "rag03-sandbox", "sandbox"], cwd=P3):
        print("Code sandbox not built: calculations will be unavailable.")
    if reachable("http://localhost:8000/openapi.json"):
        fail("Port 8000 is already used. Close the other window first.")
    say("Loading the models (about a minute)")
    api = subprocess.Popen([str(py), "-m", "uvicorn", "api.main:app", "--port", "8000"], cwd=P3, env=ENV)
    try:
        for _ in range(120):
            if api.poll() is not None:
                fail("The assistant did not start.")
            if reachable("http://localhost:8000/health", 180):
                break
            time.sleep(2)
        else:
            fail("The assistant did not start.")
        streamlit(py, P3, "ui/app.py", 8503)
    finally:
        api.terminate()


if __name__ == "__main__":
    if not (3, 11) <= sys.version_info[:2] <= (3, 13):
        fail("Python 3.11 to 3.13 is needed. Install Python 3.12: https://www.python.org/downloads/")
    try:
        {"1": project1, "2": project2, "3": project3}[PROJECT]()
    except KeyboardInterrupt:
        pass
