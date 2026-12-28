"""Build the welcome page, learning page, and game into one offline HTML file."""
from base64 import b64encode
from hashlib import sha256
from html import escape
from pathlib import Path
from sys import argv
import re

root = Path(__file__).resolve().parents[1]
target = Path(argv[1]) if len(argv) > 1 else root.parent / '听页-双击体验.html'


def encode(data):
    return b64encode(data).decode('ascii')


def inline_script(source):
    safe = re.sub(r'</script', lambda _: r'<\/script', source, flags=re.I)
    return '<script>\n' + safe + '\n</script>'


def asset(path, mime):
    return 'data:' + mime + ';base64,' + encode((root/path).read_bytes())


def page(path):
    def ref(url):
        return (path.parent / url.split('?')[0]).resolve()

    def style(m):
        file = ref(m[1])
        css = file.read_text(encoding='utf-8')
        def art(u):
            return 'url(data:image/svg+xml;base64,' + encode((file.parent/u[1]).read_bytes()) + ')'
        return '<style>' + re.sub(r'url\((art/[a-z]+\.svg)\)', art, css) + '</style>'

    late = []
    def script(m):
        if m[2] == 'site/links.js':
            return ''  # Single-file links are handled by single.js.
        tag = inline_script(ref(m[2]).read_text(encoding='utf-8'))
        if m[1]:
            late.append(tag)
            return ''
        return tag

    html = path.read_text(encoding='utf-8')
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', style, html)
    html = re.sub(r'(?:\.\./)?site/assets/logo\.svg', asset('site/assets/logo.svg','image/svg+xml'), html)
    html = re.sub(r'<script (defer )?src="([^"]+)"></script>', script, html)
    # Vendor scripts can contain literal HTML snippets. Only append deferred
    # scripts at the end of this document, never inside a library string.
    body, closing = html.rsplit('</body>', 1)
    return body + ''.join(late) + '</body>' + closing


def view(html, name):
    head, body = html.split('<body>', 1)
    preamble = '\n'.join(re.findall(r'<(?:style|script)>.*?</(?:style|script)>', head, re.S))
    return '<template id="' + name + '-view">' + preamble + body.rsplit('</body>', 1)[0] + '</template>\n'


def container(name, data):
    return '<script type="application/octet-stream" id="'+name+'">'+encode(data)+'</script>\n'


game = page(root/'racing/index.html')
study = page(root/'learn.html').replace('href="index.html#home"', 'href="?view=home#home"')
study = study.replace('href="racing/index.html?from=learn"', 'href="#word-racing"')
home = page(root/'index.html')
home = home.replace('href="learn.html"', 'href="?view=learn"')
home = home.replace('href="learn.html?import=1"', 'href="?view=learn&amp;import=1"')
home = home.replace('href="racing/index.html"', 'href="#word-racing"')
home = home.replace('src="learn.html?preview=1" ', '')
home = home.replace('src="site/assets/listen.jpg"', '')  # Provided by the current theme.
for file, mime in [('chat.svg','image/svg+xml'), ('walkthrough.mp4','video/mp4')]:
    path = 'site/assets/' + file
    home = home.replace('"'+path+'"', '"'+asset(path,mime)+'"')

parts = container('offline-game', game.encode('utf-8'))
for path in ['vendor/jszip.min.js','vendor/pdf.worker.js','vendor/pdf.js','vendor/ocr-bundle.js']:
    parts += container('offline:'+path, (root/path).read_bytes())
for image in sorted((root/'site/assets').glob('*.jpg')):
    parts += container('offline:'+image.relative_to(root).as_posix(), image.read_bytes())
notices = '\n\n'.join(p.name+'\n'+p.read_text(encoding='utf-8') for folder in ['vendor','racing/vendor'] for p in sorted((root/folder).glob('LICENSE*')))
parts += '<pre hidden id="third-party-licenses">'+escape(notices)+'</pre>'
parts += view(home, 'welcome') + view(study, 'workspace')
parts += inline_script((root/'tools/single.js').read_text(encoding='utf-8'))
prefix = home.split('<script>', 1)[0]
prefix += re.search(r'<title>.*?</title>', home)[0] + '\n' + re.search(r'<link rel="icon" [^>]+>', home)[0]
# Hash both views, the source-document previews and the game scripts.
codes = re.findall(r'<script>(.*?)</script>', parts + game, flags=re.S)
allowed = sorted(set("'sha256-"+encode(sha256(c.encode('utf-8')).digest())+"'" for c in codes))
prefix = prefix.replace("script-src 'self' file: 'wasm-unsafe-eval';", "script-src blob: 'wasm-unsafe-eval' "+' '.join(allowed)+';')
prefix = prefix.replace("frame-src 'self' file:;", "frame-src 'self' file: about:;")
main = prefix + '</head>\n<body>' + parts + '</body>\n</html>\n'
target.write_text(main, encoding='utf-8')
print('Built',target,target.stat().st_size,'bytes')
