#!/usr/bin/env python3
"""Regression tests: only temporary YAML fixtures are mutated, never public files."""

import copy
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

import yaml

# Keep local regression runs from adding bytecode files to the website source.
sys.dont_write_bytecode = True
from check_cv_content import normalize


ROOT = Path(__file__).resolve().parent.parent
CHECKER = ROOT / "scripts/check_cv_content.py"


class CVContentTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = yaml.safe_load((ROOT / "_data/cv.yml").read_text(encoding="utf-8"))

    def run_fixture(self, data):
        with tempfile.TemporaryDirectory(prefix="cv-content-test-") as directory:
            fixture = Path(directory) / "cv.yml"
            fixture.write_text(yaml.safe_dump(data, allow_unicode=True), encoding="utf-8")
            return subprocess.run(
                [sys.executable, "-X", "utf8", str(CHECKER), "--data", str(fixture)],
                capture_output=True,
                text=True,
                encoding="utf-8",
                check=False,
            )

    def assert_rejected(self, data, field):
        result = self.run_fixture(data)
        self.assertEqual(result.returncode, 1, result.stdout + result.stderr)
        self.assertIn(field, result.stderr)

    def test_current_public_cv_passes(self):
        result = self.run_fixture(self.source)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn("CV content checks passed", result.stdout)

    def test_changed_role_fails(self):
        data = copy.deepcopy(self.source)
        data["current_position"]["title"] = "Professor"
        data["research_experience"][0]["role"] = "Professor"
        self.assert_rejected(data, "current_position.title+institution")

    def test_changed_skill_fails(self):
        data = copy.deepcopy(self.source)
        data["skills"][1]["items"] += " | CMAQ"
        self.assert_rejected(data, "skills[1].category+items")

    def test_changed_contribution_fails(self):
        data = copy.deepcopy(self.source)
        data["research_experience"][0]["contributions"][0] += " Unsupported added responsibility."
        self.assert_rejected(data, "research_experience[0].contributions[0]")

    def test_moved_contribution_fails(self):
        data = copy.deepcopy(self.source)
        data["research_experience"][1]["contributions"].append(data["research_experience"][0]["contributions"].pop())
        self.assert_rejected(data, "research_experience[1].record")

    def test_changed_education_year_fails_despite_year_elsewhere(self):
        data = copy.deepcopy(self.source)
        data["education"][0]["year"] = "2024"
        self.assert_rejected(data, "education[0].degree+institution+year+note")

    def test_changed_grant_amount_fails(self):
        data = copy.deepcopy(self.source)
        data["grants"][0]["amount"] = "$99,999"
        self.assert_rejected(data, "grants[0].role+title+program+amount+institution+years+collaborator")

    def test_changed_grant_currency_fails(self):
        data = copy.deepcopy(self.source)
        data["grants"][0]["amount"] = "\u00a549,986"
        self.assert_rejected(data, "grants[0].role+title+program+amount+institution+years+collaborator")

    def test_typographic_normalization(self):
        self.assertEqual(normalize("\ufb01re NO\u2082 and wild-\nfire chemistry"), normalize("fire NO2 and wildfire chemistry"))
        self.assertEqual(normalize("2019 \u2013 2025; wildfire -targeted"), normalize("2019-2025; wildfire-targeted"))
        self.assertNotEqual(normalize("2019-2025"), normalize("20192025"))
        self.assertNotEqual(normalize("$49,986"), normalize("\u00a549,986"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
