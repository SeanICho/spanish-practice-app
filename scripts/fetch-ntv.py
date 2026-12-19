"""Print the exact NTV text of Bible chapters from BibleGateway, verse by verse, for copying into bible.js.
Usage: python3 scripts/fetch-ntv.py 'Salmos 23' 'Mateo 5' > /tmp/ntv.json
Section headings, footnote/cross-reference markers and verse numbers are removed; poetry lines and paragraphs are joined
with one space. Output goes to stdout only: do not commit it (only the verses used in lessons belong in the repo, ≤ 500).
"""
import sys, re, json, html, urllib.request, urllib.parse
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(s): super().__init__(); s.stack=[]; s.out={}; s.order=[]
    def handle_starttag(s, tag, a):
        a=dict(a); cls=a.get('class') or ''
        skip = tag in ('sup','h3','h4','h2') or 'chapternum' in cls or 'versenum' in cls or 'indent-1-breaks' in cls
        m=re.search(r'\btext ([\w]+-\d+-\d+)', cls) if tag=='span' else None
        if tag in ('p','div') and s.order and not s.out[s.order[-1]].endswith(' '): s.out[s.order[-1]]+=' '
        if tag in ('br','img','input','meta','link','hr'): 
            if tag=='br' and s.order: s.out[s.order[-1]]+=' '
            return
        s.stack.append((tag, skip, m.group(1) if m else None))
    def handle_endtag(s, tag):
        while s.stack:
            t=s.stack.pop()
            if t[0]==tag: break
    def cur(s):
        if any(x[1] for x in s.stack): return None
        for x in reversed(s.stack):
            if x[2]: return x[2]
    def _add(s, d):
        k=s.cur()
        if k is None: return
        if k not in s.out: s.out[k]=''; s.order.append(k)
        s.out[k]+=d
    def handle_data(s, d): s._add(d)
res={}
for q in sys.argv[1:]:
    url='https://www.biblegateway.com/passage/?'+urllib.parse.urlencode({'search':q,'version':'NTV'})
    page=urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'Mozilla/5.0'})).read().decode()
    page=page[:page.find('class="footnotes')] if 'class="footnotes' in page else page
    p=P(); p.feed(page)
    for k in p.order:
        t=re.sub(r'\s+',' ',html.unescape(p.out[k]).replace('\xa0',' ')).strip()
        if t: res[f'{q.rsplit(" ",1)[0]} {k.split("-")[1]}:{k.split("-")[2]}']=t
print(json.dumps(res,ensure_ascii=False,indent=0))
