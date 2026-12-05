# Troubleshooting

[Back to the README](../README.md)

- [Where do I see what went wrong?](#where-do-i-see-what-went-wrong)
- [Installing and opening](#installing-and-opening)
- [Compilation errors](#compilation-errors)
- [Compiling succeeds but the PDF is wrong](#compiling-succeeds-but-the-pdf-is-wrong)
- [VS Code](#vs-code)
- [Git](#git)
- [Starting over](#starting-over)

## Where do I see what went wrong?

1. **Problems panel** (`Ctrl+Shift+M`): errors with file and line. Click one to jump to it.
2. **Compiler log:** press `F1` → **LaTeX Workshop: View LaTeX compiler logs**.
3. **Extension messages** (when nothing at all happens): `F1` → **LaTeX Workshop: View LaTeX Workshop messages**.

Always fix the **first** error and compile again: the following ones are often consequences of it.

## Installing and opening

### "Reopen in Container" does not appear

- Check that the **Dev Containers** extension is installed.
- Check that you opened the folder that directly contains `dissertation.tex`, not its parent.
- Press `F1` → **Dev Containers: Reopen in Container**.

### "Cannot connect to the Docker daemon" / Docker is not running

Start Docker Desktop and wait until it is ready. On Linux: `sudo systemctl start docker`.

### "permission denied while trying to connect to the Docker daemon socket" (Linux)

```bash
sudo usermod -aG docker $USER
```

Then **log out and back in** (or restart). Closing the terminal is not enough.

### The first start is very slow, or fails halfway

The LaTeX image is large (about 2.3 GB to download). Check your connection and disk space, then `F1` → **Dev Containers: Rebuild Container**.

### "no space left on device"

You need about 6 GB free. `docker system df` shows what Docker is using; `docker image prune` removes leftover image layers.

### Windows: everything is very slow

Files on the Windows disk are slow to access from a container. Either clone the repository **inside WSL** (and open it from there), or use `F1` → **Dev Containers: Clone Repository in Container Volume**. With a container volume your files live inside Docker, so commit and push often.

### Apple Silicon: slow, or a warning about `linux/amd64`

Expected: the image is built for Intel processors and is emulated. Enable Rosetta emulation in Docker Desktop settings. You can also use [MacTeX without Docker](../README.md#without-docker) for drafting.

### "spawn latexmk ENOENT" or "latexmk: command not found"

VS Code is not running inside the container, so it cannot find LaTeX. The bottom-left corner must show *Dev Container: UMinho dissertation*; if not, `F1` → **Dev Containers: Reopen in Container**.
Without Docker: install a full TeX distribution and restart VS Code.

## Compilation errors

| Message | Usual cause | Fix |
| --- | --- | --- |
| `Undefined control sequence` | A misspelt command (`\textbd`). | Check the spelling at the line shown. |
| `Missing $ inserted` | `_` or `^` in normal text. | Write `\_`, or `\texttt{my\_file}`. For maths use `$...$`. |
| `Misplaced alignment tab character &` | `&` in normal text. | Write `\&`. |
| Text disappears from a line | `%` starts a comment. | Write `\%`. |
| `File ended while scanning use of \textbf` | A `{` without its `}`. The line reported is often far from the real one. | Look for the unclosed brace in what you wrote last. |
| `\begin{itemize} ... ended by \end{enumerate}` | Environments do not match. | Make each `\begin` and `\end` agree. |
| `Something's wrong--perhaps a missing \item` | An empty list. | Add an `\item` or remove the list. |
| `Unable to load picture or PDF file` | Wrong image name or folder. | Check the path. Names are case-sensitive, avoid spaces and accents. |
| `File 'en/chapters/X.tex' not found` | An `\input` line points to a file that does not exist. | Fix the name in `en/main.tex`. |
| `Glossary entry 'x' has not been defined` | `\gls{x}` without a definition. | Define it in `en/glossary.tex`. |
| `Unknown language "..."` | Typo in the language switch. | In `dissertation.tex` use exactly `en` or `pt`. |
| `XeTeX is required to compile this document` | Compiled with pdfLaTeX or LuaLaTeX. | Use the default recipe, or run `latexmk`. |
| `I was expecting a ',' or a '}'` (BibTeX) | Broken entry in `dissertation.bib`, usually a missing comma. | The message gives the line number. |

### The error stays after I fixed it, or "Latexmk: Nothing to do ... gave an error"

Old auxiliary files are in the way.

1. `F1` → **LaTeX Workshop: Clean up auxiliary files** (or run `latexmk -c`).
2. Compile again.

Do the same if an error points to a `.toc`, `.aux`, `.bbl` or `.gls` file.

### Compilation never finishes

`F1` → **LaTeX Workshop: Kill LaTeX compiler process**, then clean and compile again.

## Compiling succeeds but the PDF is wrong

### The layout differs from the official template

- Compile **in the container**: the bottom-left corner of VS Code shows *Dev Container: UMinho dissertation*. Other TeX versions can shift things slightly.
- Do not change anything in `template/`, and do not add packages that change margins, fonts or headings (`geometry`, `setspace`, `fancyhdr`, ...).

### `??` or `?` appears in the text

`??` is a `\ref` to a label that does not exist; `?` is a citation key that is not in `dissertation.bib`. Check the spelling. The Problems panel names the key.

### Some characters are simply missing (Greek letters, symbols, emoji)

The template font does not contain them, and **no error is shown**; the log says `Missing character`. Write symbols in maths mode: `$\alpha \le \beta$`, `$\rightarrow$`.

### The acronym or glossary list is empty or incomplete

- Only entries actually used with `\gls`, `\acrshort`, etc. are listed.
- Compile with the default recipe (`latexmk`), not with `xelatex` alone.
- Otherwise clean the auxiliary files and compile again.

### My changes do not appear

- Is the file saved?
- Is it listed with `\input` in `en/main.tex`?
- Are you editing the folder (`en/` or `pt/`) of the language selected in `dissertation.tex`?
- Did the last compilation fail? Check the Problems panel.

### Text sticks out into the margin

These warnings ("Overfull \hbox") are hidden to reduce noise. To see them, set `"latex-workshop.message.badbox.show"` to `"overfull"` in `.vscode/settings.json`. Long links: use `\url{...}`. Long words: add break hints, as in `mi\-cro\-ser\-vices`, or rephrase.

### A figure or table is far from where I wrote it

That is how LaTeX floats work. Use `[H]` to force the position: `\begin{figure}[H]`.

### The date on the cover is not the one I want

The covers show the current month. Fix it with the `\renewcommand{\myear}{...}` line at the end of `en/info.tex`.

### The cover lines overlap or the layout breaks

A very long title or name can overflow. Split the title over `\titleA`, `\titleB` and `\titleC` with shorter lines. Do not change `template/`.

### Portuguese dissertation: citations say "and", `\cref` writes English words

This is how the official template behaves. For figures and tables write `Figura~\ref{...}` and `Tabela~\ref{...}` instead of `\cref`.

### Square or round citation brackets?

See the [writing guide](writing-guide.md#citations-and-bibliography).

## VS Code

### `Ctrl+Enter` does not compile

1. Install the shortcuts extension ([README, section 4](../README.md#4-layout-and-shortcuts)). The cursor must be inside a `.tex` file.
2. If it is not listed under Recommended, make sure the folder is **trusted** (`F1` → **Workspaces: Manage Workspace Trust**) and reload the window.
3. Another extension may use the same keys. Alternative that always works: press `F1` → **Preferences: Open Keyboard Shortcuts (JSON)** and add inside the `[ ]`:

```json
{ "key": "ctrl+enter", "command": "latex-workshop.build", "when": "editorTextFocus && editorLangId == latex" },
{ "key": "ctrl+b", "command": "latex-workshop.shortcut.textbf", "when": "editorTextFocus && editorLangId == latex" },
{ "key": "ctrl+i", "command": "latex-workshop.shortcut.textit", "when": "editorTextFocus && editorLangId == latex" }
```

(On macOS replace `ctrl` with `cmd`.) Until then, `Ctrl+Alt+B` compiles.

### The PDF panel does not open

Compile first, then press `Ctrl+Alt+V` with a `.tex` file active. With the shortcuts extension: `F1` → **Dissertation: Open source and PDF side by side**.

### Spelling: words underlined in the wrong language

The checker accepts English and Portuguese. Change `"cSpell.language"` in `.vscode/settings.json` if you want only one. To accept a word, use the quick fix (`Ctrl+.`) → add to workspace.

## Git

### "detected dubious ownership in repository"

In the VS Code terminal, run the command that Git suggests in the message (`git config --global --add safe.directory ...`).

### Git asks who I am

```bash
git config --global user.name "Your Name"
```

```bash
git config --global user.email "you@example.com"
```

## Starting over

- **Clean the build files:** `latexmk -C` removes everything generated, including the PDF.
- **Rebuild the container:** `F1` → **Dev Containers: Rebuild Container**. Your files are not touched.
- **Recover a file:** in the Source Control view you can discard changes or open earlier versions, as long as you commit regularly.
