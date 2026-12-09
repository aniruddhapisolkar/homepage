#!/usr/bin/env python3
"""Customize generated Leafpress pages and load page-specific styles.

The root homepage gets its own stylesheet, and the Cookbook gallery gets a
dark gallery stylesheet plus body classes. The generated footer is removed.
The RSS feeds remain available.
Keeping the original navigation class retains Leafpress's desktop and mobile
styling.

GitHub mark: Primer Octicons (MIT), see static/licenses/octicons-LICENSE.txt.
X and Chess.com marks: Simple Icons (CC0).
"""
import re
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "_site"
MARKUP = '''<a href="https://github.com/aniruddhapisolkar" class="lp-rss-link lp-github-link" aria-label="GitHub profile" title="GitHub profile" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656"/></svg>
              <span class="lp-nav-tool-label">GitHub</span>
            </a><a href="https://x.com/SmoothieBowl117" class="lp-rss-link lp-x-link" aria-label="X profile" title="X profile" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/></svg>
              <span class="lp-nav-tool-label">X</span>
            </a><a href="https://www.chess.com/member/smoothiebowl117" class="lp-rss-link lp-chess-link" aria-label="Chess.com profile" title="Chess.com profile" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12 0a3.85 3.85 0 0 0-3.875 3.846A3.84 3.84 0 0 0 9.73 6.969l-2.79 1.85c0 .622.144 1.114.434 1.649H9.83c-.014.245-.014.549-.014.925 0 .025.003.048.006.071-.064 1.353-.507 3.472-3.62 5.842-.816.625-1.423 1.495-1.806 2.533a.33.33 0 0 0-.045.084 8.124 8.124 0 0 0-.39 2.516c0 .1.216 1.561 8.038 1.561s8.038-1.46 8.038-1.561c0-2.227-.824-4.048-2.24-5.133-4.034-3.08-3.586-5.74-3.644-6.838h2.458c.29-.535.434-1.027.434-1.649l-2.79-1.836a3.86 3.86 0 0 0 1.604-3.123A3.873 3.873 0 0 0 13.445.275c-.004-.002-.01.004-.015.004A3.76 3.76 0 0 0 12 0Z"/></svg>
              <span class="lp-nav-tool-label">Chess.com</span>
            </a><a href="https://www.linkedin.com/in/aniruddha-pisolkar-0aa3b0455/" class="lp-rss-link lp-linkedin-link" aria-label="LinkedIn profile" title="LinkedIn profile" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              <span class="lp-nav-tool-label">LinkedIn</span>
            </a>'''
RSS_LINK = re.compile(r'<a\b(?=[^>]*\bclass="lp-rss-link")[^>]*>.*?</a>', re.DOTALL)
THEME_TOGGLE = re.compile(r'<button\b(?=[^>]*\bclass="lp-theme-toggle")[^>]*>.*?</button>', re.DOTALL)
FOOTER = re.compile(r'\s*<footer\b[^>]*\bclass="lp-footer"[^>]*>.*?</footer>', re.DOTALL)
DATE_METADATA = re.compile(
    r'<span class="lp-date-info">.*?</span>|<time class="lp-index-date"[^>]*>.*?</time>',
    re.DOTALL,
)
HOME_STYLESHEET = "static/homepage.css"
HOME_SCRIPT = "static/homepage.js"
COOKBOOK_STYLESHEET = "static/cookbook.css"


def versioned_home_asset(asset):
    path = ROOT / asset
    if not path.is_file():
        raise RuntimeError(f"Missing homepage asset: {asset}.")
    version = sha256(path.read_bytes()).hexdigest()[:12]
    return f"{asset}?v={version}"


def customize():
    replaced = 0
    dates_removed = 0
    for page in ROOT.rglob("*.html"):
        html = page.read_text(encoding="utf-8")
        updated, count = RSS_LINK.subn(lambda _: MARKUP, html)
        if not count and page == ROOT / "index.html":
            raise RuntimeError("Expected Leafpress RSS navigation link not found on homepage.")
        updated, date_count = DATE_METADATA.subn("", updated)
        updated = THEME_TOGGLE.sub("", updated)
        updated = FOOTER.sub("", updated)
        relative = page.relative_to(ROOT)
        if page == ROOT / "index.html":
            updated = re.sub(r'<span class="lp-reading-time">.*?</span>', "", updated, flags=re.DOTALL)
            if "</head>" not in updated:
                raise RuntimeError("Expected a head element in the homepage.")
            stylesheet = versioned_home_asset(HOME_STYLESHEET)
            script = versioned_home_asset(HOME_SCRIPT)
            updated = updated.replace(
                "</head>",
                f'  <link rel="stylesheet" href="{stylesheet}">\n'
                f'  <script src="{script}" defer></script>\n'
                '</head>',
                1,
            )

        if relative.parts and relative.parts[0] == "cookbook":
            page_kind = "cookbook-index" if len(relative.parts) == 2 else "cookbook-article"
            updated, body_count = re.subn(
                r'<body class="lp-body">',
                f'<body class="lp-body cookbook-page {page_kind}">',
                updated,
                count=1,
            )
            if not body_count:
                raise RuntimeError(f"Expected a body element in {page}.")
            if not (ROOT / COOKBOOK_STYLESHEET).is_file():
                raise RuntimeError("Missing cookbook stylesheet.")
            updated = re.sub(r'<span class="lp-reading-time">.*?</span>', "", updated, flags=re.DOTALL)
            if "</head>" not in updated:
                raise RuntimeError(f"Expected a head element in {page}.")
            prefix = "../" * (len(relative.parts) - 1)
            updated = updated.replace(
                "</head>",
                f'  <link rel="stylesheet" href="{prefix}{COOKBOOK_STYLESHEET}">\n</head>',
                1,
            )
        if updated != html:
            page.write_text(updated, encoding="utf-8")
        replaced += count
        dates_removed += date_count
    if not replaced:
        raise RuntimeError("No navigation links were customized.")
    print(f"GitHub navigation link added to {replaced} pages.")
    print(f"Removed {dates_removed} automatic date labels.")


if __name__ == "__main__":
    customize()

