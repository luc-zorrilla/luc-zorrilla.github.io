# Portfolio (`luc-zorrilla.github.io`)

Minimal, skills-first Jekyll portfolio deployed to GitHub Pages via GitHub Actions.
Visual style: Totem/Ecublens-inspired dark ink + emerald + electric lime, purple and orange accents.

## Structure

- `_projects/` — one entry per project (`/projects/<slug>/`); RheoFlag is a metadata stub that redirects to its project site, others are full walkthroughs
- `_layouts/walkthrough.html` — walkthrough shell with TOC, hero actions and prev/next
- `_includes/media-figure.html` — reusable image/video figure for walkthrough media
- `assets/css/walkthrough.css`, `assets/js/walkthrough.js` — prose, math, TOC, media gallery and clip playback
- `assets/media/` — placeholder simulation/selected-work previews and About illustration (RheoFlag walkthrough media lives in the `RheoFlag` repo under `Web/public/walkthrough/`)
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

1. `_data/links.yml`: contact and footer links (email and social profiles set; adjust as needed).
2. `index.md`: placeholder hero/About copy and the SVG placeholder images in `assets/media/`.
3. `_projects/*.md`: placeholder personal sentences and copy (RheoFlag metadata is live).
4. `assets/cv/CV.pdf` and `cv.md`: real CV.
5. `bibliography.bib`: publications are populated from ORCID, with a placeholder incoming RheoFlag entry — replace that entry when details are available, then run `python3 scripts/build_publications.py` and commit `_data/publications.json`.

## Live URLs

- Portfolio: https://luc-zorrilla.github.io/
- RheoFlag project site (walkthrough + simulation/inference labs): https://luc-zorrilla.github.io/RheoFlag/ (separate `RheoFlag` repo, GitHub Actions, no Jekyll)
