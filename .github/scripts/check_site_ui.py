"""Check stable UI markup in the generated site (not a browser/layout audit)."""

from __future__ import annotations

from dataclasses import dataclass, field
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit
import xml.etree.ElementTree as ET


MAIN_TITLES = {
    "index.html": "Lixu Jin (金理旭) | Atmospheric Chemist",
    "research/index.html": "Research | Lixu Jin",
    "publications/index.html": "Publications | Lixu Jin",
    "cv/index.html": "CV | Lixu Jin",
    "presentations/index.html": "Talks & Posters | Lixu Jin",
    "contact/index.html": "Contact | Lixu Jin",
}
STUDIES = (
    "2023-wildfire-voc-emissions",
    "2026-aged-wildfire-smoke",
    "2026-fresh-smoke-ozone",
)
VOID_TAGS = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}


@dataclass
class Element:
    tag: str
    attrs: dict[str, str | None] = field(default_factory=dict)
    children: list[Element | str] = field(default_factory=list)
    parent: Element | None = field(default=None, repr=False)

    def find(self, tag: str | None = None, css_class: str | None = None) -> list[Element]:
        result = []
        for child in self.children:
            if not isinstance(child, Element):
                continue
            classes = (child.attrs.get("class") or "").split()
            if (tag is None or child.tag == tag) and (css_class is None or css_class in classes):
                result.append(child)
            result.extend(child.find(tag, css_class))
        return result

    def text(self) -> str:
        return "".join(child.text() if isinstance(child, Element) else child for child in self.children)

    def language(self) -> str:
        node: Element | None = self
        while node:
            if node.attrs.get("lang"):
                return node.attrs["lang"].lower()
            node = node.parent
        return ""

    def visibly_labeled(self) -> bool:
        """Catch explicitly hidden markup; CSS contrast/visibility needs browser QA."""
        node: Element | None = self
        while node:
            attrs = node.attrs
            style = re.sub(r"\s+", "", (attrs.get("style") or "").lower())
            classes = set((attrs.get("class") or "").split())
            if "hidden" in attrs or attrs.get("aria-hidden") == "true" or "display:none" in style or "visibility:hidden" in style:
                return False
            if classes & {"hidden", "visually-hidden", "sr-only", "screen-reader-text"}:
                return False
            node = node.parent
        return bool(self.text().strip())


class Document(HTMLParser):
    def __init__(self, source: str):
        super().__init__(convert_charrefs=True)
        self.root = Element("document")
        self.stack = [self.root]
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        element = Element(tag, dict(attrs), parent=self.stack[-1])
        self.stack[-1].children.append(element)
        if tag not in VOID_TAGS:
            self.stack.append(element)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID_TAGS:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                break

    def handle_data(self, data):
        self.stack[-1].children.append(data)


def local_path(url: str | None) -> str | None:
    parsed = urlsplit(url or "")
    if parsed.scheme not in ("", "http", "https") or parsed.netloc not in ("", "jinlx.github.io"):
        return None
    if not parsed.path.startswith("/") or parsed.fragment or parsed.query:
        return None
    return unquote(parsed.path)


