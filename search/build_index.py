#!/usr/bin/env python3
"""Build LOGIBRIDGE site search index from sitemap.xml (runs in GitHub Actions).

2027-01-01: updated for Sixshop Pro (logibridge.kr)
- sitemap.xml is now a sitemap index (pages/products/categories/boards)
- URLs: /products/<slug>, /posts/<slug>  (was /product/<id>, /blogPost/<id>)
- post pages carry the real title in og:title; <title> can be generic
"""
import html, json, re, sys, concurrent.futures as cf, urllib.request, urllib.parse

BASE = "https://logibridge.kr"
UA = {"User-Agent": "LogibridgeSearchIndexer/1.1 (+https://logibridge.kr)"}
DEFAULT_OG = "og-logibridge_"  # site-wide fallback image -> treat as no image
MIN_ROWS = 1000


def get(url, limit=None):
    url = urllib.parse.quote(url, safe=":/?&=%#")  # Korean slugs in sitemap
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        if limit is None:
            return r.read().decode("utf-8", "replace")
        buf = b""
        while len(buf) < limit:
            chunk = r.read(16384)
            if not chunk:
                break
            buf += chunk
            if b"</head>" in buf.lower():
                break
        return buf.decode("utf-8", "replace")


def meta(s, pat):
    m = re.search(pat, s, re.I | re.S)
    return html.unescape(m.group(1)).strip() if m else ""


def og(s, prop):
    v = meta(s, r'<meta[^>]+property=["\']og:%s["\'][^>]+content=["\']([^"\']*)' % prop)
    if not v:
        v = meta(s, r'<meta[^>]+content=["\']([^"\']*)["\'][^>]+property=["\']og:%s["\']' % prop)
    return v


SUFFIX = re.compile(r"\s*[|\-–—]\s*(로지브릿지|LOGIBRIDGE|로지브릿지\(LOGIBRIDGE\)|물류·공급망 전문 미디어·지식 플랫폼).*$", re.I)
GENERIC = ("로지브릿지(LOGIBRIDGE)", "로지브릿지", "LOGIBRIDGE")


def typ(path):
    kind, slug = path.split("/")[1], path.split("/")[2]
    if kind == "posts":
        return "n"
    if slug.startswith("daily"):
        return "l"
    if slug.startswith("service"):
        return "c"
    if slug.endswith("-expert"):
        return "e"
    if slug.endswith("-course"):
        return "k"
    if slug.endswith("-en") or slug.startswith("en"):
        return "g"
    return "a"


def one(path):
    for _ in range(3):
        try:
            s = get(BASE + path, 600000)
            t = og(s, "title") or meta(s, r"<title>([^<]*)</title>")
            t = SUFFIX.sub("", t).strip()
            if not t or t in GENERIC:
                return None
            d = og(s, "description") or meta(s, r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)')
            d = re.sub(r"\s+", " ", d).rstrip(".").strip()[:90]
            i = og(s, "image")
            if DEFAULT_OG in i:
                i = ""
            short = ("b/" if path.startswith("/posts/") else "p/") + path.split("/", 2)[2]
            return [short, t, d, typ(path), i]
        except Exception:
            continue
    return None


def locs(url):
    return [re.sub(r"https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", get(url))]


def main():
    top = get(BASE + "/sitemap.xml")
    paths = []
    if "<sitemapindex" in top:
        for sm in re.findall(r"<loc>([^<]+)</loc>", top):
            if re.search(r"(products|boards)_sitemap", sm):
                paths += locs(sm)
    else:
        paths = [re.sub(r"https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", top)]
    paths = [urllib.parse.unquote(html.unescape(p)) for p in paths]
    paths = sorted({p for p in paths if re.match(r"^/(products|posts)/[^/]+$", p)})
    print("sitemap paths", len(paths))
    with cf.ThreadPoolExecutor(12) as ex:
        rows = [r for r in ex.map(one, paths) if r]
    if len(rows) < MIN_ROWS:
        print("too few rows", len(rows), "of", len(paths)); sys.exit(1)
    out = {"v": 2, "n": len(rows), "rows": rows}
    with open("search/index.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("indexed", len(rows), "of", len(paths))


if __name__ == "__main__":
    main()
