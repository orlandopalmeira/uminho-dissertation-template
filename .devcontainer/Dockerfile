# TeX Live 2022: the toolchain that reproduces the official template PDF.
# Do not change the version without comparing the PDF again.
# The image only exists for amd64; on Apple Silicon it runs under emulation.
FROM --platform=linux/amd64 texlive/texlive:TL2022-historic

# Login shells reset PATH. Without this, VS Code may fail with "spawn latexmk ENOENT".
RUN echo 'export PATH="/usr/local/texlive/2022/bin/x86_64-linux:$PATH"' > /etc/profile.d/texlive.sh
