#!/usr/bin/env python3
"""Build the public cross-library search index from published resource pages."""
from pathlib import Path
from html.parser import HTMLParser
import json, re
ROOT = Path(__file__).resolve().parent
PAGES = ['prompts', 'templates', 'workflows', 'agents', 'image-prompts']
AR_CATEGORY = dict(zip(
    ['Development & other','Cloud & operations','AI & data','Web & design','Testing & quality','Documents & content','Productivity','Security & privacy','Media & creative','Education & research'],
    ['التطوير وأخرى','السحابة والتشغيل','الذكاء الاصطناعي والبيانات','الويب والتصميم','الاختبار والجودة','المستندات والمحتوى','الإنتاجية','الأمن والخصوصية','الوسائط والإبداع','التعليم والبحث']))
class Cards(HTMLParser):
    def __init__(self):
        super().__init__()
        self.cards, self.card = [], None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'article' and 'kit-card' in a.get('class','').split():
            if self.card is not None: raise ValueError('nested card')
            self.card = {'id':a['id']}
        if self.card is None: return
        if tag == 'h2':
            self.card.update(title=[a['data-en'],a['data-ar']])
        elif tag == 'p' and 'summary' not in self.card and a.get('data-en'):
            self.card.update(summary=[a['data-en'],a['data-ar']])
        elif 'ref-domain' in a.get('class','').split():
            self.card.update(category=[a['data-en'],a['data-ar']])
        elif 'resource-body' in a.get('class','').split() and a.get('data-en'):
            self.card.update(body=[a['data-en'],a['data-ar']])
    def handle_endtag(self, tag):
        if tag == 'article' and self.card is not None:
            assert all(self.card.get(k) for k in ['title','summary','category','body'])
            self.cards.append(self.card); self.card=None
def script(text, id):
    return json.loads(re.search(r'<script[^>]+id="'+id+r'"[^>]*>(.*?)</script>',text,re.S).group(1))
def build():
    source=(ROOT/'skill-catalog.html').read_text()
    entries=script(source,'catalog-data')['entries']; desc=script(source,'skill-descriptions')
    rows=[]
    for e in entries:
        d=desc.get(e['source']+':'+e['path'],{})
        # Exact publisher and file path remain distinct, including matching names.
        rows.append({'types':['skills'],'id':e['name'],'t':[e['name'],e['name']],
                     'c':[e['category'],AR_CATEGORY.get(e['category'],e['category'])],
                     'd':[d.get('en',''),d.get('ar','')], 'source':e['source'],
                     'path':e['path'], 'url':e['url'], 'aliases':e.get('aliases',[])})
    prompt_by_id={}
    for page in PAGES:
        p=Cards(); p.feed((ROOT/(page+'.html')).read_text())
        assert len({c['id'] for c in p.cards})==len(p.cards)
        for c in p.cards:
            r={'types':[page],'id':c['id'],'t':c['title'],'c':c['category'],'d':c['summary']}
            if page=='image-prompts' and c['id'] in prompt_by_id:
                old, body=prompt_by_id[c['id']]
                if body==c['body']:
                    old['types'].append(page)
                    # Dedicated image section is canonical for cross-listed copies.
                    old['c']=c['category']
                    continue
            rows.append(r)
            if page=='prompts':prompt_by_id[c['id']]=(r,c['body'])
    counts={page:sum(page in r['types'] for r in rows) for page in ['skills']+PAGES}
    return {'schema':1,'counts':counts,'rows':rows}
if __name__=='__main__':
    data=build()
    (ROOT/'search-index.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
    print('Indexed', len(data['rows']), 'records; membership totals:',data['counts'])
