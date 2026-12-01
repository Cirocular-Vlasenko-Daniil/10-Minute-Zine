"""Build crawlable edition pages from the catalog and the published .zine originals."""
import json
import re
from html import escape
from string import Template


def inline(text):
    text = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text)
    text = escape(text)
    for marker, tag in [('**', 'strong'), ('__', 'strong'), ('*', 'em')]:
        mark = re.escape(marker)
        text = re.sub(mark + r'(\S(?:.*?\S)?)' + mark, rf'<{tag}>\1</{tag}>', text)
    return text


def block_html(block):
    kind = block['type']
    if kind == 'table':
        rows = []
        for r, row in enumerate(block.get('cells', [])):
            cells = []
            for c, value in enumerate(row):
                tag = 'th' if (r == 0 and block.get('header')) or (c == 0 and block.get('rowheader')) else 'td'
                cells.append(f'<{tag}>{escape(str(value))}</{tag}>')
            rows.append('<tr>' + ''.join(cells) + '</tr>')
        return '<div class="edition-table"><table>' + ''.join(rows) + '</table></div>'
    if kind in ('heading', 'vheading'):
        return '<h3>' + inline(block['text']) + '</h3>' if block.get('text') else ''
    keys = {'quote': ['text', 'by'], 'imagecap': ['caption'], 'qr': ['caption']}.get(kind, [])
    if kind in ('text', 'vtext'):
        keys = ['text', 'text2', 'text3'][:int(block.get('cols', 1))]
    return ''.join('<p>' + inline(part) + '</p>' for key in keys
                   for part in (block.get(key) or '').split('\n\n') if part.strip())


def transcript(doc, english):
    sections = []
    for si, side in enumerate(doc['sides']):
        poster = side['type'] == 'poster'
        if not poster and side['type'] not in ('zine', 'booklet'):
            continue
        for n, page in enumerate([side['poster']] if poster else side['pages'], 1):
            blocks = sorted(page['blocks'], key=lambda b: (b.get('y', 0), b.get('x', 0)))
            body = ''.join(block_html(b) for b in blocks)
            if not body:
                continue
            label = 'Poster' if english else 'Постер'
            if not poster:
                label = ('Page ' if english else 'Страница ') + str(n)
                if si:
                    label = ('Reverse · ' if english else 'Оборот · ') + label
            sections.append(f'<section><h2>{label}</h2>{body}</section>')
    return '\n'.join(sections)


def read_catalog(root):
    source = (root / 'js/editions.js').read_text()
    catalog, _ = json.JSONDecoder().raw_decode(source.split('export const editions = ', 1)[1])
    return catalog


def cover_stack(catalog):
    slugs = [escape(item['id']) for item in catalog]
    images = ''.join(f'<img src="/library/{slug}/1.webp" width="680" height="962" alt="" loading="lazy">' for slug in slugs[:3])
    return f'<div class="library-pages" data-covers="{" ".join(slugs)}" aria-hidden="true">{images}</div>'


def build_editions(root, site, version):
    catalog = read_catalog(root)
    template = Template((root / 'site-src/edition.html').read_text())
    links, paths = [], ['/library.html']
    for item in catalog:
        slug = item['id']
        if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug):
            raise ValueError(f'Invalid edition id: {slug}')
        lang = item.get('lang', 'ru')
        english = lang == 'en'
        title = escape(item['title'][int(english)])
        description = item.get('desc', '')
        if isinstance(description, list):
            description = description[int(english)]
        path = f'/library/{slug}/'
        original = root / item.get('file', f'library/{slug}.zine')
        doc = json.loads(original.read_text())['doc']
        author = escape(item.get('author', ''))
        if item.get('authorUrl'):
            url = item['authorUrl']
            if not re.match(r'^https?://[^/\s]+', url) or not author:
                raise ValueError(f'Invalid author link for {slug}')
            author = f'<a href="{escape(url)}" rel="author">{author}</a>'
        created = escape(item.get('created', ''))
        credit = ' · '.join(v for v in (author, created) if v)
        page = template.substitute(
            title=title, lang=escape(lang), home='/' if english else '/ru/',
            canonical=site + path, version=version, id=slug, description=escape(description),
            search_title=escape(item["searchTitle"]) if item.get("searchTitle") else title,
            summary=escape(item.get("searchDescription") or description.split("\n\n")[0]), share="Share" if english else "Поделиться",
            library='Library' if english else 'Витрина зинов',
            read='Read' if english else 'Читать', edit='Open in editor' if english else 'Открыть в редакторе',
            text_label='Zine text' if english else 'Текст зина',
            credit=f'<p class="credit">{credit}</p>' if credit else '', transcript=transcript(doc, english))
        directory = root / path.strip('/')
        directory.mkdir(exist_ok=True)
        (directory / 'index.html').write_text(page)
        card_title = escape(item['title'][0])
        card_desc = item.get('desc', '')
        if isinstance(card_desc, list):
            card_desc = card_desc[0]
        excerpt = escape(card_desc.split('\n\n')[0])
        links.append(f'<article><a class="stage {escape(item["mat"])}" href="{path}" aria-label="{card_title}">'
                     f'<img src="{path}1.webp" alt=""></a><h3><a href="{path}">{card_title}</a></h3>'
                     + (f'<div class="credit">{credit}</div>' if credit else '') + f'<p>{excerpt}</p></article>')
        paths.append(path)
    library = root / 'library.html'
    html = library.read_text()
    start, end = '<!-- edition-links -->', '<!-- /edition-links -->'
    before, rest = html.split(start)
    _, after = rest.split(end)
    library.write_text(before + start + '\n'.join(links) + end + after)
    return paths
