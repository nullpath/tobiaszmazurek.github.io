#!/usr/bin/env python3
"""Sync the site's HTML with what is actually in images/.

Run from anywhere:  python3 _tools/sync_media.py
(the git pre-commit hook runs it automatically - see _tools/install_hook.sh)

1. Project galleries (portfolio/<slug>/index.html)
   Each gallery uses the photos images/<prefix>-<N>.jpg|png|webp, where
   <prefix> is whatever the gallery already uses (e.g. narzedzia-edytorskie)
   or the folder name for a new one.
   - a photo whose file was deleted is removed from the filmstrip,
   - a new numbered photo is appended at the end (generic alt text, edit it
     in the HTML if you want a better description),
   - the order you set by hand is kept for photos that stay,
   - the big cover shows the first photo, which is the active thumb.
   The loop clip (images/<slug>-loop.mp4 / -loop.jpg) needs nothing here -
   script.js finds it on its own.

2. Grid cards (index.html, projects.html)
   images/<slug>-hero.jpg|png|webp (or <prefix>-hero...) is the card's own
   image, shown only on the card, never in the gallery. Without one - or
   when the card's photo was deleted - the card shows the first gallery photo.
   A card with a -hero image shows that image instead of the loop clip.

3. Cache busting
   Every local reference to images/..., script.js and styles.css gets
   ?v=<hash of the file's content>. Change a file and its ?v changes, so
   browsers fetch the new version; leave it and the cache stays valid.

Prints what it changed; prints nothing and exits 0 when all is in sync.
"""
import hashlib
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
IMAGES = ROOT / 'images'
PHOTO_EXT = ('.jpg', '.jpeg', '.png', '.webp')

changes = []


def log(msg):
    changes.append(msg)


# ------------------------------------------------------------ cache busting
_hashes = {}


def content_hash(path):
    if path not in _hashes:
        _hashes[path] = hashlib.sha1(path.read_bytes()).hexdigest()[:8] if path.is_file() else None
    return _hashes[path]


# a local path to images/..., script.js or styles.css inside an attribute or
# url(); optional ../ prefixes and an optional existing ?v=... are matched too
REF = re.compile(r'''(?P<pre>["'(])(?P<up>(?:\.\./)*)(?P<path>images/[^"'?#)\s]+|script\.js|styles\.css)(?:\?v=[^"'#)\s]*)?''')


def bust(text):
    def repl(m):
        h = content_hash(ROOT / m.group('path'))
        if not h:
            return m.group(0)  # missing file - leave as is (reported elsewhere)
        return f"{m.group('pre')}{m.group('up')}{m.group('path')}?v={h}"
    return REF.sub(repl, text)


# ------------------------------------------------------------ galleries
BUTTON = re.compile(r'[ \t]*<button type="button"[^>]*>\s*<img src="(?P<src>[^"]+)"(?P<rest>[^>]*)>\s*</button>\n?')
FILMSTRIP = re.compile(r'(?P<open><div class="filmstrip">\n)(?P<body>.*?)(?P<close>[ \t]*</div>)', re.S)
COVER = re.compile(r'(<div class="project-cover">\s*<img src=")(?P<src>[^"]+)("[^>]*alt=")(?P<alt>[^"]*)(")')


def strip_ref(src):
    """'../../images/x-1.jpg?v=3' -> 'x-1.jpg'"""
    return src.split('?')[0].rsplit('/', 1)[-1]


def numbered_photos(prefix):
    found = []
    for p in IMAGES.iterdir():
        m = re.fullmatch(re.escape(prefix) + r'-(\d+)(\.\w+)', p.name)
        if m and m.group(2).lower() in PHOTO_EXT:
            found.append((int(m.group(1)), p.name))
    return [name for _, name in sorted(found)]


def project_title(text, slug):
    m = re.search(r'<h1[^>]*>(.*?)</h1>', text, re.S)
    return html.unescape(re.sub(r'<[^>]+>', '', m.group(1))).strip() if m else slug


