#!/usr/bin/env python3
"""Verify Casa Magnolias V28 before uploading to GitHub Pages. Run: python tools/validate.py"""
from pathlib import Path
from PIL import Image
import json, re, sys
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text('utf-8')
raw=(root/'js/gallery-data.js').read_text('utf-8')
match=re.search(r'window\.CASA_DATA\s*=\s*(\{.*\});\s*$',raw,re.S)
assert match,'gallery-data.js must contain window.CASA_DATA JSON'
data=json.loads(match.group(1))
assets=[]
for group in ('photos','slides','plans'):
 for item in data[group]: assets.append(item['src'])
for item in data['journey']: assets.append(item['image'])
assets+=re.findall(r'<source\s+src="([^"]+)"',html)
for episode in data['walkthroughs']:
 assets.extend([episode['src'], episode['poster']])
 assert episode['date'] in episode['id'], 'Episode id must contain date'
 assert (root/episode['src']).stat().st_size < 25*1024*1024, 'Video exceeds GitHub web upload limit'
 with Image.open(root/episode['poster']) as cover:
  cover.verify()
 with Image.open(root/episode['poster']) as cover:
  assert not cover.getexif(), f'Sensitive EXIF metadata in {episode["poster"]}'
assets+=re.findall(r'poster="([^"]+)"',html)
assets+=re.findall(r'<link\s+rel="stylesheet"\s+href="([^"]+)"',html)
assets+=re.findall(r'<script\s+src="([^"]+)"',html)
missing=[name for name in assets if not (root/name).is_file()]
assert not missing,f'Missing asset references: {missing}'
assert '<meta name="robots" content="noindex, nofollow, noarchive">' in html,'noindex missing'
assert (root/'CNAME').read_text().strip()=='casamagnolias.net','CNAME mismatch'
assert (root/'.nojekyll').is_file(),'.nojekyll missing'
assert len(data['slides'])==4 and len(data['plans'])==2,'unexpected architectural inventory'
assert len(data['photos'])==83,'expected 65 original + 18 approved new photos'
new=[item for item in data['photos'] if item['recent']]
assert len(new)==18
assert {p['id'] for p in new}.isdisjoint({'dec-0146','dec-0150','dec-0165','dec-0167'}),'excluded photos accidentally included'
# Ensure new images are actual files with metadata removed.
for p in new:
 with Image.open(root/p['src']) as im:
  im.verify()
 with Image.open(root/p['src']) as im:
  assert not im.getexif(),f'Sensitive EXIF metadata in {p["src"]}'
assert 'IMG_0162.MOV' not in '\n'.join(assets), 'excluded December video referenced'
assert (root/'assets/videos/casa-magnolias-construction-montage-v6.mp4').is_file(),'approved montage missing'
assert 'walkthroughs' in html, 'walkthrough section missing'
assert data['version']=='28', 'catalog version mismatch'
assert len(data['walkthroughs'])==5, 'expected December 11, 13, 14, 15 and 16 walkthroughs'
print(f'PASS: {len(data["walkthroughs"])} dated walkthrough(s); {len(data["photos"])} photos (18 newly approved), 4 renderings, 2 plans; {len(set(assets))} distinct local references; 0 missing files; noindex/CNAME intact.')