def check_site(site_root: Path) -> list[str]:
    errors: list[str] = []
    documents: dict[str, Element] = {}

    def fail(page: str, message: str) -> None:
        errors.append(f"{page}: {message}")

    def read(page: str) -> Element | None:
        if page not in documents:
            try:
                documents[page] = Document((site_root / page).read_text(encoding="utf-8")).root
            except OSError as error:
                fail(page, str(error))
                return None
        return documents[page]

    for page, expected in MAIN_TITLES.items():
        document = read(page)
        if document is None:
            continue
        titles = document.find("title")
        actual = " ".join(titles[0].text().split()) if len(titles) == 1 else None
        if actual != expected:
            fail(page, f"expected browser title {expected!r}; found {actual!r}")

    for prefix, enlarge_label, nav_label in (
        ("publications", "Enlarge figure", "Related studies"),
        ("zh/publications", "点击查看大图", "相关研究"),
    ):
        for study in STUDIES:
            page = f"{prefix}/{study}/index.html"
            document = read(page)
            if document is None:
                continue
            navs = document.find("nav", "publication-related")
            if len(navs) != 1:
                fail(page, "expected one related-studies navigation block")
            else:
                nav = navs[0]
                links = nav.find("a")
                expected = {f"/{prefix}/{other}/" for other in STUDIES if other != study}
                targets = [local_path(link.attrs.get("href")) for link in links]
                if len(links) != 2 or set(targets) != expected:
                    fail(page, f"related links must target the two other same-language studies, not self/placeholders: {targets}")
                if nav.attrs.get("aria-label") != nav_label:
                    fail(page, "related navigation accessibility label is not localized")
                for link in links:
                    label = link.text().strip()
                    if not link.visibly_labeled() or label.lower() in {"previous", "next", "previous →", "next →"}:
                        fail(page, "related links must have visible, descriptive labels")
                    if prefix.startswith("zh/") and not re.search(r"[\u3400-\u9fff]", label):
                        fail(page, "Chinese related links must have Chinese labels")
                    if not prefix.startswith("zh/") and re.search(r"[\u3400-\u9fff]", label):
                        fail(page, "English related links unexpectedly have Chinese labels")
            if document.find(css_class="pagination--pager"):
                fail(page, "legacy Previous/Next pagination remains on a summary")

            figures = document.find("figure", "publication-key-figure")
            if len(figures) != 1:
                fail(page, "expected one key figure")
                continue
            figure = figures[0]
            images = figure.find("img")
            enlarge_links = figure.find("a", "publication-key-figure__enlarge")
            if len(images) != 1 or len(enlarge_links) != 1:
                fail(page, "key figure requires one image and one explicit enlarge link")
                continue
            image_path = local_path(images[0].attrs.get("src"))
            enlarge = enlarge_links[0]
            if image_path is None or local_path(enlarge.attrs.get("href")) != image_path:
                fail(page, "enlarge link must open the displayed figure image")
            elif not (site_root / image_path.lstrip("/")).is_file():
                fail(page, f"figure asset is missing: {image_path}")
            if " ".join(enlarge.text().split()) != enlarge_label or not enlarge.visibly_labeled():
                fail(page, f"figure must expose a visible localized {enlarge_label!r} link")
            if "data-no-lightbox" not in enlarge.attrs:
                fail(page, "enlarge link must retain its direct-image behavior")

            # Share cards must follow the same publication image as the visible
            # figure, including translated pages that inherit their asset path.
            metadata = document.find("meta")
            figure_alt = images[0].attrs.get("alt") or ""
            for key in ("og:image", "twitter:image"):
                matches = [meta for meta in metadata if meta.attrs.get("property") == key or meta.attrs.get("name") == key]
                if len(matches) != 1 or image_path is None or local_path(matches[0].attrs.get("content")) != image_path:
                    fail(page, f"{key} must use the displayed study figure")
                alt_key = key + ":alt"
                alt_matches = [meta for meta in metadata if meta.attrs.get("property") == alt_key or meta.attrs.get("name") == alt_key]
                if len(alt_matches) != 1 or not figure_alt or alt_matches[0].attrs.get("content") != figure_alt:
                    fail(page, f"{alt_key} must match the visible figure's localized description")
            if prefix.startswith("zh/"):
                if not re.search(r"[\u3400-\u9fff]", figure_alt):
                    fail(page, "Chinese study image descriptions must be localized")
                for css_class in ("publication-record__title", "publication-record__journal"):
                    blocks = document.find("p", css_class)
                    if len(blocks) != 1 or blocks[0].attrs.get("lang") != "en":
                        fail(page, f"English {css_class} block must declare lang=en")
                citations = document.find("section", "publication-citation")
                citation_text = citations[0].find("p") if len(citations) == 1 else []
                if len(citation_text) != 1 or citation_text[0].attrs.get("lang") != "en":
                    fail(page, "English citation text must declare lang=en")
                # Only English text changes language; Chinese controls/headings
                # must retain the document's Chinese pronunciation context.
                citation_headings = citations[0].find("h2") if len(citations) == 1 else []
                resources = document.find("nav", "publication-resources")
                for blocks, label in ((citation_headings, "citation heading"), (resources, "resource navigation")):
                    if len(blocks) != 1 or not blocks[0].language().startswith("zh"):
                        fail(page, f"Chinese {label} must retain its Chinese language context")

    research = read("research/index.html")
    plates = research.find("figure", "field-plate") if research else []
    if plates:
        page = "research/index.html"
        plate = plates[0]
        if len(plates) != 1 or research.find("figure", "research-figure"):
            fail(page, "expected one research illustration")
        if plate.attrs.get("id") != "research-diagram" or not any(
            h.attrs.get("id") == plate.attrs.get("aria-labelledby") and h.visibly_labeled()
            for h in research.find("h2") if h.attrs.get("id")
        ):
            fail(page, "research diagram must reference its visible section heading")
        for role in ("smoke-source", "satellites", "aircraft-data", "ground-data", "modeling"):
            nodes = plate.find(css_class=role)
            if len(nodes) != 1 or not nodes[0].visibly_labeled() or len(nodes[0].find("svg")) != 1:
                fail(page, f"missing or unlabeled research diagram element: {role}")
        images = plate.find("image")
        expected = {"/art/research-methods.webp", "/art/model-computer.webp", "/art/earth-gas-mask-suit.webp"}
        if {local_path(img.attrs.get("href")) for img in images} != expected:
            fail(page, "research illustration assets do not match the observation, model and exposure panels")
        for url in expected:
            asset = site_root / url.lstrip("/")
            if not asset.is_file() or not asset.stat().st_size:
                fail(page, f"missing or empty illustration asset: {url}")
        sheets = [img for img in images if img.attrs.get("id") == "method-sheet"]
        if len(sheets) != 1 or [node.attrs.get("href") for node in plate.find("use")] != ["#method-sheet"] * 4:
            fail(page, "research illustration requires four references to its observation artwork")
        panels = plate.find(css_class="community-air")
        globes = panels[0].find("svg") if len(panels) == 1 else []
        if len(globes) != 1 or globes[0].attrs.get("role") != "img" or not globes[0].attrs.get("aria-label"):
            fail(page, "exposure illustration must have an accessible description")
    elif research is not None:
        figures = research.find("figure", "research-figure")
        pictures = figures[0].find("picture") if len(figures) == 1 else []
        if len(pictures) != 1:
            fail("research/index.html", "research schematic requires one responsive picture element")
        else:
            images = pictures[0].find("img")
            sources = pictures[0].find("source")
            if len(images) != 1 or local_path(images[0].attrs.get("src")) != "/images/research-overview.svg":
                fail("research/index.html", "desktop research SVG is missing from picture")
            mobile_sources = [source for source in sources if re.search(r"max-width\s*:", source.attrs.get("media") or "")]
            source_paths = [local_path((source.attrs.get("srcset") or "").split()[0]) for source in mobile_sources if source.attrs.get("srcset")]
            if "/images/research-overview-mobile.svg" not in source_paths:
                fail("research/index.html", "mobile research SVG srcset is missing")
        for asset in ("images/research-overview.svg", "images/research-overview-mobile.svg"):
            try:
                svg = ET.parse(site_root / asset).getroot()
                if svg.tag.rsplit("}", 1)[-1] != "svg":
                    fail("research/index.html", f"asset is not SVG: {asset}")
            except (OSError, ET.ParseError) as error:
                fail("research/index.html", f"missing or invalid SVG {asset}: {error}")

    for excluded in ("scripts", "CONTRIBUTING.md", "README.md"):
        if (site_root / excluded).exists():
            fail(excluded, "repository maintenance material must not be deployed with the website")
    return errors


def main() -> int:
    site_root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
    if not site_root.is_dir():
        print(f"Built site directory not found: {site_root}", file=sys.stderr)
        return 2
    errors = check_site(site_root)
    if errors:
        print("Site UI regression checks failed:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1
    print("Site UI checks passed: main titles, bilingual summary navigation/figures/share images, language markup, research illustration and deployment exclusions.")
    print("Static markup checks complement, but do not replace, browser accessibility and visual QA.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
