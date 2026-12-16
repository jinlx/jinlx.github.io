#!/usr/bin/env python3
"""Check deliberately shared public CV facts without changing the formatted PDF.

This is a synchronization guard, not scientific fact checking or a PDF generator.
Web-only summaries and differently formatted publication/presentation citations are
explicitly outside its scope; see scripts/CV_MAINTENANCE.md.
"""

from __future__ import annotations

import argparse
from dataclasses import dataclass
from pathlib import Path
import re
import sys
import unicodedata


@dataclass(frozen=True)
class ContentCheck:
    field: str
    value: str
    section: str


# Scope comparisons to the relevant PDF section so, for example, a year elsewhere
# in the publication list cannot satisfy an education or funding record.
SECTION_HEADINGS = (
    ("header", None),
    ("research_interests", "Research interests"),
    ("education", "Education"),
    ("research_experience", "Research experience"),
    ("teaching_experience", "Teaching experience"),
    ("publications", "Publications"),
    ("presentations", "Presentations"),
    ("awards", "Honors and awards"),
    ("grants", "Grants and funding"),
    ("professional_activity", "Professional activity and outreach"),
    ("skills", "Skills"),
)


def normalize(value: str) -> str:
    """Ignore typography and wrapping, while retaining words, numbers and currency.

    NFKC handles ligatures and sub/superscripts. Alphabetic hyphens are removed on
    BOTH sides to tolerate line-end dehyphenation and extracted compound spacing.
    Numeric ranges retain a token boundary, so 2026-2027 cannot become 20262027.
    """
    value = unicodedata.normalize("NFKC", value).casefold()
    value = value.replace("\u00ad", "").replace("\u200b", "")
    value = re.sub(r"[\u2010-\u2015\u2212]", "-", value)
    value = re.sub(r"(?<=[a-z])\s*-\s*(?=[a-z])", "", value)
    return " ".join(re.sub(r"[^\w$\u00a5\u20ac\u00a3]+", " ", value).split())


def required_text(record: dict, key: str, field: str) -> str:
    value = record.get(key)
    if not isinstance(value, (str, int)) or not str(value).strip():
        raise ValueError(f"{field}: expected non-empty text")
    return str(value)


def required_records(data: dict, key: str) -> list[dict]:
    value = data.get(key)
    if not isinstance(value, list) or not value or not all(isinstance(x, dict) for x in value):
        raise ValueError(f"{key}: expected a non-empty list of records")
    return value


def required_strings(data: dict, key: str, field: str | None = None) -> list[str]:
    field = field or key
    value = data.get(key)
    if not isinstance(value, list) or not value or not all(isinstance(x, str) and x.strip() for x in value):
        raise ValueError(f"{field}: expected a non-empty list of text values")
    return value


def build_checks(data: dict) -> list[ContentCheck]:
    checks: list[ContentCheck] = []

    def add(field: str, value: str, section: str) -> None:
        checks.append(ContentCheck(field, value, section))

    add("name", required_text(data, "name", "name"), "header")
    add("updated_display", required_text(data, "updated_display", "updated_display"), "header")
    contact = data.get("contact", {})
    for key in ("email", "orcid"):
        add(f"contact.{key}", required_text(contact, key, f"contact.{key}"), "header")

    position = data.get("current_position", {})
    title = required_text(position, "title", "current_position.title")
    institution = required_text(position, "institution", "current_position.institution")
    years = required_text(position, "years", "current_position.years")
    add("current_position.title+institution", f"{title}, {institution}", "header")

    for index, text in enumerate(required_strings(data, "research_interests")):
        add(f"research_interests[{index}]", text, "research_interests")

    for index, record in enumerate(required_records(data, "education")):
        field = f"education[{index}]"
        values = [required_text(record, key, f"{field}.{key}") for key in ("degree", "institution", "year")]
        if record.get("note"):
            values.append(required_text(record, "note", f"{field}.note"))
        add(field + ".degree+institution+year+note", " ".join(values), "education")

    experience = required_records(data, "research_experience")
    current_matches = [r for r in experience if r.get("institution") == institution and r.get("role") == title]
    if len(current_matches) != 1 or str(current_matches[0].get("years")) != years:
        raise ValueError("current_position.years: current role, institution and years must match one research_experience record")

    for index, record in enumerate(experience):
        field = f"research_experience[{index}]"
        values = [required_text(record, key, f"{field}.{key}") for key in ("institution", "location", "role", "note", "years")]
        add(field + ".institution+location+role+note+years", " ".join(values), "research_experience")
        contributions = required_strings(record, "contributions", field + ".contributions")
        # The complete record also binds each contribution to its institution;
        # presence elsewhere in Research experience is not sufficient.
        add(field + ".record", " ".join(values + contributions), "research_experience")
        for contribution_index, text in enumerate(contributions):
            add(f"{field}.contributions[{contribution_index}]", text, "research_experience")

    for index, text in enumerate(required_strings(data, "teaching_experience")):
        add(f"teaching_experience[{index}]", text, "teaching_experience")

    for index, record in enumerate(required_records(data, "awards")):
        field = f"awards[{index}]"
        keys = ["name"] + (["amount"] if "amount" in record else []) + ["institution", "years"]
        value = " ".join(required_text(record, key, f"{field}.{key}") for key in keys)
        add(field + ".name+amount+institution+years", value, "awards")

    for index, record in enumerate(required_records(data, "grants")):
        field = f"grants[{index}]"
        keys = ("role", "title", "program", "amount", "institution", "years")
        value = " ".join(required_text(record, key, f"{field}.{key}") for key in keys)
        value += " with " + required_text(record, "collaborator", field + ".collaborator")
        add(field + ".role+title+program+amount+institution+years+collaborator", value, "grants")

    for index, record in enumerate(required_records(data, "professional_activity")):
        field = f"professional_activity[{index}]"
        value = " ".join(required_text(record, key, f"{field}.{key}") for key in ("label", "details"))
        add(field + ".label+details", value, "professional_activity")

    for index, record in enumerate(required_records(data, "skills")):
        field = f"skills[{index}]"
        value = " ".join(required_text(record, key, f"{field}.{key}") for key in ("category", "items"))
        add(field + ".category+items", value, "skills")

    return checks


