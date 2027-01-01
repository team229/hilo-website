#!/usr/bin/env python3
"""Regenerate public/sitemap.xml from the actual route tree.

Rules:
- Include every .astro page under src/pages, except:
  * pages whose frontmatter declares `redirect:` (legacy URL stubs)
  * pages marked robots="noindex"
  * 404 and thank-you
- Include every markdown post in src/content/blog.
- lastmod = last git commit date for that source file (falls back to the file's
  frontmatter date for posts, then to today).
- Deterministic ordering: home, services, service areas, blog index, posts, misc.
"""
import os
import re
import subprocess
from datetime import date
from typing import Optional

BASE = "https://www.hiloheatingandair.com"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SKIP = {"/404", "/thank-you", "/landing"}


def git_date(path: str) -> Optional[str]:
    try:
        out = subprocess.run(
            ["git", "log", "-1", "--format=%cs", "--", path],
            capture_output=True, text=True, timeout=10,
        ).stdout.strip()
        return out or None
    except Exception:
        return None


def frontmatter(path: str) -> str:
    try:
        text = open(path, encoding="utf-8").read()
    except OSError:
        return ""
    if not text.startswith("---"):
        return ""
    end = text.find("\n---", 3)
    return text[3:end] if end != -1 else ""


def collect_pages():
    pages = []
    for root, _dirs, files in os.walk("src/pages"):
        for name in files:
            if not name.endswith(".astro"):
                continue
            full = os.path.join(root, name)
            fm = frontmatter(full)
            if "redirect:" in fm:
                continue
            if 'robots="noindex' in fm:
                continue
            route = full[len("src/pages"):]
            route = route.replace("/index.astro", "").replace(".astro", "")
            route = route.rstrip("/") or "/"
            if "[" in route:
                continue
            if route in SKIP:
                continue
            lastmod = git_date(full) or date.today().isoformat()
            pages.append((route, lastmod))
    return pages


def collect_posts():
    posts = []
    for name in sorted(os.listdir("src/content/blog")):
        if not name.endswith(".md"):
            continue
        full = os.path.join("src/content/blog", name)
        fm = frontmatter(full)
        m = re.search(r"^date:\s*(\d{4}-\d{2}-\d{2})", fm, re.M)
        fm_date = m.group(1) if m else None
        # Content changes after the frontmatter date (edits, added links) count too.
        commit_date = git_date(full)
        candidates = [d for d in (fm_date, commit_date) if d]
        lastmod = max(candidates) if candidates else date.today().isoformat()
        posts.append((f"/blogs/{name[:-3]}", lastmod))
    return posts


def priority(route: str) -> tuple:
    if route == "/":
        return (0, route)
    if route == "/services":
        return (1, route)
    if route.startswith("/services/"):
        return (2, route)
    if route == "/service-areas":
        return (3, route)
    if route.startswith("/service-areas/"):
        return (4, route)
    if route == "/blogs":
        return (5, route)
    if route.startswith("/blogs/"):
        # newest first within posts
        return (6, route)
    return (7, route)


