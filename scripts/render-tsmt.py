#!/usr/bin/env python3
"""Render the portfolio guides' Markdown with native MathML inside Leafpress.

Replace the guide's article bodies and format the curated Portfolio list
using Leafpress's native index styles.
"""
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import subprocess
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "portfolio" / "tsmt"
SITE = ROOT / "_site"
SITE_URL = urlsplit(json.loads((ROOT / "leafpress.json").read_text())["site"]["baseURL"])
BASE = SITE_URL.path.rstrip("/")
PREFIX = BASE + "/portfolio/tsmt/"
CONTENT = re.compile(r'<div\b[^>]*\bclass="lp-content"[^>]*>')
DIV = re.compile(r"</?div\b[^>]*>")


def article_body(html, fragment):
    opening = CONTENT.search(html)
    if not opening:
        raise ValueError("Missing Leafpress article content")
    depth = 1
    for tag in DIV.finditer(html, opening.end()):
        depth += -1 if tag.group().startswith("</") else 1
        if depth == 0:
            return html[:opening.end()] + "\n" + fragment + html[tag.start():]
    raise ValueError("Unclosed Leafpress article content")


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.ids = set()
        self.images = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "img" and attrs.get("src"):
            self.images.append(attrs["src"])


def render_portfolio_index():
    # Leafpress's automatic section list excludes nested sections. Move every
    # curated project link into the native list so all projects look the same.
    section_index = re.compile(r'<ul class="lp-index\b[^"]*">.*?</ul>', re.DOTALL)
    section_count = re.compile(r'<p class="lp-section-count">.*?</p>', re.DOTALL)
    section_link = re.compile(
        r'<li>\s*<a href="(' + re.escape(BASE + "/portfolio/")
        + r'[^/"<>]+/)">([^<]+)</a>[^<]*</li>'
    )
    portfolio = SITE / "portfolio" / "index.html"
    html = portfolio.read_text(encoding="utf-8")
    projects = section_link.findall(html)
    if not projects or len({href for href, _ in projects}) != len(projects):
        raise ValueError("Missing or duplicate projects in the portfolio introduction")
    for href, _ in projects:
        if not (SITE / href.removeprefix(BASE + "/") / "index.html").is_file():
            raise ValueError(f"Missing portfolio project page: {href}")
    html = section_link.sub("", html)
    html = re.sub(r"<ul>\s*</ul>", "", html)
    index = section_index.search(html)
    if not index:
        raise ValueError("Missing Leafpress portfolio list")
    entries = "".join(
        f'\n    <li class="lp-index-item"><a class="lp-index-link" href="{href}">'
        f'<span class="lp-index-title">{label}</span></a></li>'
        for href, label in projects
    )
    start = html.index(">", index.start()) + 1
    html = html[:start] + entries + html[start:]
    count = len(re.findall(r'<li class="lp-index-item">', section_index.search(html).group()))
    html = section_count.sub(
        f'<p class="lp-section-count">{count} {"item" if count == 1 else "items"} in Portfolio</p>',
        html, count=1,
    )
    portfolio.write_text(html, encoding="utf-8")


def render_tsmt():
    expected = {"_index", "orientation", "tutor-protocol", "principle-map", "glossary", "sources"}
    expected.update(f"chapter-{number:02}" for number in range(1, 36))
    expected.update(f"part-{roman}" for roman in ("i", "ii", "iii", "iv", "v"))
    sources = {path.stem: path for path in SOURCE.glob("*.md")}
    if not expected.issubset(sources):
        raise ValueError(f"Missing guide content: {sorted(expected - sources.keys())}")

    pages = {}
    rendered_math = 0
    for slug, source in sources.items():
        relative = "portfolio/tsmt/" + ("" if slug == "_index" else slug + "/")
        page = SITE / relative / "index.html"
        html = page.read_text(encoding="utf-8")
        if slug != "_index":
            _, _, body = source.read_text(encoding="utf-8").split("---\n", 2)
            # Match the source guide's TeX delimiter normalization.
            body = body.replace("$Q(n) = $", "$Q(n) =$")
            result = subprocess.run(
                ["pandoc", "--from=gfm+tex_math_dollars-raw_html", "--to=html5",
                 "--mathml", "--wrap=none"],
                input=body, text=True, encoding="utf-8", capture_output=True, check=True,
            )
            if result.stderr.strip():
                raise ValueError(f"{source.name}: {result.stderr.strip()}")
            rendered_math += result.stdout.count("<math ")
            html = article_body(html, result.stdout)
            page.write_text(html, encoding="utf-8")
        parsed = Links()
        parsed.feed(html)
        pages[BASE + "/" + relative] = parsed

    if not rendered_math:
        raise ValueError("No guide equations were rendered")
    for path, page in pages.items():
        for href in page.links:
            target = urlsplit(href)
            if target.path.startswith(PREFIX):
                if target.path not in pages:
                    raise ValueError(f"{path}: missing guide page {href}")
                if target.fragment and unquote(target.fragment) not in pages[target.path].ids:
                    raise ValueError(f"{path}: missing guide anchor {href}")
    print(f"Validated {len(pages)} guide pages and {rendered_math} native MathML equations.")