def split_pdf_sections(text: str) -> dict[str, str]:
    """Find standalone section headings, not matching words inside citations."""
    text = text.replace("\r\n", "\n")
    sections: dict[str, str] = {}
    previous_key = "header"
    previous_end = 0
    for key, heading in SECTION_HEADINGS[1:]:
        match = re.search(r"(?im)^\s*" + re.escape(heading) + r"\s*$", text[previous_end:])
        if not match:
            raise ValueError(f"pdf.section.{key}: could not find standalone heading {heading!r}")
        start = previous_end + match.start()
        end = previous_end + match.end()
        sections[previous_key] = normalize(text[previous_end:start])
        previous_key, previous_end = key, end
    sections[previous_key] = normalize(text[previous_end:])
    return sections


def find_missing(checks: list[ContentCheck], sections: dict[str, str]) -> list[ContentCheck]:
    # Add spaces at both ends to avoid partial-number/word matches (2025 vs 20250).
    return [check for check in checks if f" {normalize(check.value)} " not in f" {sections[check.section]} "]


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=root / "_data/cv.yml")
    parser.add_argument("--pdf", type=Path, default=root / "files/CV_Lixu.pdf")
    args = parser.parse_args()
    try:
        import yaml
        from pypdf import PdfReader
    except ImportError as error:
        print(f"Missing CV-check dependency: {error}. Run python -m pip install -r scripts/cv-check-requirements.txt", file=sys.stderr)
        return 2
    try:
        data = yaml.safe_load(args.data.read_text(encoding="utf-8"))
        if not isinstance(data, dict):
            raise ValueError("CV source must be a YAML mapping")
        reader = PdfReader(args.pdf)
        pages = [page.extract_text() or "" for page in reader.pages]
        # Repeated running headers/footers can interrupt a record at a page break.
        # Keep the first date for its check and remove only known running matter.
        for index in range(len(pages)):
            pages[index] = re.sub(r"(?m)^.*?\|\s*CV\s*\|\s*Page\s+\d+\s*$", "", pages[index])
            if index:
                pages[index] = re.sub(r"(?m)^Updated\s+[^\r\n]+$", "", pages[index])
        text = "\n".join(pages)
        checks = build_checks(data)
        missing = find_missing(checks, split_pdf_sections(text))
    except (OSError, ValueError, TypeError, AttributeError, yaml.YAMLError) as error:
        print(f"CV content check failed: {error}", file=sys.stderr)
        return 1
    if missing:
        print("CV content check failed: shared YAML values were not found in their PDF sections:", file=sys.stderr)
        for check in missing:
            print(f"  - {check.field}: {check.value}", file=sys.stderr)
        print("Update the public source and formatted CV together; do not weaken checks to hide a factual mismatch.", file=sys.stderr)
        return 1
    print(f"CV content checks passed: {len(checks)} shared records/fields across {len(reader.pages)} PDF pages.")
    print("Scope: identity, current position, interests, education, research/teaching experience, awards, grants, professional activity and skills.")
    print("Not compared: web-only summaries, publication/presentation citations, link targets, layout or external factual accuracy.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
