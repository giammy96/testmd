#!/usr/bin/env python3
"""Passive public-surface audit for TonyTubo.tv. No login or private access."""
import json, re, socket, ssl, time
from collections import Counter
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse, urldefrag
import requests

BASE = "https://tonytubo.tv/"
HOST = urlparse(BASE).hostname
OUT = Path("reports")
MAX_PAGES, MAX_ASSETS, TIMEOUT = 35, 18, 20
S = requests.Session()
S.headers.update({"User-Agent": "TonyTuboPublicAudit/1.0 (+https://github.com/giammy96/testmd)"})

def clean(u):
    u, _ = urldefrag(u)
    p = urlparse(u)
    return u.rstrip("/") + ("/" if p.path in ("", "/") else "")

def same_site(u):
    p = urlparse(u)
    return p.scheme in ("http", "https") and p.hostname and p.hostname.lower().endswith("tonytubo.tv")

def host(u):
    return urlparse(u).hostname

class Parser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links, self.scripts, self.styles, self.iframes, self.media, self.meta, self.text = [], [], [], [], [], [], []
        self.title, self.in_title = "", False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"): self.links.append(a["href"])
        if tag == "script" and a.get("src"): self.scripts.append(a["src"])
        if tag == "link" and a.get("href") and ("stylesheet" in str(a.get("rel", "")).lower() or a.get("type") == "text/css"): self.styles.append(a["href"])
        if tag == "iframe" and a.get("src"): self.iframes.append(a["src"])
        if tag in ("video", "source") and (a.get("src") or a.get("data-src")):
            self.media.append({"tag": tag, "src": a.get("src") or a.get("data-src"), "type": a.get("type"), "duration": a.get("duration")})
        if tag == "meta": self.meta.append({"name": a.get("name"), "property": a.get("property"), "content": a.get("content")})
        if tag == "title": self.in_title = True
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
    def handle_data(self, data):
        x = data.strip()
        if x and self.in_title: self.title += x
        if x and len(x) < 500: self.text.append(x)

def get(u, cap=1800000):
    try:
        r = S.get(u, timeout=TIMEOUT, allow_redirects=True, stream=True)
        chunks, n = [], 0
        for c in r.iter_content(65536):
            if not c: continue
            if n + len(c) > cap:
                chunks.append(c[:cap-n]); n = cap; break
            chunks.append(c); n += len(c)
        b = b"".join(chunks)
        return {"requested_url": u, "url": r.url, "status": r.status_code,
                "headers": {k.lower(): v for k,v in r.headers.items() if k.lower() in
                ("server","content-type","content-length","last-modified","cache-control","x-powered-by","x-generator","via","cf-ray","x-cache","location")},
                "bytes_read": len(b), "truncated": n >= cap, "body": b, "error": None}
    except Exception as e:
        return {"requested_url": u, "error": str(e)[:350], "body": b""}

def network_info():
    out = {"dns": {}, "tls": {}}
    try: out["dns"]["addresses"] = sorted({x[4][0] for x in socket.getaddrinfo(HOST, 443, type=socket.SOCK_STREAM)})
    except Exception as e: out["dns"]["error"] = str(e)
    try:
        ctx = ssl.create_default_context()
        with socket.create_connection((HOST,443), timeout=10) as sock:
            with ctx.wrap_socket(sock, server_hostname=HOST) as ss:
                cert = ss.getpeercert()
                out["tls"] = {"version": ss.version(), "issuer": dict(x[0] for x in cert.get("issuer",[])), "not_after": cert.get("notAfter")}
    except Exception as e: out["tls"]["error"] = str(e)
    return out

