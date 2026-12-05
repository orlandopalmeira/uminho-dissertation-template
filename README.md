# UMinho MSc dissertation template (Informatics Engineering)

Write your dissertation in LaTeX with VS Code: source on the left, PDF on the right, compile on save. Free and with no compilation time limit. Same layout as the official template, in English or Portuguese.

> **Unofficial.** Based on the template of the Department of Informatics ([EN](https://www.di.uminho.pt/~jno/sitedi/msc_latex_template.zip), [PT](https://www.di.uminho.pt/~jno/sitedi/msc_latex_template_pt.zip)). Confirm the current submission rules with your supervisor.

**Docs:** [Writing guide](docs/writing-guide.md) · [Troubleshooting](docs/troubleshooting.md)

## Requirements

You are assumed to be comfortable with Git and GitHub, and to have:

- [VS Code](https://code.visualstudio.com/download) with the **Dev Containers** extension (by Microsoft);
- Docker, running: [Docker Desktop](https://docs.docker.com/desktop/) or, on Linux, [Docker Engine](https://docs.docker.com/engine/install/) with [your user in the `docker` group](https://docs.docker.com/engine/install/linux-postinstall/);
- about 2.5 GB of download and **10 GB of free disk space**.

You do not need to install LaTeX.

| Platform | Notes |
| --- | --- |
| Linux | Container build tested on Ubuntu. |
| Windows | **Not tested yet.** Use Docker Desktop with WSL 2 and clone **inside WSL**, not under `C:\` or OneDrive. |
| macOS | **Not tested yet.** On Apple Silicon the image (amd64) is emulated and slower: enable Rosetta in Docker Desktop. |

## Quick start

1. Click **Use this template**, create a **private** repository and clone it.
2. Open the folder in VS Code, trust it, and accept **Reopen in Container** (or `Ctrl+Shift+P` → *Dev Containers: Reopen in Container*). The first time downloads the LaTeX image. When it is ready, the bottom-left corner reads *Dev Container: UMinho dissertation (TeX Live 2022)*.
3. In `dissertation.tex`, set the language to `en` or `pt`, and **delete the folder of the other language** (otherwise the document outline mixes both):

   ```latex
   \newcommand{\dissertationlanguage}{en}
   ```

4. With `dissertation.tex` open, press `Ctrl+Alt+B` to compile, then `Ctrl+Alt+V` to see the PDF beside it.
5. Install the shortcuts: Extensions view (`Ctrl+Shift+X`) → **Recommended** → *Overleaf-style shortcuts (dissertation template)* → **Install**. It is a [small local extension](.vscode/extensions/overleaf-shortcuts) that adds the keys below and opens source and PDF side by side. If it is not listed, see [Troubleshooting](docs/troubleshooting.md#ctrlenter-does-not-compile).

## Daily use

Save and the PDF updates. Errors and warnings are in the **Problems** panel (`Ctrl+Shift+M`).

On macOS use `Cmd` for `Ctrl` and `Option` for `Alt`.

| Action | With the shortcuts extension | Without it |
| --- | --- | --- |
| Compile | `Ctrl+Enter`, or save a changed file | `Ctrl+Alt+B` |
| Bold / italic | `Ctrl+B` / `Ctrl+I` | `Ctrl+L Ctrl+B` / `Ctrl+L Ctrl+I` |
| Open the PDF | | `Ctrl+Alt+V` |
| Source → PDF | | `Ctrl+Alt+J` |
| PDF → source | | double-click in the PDF |
| Document outline | | **TeX** icon in the left bar |

Until the extension is installed, `Ctrl+Enter`, `Ctrl+B` and `Ctrl+I` keep their usual VS Code meaning (new line, side bar, inline chat).

Commit and push often (the PDF is ignored by Git). To compile only on demand, set `latex-workshop.latex.autoBuild.run` to `never` in `.vscode/settings.json`.

## What to edit

```
dissertation.tex     compiled file: language and citation style
dissertation.bib     bibliography
en/  or  pt/         everything you write
  info.tex             name, title, supervisors, funding, date
  main.tex             order of chapters and appendices
  glossary.tex         acronyms and glossary
  preamble/            abstract, acknowledgements, copyright, integrity
  chapters/
  appendices/
images/              your figures, plus the template's logos
template/            the official layout: do not edit
```

Start with `info.tex`, then replace the sample chapters. Read the [writing guide](docs/writing-guide.md) before filling the bibliography: **author names with accents need care**.

## Without Docker

Install a full [TeX Live](https://tug.org/texlive/) or [MacTeX](https://tug.org/mactex/) and the **LaTeX Workshop** extension, and do not reopen in a container. From a terminal, `latexmk` builds the PDF.

Other TeX versions can shift the layout slightly (with TeX Live 2026, same text and page count, but the titles of the "Part" pages sat about 2 pt higher). **Produce your final PDF in the container.**

## How faithful is it?

Built in the container with the cover date set to October 2023, the untouched template matches the example PDFs of the official template **pixel by pixel**: 34 pages in English, 35 in Portuguese, compared at 200 dpi.

Differences from the sources in the official ZIP files:

- one switch selects the language, and your text is separated from the layout (`template/`, which also holds the fonts);
- compiling with anything other than XeLaTeX stops with a message;
- two Portuguese titles ("Conteúdo", "Índice") are fixed so that newer TeX versions do not rename them;
- the `glossaries` package is pinned to version 4.49 behaviour, and citations use square brackets, because that is what the **published example PDF** shows (the `.tex` in the ZIP asks for round ones).

The layout, logos and fonts belong to their respective owners and are included so that University of Minho students can use the official template.
