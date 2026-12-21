from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.refs = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        attr = 'href' if tag in ('a','link') else 'src' if tag in ('script','img') else None
        if attr and a.get(attr):
            self.refs.append(a[attr])

def verify(path):
    doc = Page()
    doc.feed(path.read_text(encoding='utf-8-sig'))
    for ref in doc.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc:
            continue
        if url.path:
            target = path.parent
            for piece in Path(url.path).parts:
                if piece == '..':
                    target = target.parent
                    assert target.is_relative_to(root), (path, ref)
                    continue
                assert piece in {p.name for p in target.iterdir()}, (path, ref, piece)
                target /= piece
        elif url.fragment:
            assert url.fragment in doc.ids, (path, ref)
    return doc

root = Path(__file__).resolve().parent
pages = ['index.html','segunda.html','tercera.html','robotANDgeometry/index.html','robotANDgeometry/robot.html','maze/index.html']
for name in pages:
    verify(root/name)
print(f'Checked local links and assets in {len(pages)} demo pages.')
