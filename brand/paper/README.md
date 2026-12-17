# Redarc Labs paper style

`redarc.sty` gives Redarc Labs preprints and tech reports a branded title page:
the lockup, the title in Sentient, authors and affiliation in Switzer, and the
abstract on a warm panel. Running heads carry the short title and the mark.

Use it only for papers the lab posts itself (arXiv, reports). Venue
submissions keep the venue's style file.

## Build

```
xelatex example.tex
```

Keep `redarc.sty`, `lockup.pdf`, `mark.pdf` and `fonts/` next to the `.tex`
file. arXiv compiles XeLaTeX sources, so upload the same files.

`\usepackage[anonymous]{redarc}` removes the logo, names and affiliation for
a blind copy.

## Fonts

`fonts/` holds Sentient and Switzer (Indian Type Foundry, Fontshare), converted
from the website's own files in `public/fonts`. The site's files are a Latin
subset: Greek letters and rare symbols in text need maths mode.
