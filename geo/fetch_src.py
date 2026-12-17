#!/usr/bin/env python3
"""LOGIBRIDGE GEO queue builder (runs in GitHub Actions, no login needed).
Finds the next articles that have no GEO block yet and saves their plain text
to geo/queue.json so the daily writer can add summaries/FAQ without a browser."""
import html, json, os, re, sys, urllib.request

BASE = "https://www.logibridge.kr"
UA = {"User-Agent": "LogibridgeGeoQueue/1.0 (+https://www.logibridge.kr)"}
ORDER = ["thedepths", "market", "shipper", "analysis", "interview", "talk", "pick", "today", "daily"]
WANT = int(os.environ.get("GEO_QUEUE", "40"))


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def lines(p):
    return set(x.strip() for x in open(p, encoding="utf-8")) - {""} if os.path.exists(p) else set()


def text_of(h):
    h = re.sub(r"(?is)<(script|style)[^>]*>.*?</\1>", " ", h)
    h = re.sub(r"(?i)<br\s*/?>|</p>|</h\d>|</li>|</div>", "\n", h)
    t = html.unescape(re.sub(r"<[^>]+>", " ", h))
    t = re.sub(r"[ \t\u00a0\ufeff]+", " ", t)
    return re.sub(r"\n\s*\n+", "\n", t).strip()


def main():
    done, skip = lines("geo/done.txt"), lines("geo/skip.txt")
    if os.path.isdir("geo/live"):
        done |= {f[:-5] for f in os.listdir("geo/live") if f.endswith(".json")}
    sm = get(BASE + "/sitemap.xml")
    slugs = sorted(set(re.findall(r"<loc>[^<]*/product/([^<\s]+)</loc>", sm)))
    def key(s):
        m = re.match(r"([a-z]+)(\d+)", s)
        if not m or m.group(1) not in ORDER:
            return None
        return (ORDER.index(m.group(1)), -int(m.group(2)))
    cands = sorted([s for s in slugs if key(s) and s not in done and s not in skip], key=key)
    q, newdone, newskip = [], [], []
    for s in cands:
        if len(q) >= WANT:
            break
        try:
            page = get(BASE + "/product/" + s)
            m = re.search(r"lightbox\"\)\.open\((\d+)", page)
            if not m:
                continue
            pid = int(m.group(1))
            j = json.loads(get(BASE + "/apis/mall/getShopProductByMemberNoAndProductNo?memberNo=92231&productNo=%d" % pid))
            sp = j.get("shopProduct") or {}
            desc = sp.get("productDescription") or ""
            if "LBGEO v1 START" in desc:
                newdone.append(s); continue
            t = text_of(desc)
            if len(t) < 300:
                newskip.append(s); continue
            q.append({"slug": s, "id": pid, "title": sp.get("productName", ""), "text": t[:7000]})
        except Exception as e:
            print("fail", s, e)
    json.dump({"v": 1, "n": len(q), "items": q}, open("geo/queue.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
    if newdone:
        open("geo/done.txt", "a", encoding="utf-8").write("\n".join(newdone) + "\n")
    if newskip:
        open("geo/skip.txt", "a", encoding="utf-8").write("\n".join(newskip) + "\n")
    print("queue", len(q), "remaining candidates", len(cands), "newdone", len(newdone), "newskip", len(newskip))


if __name__ == "__main__":
    main()
