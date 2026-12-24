# Portfolio (`luc-zorrilla.github.io`)

Minimal, skills-first Jekyll portfolio deployed to GitHub Pages via GitHub Actions.
Visual style: Totem/Ecublens-inspired dark ink + emerald + electric lime, purple and orange accents.

## Structure

- `_projects/` — one walkthrough per project (Markdown + LaTeX, `/projects/<slug>/`)
- `_layouts/walkthrough.html` — walkthrough shell with TOC, hero actions and prev/next
- `_includes/media-figure.html` — reusable image/video figure for walkthrough media
- `assets/css/walkthrough.css`, `assets/js/walkthrough.js` — prose, math, TOC, media gallery and clip playback
- `assets/media/projects/` — compressed walkthrough clips and figures (RheoFlag media is generated in `RheoFlag/Web/Walkthrough/`)
- `assets/css/theme.css` — portable design system reusable by other projects (see `THEME.md`)
- `assets/css/site.css` — portfolio-specific layout on top of the theme
- `_data/links.yml` — contact and footer links
- `bibliography.bib` — single source of truth for publications
- `scripts/build_publications.py` — stdlib-only BibTeX → `_data/publications.json`
- `assets/cv/CV.pdf` — downloadable CV placeholder
- `.github/workflows/pages.yml` — generate publications, Jekyll build, Pages deploy

## Local build

```sh
python3 scripts/build_publications.py
bundle install
bundle exec jekyll serve
```

Or with Docker / Actions' `actions/jekyll-build-pages@v1`.

## Replace placeholders

1. `_data/links.yml`: email and any other contact links.
2. `_projects/*.md`: edit walkthrough metadata and content (RheoFlag is the template).
3. `bibliography.bib`: real publications, then `python3 scripts/build_publications.py` and commit `_data/publications.json`.
4. `assets/cv/CV.pdf`: your actual CV.
5. `cv.md` and `index.md`: real experience/education and positioning line.

## Live URLs

- Portfolio: https://luc-zorrilla.github.io/
- Interactive lab: https://luc-zorrilla.github.io/RheoFlag/ (separate `RheoFlag` repo, GitHub Actions, no Jekyll)
