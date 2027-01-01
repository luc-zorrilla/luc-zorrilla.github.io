# Portfolio (`luc-zorrilla.github.io`)

**Live portfolio:** https://luc-zorrilla.github.io/

Minimal, skills-first bilingual Jekyll portfolio deployed to GitHub Pages via its built-in Jekyll build.
Visual style: Totem/Ecublens-inspired dark ink + emerald + electric lime, purple and orange accents.

## Structure

- `index.html` — root language router (browser language + timezone hint, English fallback, no persistence)
- `en/`, `fr/` — mirrored English and French pages (`/en/...` and `/fr/...`), including Education, Publications, CV, and unlisted CV variants; the header `EN | FR` switch maps each page to its counterpart
- `_data/i18n.yml` — shared English/French UI strings
- `_data/cv.yml`, `_data/education.yml` — English CV and Education content; French translations live in `_data/fr/cv.yml` and `_data/fr/education.yml`
- `_projects/` — English project entries (`/en/projects/<slug>/`); all are walkthroughs, with RheoFlag also linking to its forward/inverse showcase site
- `_projects/fr/` — French project translations (`/fr/projects/<slug>/`)
- `_layouts/walkthrough.html` — walkthrough shell with TOC, hero actions and prev/next
- `_layouts/cv.html` — shared CV timeline layout, selecting the language data and tailored variant
- `_includes/media-figure.html` — reusable image/video figure for walkthrough media
- `assets/css/walkthrough.css`, `assets/js/walkthrough.js` — prose, math, TOC, media gallery and clip playback
- `assets/media/` — project media, including Selected Work simulation previews, dark walkthrough figures for RheoFlag under `projects/rheoflag/walkthrough/`, and About illustration (legacy generated clips live in the `RheoFlag` repo under `Web/public/walkthrough/`)
- `assets/css/theme.css` — portable design system reusable by other projects (see `THEME.md`)
- `assets/css/site.css` — portfolio-specific layout on top of the theme
- `_data/links.yml` — contact and footer links
- `bibliography.bib` — single source of truth for publications
- `scripts/build_publications.py` — stdlib-only BibTeX → `_data/publications.json`
- `_includes/cv-skill-pills.html` — variant-aware skill pill rendering for CV entries
- `cv/` — redirect stubs for the legacy root CV URLs; current CV variants live under `en/cv/` and `fr/cv/` (main CV at `/en/cv/` and `/fr/cv/`)
- `projects/`, `about.md`, `education.md`, `projects.md`, `publications.md` — redirect stubs from legacy root URLs to their `/en/` equivalents

## Local build

```sh
python3 scripts/build_publications.py
bundle install
bundle exec jekyll serve
```

Or with `jekyll/jekyll` in Docker.

## Replace placeholders

1. `_data/links.yml`: contact and footer links (email and social profiles set; adjust as needed).
2. `en/index.md`, `fr/index.md`, `en/about.md`, `fr/about.md`: placeholder hero/About copy and the SVG placeholder images in `assets/media/`.
3. `_projects/*.md` and `_projects/fr/*.md`: placeholder personal sentences and copy (RheoFlag walkthrough and metadata are live).
4. `_data/cv.yml`, `_data/education.yml`, `_data/fr/cv.yml`, and `_data/fr/education.yml`: shared CV experience, education, skills, languages, and role-specific variant overrides.
5. `bibliography.bib`: publications are populated from ORCID, with a placeholder incoming RheoFlag entry — replace that entry when details are available, then run `python3 scripts/build_publications.py` and commit `_data/publications.json`.

## Live URLs

- Portfolio: https://luc-zorrilla.github.io/
- English home: https://luc-zorrilla.github.io/en/
- French home: https://luc-zorrilla.github.io/fr/
- English RheoFlag walkthrough: https://luc-zorrilla.github.io/en/projects/rheoflag/
- French RheoFlag walkthrough: https://luc-zorrilla.github.io/fr/projects/rheoflag/
- RheoFlag project site: https://luc-zorrilla.github.io/RheoFlag/forward/ (preset-first forward showcase) and https://luc-zorrilla.github.io/RheoFlag/inverse/ (inverse showcase); root `/RheoFlag/` redirects to `/RheoFlag/forward/` (separate `RheoFlag` repo, GitHub Actions, no Jekyll)
