"""
Builds the self-hosted Japanese web fonts (assets/fonts/NotoSansJP-{400,700}-subset.woff2).

Why a subset: the full Noto Sans JP is ~9 MB. We keep only the glyphs the Japanese pages actually use
(plus all kana and CJK punctuation), which is a few tens of KB. The @font-face rules use unicode-range for
Japanese code points, so Vietnamese / English pages never download these files.
Characters that are not in the subset (e.g. kanji added to a translation later) fall back to the system
Japanese font; re-run this script after editing translations to include them.

Usage (needs: pip install fonttools brotli):
  python tools/subset-ja-font.py path/to/NotoSansJP[wght].ttf
Source font: Google Fonts, SIL Open Font License 1.1 (https://fonts.google.com/noto/specimen/Noto+Sans+JP).
"""
import glob, io, json, re, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

src = sys.argv[1]
chars = set()
for f in glob.glob('assets/i18n/ja.json') + glob.glob('ja/*.html'):
    chars |= set(open(f, encoding='utf-8').read())
# all hiragana, katakana, CJK punctuation, full-width forms, and basic Latin / digits
for lo, hi in [(0x3000, 0x303F), (0x3040, 0x309F), (0x30A0, 0x30FF), (0xFF01, 0xFF60), (0x20, 0x7E), (0x2010, 0x2027), (0x00B7, 0x00B7), (0x00D7, 0x00D7)]:
    chars |= {chr(c) for c in range(lo, hi + 1)}
chars = {c for c in chars if ord(c) >= 0x20 and c not in '﻿'}
print('glyph candidates:', len(chars))

for wght in (400, 700):
    font = TTFont(src)
    inst = instancer.instantiateVariableFont(font, {'wght': wght}, inplace=False)
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'palt', 'vert', 'vrt2', 'liga', 'calt']; opts.name_IDs = [1, 2]; opts.notdef_outline = True
    sub = subset.Subsetter(opts); sub.populate(text=''.join(sorted(chars))); sub.subset(inst)
    out = f'assets/fonts/NotoSansJP-{wght}-subset.woff2'
    inst.flavor = 'woff2'; inst.save(out)
    import os; print(out, os.path.getsize(out) // 1024, 'KB')