def main():
    entries = collect_pages() + collect_posts()
    # Static HTML page kept in public/ (human-readable sitemap)
    if os.path.exists("public/sitemap.html"):
        entries.append(("/sitemap.html", git_date("public/sitemap.html") or date.today().isoformat()))

    seen = set()
    unique = []
    for route, lastmod in entries:
        if route in seen:
            continue
        seen.add(route)
        unique.append((route, lastmod))

    def group(route: str) -> int:
        if route == "/":
            return 0
        if route == "/services":
            return 1
        if route.startswith("/services/"):
            return 2
        if route == "/service-areas":
            return 3
        if route.startswith("/service-areas/"):
            return 4
        if route == "/blogs":
            return 5
        if route.startswith("/blogs/"):
            return 6
        return 7

    posts = {r: d for r, d in unique if r.startswith("/blogs/")}

    def sort_key(item):
        route, _ = item
        if route in posts:
            # newest first
            return (group(route), tuple(-int(x) for x in posts[route].split("-")), route)
        return (group(route), (0,), route)

    ordered = sorted(unique, key=sort_key)

    lines = ['<?xml version="1.0" encoding="UTF-8"?>',
             '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for route, lastmod in ordered:
        loc = BASE + route
        lines.append("  <url>")
        lines.append(f"    <loc>{loc}</loc>")
        lines.append(f"    <lastmod>{lastmod}</lastmod>")
        lines.append("  </url>")
    lines.append("</urlset>")

    with open("public/sitemap.xml", "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")

    print(f"wrote {len(ordered)} urls")
    write_llms(ordered, date.today().isoformat())


# --------------------------------------------------------------------------- llms.txt
CORE_NAMES = {
    "/": "Home",
    "/about-us": "About Us",
    "/blogs": "Blogs",
    "/contact-us": "Contact Us",
    "/service-areas": "Service Areas",
    "/services": "All HVAC Services in Orange County",
    "/sitemap.html": "HTML Sitemap",
    "/projects": "HVAC Projects Gallery",
    "/privacy-policy": "Privacy Policy",
    "/terms-of-service": "Terms of Service",
}


def source_file(route: str) -> Optional[str]:
    if route == "/":
        return "src/pages/index.astro"
    base = "src/pages" + route
    for cand in (base + ".astro", base + "/index.astro"):
        if os.path.exists(cand):
            return cand
    return None


def page_h1(route: str) -> str:
    """Current H1 / page name for a route, read from the page source (same source as the sitemap)."""
    if route in CORE_NAMES:
        return CORE_NAMES[route]
    if route.startswith("/blogs/"):
        slug = route[len("/blogs/"):].strip("/")
        md = os.path.join("src/content/blog", slug + ".md")
        if os.path.exists(md):
            fm = frontmatter(md)
            m = re.search(r'^title:\s*"?(.*?)"?\s*$', fm, re.M)
            if m:
                return m.group(1).replace('\\"', '"')
        return slug.replace("-", " ").title()
    src = source_file(route)
    if src:
        text = open(src, encoding="utf-8").read()
        m = re.search(r'heroTitle="([^"]+)"', text)
        if m:
            return m.group(1)
        m = re.search(r'<h1[^>]*>(.*?)</h1>', text, re.S)
        if m:
            return re.sub(r"<[^>]+>", "", m.group(1)).strip()
    return route.strip("/").replace("-", " ").title() or "Home"


def service_group(route: str) -> str:
    if route.startswith("/services/air-conditioning-services"):
        return "Air Conditioning"
    if route.startswith("/services/heating-services"):
        return "Heating"
    if route.startswith("/services/hvac-services"):
        return "HVAC Services"
    if route.startswith("/services/indoor-air-quality-solutions"):
        return "Indoor Air Quality"
    if route.startswith("/services/thermostat-services"):
        return "Thermostat Services"
    if route.startswith("/services/commercial-hvac-services"):
        return "Commercial HVAC"
    if route.startswith("/services/ductless-mini-split-services"):
        return "Ductless Mini-Split"
    return "Other Services"


def write_llms(ordered, today: str) -> None:
    """Build public/llms.txt from the same page list as the sitemap so it never goes stale."""
    path = "public/llms.txt"
    old = open(path, encoding="utf-8").read().split("\n") if os.path.exists(path) else []
    header = []
    for line in old:
        if line.startswith("- Last reviewed:"):
            break
        header.append(line)
    if not header:
        header = ["# HiLo Heating & Air", ""]
    header.append(f"- Last reviewed: {today}")

    routes = [r for r, _ in ordered]
    lines = list(header) + ["", "## Core pages", ""]
    for r in routes:
        if r in CORE_NAMES:
            lines.append(f"- [{CORE_NAMES[r]}]({BASE}{r})")
    service_routes = [r for r in routes if r.startswith("/services/")]
    group_order = ["Air Conditioning", "Heating", "HVAC Services", "Indoor Air Quality", "Thermostat Services", "Commercial HVAC", "Ductless Mini-Split", "Other Services"]
    for g in group_order:
        grp = [r for r in service_routes if service_group(r) == g]
        if not grp:
            continue
        lines += ["", f"## {g}", ""]
        for r in grp:
            lines.append(f"- [{page_h1(r)}]({BASE}{r})")
    area_routes = [r for r in routes if r.startswith("/service-areas/")]
    lines += ["", "## Service Areas", ""]
    for r in area_routes:
        lines.append(f"- [{page_h1(r)}]({BASE}{r})")
    blog_routes = sorted(r for r in routes if r.startswith("/blogs/"))
    lines += ["", "## Blog", ""]
    for r in blog_routes:
        lines.append(f"- [{page_h1(r)}]({BASE}{r})")
    other = [r for r in routes if r not in CORE_NAMES and not r.startswith("/services/") and not r.startswith("/service-areas/") and not r.startswith("/blogs/") and r != "/sitemap.html"]
    if other:
        lines += ["", "## Other pages", ""]
        for r in other:
            lines.append(f"- [{page_h1(r)}]({BASE}{r})")
    lines += ["", "## Sitemaps", "", f"- [XML sitemap]({BASE}/sitemap.xml)", f"- [HTML sitemap]({BASE}/sitemap.html)", ""]
    with open(path, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    print(f"wrote llms.txt ({len(blog_routes)} blog posts, {len(routes)} sitemap routes)")


if __name__ == "__main__":
    main()
