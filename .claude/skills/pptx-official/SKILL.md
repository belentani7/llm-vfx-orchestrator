---
name: pptx-official
description: >-
  Use this skill whenever a Microsoft PowerPoint (.pptx) file is being produced, opened, transformed, or read. That includes: authoring slide decks, pitch decks, executive readouts, training material, or any presentation deliverable; extracting text or structure from an existing .pptx; filling a .pptx template with values; converting a deck to PDF or images; splitting or merging decks; inspecting slides, layouts, masters, tables, images, charts, speaker notes, or comments. Trigger on words like 'd...
triggers: ["deck", "slides", "presentation", "pitch deck", "keynote", "on words like 'deck', 'slides', 'presentation', 'pitch deck', 'keynote' (when a", "when the primary deliverable is a Word document, spreadsheet, PDF report, HTML site, or Google Slides API call, even if presentation-shaped content appears along the way"]
category: utility
tools: ["read", "write", "edit", "bash"]
requires: []
provides: ["pptx-official"]
version: 1.0
---

# Pptx Official

## CONTRACT
An Apache-2.0 toolkit for producing, editing, and reading Microsoft PowerPoint (`.pptx`) files. Written from scratch against the public [ECMA-376 / ISO/IEC 29500 (PresentationML)](https://www.ecma-international.org/publications-and-standards/standards/ecma-376/) specification and built on permissively-licensed tooling (`python-pptx` MIT,

## TRIGGERS
- deck
- slides
- presentation
- pitch deck
- keynote
- on words like 'deck', 'slides', 'presentation', 'pitch deck', 'keynote' (when a
- when the primary deliverable is a Word document, spreadsheet, PDF report, HTML site, or Google Slides API call, even if presentation-shaped content appears along the way

## TOOLS & DEPENDENCIES
- read
- write
- edit
- bash

## PROCEDURE
# PPTX Skill
An Apache-2.0 toolkit for producing, editing, and reading Microsoft PowerPoint
(`.pptx`) files. Written from scratch against the public
[ECMA-376 / ISO/IEC 29500 (PresentationML)](https://www.ecma-international.org/publications-and-standards/standards/ecma-376/)
specification and built on permissively-licensed tooling (`python-pptx` MIT,
`pptxgenjs` MIT, `lxml` BSD-3-Clause, `Pillow` MIT-CMU, optional external
binaries `soffice` MPL 2.0 and `pdftoppm` GPL) so it can be reused in
commercial projects without restriction.
## Decision matrix
| Situation | Path | Read first |
|-----------|------|------------|
| Build a deck from a prompt or dataset — no source file to start from | Author with `python-pptx` (structured / repeatable) or PptxGenJS (design-heavy, JS) | [`create.md`](create.md) |
| You have a `.pptx` template to fill in — keep its master, layouts, look | Placeholder replacement via `python-pptx` | [`edit.md`](edit.md) → *Template fill* |
| Deep structural edits — reorder slides, splice XML, add unusual objects | Explode → edit XML parts → assemble | [`edit.md`](edit.md) → *Raw XML workflow* |
| Only need the text / speaker notes / structure out of a `.pptx` | Extraction pipeline | [`read.md`](read.md) |
| Turn a deck into PDF or PNG images (visual QA, publishing) | `scripts/render_pdf.py` / `scripts/render_slides.py` via LibreOffice | see *QA* below |
| Grid of slide thumbnails for previewing a template | `scripts/contact_sheet.py` (Pillow) | [`read.md`](read.md) → *Thumbnails* |
If the task mixes several of these, do them in this order:
**read → plan slide-by-slide → edit/create → validate → visual QA.**
## One-time environment setup
### Prerequisites
If `uv` or `bun` are not yet installed:
```bash
# Install uv (Python package/project manager)
# macOS / Linux
curl -LsSf https://astral.sh/uv/install.sh | sh
# Windows: powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"

# Install bun (TypeScript runtime, replaces Node.js for this workflow)
# macOS / Linux
curl -fsSL https://bun.sh/install | bash
# Windows: powershell -c "irm bun.sh/install.ps1|iex"
```
Only if the user explicitly refuses `uv` / `bun`, substitute `pip` (in a venv you manage yourself) for `uv`, and `npm`/`pnpm` + `npx tsx` for `bun` — everything else in this skill stays the same.
### Python (uv)
Python dependencies are managed by `uv`. Do not use `pip` directly.
```bash
# Initialize project (if no pyproject.toml exists)
uv init -p 3.12

# Add dependencies
uv add python-pptx lxml Pillow
uv add defusedxml                  # safe XML parsing (recommended for manual XML edits)
```
- Never use `pip` — always `uv add` for packages.
- Never run `python scripts/...` directly — always `uv run scripts/...`.
- Don't manually manage environments with `python -m venv` or `source .venv/bin/activate`.
### TypeScript (bun)
For PptxGenJS creation, use `bun` (project-local, not global installs):
```bash
# Initialize (if no package.json exists)
bun init -y

# Add dependencies
bun add pptxgenjs                  # core PPTX creation library
bun add react react-dom sharp      # rasterization (icons + formulas)
bun add react-icons                # icon library (FA, MD, etc.)
bun add mathjax-full               # LaTeX formula rendering

# Type definitions (including Bun runtime types)
bun add -d @types/bun @types/react @types/react-dom
```
Create a `tsconfig.json` if one doesn't exist:
```json
{
  "compilerOptions": {
    "lib": ["ESNext"],
    "target": "ESNext",
    "module": "Preserve",
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "skipLibCheck": true,
    "types": ["bun"]
  }
}
```
Run scripts directly as TypeScript — no transpilation needed:
```bash
bun run create-ppt.ts
```
**Always run type checking after writing or modifying TS code:**
```bash
bun tsc --noEmit
```
Models may inadvertently use outdated PptxGenJS API signatures or
deprecated syntax without realizing it. A type check catches these
mismatches before runtime.
### System dependencies (PDF/PNG rendering)
```bash
# macOS
brew install --cask libreoffice
brew install poppler

# Debian/Ubuntu
sudo apt-get install -y libreoffice poppler-utils
```
Every script under `scripts/` uses only the standard library plus
`python-pptx`, `lxml`, and `Pillow`. No proprietary dependencies. External
binaries (`soffice`, `pdftoppm`) are invoked as subprocesses; nothing is
bundled or statically linked.
## Common commands
```bash
# 1. Extract text from every slide (title, body, notes) — the "what does it say?" query
uv run scripts/dump_text.py input.pptx --notes > input.txt

# 2. Convert a deck to PDF for review
uv run scripts/render_pdf.py input.pptx                     # writes input.pdf next to it

# 3. Convert every slide to a PNG (visual QA)
uv run scripts/render_slides.py input.pptx --out slides/       # writes slides/slide-1.png, ...

# 4. Grid thumbnail preview (planning which template slide to reuse)
uv run scripts/contact_sheet.py input.pptx --cols 3         # writes input.contact-sheet.jpg

# 5. Explode a .pptx into readable XML for surgical edits
uv run scripts/explode.py input.pptx unpacked/

# 6. Reassemble an exploded tree
uv run scripts/assemble.py unpacked/ output.pptx

# 7. Drop orphaned slides and unused media before reassembly
uv run scripts/prune.py unpacked/

# 8. Duplicate slide 3, or spin up a new slide from layout 5
uv run scripts/insert_slide.py unpacked/ --clone slide3.xml
uv run scripts/insert_slide.py unpacked/ --blank-from slideLayout5.xml

# 9. Well-formedness check (ZIP + XML + python-pptx round-trip)
uv run scripts/diagnose.py output.pptx
```
Every script is a small Python CLI. Some scripts (e.g. `render_pdf.py`,
`render_slides.py`, `contact_sheet.py`) import from a shared helper
(`soffice_bridge.py`) in the same directory — copy them together. Read the top
of each file for its full CLI options.
## Live preview
A live preview server is available for real-time slide feedback.
**Not started by default.** When multi-slide work begins, ask the user
if they want live preview enabled.
**Only offer this in a pure command-line environment.** This server is
for the MiMoCode CLI. If you are running inside a host that embeds
MiMoCode via the SDK — a web UI, a desktop app, an IDE plugin, etc. —
that host almost certainly has its own native preview / file-open
mechanism; use it instead and do NOT start this server.
If yes, and this is a CLI environment:
```bash
# `scripts/preview.ts` lives in this skill's bundle directory, not in
# your cwd. Prefix it with the absolute path shown in this skill's

... (truncated)

## REFERENCES
- `scripts/`: scripts/
- `scripts/preview.ts`: scripts/preview.ts
- `scripts/preview_server.ts`: scripts/preview_server.ts

## TROUBLESHOOTING
- # your cwd. Prefix it with the absolute path shown in this skill's
- - Visual QA subagent → automated inspection, catches issues you can't
- 7. **Bullets are not the default.** Bullet lists are the failure mode of
- Wrap any download in a try/except: on failure fall through to the next
- 3. If a fetch fails: L2 → L3 → L4 → shape + text fallback. Never leave a
- slide blank because an image failed to load.
- `FileNotFoundError` — always download the bytes first (see *Downloading*).
- - **Leaving a slide blank because an image fetch failed.** Always have a

## EXAMPLES
- See procedure above
