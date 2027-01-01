# Portfolio (`luc-zorrilla.github.io`)

**Live portfolio:** https://luc-zorrilla.github.io/

Minimal, skills-first Jekyll portfolio deployed to GitHub Pages via its built-in Jekyll build.
Visual style: Totem/Ecublens-inspired dark ink + emerald + electric lime, purple and orange accents.

## Structure

- `_projects/` — one entry per project (`/projects/<slug>/`); all are walkthroughs, with RheoFlag also linking to its forward/inverse showcase site
- `_layouts/walkthrough.html` — walkthrough shell with TOC, hero actions and prev/next
- `_includes/media-figure.html` — reusable image/video figure for walkthrough media
- `assets/css/walkthrough.css`, `assets/js/walkthrough.js` — prose, math, TOC, media gallery and clip playback
- `assets/media/` — project media, including Selected Work simulation previews, dark walkthrough figures for RheoFlag under `projects/rheoflag/walkthrough/`, and About illustration (legacy generated clips live in the `RheoFlag` repo under `Web/public/walkthrough/`)
- `assets/css/theme.css` — portable design system reusable by other projects (see `THEME.md`)
- `assets/css/site.css` — portfolio-specific layout on top of the theme
- `_data/links.yml` — contact and footer links
- `bibliography.bib` — single source of truth for publications
- `scripts/build_publications.py` — stdlib-only BibTeX → `_data/publications.json`
- `_data/cv.yml`, `_layouts/cv.html` — shared CV content and timeline layout
- `_data/education.yml`, `education.md` — shared education entries and extended Education page
- `_includes/cv-skill-pills.html` — variant-aware skill pill rendering for CV entries
- `cv/` — unlisted, noindex role-specific CV variants (main CV at `/cv/`)

## Local build

```sh
python3 scripts/build_publications.py
bundle install
bundle exec jekyll serve
```

Or with `jekyll/jekyll` in Docker.

## Replace placeholders

1. `_data/links.yml`: contact and footer links (email and social profiles set; adjust as needed).
2. `index.md` and `about.md`: placeholder hero/About copy and the SVG placeholder images in `assets/media/`.
3. `_projects/*.md`: placeholder personal sentences and copy (RheoFlag walkthrough and metadata are live).
4. `_data/cv.yml` and `_data/education.yml`: shared CV experience, education, skills, languages, and role-specific variant overrides.
5. `bibliography.bib`: publications are populated from ORCID, with a placeholder incoming RheoFlag entry — replace that entry when details are available, then run `python3 scripts/build_publications.py` and commit `_data/publications.json`.

## Live URLs

- Portfolio: https://luc-zorrilla.github.io/
- RheoFlag walkthrough: https://luc-zorrilla.github.io/projects/rheoflag/
- RheoFlag project site: https://luc-zorrilla.github.io/RheoFlag/forward/ (preset-first forward showcase) and https://luc-zorrilla.github.io/RheoFlag/inverse/ (inverse showcase); root `/RheoFlag/` redirects to `/RheoFlag/forward/` (separate `RheoFlag` repo, GitHub Actions, no Jekyll)
