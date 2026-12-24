#!/usr/bin/env python3
"""Rebuild the split search indexes from public library archives + skill catalog."""
from pathlib import Path
from html.parser import HTMLParser
import gzip,json,re,hashlib
ROOT=Path(__file__).resolve().parent
PAGES=['prompts','templates','workflows','agents','image-prompts']
AR_CATEGORY=dict(zip(
 ['Development & other','Cloud & operations','AI & data','Web & design','Testing & quality','Documents & content','Productivity','Security & privacy','Media & creative','Education & research'],
 ['التطوير وأخرى','السحابة والتشغيل','الذكاء الاصطناعي والبيانات','الويب والتصميم','الاختبار والجودة','المستندات والمحتوى','الإنتاجية','الأمن والخصوصية','الوسائط والإبداع','التعليم والبحث']))
def read(name):
 with gzip.open(ROOT/name,'rt',encoding='utf-8') as f:return json.load(f)
def write(name,data):
 with (ROOT/name).open('wb') as raw:
  with gzip.GzipFile(filename='',mode='wb',fileobj=raw,mtime=0,compresslevel=9) as f:f.write(json.dumps(data,ensure_ascii=False,separators=(',',':')).encode())
class Card(HTMLParser):
 def __init__(self):super().__init__();self.card={}
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);c=a.get('class','').split()
  if tag=='article':self.card['id']=a['id']
  elif tag=='h2' and 'data-en' in a:self.card['t']=[a['data-en'],a['data-ar']]
  elif tag=='p' and 'data-en' in a and 'd' not in self.card:self.card['d']=[a['data-en'],a['data-ar']]
  elif 'ref-domain' in c:self.card['c']=[a['data-en'],a['data-ar']]
  elif 'resource-body' in c:self.card['body']=[a['data-en'],a['data-ar']]
def script(text,id):return json.loads(re.search(r'<script[^>]+id="'+id+r'"[^>]*>(.*?)</script>',text,re.S).group(1))
def parse(markup):
 p=Card();p.feed(markup);return p.card
def body_hash(body):return hashlib.sha256(json.dumps(body,ensure_ascii=False).encode()).digest()
def rebuild():
 source=(ROOT/'skill-catalog.html').read_text()
 entries=script(source,'catalog-data')['entries']; desc=script(source,'skill-descriptions')
 skills=[]
 for e in entries:
  d=desc.get(e['source']+':'+e['path'],{})
  skills.append({'types':['skills'],'id':e['name'],'t':[e['name'],e['name']],'c':[e['category'],AR_CATEGORY.get(e['category'],e['category'])],'d':[d.get('en',''),d.get('ar','')],'source':e['source'],'path':e['path'],'url':e['url'],'aliases':e.get('aliases',[])})
 lists={'skills':skills};prompt_index={};cross=0
 for page in PAGES:
  meta=read(f'library-{page}-v4.json.gz');assert meta['schema']==3 and meta['section']==page and meta['count']==len(meta['rows'])
  rows=[];previous_part=None;cards=None
  for rec in meta['rows']:
   ident,cat,fmt,hay,part,offset=rec
   if previous_part!=part:
    data=read(f'library-{page}-v4-part-{part}.json.gz');assert data['schema']==3 and data['section']==page and data['part']==part
    cards=data['cards'];previous_part=part
   c=parse(cards[offset]);assert c['id']==ident
   obj={'types':[page],'id':ident,'t':c['t'],'c':c['c'],'d':c['d']}
   if page=='prompts':prompt_index[ident]=(obj,body_hash(c['body']))
   elif page=='image-prompts' and ident in prompt_index:
    old,hash_=prompt_index[ident]
    if hash_==body_hash(c['body']):
     old['types'].append(page);old['c']=c['c'];obj=old;cross+=1
   rows.append(obj)
  assert len({r['id'] for r in rows})==len(rows);lists[page]=rows
 counts={page:len(rows) for page,rows in lists.items()}
 for page,rows in lists.items():write(f'search-{page}-v4.json.gz',{'schema':3,'section':page,'rows':rows})
 manifest={'schema':3,'counts':counts,'total':sum(counts.values())-cross,'crossListed':cross}
 (ROOT/'search-manifest-v4.json').write_text(json.dumps(manifest,ensure_ascii=False,separators=(',',':'))+'\n')
 print(json.dumps(manifest,ensure_ascii=False))
if __name__=='__main__':rebuild()
