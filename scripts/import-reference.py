"""Import the homepage reference and match its images to the supplied asset folder.

Run with Python 3, requests and beautifulsoup4 installed. The generated files are
committed with the app, so importing is not required to run the site.
"""
import concurrent.futures
import os
import re
import shutil
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

import requests
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
ASSETS = Path(os.environ.get('INTERIOR_ASSETS', r'C:\Users\Lakshay\Downloads\images-assets\images'))
OUT = ROOT / 'public' / 'reference'
MEDIA = OUT / 'assets'
CONTENT = ROOT / 'content'
SITE = ''
MEDIA.mkdir(parents=True, exist_ok=True)
CONTENT.mkdir(exist_ok=True)


def key(name):
    return re.sub(r'[^a-z0-9._-]+', '-', unquote(name).lower()).strip('-')


supplied = {key(p.name): p for p in ASSETS.iterdir() if p.is_file()}
existing = {}
for p in (ROOT / 'public' / 'images' / 'home').rglob('*'):
    if p.is_file():
        existing.setdefault(key(p.name), p)

youtube = {}
for filename in ['client-stories-data.ts', 'vastu-videos-data.ts']:
    source = (ROOT / 'lib' / filename).read_text(encoding='utf8')
    for ident, image in re.findall(r'"id":\s*"([\w-]+)"[\s\S]*?"image":\s*"([^"]+)"', source):
        youtube[ident] = image

downloads = {}


def asset_url(url):
    """Prefer the supplied original, then an existing local file, then the reference."""
    if not url or url.startswith(('data:', 'blob:', '#')):
        return url
    if url.startswith('/_next/image'):
        url = parse_qs(urlparse(url).query).get('url', [''])[0]
    parsed = urlparse(url)
    yt = re.search(r'(?:ytimg\.com/vi(?:_webp)?/)([\w-]+)', url)
    if yt and yt.group(1) in youtube:
        return youtube[yt.group(1)]
    name = key(parsed.path.rsplit('/', 1)[-1])
    if not name:
        return url
    local = supplied.get(name) or existing.get(name)
    if local:
        dest = MEDIA / name
        if not dest.exists():
            shutil.copy2(local, dest)
        return '/reference/assets/' + name
    full = url if parsed.scheme else SITE + '/' + url.lstrip('/')
    if name in downloads and downloads[name] != full.split('?')[0]:
        name = key(str(abs(hash(full.split('?')[0])))) + '-' + name
    downloads[name] = full.split('?')[0]
    return '/reference/assets/' + name


response = requests.get(SITE + '/', timeout=30)
response.raise_for_status()
source_html = os.environ.get('INTERIOR_RENDERED_HTML')
mobile = os.environ.get('INTERIOR_VARIANT') == 'mobile'
soup = BeautifulSoup(Path(source_html).read_text(encoding='utf8') if source_html else response.text, 'html.parser')
style_soup = BeautifulSoup(response.text, 'html.parser')
main = soup.select('main')[-1]
header = soup.find('header')
footer = soup.find('footer')

# Put the reference's dropdowns beside their navigation labels.
for dropdown in soup.select('[id^="submenu-"]'):
    item = header.find(id=dropdown['id'].removeprefix('submenu-'))
    if item:
        item.append(dropdown.extract())

parts = BeautifulSoup('<div class="reference-page __className_9a56fa"></div>', 'html.parser')
page = parts.div
page.append(header.extract())
page.append(main.extract())
if mobile:
    mobile_nav = soup.select_one('[class*="Header_mobileNavBar"]')
    if mobile_nav:
        page.append(mobile_nav.parent.extract())
page.append(footer.extract())
for tag in list(page.select('script, noscript, iframe')):
    tag.decompose()
for tag in page.find_all(True):
    for attr in list(tag.attrs):
        if attr.lower().startswith('on') or attr == 'data-nimg' or (attr == 'srcset' and tag.name != 'source'):
            del tag[attr]
    if tag.name == 'img' and tag.get('src'):
        tag['src'] = asset_url(tag['src'])
        tag.attrs.pop('style', None) if tag.get('style') == 'color:transparent' else None
    if tag.name == 'source' and tag.get('srcset'):
        tag['srcset'] = asset_url(tag['srcset'].split(' ')[0])
    if tag.get('poster'):
        tag['poster'] = asset_url(tag['poster'])
    if tag.name == 'source' and tag.parent.name == 'video':
        tag['data-src'] = tag.attrs.pop('src', '')
    if tag.name == 'video':
        tag['preload'] = 'none'
    if tag.name == 'input' and tag.get('name') in ('Name', 'MobileNo', 'Email'):
        tag['id'] = tag['name'] + ('-mobile' if mobile else '')
        if tag['name'] == 'Email':
            tag.attrs.pop('required', None)
            tag['type'] = 'email'
    if tag.name == 'select' and tag.get('name') == 'ProjectCity':
        tag['required'] = ''
    if tag.name == 'video' and tag.get('src', '').startswith('/assets/'):
        # The reference's Blocks clip is not part of the supplied image assets.
        # Keep the supplied local poster visible until a local clip is available.
        for attr in ('src', 'autoplay', 'loop'):
            tag.attrs.pop(attr, None)
        tag['preload'] = 'none'
    if tag.get('href', '').startswith('javascript:'):
        del tag['href']
    # IntersectionObserver-driven reveal classes should be visible on first render.
    if tag.get('class'):
        tag['class'] = [c for c in tag['class'] if not c.startswith('Reveal_')]

if mobile:
    # Keep IDs unique when both responsive variants are present in the page.
    for tag in page.select('[id]'):
        tag['id'] += '-mobile'
    for tag in page.select('[for]'):
        tag['for'] += '-mobile'
    for tag in page.select('[href^="#"]'):
        tag['href'] += '-mobile'
(CONTENT / ('homepage-mobile.html' if mobile else 'homepage.html')).write_text(str(page), encoding='utf8')

styles = []
# These four stylesheets are loaded by the reference after hydration.
style_urls = [link['href'] for link in style_soup.select('link[rel=stylesheet]')]
style_urls += ['/_next/static/css/' + name + '.css' for name in (
    '4be9a73118133e81', '00a36cd76777a0ca', '70f53ff596af58c6',
    '3026b3e67c5fa83a', 'b1f91a957053b60e', '3daff47068e2b435'
)]
for url in style_urls:
    css = requests.get(SITE + url, timeout=30).text
    def rewrite(match):
        value = match.group(1).strip(' \"\'')
        if value.startswith(('/_next/', '/assets/')):
            return 'url(' + asset_url(value) + ')'
        return match.group(0)
    styles.append(re.sub(r'url\(([^)]+)\)', rewrite, css))
(OUT / 'home.css').write_text('\n'.join(styles), encoding='utf8')


def download(entry):
    name, url = entry
    dest = MEDIA / name
    if dest.exists():
        return
    try:
        result = requests.get(url, timeout=30)
        result.raise_for_status()
        dest.write_bytes(result.content)
    except Exception as error:
        print('Could not download', url, error)


with concurrent.futures.ThreadPoolExecutor(max_workers=12) as pool:
    list(pool.map(download, downloads.items()))
print('Imported', len(list(MEDIA.iterdir())), 'local assets')