PHYSICS = {
    "winter-break-learning-experiment/ap-physics-c-mechanics": ("mechanics", 1, (5, 10, 5, 4, 6, 6, 5)),
    "winter-break-learning-experiment/ap-physics-c-em": ("electromagnetism", 8, (6, 3, 4, 8, 4, 6)),
}
MATH = re.compile(r"\$\$[\s\S]*?\$\$|(?<!\$)\$[^\n$]+\$(?!\$)")


def site_paths(urls):
    for url in urls:
        target = urlsplit(url)
        if not target.netloc or target.netloc == SITE_URL.netloc:
            yield target.path


def check_physics_links(page, html, required, project_path):
    parsed = Links()
    parsed.feed(html)
    missing = set(required).difference(site_paths(parsed.links))
    if missing:
        raise ValueError(f"{page}: missing navigation {sorted(missing)}")
    for target in site_paths(parsed.links):
        if target.startswith(project_path) and not (
            SITE / target.removeprefix(BASE + "/") / "index.html"
        ).is_file():
            raise ValueError(f"{page}: invalid link {target}")
    return list(site_paths(parsed.images))


def render_math_article(source, page):
    _, _, body = source.read_text(encoding="utf-8").split("---\n", 2)
    result = subprocess.run(
        ["pandoc", "--from=gfm+tex_math_dollars-raw_html", "--to=html5",
         "--mathml", "--wrap=none"],
        input=body, text=True, encoding="utf-8", capture_output=True, check=True,
    )
    count_math = result.stdout.count("<math ")
    if result.stderr.strip() or not count_math or count_math != len(MATH.findall(body)):
        raise ValueError(f"{source}: Markdown math did not fully render: {result.stderr}")
    content = article_body(page.read_text(encoding="utf-8"), result.stdout)
    return content, count_math


def render_linear_algebra():
    relative = Path("portfolio/winter-break-learning-experiment/mit-18-06")
    base = f"{BASE}/{relative}/"
    equations = 0
    for unit, size in enumerate((13, 11, 8), 1):
        for number in range(1, size + 1):
            slug = f"topic-{unit}-{number}"
            source = ROOT / relative / f"{slug}.md"
            page = SITE / relative / slug / "index.html"
            content, count = render_math_article(source, page)
            images = check_physics_links(source, content, [base, f"{base}unit-{unit}/"], base)
            for image in images:
                if not (SITE / image.removeprefix(BASE + "/")).is_file():
                    raise ValueError(f"{source}: missing diagram {image}")
            if content.split("Practice questions", 1)[-1].split("<hr", 1)[0].count("<li>") != 20:
                raise ValueError(f"{source}: expected 20 practice questions")
            page.write_text(content, encoding="utf-8")
            equations += count
    print(f"Validated MIT 18.06 and {equations} native MathML equations.")


def render_experimental_physics():
    relative = Path("portfolio/winter-break-learning-experiment")
    source = ROOT / relative / "experimental-physics.md"
    page = SITE / relative / "experimental-physics" / "index.html"
    content, count_math = render_math_article(source, page)
    page.write_text(content, encoding="utf-8")
    print(f"Validated Experimental Physics and {count_math} native MathML equations.")


def render_physics():
    article_count = unit_count = equation_count = 0
    assets_used = set()
    for project, (course, start_unit, topic_counts) in PHYSICS.items():
        project_dir = SITE / "portfolio" / project
        project_path = f"{BASE}/portfolio/{project}/"
        image_path = f"{BASE}/static/images/physics-c/{course}/"
        landing = (project_dir / "index.html").read_text(encoding="utf-8")
        units = range(start_unit, start_unit + len(topic_counts))
        check_physics_links(project, landing, [f"{project_path}unit-{n}/" for n in units], project_path)
        for unit, count in zip(units, topic_counts):
            unit_slug = f"unit-{unit}"
            unit_path = f"{project_path}{unit_slug}/"
            topics = [f"topic-{unit}-{n}" for n in range(1, count + 1)]
            index = (project_dir / unit_slug / "index.html").read_text(encoding="utf-8")
            check_physics_links(unit_slug, index, [project_path] + [
                f"{project_path}{topic}/" for topic in topics
            ], project_path)
            unit_count += 1
            for topic in topics:
                source = ROOT / "portfolio" / project / f"{topic}.md"
                page = project_dir / topic / "index.html"
                content, count_math = render_math_article(source, page)
                images = check_physics_links(source, content, [project_path, unit_path], project_path)
                for src in images:
                    asset = SITE / src.removeprefix(BASE + "/")
                    if not src.startswith(image_path) or not asset.is_file():
                        raise ValueError(f"{source}: missing diagram {src}")
                    assets_used.add(asset)
                page.write_text(content, encoding="utf-8")
                article_count += 1
                equation_count += count_math
    all_assets = set((SITE / "static" / "images" / "physics-c").rglob("*.svg"))
    if not all_assets or all_assets != assets_used:
        raise ValueError("Physics C asset references do not match the published SVGs")
    print(f"Validated {unit_count} Physics C units, {article_count} topics, "
          f"{len(assets_used)} SVGs, and {equation_count} native MathML equations.")


if __name__ == "__main__":
    render_linear_algebra()
    render_tsmt()
    render_physics()
    render_experimental_physics()
    render_portfolio_index()
