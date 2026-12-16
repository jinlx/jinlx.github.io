# Maintaining the public CV

`_data/cv.yml` is the machine-readable authority for the public website. The short
web CV reads it directly. The formatted Word master remains editable outside this
repository; export its clean PDF to preserve the existing Times New Roman layout.
The PDF is not automatically generated from YAML.

## Update sequence

1. Confirm new facts before adding them to the structured source or Word master.
   Keep private application material and local source paths out of the repository.
2. Update shared facts in `_data/cv.yml` and the Word master together. Keep the
   structured update date, display date, Word/PDF date, and web CV front matter in
   agreement. Intentional web-only descriptions may be shorter than the PDF.
3. Export a clean PDF from Word and visually review all pages. Do not publish
   tracked changes or comments.
4. Install the small check dependencies once for the Python interpreter used:

   ```powershell
   python -m pip install -r scripts/cv-check-requirements.txt
   ```

5. Synchronize and validate the public PDF:

   ```powershell
   .\scripts\sync-cv.ps1 -Source "C:\path\to\CV_Lixu.pdf"
   python scripts/test_check_cv_content.py
   ```

   Use `-PythonExecutable "C:\path\to\python.exe"` or `CV_CHECK_PYTHON` if Python is
   not on PATH. Run `scripts/check-cv.ps1` without syncing for a read-only check.
6. Run the normal Jekyll build and internal-link checks. Preview `/cv/` and open
   `/files/CV_Lixu.pdf` before publishing. Both public URLs must remain unchanged.

## What is checked

The PowerShell check validates required structured sections, update-date agreement
with the web template, the template's use of `site.data.cv`, the PDF header, and
the source/public PDF SHA-256 when a source is provided. It also invokes
`check_cv_content.py`, which extracts PDF text and compares explicitly shared facts:

- Name, displayed update date, email and ORCID;
- Current title and institution, with years tied to the corresponding research role;
- Research interests and complete education entries;
- Research roles, locations, mentors, years and contributions, including attribution
  to the correct institution;
- Teaching experience, awards, grant roles/titles/programs/amounts/collaborators,
  professional activities and skills.

Comparisons are scoped to the relevant PDF section. Record-level checks keep years,
amounts and roles associated with their entries. Unicode ligatures, subscripts,
dashes, line wrapping and punctuation differences are normalized. Missing or changed
values produce named field IDs and a nonzero exit status.

The sync script checks the candidate PDF before copying it, so a shared-content
mismatch does not overwrite the existing public PDF.

The CI workflow installs the same bounded dependency versions, runs regression
tests, and invokes the full check. Regression tests mutate temporary YAML fixtures
to verify that changed roles, skills, contributions, education dates and grant
amounts/currencies are rejected. They never modify the public CV files.

## Deliberate limits

This is a **one-way synchronization guard**, not proof of factual accuracy or a
complete document diff. It verifies that the selected YAML content appears in the
corresponding PDF sections; extra PDF-only text is not comprehensively detected.

Excluded from PDF-content comparison:

- `current_position.focus` and `research_expertise`, which are web/structured-only
  summaries, plus the differently worded current-position note;
- Publication and presentation citations, whose ordering, DOI placement, quotation
  marks and abbreviated month names differ between formats;
- Publication media notes/links, website link targets, and PDF annotations;
- Word revision history, page layout, scientific correctness, current employment,
  funding-role verification, or the accuracy of external bibliographic records.

Review these items manually when they change. In particular, a passing check does
not resolve an outstanding bibliographic correction. If the PDF section headings
or format are intentionally redesigned, review and adjust the checker rather than
silently disabling it. A failed check should never be bypassed to hide a mismatch.
