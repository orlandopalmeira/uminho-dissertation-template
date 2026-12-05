# Build configuration. VS Code and the command line both use it:  latexmk
# latexmk reruns XeLaTeX, BibTeX, MakeIndex and MakeGlossaries as needed.

@default_files = ('dissertation.tex');

$pdf_mode = 5;      # 5 = XeLaTeX (the engine of the official template)
$bibtex_use = 2;    # run BibTeX when needed; cleaning also removes the .bbl
$xelatex  = 'xelatex -synctex=1 -interaction=nonstopmode -file-line-error %O %S';

# Acronyms and glossary
add_cus_dep('glo', 'gls', 0, 'run_makeglossaries');
add_cus_dep('acn', 'acr', 0, 'run_makeglossaries');
sub run_makeglossaries {
    return system("makeglossaries \"$_[0]\"");
}

# Files removed by "latexmk -c" ("Clean up auxiliary files" in VS Code)
push @generated_exts, qw(glo gls glg acn acr alg ist glsdefs);
$clean_ext = 'bbl run.xml synctex.gz xdv ilg ind idx lof lot nav snm';
