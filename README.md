# Lixu Jin's professional website

This repository contains the source for [jinlx.github.io](https://jinlx.github.io/), the professional website of Lixu Jin, a Postdoctoral Scholar at Rutgers University.

The site presents research on wildfire-smoke emissions and chemistry, atmospheric modeling, satellite and in situ observation integration, air quality, exposure, and public health. It also hosts a current CV, selected publications, and talks and posters.

## Content structure

- `_config.yml`: site identity, author profile, social links, and global settings
- `_data/navigation.yml`: main navigation
- `_pages/about.md`: homepage and research introduction
- `_pages/research.md`: detailed research overview
- `_pages/publications.md`: selected publications
- `_pages/presentations.md`: talks and posters
- `_pages/cv.md`: web CV template rendered from the structured CV data
- `_data/cv.yml`: machine-readable public CV source for the web page
- `_pages/contact.md`: professional contact information
- `files/CV_Lixu.pdf`: current public CV

## Local preview

This site uses Jekyll and the Academic Pages/Minimal Mistakes template lineage. After installing the Ruby dependencies, run:

```bash
bundle exec jekyll serve
```

Then open `http://localhost:4000`.

## Keeping the CV in sync

The web CV is rendered from `_data/cv.yml`. The public PDF at `files/CV_Lixu.pdf` keeps its existing layout and is synchronized from the local CV master with a SHA-256 check. Keep the local source path outside the repository, then refresh the site copy with:

```powershell
.\scripts\sync-cv.ps1 -Source "C:\path\to\CV_Lixu.pdf"
```

Before syncing, install the content-check dependencies with `python -m pip install -r scripts/cv-check-requirements.txt`. The sync script runs `scripts/check-cv.ps1`, which checks the structured CV sections, web linkage and date, PDF header, and source/PDF hashes when a local source is supplied. It also compares selected shared facts in `_data/cv.yml` against PDF text, including positions, education, contributions, skills, awards and grants. The GitHub Actions site check runs the same checks and regression tests before the Jekyll build.

The PDF keeps its independent Word layout; it is not generated from YAML. See [CV maintenance and check scope](scripts/CV_MAINTENANCE.md) for the update sequence, interpreter options, intentionally excluded fields, and limits of the one-way content check.

## Automated checks

Pull requests and pushes to `master` automatically build the Jekyll site and verify that generated internal links resolve. The workflow is defined in `.github/workflows/site-check.yml`.

## Profile identifiers

- ORCID: [0000-0003-1346-5352](https://orcid.org/0000-0003-1346-5352)
- GitHub: [jinlx](https://github.com/jinlx)
- Email: [lixu.jin@rutgers.edu](mailto:lixu.jin@rutgers.edu)
