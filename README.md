# UMinho MSc dissertation template (Informatics Engineering)

Write your University of Minho MSc dissertation in LaTeX with **VS Code**, with an Overleaf-like editing experience, **for free and with no compilation time limit**.

- Same layout as the official template: fonts, sizes, logos, covers and spacing.
- English or Portuguese, chosen by changing one line.
- Nothing LaTeX-related to install on your computer: everything runs in a container.
- Source on the left, PDF on the right, compile on save.

> **This is an unofficial repository.** It is based on the template distributed by the Department of Informatics ([English](https://www.di.uminho.pt/~jno/sitedi/msc_latex_template.zip), [Portuguese](https://www.di.uminho.pt/~jno/sitedi/msc_latex_template_pt.zip)). Always confirm the current submission rules with your supervisor or course office.

## Contents

1. [Install the tools (once)](#1-install-the-tools-once)
2. [Get your own copy](#2-get-your-own-copy)
3. [Open it and compile](#3-open-it-and-compile)
4. [Layout and shortcuts](#4-layout-and-shortcuts)
5. [Make it yours](#5-make-it-yours)
6. [Everyday use](#6-everyday-use)
7. [Without Docker](#without-docker)

**More documentation:** [Writing guide](docs/writing-guide.md) (chapters, figures, tables, citations, acronyms, submission checklist) · [Troubleshooting](docs/troubleshooting.md)

## 1. Install the tools (once)

You need three things. Allow about **2.5 GB of download** and **6 GB of free disk space**.

| Tool | What it is for |
| --- | --- |
| [Visual Studio Code](https://code.visualstudio.com/download) | The editor. Use a recent version. |
| Docker | Runs the LaTeX distribution in an isolated container. |
| The **Dev Containers** extension for VS Code | Connects VS Code to that container. |

[Git](https://git-scm.com/downloads) is also strongly recommended, to back up your work.

### Windows

1. Install [Docker Desktop](https://docs.docker.com/desktop/setup/install/windows-install/). Accept the **WSL 2** option, and restart if asked.
2. Start Docker Desktop and wait until it reports that it is running.
3. Install VS Code and Git.

### macOS

1. Install [Docker Desktop](https://docs.docker.com/desktop/setup/install/mac-install/) and start it.
2. On Apple Silicon (M1 and later): in Docker Desktop settings, enable Rosetta for x86/amd64 emulation if it is not already enabled. The LaTeX image is built for Intel processors, so compiling is somewhat slower on these Macs.
3. Install VS Code and Git.

### Linux

1. Install [Docker Engine](https://docs.docker.com/engine/install/).
2. Allow your user to run Docker ([official instructions](https://docs.docker.com/engine/install/linux-postinstall/)), then log out and back in:

   ```bash
   sudo usermod -aG docker $USER
   ```

3. Install VS Code and Git.

### All systems

1. Check that Docker works, in a terminal:

   ```bash
   docker run --rm hello-world
   ```

   It should print "Hello from Docker!".
2. In VS Code, open the Extensions view (`Ctrl+Shift+X`, `Cmd+Shift+X` on macOS), search for **Dev Containers** (by Microsoft) and install it.

## 2. Get your own copy

**Recommended (keeps a backup on GitHub):**

1. At the top of this repository's GitHub page, click **Use this template** → **Create a new repository**.
2. Choose **Private**: it is your unpublished dissertation.
3. In VS Code press `F1`, run **Git: Clone**, and paste the address of *your new* repository.

**Without Git:** click **Code** → **Download ZIP** and extract it. Keep the hidden folders `.vscode` and `.devcontainer`: they are what makes everything work.

## 3. Open it and compile

1. In VS Code: **File → Open Folder…** and choose the folder of your copy (the one that contains `dissertation.tex`).
2. If asked whether you trust the authors of the folder, answer **Yes**.
3. VS Code shows a notification saying the folder has a Dev Container configuration. Click **Reopen in Container**. If you miss it, press `F1` and run **Dev Containers: Reopen in Container**.
4. **The first time takes a while**, because the LaTeX distribution is downloaded. Later openings take seconds. When it is ready, the bottom-left corner of VS Code shows *Dev Container: UMinho dissertation*.
5. Open `dissertation.tex` and press `Ctrl+Alt+B` (`Cmd+Option+B` on macOS) to compile.
6. Press `Ctrl+Alt+V` (`Cmd+Option+V`) to open the PDF next to the source.

You now have `dissertation.pdf` in your folder. That is your dissertation.

## 4. Layout and shortcuts

### Install the Overleaf shortcuts (one click, once)

The repository brings a very small extension that adds Overleaf's shortcuts and opens the source and PDF side by side.

1. Open the Extensions view (`Ctrl+Shift+X`).
2. Look for the **Recommended** section (**Workspace Recommendations**).
3. Find **Overleaf-style shortcuts (dissertation template)** and click **Install**.

Its code is in [`.vscode/extensions/overleaf-shortcuts`](.vscode/extensions/overleaf-shortcuts): two short files you can read. If it does not show up, see [Troubleshooting](docs/troubleshooting.md#ctrlenter-does-not-compile).

### Shortcuts

On macOS use `Cmd` instead of `Ctrl`, and `Option` instead of `Alt`.

| Action | With the shortcuts extension | Always available |
| --- | --- | --- |
| Compile | `Ctrl+Enter`, or just save (`Ctrl+S`) a changed file | `Ctrl+Alt+B` |
| Bold | `Ctrl+B` | `Ctrl+L` then `Ctrl+B` |
| Italic | `Ctrl+I` | `Ctrl+L` then `Ctrl+I` |
| Open the PDF | | `Ctrl+Alt+V` |
| Jump from the source to the PDF | | `Ctrl+Alt+J` |
| Jump from the PDF to the source | | double-click in the PDF |
| Comment / uncomment lines | | `Ctrl+/` |
| Search in all files | | `Ctrl+Shift+F` |
| Show errors and warnings | | `Ctrl+Shift+M` |

The **TeX** icon in the left bar shows the document structure, like Overleaf's file outline.

## 5. Make it yours

**1. Choose the language** in `dissertation.tex`:

```latex
\newcommand{\dissertationlanguage}{en}   % en or pt
```

You then work only in the folder with that name. You may delete the other one.

**2. Fill in your details** in `en/info.tex` (or `pt/info.tex`): name, title, degree, supervisors, funding text.

**3. Write.** Chapters are in `en/chapters/`, and `en/main.tex` says which ones are included and in which order.

**4. Save** and watch the PDF update.

Everything else (figures, tables, citations, acronyms, the licence page, the submission checklist) is explained in the **[Writing guide](docs/writing-guide.md)**.

### Where things are

```
dissertation.tex     the file that is compiled; choose the language here
dissertation.bib     your bibliography
en/   pt/            everything you write
  info.tex             name, title, supervisors
  main.tex             order of chapters and appendices
  glossary.tex         acronyms and glossary
  preamble/            abstract, acknowledgements, copyright, integrity
  chapters/
  appendices/
images/              your figures, plus the template's logos
template/            the official layout: do not edit
docs/                documentation
```

## 6. Everyday use

1. Start Docker Desktop (Windows, macOS).
2. Open the folder in VS Code and **Reopen in Container**.
3. Write and save. Problems appear in the **Problems** panel (`Ctrl+Shift+M`).
4. **Back up often.** In the **Source Control** view: write a short message, **Commit**, then **Sync Changes**. The PDF itself is not stored in Git.

Saving compiles automatically. To compile only when you ask, set `"latex-workshop.latex.autoBuild.run"` to `"never"` in `.vscode/settings.json`.

## Without Docker

If you prefer to install LaTeX on your computer:

1. Install a **full** TeX distribution: [TeX Live](https://tug.org/texlive/) (Windows, Linux) or [MacTeX](https://tug.org/mactex/) (macOS).
2. Install the VS Code extension **LaTeX Workshop**. Do not click *Reopen in Container*.
3. Open the folder and compile as above. From a terminal it is simply:

   ```bash
   latexmk
   ```

With a TeX version other than the one in the container (TeX Live 2022), the layout can differ slightly. In our test with TeX Live 2026 the text and page count were the same, but the title on the "Part" separator pages sat about 2 pt higher. **Produce your final PDF in the container.**

## How faithful is it?

Compiled in the provided container with the cover date set to October 2023, the untouched template matches the example PDFs of the official template **page by page and pixel by pixel** (34 pages in English, 35 in Portuguese, compared at 200 dpi).

Differences with respect to the sources in the official ZIP files:

- one switch selects English or Portuguese, and your text is separated from the layout (`template/`);
- fonts moved to `template/fonts/`;
- compiling with anything other than XeLaTeX stops with a clear message;
- two Portuguese titles ("Conteúdo", "Índice") are fixed, so that newer TeX versions do not rename them.

Two further changes exist because the sources in the ZIP files no longer produce exactly the PDF published with them. This repository follows the **published PDF**:

- the `glossaries` package is pinned to version 4.49 behaviour (it affects the parentheses of full acronyms);
- the `\bibpunct` line is commented out, so citations have square brackets ([how to switch to round ones](docs/writing-guide.md#citations-and-bibliography)).

The layout, logos and fonts belong to their respective owners and are included so that students of the University of Minho can use the official template.
