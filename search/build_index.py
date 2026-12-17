#!/usr/bin/env python3
"""Build LOGIBRIDGE site search index from sitemap.xml (runs in GitHub Actions)."""
import html, json, re, sys, concurrent.futures as cf, urllib.request

BASE = "https://www.logibridge.kr"
UA = {"User-Agent": "LogibridgeSearchIndexer/1.0 (+https://www.logibridge.kr)"}
IMG = "https://contents.sixshop.com/uploadedFiles/92231/"


def get(url, limit=None):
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


def typ(path):
    slug = path.split("/")[2]
    if path.startswith("/blogPost"):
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
            s = get(BASE + path, 400000)
            t = meta(s, r"<title>([^<]*)</title>")
            t = re.sub(r"\s*\|\s*(로지브릿지|물류·공급망 전문 미디어·지식 플랫폼).*$", "", t).strip()
            d = meta(s, r'<meta[^>]+(?:name|property)=["\'](?:og:)?description["\'][^>]+content=["\']([^"\']*)')
            d = re.sub(r"\s+", " ", d).rstrip(".").strip()[:90]
            i = meta(s, r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']*)').replace(IMG, "")
            if not t:
                return None
            short = path.replace("/product/", "p/").replace("/blogPost/", "b/")
            return [short, t, d, typ(path), i]
        except Exception:
            continue
    return None


def main():
    sm = get(BASE + "/sitemap.xml")
    paths = [re.sub(r"https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", sm)]
    paths = [p for p in paths if re.match(r"^/(product|blogPost)/", p)]
    with cf.ThreadPoolExecutor(12) as ex:
        rows = [r for r in ex.map(one, paths) if r]
    if len(rows) < 1000:
        print("too few rows", len(rows)); sys.exit(1)
    out = {"v": 1, "n": len(rows), "rows": rows}
    with open("search/index.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
    print("indexed", len(rows), "of", len(paths))


if __name__ == "__main__":
    main()
