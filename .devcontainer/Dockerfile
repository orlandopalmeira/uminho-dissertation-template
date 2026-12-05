# TeX Live 2022: the toolchain that reproduces the official template PDF.
# Pinned by digest so that it never changes under your feet. If you change it,
# compare the PDF with the official example again.
# The image only exists for amd64; on Apple Silicon it runs under emulation.
ARG PLATFORM=linux/amd64
FROM --platform=$PLATFORM texlive/texlive:TL2022-historic@sha256:f8890035b91886f7f1e4db113a51e2253af9cc8ed7ff5d586961f7ce69be1d38

# Build the XeLaTeX format now, instead of in every new container.
RUN fmtutil-sys --byfmt xelatex

# Login shells reset PATH. Without this, VS Code may fail with "spawn latexmk ENOENT".
RUN echo 'export PATH="/usr/local/texlive/2022/bin/x86_64-linux:$PATH"' > /etc/profile.d/texlive.sh