def sync_gallery(page):
    slug = page.parent.name
    text = page.read_text(encoding='utf-8')
    fm = FILMSTRIP.search(text)
    if not fm:
        return text, None
    indent = '      '
    buttons = []  # (file name, original markup without active class)
    for b in BUTTON.finditer(fm.group('body')):
        buttons.append((strip_ref(b.group('src')), b))
    prefixes = {re.sub(r'-\d+\.\w+$', '', name) for name, _ in buttons}
    prefix = prefixes.pop() if len(prefixes) == 1 else slug

    on_disk = numbered_photos(prefix)
    kept = [(n, b) for n, b in buttons if (IMAGES / n).is_file()]
    for n, _ in buttons:
        if not (IMAGES / n).is_file():
            log(f'{page.relative_to(ROOT)}: removed {n} (file deleted)')
    have = {n for n, _ in kept}
    added = [n for n in on_disk if n not in have]
    for n in added:
        log(f'{page.relative_to(ROOT)}: added {n}')
    if not kept and not added:
        return text, None

    title = project_title(text, slug)
    lines = []
    for i, (name, b) in enumerate(kept):
        rest = b.group('rest')
        cls = ' class="active"' if i == 0 else ''
        lines.append(f'{indent}<button type="button"{cls}><img src="../../images/{name}"{rest}></button>')
    for j, name in enumerate(added):
        num = re.search(r'-(\d+)\.\w+$', name).group(1)
        cls = ' class="active"' if not lines else ''
        alt = html.escape(f'{title} - zrzut ekranu {num}', quote=True)
        lines.append(f'{indent}<button type="button"{cls}><img src="../../images/{name}" alt="{alt}"></button>')
    body = '\n'.join(lines) + '\n'
    text = text[:fm.start('body')] + body + text[fm.end('body'):]

    # the cover mirrors the first thumb
    first = re.search(r'<img src="\.\./\.\./images/([^"?]+)[^"]*" alt="([^"]*)"', body)
    cm = COVER.search(text)
    if cm and first:
        text = text[:cm.start('src')] + f'../../images/{first.group(1)}' + text[cm.end('src'):]
        cm = COVER.search(text)
        text = text[:cm.start('alt')] + first.group(2) + text[cm.end('alt'):]
    return text, ((first.group(1), first.group(2), prefix) if first else None)


# ------------------------------------------------------------ grid cards
CARD_IMG = re.compile(r'(?P<head><div class="card-media"><img src=")(?P<src>[^"]+)(?P<mid>"[^>]*alt=")(?P<alt>[^"]*)(?P<tail>")')


def card_hero(slug, prefix):
    for base in dict.fromkeys((slug, prefix)):
        for ext in PHOTO_EXT:
            if (IMAGES / f'{base}-hero{ext}').is_file():
                return f'{base}-hero{ext}'
    return None


def sync_cards(page, firsts):
    text = page.read_text(encoding='utf-8')

    def repl(m):
        name = strip_ref(m.group('src'))
        # the card's project: the card's own wrapping <a href="portfolio/<slug>/">
        # right before the photo, otherwise the first project link inside this
        # card (cards with a Steam button) - never past the next card's photo
        wrap = re.search(r'href="(?:\./)?portfolio/([^/"]+)/"[^>]*>\s*$', text[:m.start()])
        nxt = text.find('class="card-media"', m.end())
        inside = text[m.end():nxt if nxt >= 0 else len(text)]
        own = re.search(r'href="(?:\./)?portfolio/([^/"]+)/"', inside)
        slug = wrap.group(1) if wrap else (own.group(1) if own else None)
        if slug not in firsts:
            return m.group(0)
        first, first_alt, prefix = firsts[slug]
        # a dedicated card image wins: images/<folder>-hero.jpg or <prefix>-hero.jpg
        hero = card_hero(slug, prefix)
        if hero:
            if name == hero:
                return m.group(0)
            new, alt = hero, m.group('alt')
        elif (IMAGES / name).is_file() and not re.search(r'-hero\.\w+$', name):
            return m.group(0)
        else:
            new, alt = first, first_alt  # photo deleted, or the -hero image removed
        log(f'{page.relative_to(ROOT)}: card {slug} {name} -> {new}')
        return f"{m.group('head')}images/{new}{m.group('mid')}{alt}{m.group('tail')}"
    return CARD_IMG.sub(repl, text)


# ------------------------------------------------------------ main
def main():
    firsts = {}
    pages = {}
    for page in sorted((ROOT / 'portfolio').glob('*/index.html')):
        text, first = sync_gallery(page)
        pages[page] = text
        if first:
            firsts[page.parent.name] = first
    for name in ('index.html', 'projects.html'):
        pages[ROOT / name] = sync_cards(ROOT / name, firsts)
    for page in ROOT.glob('*.html'):
        pages.setdefault(page, page.read_text(encoding='utf-8'))

    written = []
    for page, text in pages.items():
        text = bust(text)
        if text != page.read_text(encoding='utf-8'):
            page.write_text(text, encoding='utf-8')
            written.append(page.relative_to(ROOT))

    # references to files that don't exist
    for page in pages:
        for m in REF.finditer(page.read_text(encoding='utf-8')):
            if not (ROOT / m.group('path')).is_file():
                log(f'WARNING {page.relative_to(ROOT)}: missing file {m.group("path")}')

    for c in changes:
        print(c)
    if written:
        print('updated: ' + ', '.join(map(str, written)))
    return 0


if __name__ == '__main__':
    sys.exit(main())
