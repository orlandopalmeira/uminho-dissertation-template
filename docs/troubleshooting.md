# Troubleshooting

[Back to the README](../README.md) · [Writing guide](writing-guide.md)

- [Where to look](#where-to-look)
- [Container and setup](#container-and-setup)
- [Compilation errors](#compilation-errors)
- [Wrong output](#wrong-output)
- [VS Code](#vs-code)

## Where to look

- **Problems** panel (`Ctrl+Shift+M`): errors with file and line. Fix the **first** one and compile again.
- `Ctrl+Shift+P` → **LaTeX Workshop: View LaTeX compiler logs** (full log), or **View LaTeX Workshop messages** (when nothing happens at all).

## Container and setup

| Symptom | Fix |
| --- | --- |
| "Reopen in Container" not offered | Install **Dev Containers**; open the folder that contains `dissertation.tex`; `Ctrl+Shift+P` → *Dev Containers: Reopen in Container*. |
| "Cannot connect to the Docker daemon" | Start Docker (Linux: `sudo systemctl start docker`). |
| "permission denied ... Docker daemon socket" (Linux) | `sudo usermod -aG docker $USER`, then log out and back in. |
| "no space left on device" | Free about 10 GB (`docker system df` shows what Docker uses), then *Dev Containers: Rebuild Container*. |
| "toomanyrequests: ... pull rate limit" | Docker Hub limits anonymous downloads, notably on shared networks. Run `docker login`. |
| "manifest unknown" while building | The pinned image is gone from Docker Hub. In `.devcontainer/Dockerfile` remove `@sha256:...` and check your PDF. |
| Windows: WSL errors | Run `wsl --update`; make sure virtualisation is enabled in the BIOS/UEFI. |
| Windows: very slow | Clone inside the WSL file system, not on `C:\` or OneDrive. |
| Apple Silicon: slow, `linux/amd64` warnings | Expected (emulation). Enable Rosetta in Docker Desktop. |
| "spawn latexmk ENOENT" | VS Code is not in the container: *Dev Containers: Reopen in Container*. |
| Git identity missing after a rebuild | Set `user.name` and `user.email` on your computer, not inside the container: Dev Containers copies them. |

## Compilation errors

| Message | Cause and fix |
| --- | --- |
| `Undefined control sequence` | Misspelt command. |
| `Missing $ inserted` | `_` or `^` in text: write `\_`, or use maths mode. |
| `Misplaced alignment tab character &` | Write `\&`. |
| `File ended while scanning use of ...` | A `{` without `}`. The line reported is often far from the real one. |
| `\begin{x} ... ended by \end{y}` | Mismatched environments. |
| `Something's wrong--perhaps a missing \item` | Empty list. |
| `Unable to load picture or PDF file` | Wrong name or path (case-sensitive). |
| `File '...' not found` | An `\input` line names a file that does not exist. |
| `Glossary entry 'x' has not been defined` | Define it in `glossary.tex`. |
| `Unknown language "..."` | Use exactly `en` or `pt` in `dissertation.tex`. |
| `XeTeX is required to compile this document` | Use the default recipe or `latexmk`, not pdfLaTeX or LuaLaTeX. |
| `I was expecting a ',' or a '}'` | Broken `.bib` entry, usually a missing comma. |
| `I found no \citation commands` | Nothing is cited yet. Harmless; it goes away with your first citation. |

### The error stays after I fixed it, or "Latexmk: Nothing to do ... gave an error"

Stale auxiliary files: `Ctrl+Shift+P` → **LaTeX Workshop: Clean up auxiliary files** (or `latexmk -c`), then compile. Do the same if an error points to a `.toc`, `.aux`, `.bbl` or `.gls` file.

### Compilation never finishes

**LaTeX Workshop: Kill LaTeX compiler process**, clean, compile again.

## Wrong output

| Symptom | Fix |
| --- | --- |
| `??`, `[?]` or `?` in the text | Label or citation key does not exist; the Problems panel names it. |
| A citation shows a first name, or an author is sorted after Z | [Name format in `.bib`](writing-guide.md#citations-and-bibliography). |
| Title capitals lost in the bibliography | Protect them: `{IoT}`. |
| Greek letters, `€` or other symbols are missing | [Not in the template font](writing-guide.md#latex-things-that-bite); the log says `Missing character`. |
| Code looks spread out | [Uncomment the `\lstset` line](writing-guide.md#code-listings). |
| Acronym or glossary list empty | Only used entries are listed. Build with `latexmk`; clean and rebuild. |
| Changes do not appear | Saved? Listed in `main.tex`? Right language folder? Did the build fail? |
| Text sticks into the margin | See "Overfull" in Problems. Use `\url{...}`, break hints (`mi\-cro\-ser\-vices`) or rephrase. |
| Figure far from its text | Use `[H]`. |
| Wrong month on the cover | `\renewcommand{\myear}{...}` at the end of `info.tex`. |
| Layout differs from the official one | Build in the container; do not edit `template/` or add packages that change margins, fonts or headings. |
| Portuguese dissertation: citations say "and" | That is how the official template behaves. |

## VS Code

### `Ctrl+Enter` does not compile

1. [Install the shortcuts extension](../README.md#quick-start). The cursor must be in a `.tex` file.
2. Not listed under Recommended? Check that the folder is **trusted** and reload the window.
3. Otherwise, add this inside the `[ ]` of **Preferences: Open Keyboard Shortcuts (JSON)** (`cmd` instead of `ctrl` on macOS):

```json
{ "key": "ctrl+enter", "command": "latex-workshop.build", "when": "editorTextFocus && editorLangId == latex" },
{ "key": "ctrl+b", "command": "latex-workshop.shortcut.textbf", "when": "editorTextFocus && editorLangId == latex" },
{ "key": "ctrl+i", "command": "latex-workshop.shortcut.textit", "when": "editorTextFocus && editorLangId == latex" }
```

### `Ctrl+/` does not comment on my keyboard

Some layouts, such as the Portuguese one, may not support it. Use `Ctrl+K Ctrl+C` to comment and `Ctrl+K Ctrl+U` to uncomment.

### The PDF panel does not open

Compile first, then `Ctrl+Alt+V` with a `.tex` file active. With the extension: *Dissertation: Open source and PDF side by side*.

### The outline shows chapters in two languages

Delete the folder of the language you do not use.

### Spelling in the wrong language

Adjust `cSpell.language` in `.vscode/settings.json`.
