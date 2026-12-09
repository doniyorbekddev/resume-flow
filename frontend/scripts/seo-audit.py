"""Crawl a running site via its sitemap and validate on-page SEO.

Usage (against a production build):
  NEXT_PUBLIC_SITE_URL=https://your-domain npx next build && NEXT_PUBLIC_SITE_URL=https://your-domain npx next start -p 3100
  python3 scripts/seo-audit.py http://localhost:3100 https://your-domain
"""
import json
import re
import sys
import urllib.request
import urllib.error
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from collections import Counter, defaultdict

LOCAL, PUBLIC = sys.argv[1].rstrip('/'), sys.argv[2].rstrip('/')


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


opener = urllib.request.build_opener(NoRedirect)


def fetch(url):
    try:
        with opener.open(url) as r:
            return r.status, r.read().decode('utf-8', 'replace'), dict(r.headers)
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode('utf-8', 'replace'), dict(e.headers)


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = None
        self._in_title = False
        self._in_ld = False
        self.meta = {}
        self.links = []
        self.alternates = {}
        self.canonical = None
        self.h1 = 0
        self.mains = 0
        self.ld = []
        self.anchors = []
        self.imgs_no_alt = 0
        self.html_lang = None
        self._ld_buf = ''

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html':
            self.html_lang = a.get('lang')
        if tag == 'title':
            self._in_title = True
            self.title = ''
        if tag == 'meta':
            key = a.get('name') or a.get('property')
            if key:
                self.meta.setdefault(key, a.get('content'))
        if tag == 'link' and a.get('rel') == 'canonical':
            self.canonical = a.get('href')
        if tag == 'link' and a.get('rel') == 'alternate' and a.get('hreflang'):
            self.alternates[a['hreflang']] = a.get('href')
        if tag == 'h1':
            self.h1 += 1
        if tag == 'main':
            self.mains += 1
        if tag == 'a' and a.get('href'):
            self.anchors.append(a['href'])
        if tag == 'img' and 'alt' not in a:
            self.imgs_no_alt += 1
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self._in_ld = True
            self._ld_buf = ''

    def handle_endtag(self, tag):
        if tag == 'title':
            self._in_title = False
        if tag == 'script' and self._in_ld:
            self._in_ld = False
            self.ld.append(self._ld_buf)

    def handle_data(self, data):
        if self._in_title:
            self.title += data
        if self._in_ld:
            self._ld_buf += data


status, body, _ = fetch(LOCAL + '/sitemap.xml')
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9', 'x': 'http://www.w3.org/1999/xhtml'}
root = ET.fromstring(body)
urls = [u.find('s:loc', ns).text for u in root.findall('s:url', ns)]
sitemap_alts = {
    u.find('s:loc', ns).text: {l.get('hreflang'): l.get('href') for l in u.findall('x:link', ns)}
    for u in root.findall('s:url', ns)
}
print(f'sitemap: {len(urls)} URLs')

problems = []
titles, descs = Counter(), Counter()
pages = {}
all_links = set()
for url in urls:
    local = url.replace(PUBLIC, LOCAL)
    st, html, headers = fetch(local)
    p = Page()
    p.feed(html)
    pages[url] = p
    path = url.replace(PUBLIC, '')
    if st != 200:
        problems.append(f'{path}: status {st}')
    titles[p.title] += 1
    descs[p.meta.get('description')] += 1
    if p.canonical != url:
        problems.append(f'{path}: canonical {p.canonical!r} != {url}')
    robots = (p.meta.get('robots') or '') + ' ' + headers.get('X-Robots-Tag', '')
    if 'noindex' in robots:
        problems.append(f'{path}: noindex on public page')
    if p.h1 != 1:
        problems.append(f'{path}: {p.h1} <h1> elements')
    if p.mains != 1:
        problems.append(f'{path}: {p.mains} <main> elements')
    expected_lang = path.split('/')[1]
    if p.html_lang != expected_lang:
        problems.append(f'{path}: html lang={p.html_lang}')
    if 'x-default' not in p.alternates:
        problems.append(f'{path}: missing x-default')
    if p.alternates != sitemap_alts[url]:
        problems.append(f'{path}: page hreflang != sitemap hreflang')
    for lang, alt in p.alternates.items():
        if lang == 'x-default':
            continue
        if alt not in urls:
            problems.append(f'{path}: hreflang {lang} -> {alt} not in sitemap')
    for k in ('og:title', 'og:description', 'og:url', 'og:image', 'twitter:card', 'twitter:image'):
        if not p.meta.get(k):
            problems.append(f'{path}: missing {k}')
    if p.meta.get('og:url') and p.meta['og:url'] != url:
        problems.append(f'{path}: og:url mismatch')
    title_len = len(p.title or '')
    desc_len = len(p.meta.get('description') or '')
    if not (25 <= title_len <= 70):
        problems.append(f'{path}: title length {title_len}: {p.title}')
    if not (70 <= desc_len <= 170):
        problems.append(f'{path}: description length {desc_len}')
    if p.imgs_no_alt:
        problems.append(f'{path}: {p.imgs_no_alt} <img> without alt')
    for raw in p.ld:
        try:
            data = json.loads(raw)
        except json.JSONDecodeError as e:
            problems.append(f'{path}: invalid JSON-LD {e}')
            continue
        for item in data if isinstance(data, list) else [data]:
            if item.get('@context') != 'https://schema.org' or '@type' not in item:
                problems.append(f'{path}: JSON-LD missing @context/@type')
    for href in p.anchors:
        if href.startswith('/') and not href.startswith('//'):
            all_links.add(href.split('#')[0] or '/')

# Reciprocity: every alternate must point back.
for url, p in pages.items():
    for lang, alt in p.alternates.items():
        if lang != 'x-default' and alt in pages and pages[alt].alternates.get(lang) != alt:
            problems.append(f'{url}: alternate {alt} not reciprocal')

for t, n in titles.items():
    if n > 1:
        problems.append(f'duplicate title x{n}: {t}')
for d, n in descs.items():
    if n > 1:
        problems.append(f'duplicate description x{n}: {d}')

# Internal link check (follow one redirect hop for unprefixed links).
broken = []
for href in sorted(all_links):
    st, _, h = fetch(LOCAL + href)
    if st in (301, 302, 307, 308):
        loc = h.get('Location', '').replace(LOCAL, '')
        st, _, _ = fetch(LOCAL + loc)
    if st != 200:
        broken.append(f'{href} -> {st}')

# Orphans: sitemap URLs that no page links to.
linked = {LOCAL.replace(LOCAL, PUBLIC) + l for l in all_links}
orphans = [u for u in urls if u not in linked]

print(f'internal links checked: {len(all_links)}; broken: {len(broken)}')
for b in broken:
    print('  BROKEN', b)
print(f'orphan pages: {len(orphans)}')
for o in orphans:
    print('  ORPHAN', o)
print(f'problems: {len(problems)}')
for pr in problems:
    print('  -', pr)
print('\nSample titles:')
for url in urls[:4]:
    print(f'  {url.replace(PUBLIC, "")}: {pages[url].title}')
