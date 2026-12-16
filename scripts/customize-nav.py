#!/usr/bin/env python3
"""Customize generated Leafpress pages and load page-specific styles.

The root homepage gets its own stylesheet, and the Cookbook gallery gets a
dark gallery stylesheet plus body classes. The generated footer is removed.
The RSS feeds remain available.
Keeping the original navigation class retains Leafpress's desktop and mobile
styling.

GitHub mark: Primer Octicons (MIT), see static/licenses/octicons-LICENSE.txt.
X, Chess.com, and Hugging Face marks: Simple Icons (CC0).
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
            </a><a href="https://huggingface.co/aniruddhapisolkar" class="lp-rss-link lp-huggingface-link" aria-label="Hugging Face profile" title="Hugging Face profile" target="_blank" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32q-.011.001-.02.006l-.044.026-.01.008-.03.024q-.018.017-.035.036l-.032.04a2 2 0 0 0-.058.09l-.014.025q-.049.088-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18q-.035.029-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022q-.094.03-.216.087-.06.028-.125.063l-.13.074q-.067.04-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212q-.013.036-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624"/></svg>
              <span class="lp-nav-tool-label">Hugging Face</span>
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

