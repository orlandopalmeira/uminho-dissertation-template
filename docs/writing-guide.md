# Writing guide

What is specific to this template, plus the LaTeX details that usually cost time. `en/` below means your language folder (`en/` or `pt/`).

[Back to the README](../README.md) · [Troubleshooting](troubleshooting.md)

- [LaTeX things that bite](#latex-things-that-bite)
- [Chapters and appendices](#chapters-and-appendices)
- [Figures, tables and cross-references](#figures-tables-and-cross-references)
- [Citations and bibliography](#citations-and-bibliography)
- [Acronyms and glossary](#acronyms-and-glossary)
- [Code listings](#code-listings)
- [Before you submit](#before-you-submit)

## LaTeX things that bite

- In text, escape `\%` `\&` `\_` `\#` `\$` `\{` `\}`.
- Quotes: `\enquote{like this}`.
- Accented letters can be typed directly in `.tex` files. **In `.bib` author names they need care** ([see below](#citations-and-bibliography)).
- The template font has no Greek letters or `€`, and they vanish **without an error**. Use maths mode for symbols (`$\alpha \le \beta$`). For the euro, define this once in `en/info.tex` and write `\eur`:

```latex
\newcommand{\eur}{{\fontspec{texgyreheros-regular.otf}€}}
```

## Chapters and appendices

To add a chapter, create `en/chapters/Evaluation.tex`:

```latex
\chapter{Evaluation}
\label{chap:evaluation}

\section{Method}
```

then add `\input{en/chapters/Evaluation}` (no `.tex`) in `en/main.tex`. To remove one, delete or comment its `\input` line. Appendices work the same way, with files in `en/appendices/` listed after `\part{Appendices}`.

The `\part{...}` lines in `en/main.tex` create the separator pages of the official template.

The sample chapters `StateOfTheArt` and `PlannedSchedule` define the sample acronyms and glossary terms: they disappear with them.

An index entry is `\index{keyword}`. For no index at all, delete the `\printindex` line.

## Figures, tables and cross-references

Put images (PNG, JPG, PDF) in `images/`.

```latex
\begin{figure}[htbp]  % use [H] to keep it exactly here
    \centering
    \includegraphics[width=0.8\textwidth]{images/UM.jpg}
    \caption{Overview of the system.}
    \label{fig:overview}
\end{figure}

\begin{table}[htbp]
    \centering
    \caption{Results.}
    \label{tab:results}
    \begin{tabular}{|l|r|}
        \hline
        \textbf{Method} & \textbf{Time (s)} \\
        \hline
        Baseline & 12.4 \\
        \hline
    \end{tabular}
\end{table}

See Figure~\ref{fig:overview}, Table~\ref{tab:results} and Chapter~\ref{chap:evaluation}.
```

For side-by-side images use the `subfigure` environment (`subcaption` is loaded). In English, `\cref{fig:overview}` adds the word for you; in Portuguese write `Figura~\ref{...}`, because `\cref` writes English words.

## Citations and bibliography

Entries go in `dissertation.bib`. Two rules avoid wrong output:

```bibtex
@article{silva2024,
  author  = {Silva, Álvaro and {\'A}vila, Óscar},
  title   = {A {MQTT} Broker for {IoT} Devices},
  journal = {Journal of Examples},
  year    = {2024}
}
```

1. **Write names as `Surname, First name`.** In the `First Surname` order, a first name that starts with an accented letter breaks: `Álvaro Silva` is cited as "Álvaro Silva" instead of "Silva". Check what you paste from publishers or DBLP.
2. **If the surname starts with an accented letter**, write it as `{\'A}vila`, `{\'O}scar`, `{\c{C}}elik`. Otherwise it is sorted after Z.

Also protect capitals in titles with braces (`{MQTT}`, `{IoT}`), or the bibliography style may lowercase them.

| You write | You get |
| --- | --- |
| `\citep{silva2024}` | [Silva and Ávila, 2024] |
| `\citet{silva2024}` | Silva and Ávila [2024] |
| `\citep[p.~5]{silva2024}` | [Silva and Ávila, 2024, p. 5] |
| `\citep{silva2024,KeR88}` | [Silva and Ávila, 2024; Kernighan and Ritchie, 1988] |

Only cited entries are listed (style `plainnat`).

**Square or round brackets?** The official template is inconsistent: its example PDF shows square brackets and its source asks for round ones. This repository follows the PDF. To change, edit the `\bibpunct` line in `dissertation.tex`. Ask your supervisor which they expect.

## Acronyms and glossary

Define them in `en/glossary.tex`:

```latex
\newacronym{iot}{IoT}{Internet of Things}
\newglossaryentry{broker}{name=broker, description={A server that routes messages between clients}}
```

| You write | You get |
| --- | --- |
| `\gls{iot}` | "Internet of Things (IoT)" the first time, "IoT" afterwards |
| `\acrshort{iot}` | IoT |
| `\acrlong{iot}` | Internet of Things |
| `\acrfull{iot}` | Internet of Things (IoT) |
| `\gls{broker}`, `\glspl{broker}` | broker, brokers |

Only used entries appear in the lists.

## Code listings

The official template does not style code: letters look spread out, in the text font. For a monospaced style, uncomment the `\lstset` line at the top of `en/main.tex`.

```latex
\begin{lstlisting}[language=Python, caption={Hello world.}, label={lst:hello}]
def main():
    print("Hello, world")
\end{lstlisting}
```

A whole file: `\lstinputlisting[language=Java]{code/Main.java}`.

## Before you submit

- [ ] `en/info.tex`: no placeholder left; funding text filled in or emptied; date fixed if needed.
- [ ] `en/preamble/Copyright.tex`: **keep one licence only**, and delete the italic instructions in square brackets.
- [ ] `en/preamble/Abstract.tex`: abstract and *resumo*, with keywords.
- [ ] `en/preamble/Acknowledgements.tex` written; `StatementofIntegrity.tex` read (it must be signed).
- [ ] No sample chapters, appendices or `.bib` entries left.
- [ ] No `??`, `[?]` or lone `?` in the PDF (broken references or citations).
- [ ] Bibliography checked by eye: surnames, order, capitals.
- [ ] No text sticking into the margins ("Overfull" warnings in the Problems panel).
- [ ] Final PDF built **in the container**.
- [ ] Current rules of your degree confirmed. They take priority over this template.
