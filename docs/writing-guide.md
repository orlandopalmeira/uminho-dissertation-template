# Writing guide

How to write your dissertation with this template. No previous LaTeX experience is assumed.

In the examples, `en/` means the folder of your language. If you write in Portuguese, use `pt/`.

- [Which files do I edit?](#which-files-do-i-edit)
- [LaTeX in two minutes](#latex-in-two-minutes)
- [Chapters and sections](#chapters-and-sections)
- [Text formatting, lists and footnotes](#text-formatting-lists-and-footnotes)
- [Figures](#figures)
- [Tables](#tables)
- [Cross-references](#cross-references)
- [Citations and bibliography](#citations-and-bibliography)
- [Acronyms and glossary](#acronyms-and-glossary)
- [Equations](#equations)
- [Code listings](#code-listings)
- [Index](#index)
- [Appendices](#appendices)
- [Before you submit](#before-you-submit)

## Which files do I edit?

| File | What goes there |
| --- | --- |
| `dissertation.tex` | Only the language switch (`en` or `pt`). |
| `en/info.tex` | Name, title, degree, supervisors, funding text, date. |
| `en/main.tex` | The list and order of chapters and appendices. |
| `en/preamble/` | Acknowledgements, abstract (both languages), statement of integrity, copyright licence. |
| `en/chapters/` | Your chapters. |
| `en/appendices/` | Your appendices. |
| `en/glossary.tex` | Acronym and glossary definitions. |
| `dissertation.bib` | Bibliography entries. |
| `images/` | Your figures (keep the files that are already there). |
| `template/` | The official layout. **Do not edit.** |

## LaTeX in two minutes

- Commands start with a backslash: `\textbf{bold}`.
- A **blank line** starts a new paragraph. A single line break does nothing.
- `%` starts a comment: the rest of the line is ignored.
- These characters have a special meaning and must be escaped in text:
  `\%`  `\&`  `\_`  `\#`  `\$`  `\{`  `\}`
- Quotes are written ` ``like this'' ` (two backticks, two apostrophes), or with `\enquote{like this}`.
- You can type accented characters (á, ç, õ) directly.

## Chapters and sections

```latex
\chapter{Evaluation}
\label{chap:evaluation}

\section{Method}
\subsection{Data set}
```

**To add a chapter:**

1. Create a file, for example `en/chapters/Evaluation.tex`, starting with `\chapter{Evaluation}`.
2. In `en/main.tex`, add the line `\input{en/chapters/Evaluation}` where the chapter should appear (no `.tex` at the end).
3. Save.

**To remove a chapter**, delete its `\input` line in `en/main.tex` (or put `%` in front of it).

The sample chapters show what the template can do. Replace them with your own. When you delete one, note that the sample chapters `StateOfTheArt` and `PlannedSchedule` also define the sample acronyms and glossary terms.

The `\part{...}` lines in `en/main.tex` create the separator pages ("Introductory material", "Core of the Dissertation", ...). They are part of the official template.

## Text formatting, lists and footnotes

```latex
\textbf{bold}, \textit{italic}, \texttt{monospace}.\footnote{A footnote.}

\begin{itemize}
    \item a bullet point
    \item another one
\end{itemize}

\begin{enumerate}
    \item first
    \item second
\end{enumerate}
```

## Figures

Copy the image (PNG, JPG or PDF) into `images/`. Avoid spaces and accents in file names.

```latex
\begin{figure}[htbp]
    \centering
    \includegraphics[width=0.8\textwidth]{images/UM.jpg}
    \caption{Overview of the system.}
    \label{fig:overview}
\end{figure}
```

LaTeX decides where a figure "floats" to. To force it to stay exactly where you wrote it, use `[H]` instead of `[htbp]`.

Two figures side by side:

```latex
\begin{figure}[htbp]
    \centering
    \begin{subfigure}{0.45\textwidth}
        \includegraphics[width=\linewidth]{images/UM.jpg}
        \caption{Before.}
    \end{subfigure}
    \hfill
    \begin{subfigure}{0.45\textwidth}
        \includegraphics[width=\linewidth]{images/UM.jpg}
        \caption{After.}
    \end{subfigure}
    \caption{Comparison.}
\end{figure}
```

## Tables

```latex
\begin{table}[htbp]
    \centering
    \caption{Results.}
    \label{tab:results}
    \begin{tabular}{|l|r|r|}
        \hline
        \textbf{Method} & \textbf{Time (s)} & \textbf{Accuracy} \\
        \hline
        Baseline & 12.4 & 81\% \\
        Proposed &  8.1 & 88\% \\
        \hline
    \end{tabular}
\end{table}
```

[Tables Generator](https://www.tablesgenerator.com/) builds this code for you from a spreadsheet-like editor.

## Cross-references

Give things a `\label` and refer to it instead of typing numbers by hand:

```latex
See Figure~\ref{fig:overview}, Table~\ref{tab:results} and Chapter~\ref{chap:evaluation}.
```

Put `\label` **after** `\caption` (for figures and tables) or after `\chapter`/`\section`.

If you write in English you can also use `\cref{fig:overview}`, which adds the word for you ("Fig.", "Table", ...). In Portuguese, use `Figura~\ref{...}` as above, because `\cref` writes the English words.

## Citations and bibliography

1. Add the entry to `dissertation.bib`:

   ```bibtex
   @article{doe2024,
     author  = {Jane Doe and John Roe},
     title   = {An Example Article},
     journal = {Journal of Examples},
     year    = {2024},
     volume  = {1},
     pages   = {1--10}
   }
   ```

   You rarely need to type this: most publisher sites, DBLP and Google Scholar have an "Export / Cite → BibTeX" button.

2. Cite it with its key (the first word inside the braces):

| You write | You get |
| --- | --- |
| `\citep{doe2024}` | [Doe and Roe, 2024] |
| `\citet{doe2024}` | Doe and Roe [2024] |
| `\citep[p.~5]{doe2024}` | [Doe and Roe, 2024, p. 5] |
| `\citep{doe2024,KeR88}` | several works inside one pair of brackets |

Only cited entries appear in the bibliography (style `plainnat`).

**Square or round brackets?** The official template is inconsistent: its published example PDF shows square brackets, while its source file asks for round ones. This repository reproduces the published PDF. To get `(Doe and Roe, 2024)` instead, remove the `%` in front of the `\bibpunct` line in `dissertation.tex`. Ask your supervisor which one they expect.

## Acronyms and glossary

Define them in `en/glossary.tex`:

```latex
\newacronym{iot}{IoT}{Internet of Things}
\newglossaryentry{broker}{name=broker, description={A server that routes messages between clients}}
```

Use them in the text:

| You write | You get |
| --- | --- |
| `\gls{iot}` | "Internet of Things (IoT)" the first time, "IoT" afterwards |
| `\acrshort{iot}` | IoT |
| `\acrlong{iot}` | Internet of Things |
| `\acrfull{iot}` | Internet of Things (IoT) |
| `\gls{broker}` | broker |
| `\glspl{broker}` | brokers |

Only the entries you use are listed. Define each key once.

## Equations

```latex
Inline: $E = mc^2$.

\begin{equation}
    \label{eq:energy}
    E = mc^2
\end{equation}
```

## Code listings

```latex
\begin{lstlisting}[language=Python, caption={Hello world.}, label={lst:hello}]
def main():
    print("Hello, world")
\end{lstlisting}
```

To include a whole source file: `\lstinputlisting[language=Java]{code/Main.java}` (create the `code/` folder yourself). Inside listings, stick to plain ASCII characters.

## Index

Mark a term with `\index{keyword}` and it appears in the index at the end. If you do not want an index at all, delete the `\printindex` line in `en/main.tex`.

## Appendices

Same as chapters: create the file in `en/appendices/` and add its `\input` line after `\part{Appendices}` in `en/main.tex`. If you have no appendices, delete everything from `\appendix` to the end of that file.

## Before you submit

- [ ] `en/info.tex`: name, title, degree, supervisors are correct; no placeholder left.
- [ ] `en/info.tex`: funding text filled in, or left empty.
- [ ] `en/info.tex`: date fixed if the month on the cover must not depend on the day you compile.
- [ ] `en/preamble/Copyright.tex`: **choose one licence**. Delete the other licence blocks and the italic instructions in square brackets. Ask your supervisor which one to choose.
- [ ] `en/preamble/Abstract.tex`: both the abstract and the *resumo*, with keywords.
- [ ] `en/preamble/Acknowledgements.tex`: written, including funding if required.
- [ ] `en/preamble/StatementofIntegrity.tex`: read it. It must be signed.
- [ ] No sample chapters, appendices or `dissertation.bib` entries left.
- [ ] No `??` or `(author?)` in the PDF (these are broken references).
- [ ] Empty lists (tables, glossary, index) removed from `en/main.tex` if you do not use them and your supervisor agrees.
- [ ] Check the current rules of your degree with your supervisor or the course office. They take priority over this template.