def main():
    now = datetime.now(timezone.utc)
    OUT.mkdir(exist_ok=True)
    queue = [BASE, urljoin(BASE,"video-ondemand/"), urljoin(BASE,"schedule-program/")]
    seen, pages, discovered, videos, errors = set(), [], set(), set(), []
    iframe_domains, asset_domains, signals = Counter(), Counter(), set()

    while queue and len(pages) < MAX_PAGES:
        u = clean(queue.pop(0))
        if u in seen or not same_site(u): continue
        seen.add(u)
        r = get(u)
        p = {k:v for k,v in r.items() if k != "body"}
        if r.get("error"):
            errors.append({"url":u,"error":r["error"]}); pages.append(p); continue
        if "html" not in r.get("headers",{}).get("content-type","").lower() and not r["body"].lstrip().startswith(b"<!"):
            pages.append(p); continue
        html = r["body"].decode("utf-8","replace")
        q = Parser(); q.feed(html)
        p.update({"title":q.title,"meta":q.meta[:50],"text_excerpt":" ".join(q.text)[:1400],
                  "iframes":[],"scripts":[],"stylesheets":[],"media":q.media[:25]})
        for raw in q.iframes:
            x=urljoin(r["url"],raw); p["iframes"].append(x)
            if host(x) and host(x)!=HOST: iframe_domains[host(x)]+=1
        for raw in q.scripts+q.styles:
            x=urljoin(r["url"],raw)
            (p["scripts"] if raw in q.scripts else p["stylesheets"]).append(x)
            if host(x): asset_domains[host(x)]+=1
        for m in q.media:
            m["url"]=urljoin(r["url"],m["src"]); videos.add(m["url"])
        low=html.lower()
        patterns = {
            "WordPress generator": r'<meta[^>]+name=["\\x27]generator["\\x27][^>]+wordpress',
            "wp-content": r"/wp-content/", "wp-includes": r"/wp-includes/",
            "WordPress REST API reference": r"wp-json", "Elementor": r"elementor",
            "WooCommerce": r"woocommerce", "Divi": r"et_builder|divi",
            "Cloudflare": r"cloudflare", "Google Tag Manager": r"googletagmanager",
            "Iubenda": r"iubenda"
        }
        for label,pat in patterns.items():
            if re.search(pat,low): signals.add(label)
        for raw in q.links:
            x=clean(urljoin(r["url"],raw))
            if same_site(x):
                discovered.add(x)
                path=urlparse(x).path.lower()
                if any(t in path for t in ("/streaming/","/video-category/","/video-ondemand","/schedule-program")) and x not in seen and x not in queue:
                    queue.append(x)
        pages.append(p); time.sleep(.25)

    probes={}
    for path in ("robots.txt","sitemap.xml","wp-sitemap.xml","wp-json/","feed/"):
        r=get(urljoin(BASE,path),300000)
        probes[path]={k:v for k,v in r.items() if k!="body"}
        if r.get("body"):
            probes[path]["sample"]=r["body"][:900].decode("utf-8","replace")
            if path=="wp-json/" and b"namespaces" in r["body"]: signals.add("WordPress REST API endpoint responds")

    assets=sorted({x for p in pages for x in p.get("scripts",[])+p.get("stylesheets",[])})[:MAX_ASSETS]
    fingerprints=[]
    for u in assets:
        r=get(u,300000); body=r.get("body",b"").decode("utf-8","replace").lower()
        pats={"jQuery":r"jquery","Video.js":r"video\\.js|videojs","Plyr":r"plyr","JW Player":r"jwplayer",
              "hls.js":r"hls\\.js","Shaka Player":r"shaka-player","Google Analytics":r"google-analytics|gtag\\(",
              "Iubenda":r"iubenda","WebVideoCore":r"webvideocore","StreamingVideoProvider":r"streamingvideoprovider"}
        hits=[k for k,v in pats.items() if re.search(v,body)]
        signals.update(hits)
        fingerprints.append({"url":u,"status":r.get("status"),"bytes_read":r.get("bytes_read"),"detected":hits,"error":r.get("error")})

    report={"generated_at":now.isoformat(),"target":BASE,
      "scope":"Public unauthenticated pages/assets only. No login, private endpoints or video downloads.",
      "network":network_info(),"pages_scanned":len(pages),"pages":pages,
      "discovered_internal_urls":sorted(discovered)[:500],"video_asset_urls":sorted(videos)[:200],
      "provider_iframe_domains":dict(iframe_domains),"asset_domains":dict(asset_domains),
      "technology_signals":sorted(signals),"public_endpoint_probes":probes,
      "asset_fingerprints":fingerprints,"errors":errors}
    (OUT/"latest.json").write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding="utf-8")
    lines=["# TonyTubo.tv — audit pubblico","",f"- Rilevazione: {now.strftime('%Y-%m-%d %H:%M UTC')}",
      f"- Pagine analizzate: {len(pages)} (limite {MAX_PAGES})",
      "- Ambito: pagine e risorse pubbliche; nessun video scaricato.","","## Segnali tecnologici"]
    lines += ["- "+x for x in sorted(signals)] or ["- Nessun segnale conclusivo"]
    lines += ["","## Domini iframe esterni"] + [f"- {d}: {n}" for d,n in iframe_domains.most_common()]
    lines += ["","## Domini script/CSS"] + [f"- {d}: {n}" for d,n in asset_domains.most_common(25)]
    lines += ["","## Pagine rilevate"]
    for p in pages: lines.append(f"- HTTP {p.get('status','errore')} — {p.get('title') or p.get('url') or p.get('requested_url')}")
    lines += ["","## Endpoint pubblici"]
    for path,p in probes.items(): lines.append(f"- {path}: HTTP {p.get('status','errore')}")
    lines += ["","## Fingerprint asset"]
    for a in fingerprints:
        if a["detected"]: lines.append(f"- {a['url']}: {', '.join(a['detected'])}")
    lines += ["","## Limiti","",
      "La scansione non può leggere fatture, piano commerciale, statistiche private, traffico mensile effettivo o spettatori simultanei.",
      "I segnali CMS/plugin sono indizi e vanno confermati con più evidenze.",""]
    (OUT/"latest.md").write_text("\\n".join(lines),encoding="utf-8")
    print(f"Audit completato: {len(pages)} pagine. Report salvati in reports/.")

if __name__=="__main__": main()
