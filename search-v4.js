'use strict';
(() => {
const $=id=>document.getElementById(id), route=new URLSearchParams(location.search);
const ar=route.get('lang')==='ar', lang=ar?'ar':'en', ix=ar?1:0;
const tr=(en,arabic)=>ar?arabic:en;
const sections={
 all:['All sections','كل الأقسام'],skills:['Skills','المهارات'],prompts:['Prompts','البرومبتات'],
 templates:['Templates','القوالب'],workflows:['Workflows','مسارات العمل'],agents:['Agents','الوكلاء'],
 'image-prompts':['Image prompts','برومبتات الصور']
};
const pageFor=t=>t==='skills'?'skill-catalog.html':t+'.html';
function set(id,en,a){$(id).textContent=tr(en,a)}
document.documentElement.lang=lang;document.documentElement.dir=ar?'rtl':'ltr';
document.title=tr('Search all resources · AI Workkit','البحث في كل الموارد | عُدّة AI');
$('home').href='./?lang='+lang;$('home').querySelector('span').textContent=tr('AI Workkit','عُدّة AI');
set('language','العربية','English');$('language').lang=ar?'en':'ar';
set('heading','Search all resources','ابحث في كل الموارد');
set('lead','Find skills, prompts, image prompts, templates, workflows and agent instructions in a single bilingual search.','اعثر على المهارات والبرومبتات وبرومبتات الصور والقوالب ومسارات العمل وتعليمات الوكلاء ببحث واحد بالعربية والإنجليزية.');
set('query-label','Search terms','كلمات البحث');set('section-label','Section','القسم');set('submit','Search','بحث');
$('query').placeholder=tr('Try product photography or API testing','جرّب تصوير المنتجات أو اختبار الواجهات');
set('clear','Clear search','مسح البحث');set('prev','Previous','السابق');set('next','Next','التالي');
$('credit').href='./skill-catalog.html?lang='+lang+'#pm-attribution';set('credit','Skill source credits and licenses','مصادر المهارات وتراخيصها');
set('foot','Search uses public catalog titles, categories and descriptions. Cross-listed identical prompts appear once in the combined results. Skills with matching names from different publishers remain separate.','يبحث الفهرس في العناوين والتصنيفات والأوصاف العامة. البرومبتات المتطابقة المدرجة بقسمين تظهر مرة واحدة في البحث الشامل، والمهارات المتشابهة بالاسم من ناشرين مختلفين تظل منفصلة.');
const normalize=v=>String(v??'').normalize('NFKC').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/[أإآٱ]/g,'ا').replace(/\s+/g,' ').trim();
function element(tag,txt,cls){const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e}
for(const [id,label] of Object.entries(sections)){const opt=element('option',label[ix]);opt.value=id;$('section').append(opt)}
$('query').value=(route.get('q')||'').slice(0,200);
$('section').value=Object.hasOwn(sections,route.get('section'))?route.get('section'):'all';
let page=Math.max(1,Number.parseInt(route.get('page'),10)||1), rows=[], counts={}, total=0, matches=[], revision=0, manifest=null;
const indexCache=new Map();
const perPage=20;
function stateURL(){const u=new URL(location.href);const q=$('query').value.trim();u.searchParams.set('lang',lang);q?u.searchParams.set('q',q):u.searchParams.delete('q');
$('section').value==='all'?u.searchParams.delete('section'):u.searchParams.set('section',$('section').value);
page===1?u.searchParams.delete('page'):u.searchParams.set('page',String(page));u.hash='';history.replaceState(null,'',u);
u.searchParams.set('lang',ar?'en':'ar');$('language').href=u.href}
function renderSectionLinks(){const nav=$('sections');nav.replaceChildren();for(const [key,label] of Object.entries(sections)){
 const a=element('a',label[ix]+(manifest?' · '+(key==='all'?total:counts[key]).toLocaleString('en-US'):''));a.href=key==='all'?'./search.html?lang='+lang:'./'+pageFor(key)+'?lang='+lang;
 if(key===$('section').value)a.setAttribute('aria-current','true');
 if(manifest)a.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();$('section').value=key;page=1;render();});
 nav.append(a);
 }}
function getMatches(){
 const q=normalize($('query').value), terms=q.split(' ').filter(Boolean), type=$('section').value;
 if(!terms.length&&type==='all')return [];
 const found=[];
 for(const r of rows){
  if(type!=='all'&&!r.types.includes(type))continue;
  if(!terms.every(t=>r.hay.includes(t)))continue;
  const score=!q?0:(r.title.includes(q)?40:0)+(r.primary===q?80:0)+terms.reduce((s,t)=>s+(r.title.includes(t)?12:0)+(r.category.includes(t)?3:0),0);
  found.push({r,score});
 }
 if(q)found.sort((a,b)=>b.score-a.score||a.r.t[0].localeCompare(b.r.t[0],'en'));
 return found.map(x=>x.r)
}
function safeSource(url){if(/^https:\/\//i.test(url))return url;if(/^[A-Za-z0-9_.-]+\.zip$/.test(url))return './'+url;return null;}
function renderCard(r){
 const article=element('article',undefined,'card'), meta=element('div',undefined,'meta');
 for(const t of r.types)meta.append(element('span',sections[t][ix],'tag')); meta.append(element('span',r.c[ix]||r.c[0]));
 const title=element('h2',r.t[ix]||r.t[0]);title.dir='auto';article.append(meta,title);
 const description=element('p',r.d[ix]||tr('No reviewed bilingual description yet.','الوصف الثنائي لم يُراجع بعد.'));description.dir='auto';article.append(description);
 const links=element('div',undefined,'links');
 if(r.source){const by=element('div',r.source,'source');by.dir='auto';article.append(by)}
 const active=$('section').value, type=r.types.includes(active)?active:r.types[r.types.length-1];
 const a=element('a',type==='skills'?tr('Find in skills catalog','اعرض في فهرس المهارات'):tr('Open resource','افتح المورد'));
 const u=new URL('./'+pageFor(type),location.href);u.searchParams.set('lang',lang);
 if(type==='skills'){u.searchParams.set('q',r.id);u.searchParams.set('category',r.c[0])}else{u.hash=r.id}
 a.href=u.href;links.append(a);
 if(r.source&&safeSource(r.url)){const source=element('a',tr('Original source','المصدر الأصلي'));source.href=safeSource(r.url);links.append(source)}
 article.append(links);return article;
}
async function loadSection(section){
 if(indexCache.has(section))return indexCache.get(section);
 const p=readKitArchive('./search-'+section+'-v4.json.gz').then(data=>{
  if(data.schema!==3||data.section!==section||!Array.isArray(data.rows)||data.rows.length!==counts[section])throw Error('Invalid search section');
  return data.rows.map(r=>({...r,primary:normalize(r.t[0]),title:normalize(r.t.join(' ')+' '+r.id),category:normalize(r.c.join(' ')),hay:normalize([r.id,...r.t,...r.c,...r.d,r.source,...(r.aliases||[])].join(' '))}));
 }).catch(err=>{indexCache.delete(section);throw err});
 indexCache.set(section,p);return p;
}
async function render(){
 stateURL();renderSectionLinks();if(!manifest)return;
 const token=++revision,q=$('query').value.trim(),type=$('section').value,blank=!q&&type==='all';
 $('notice').hidden=true;$('results').replaceChildren();$('clear').hidden=blank;
 $('pagination').hidden=true;
 if(blank){rows=[];$('status').textContent=tr(total.toLocaleString('en-US')+' indexed records across six sections',total.toLocaleString('en-US')+' سجلًا مفهرسًا في ستة أقسام');
 $('notice').textContent=tr('Enter a topic or choose a section to begin. You can search in Arabic or English.','اكتب موضوعًا أو اختر قسمًا للبدء. يمكنك البحث بالعربية أو الإنجليزية.');$('notice').hidden=false;return}
 set('status','Loading search results…','جارٍ تحميل نتائج البحث…');
 try{
  const names=type==='all'?Object.keys(sections).filter(k=>k!=='all'):[type];
  const loaded=await Promise.all(names.map(loadSection));if(token!==revision)return;
  if(type==='all'){
   const shared=new Set();rows=[];
   for(const list of loaded)for(const r of list){if(r.types.length>1){if(shared.has(r.id))continue;shared.add(r.id)}rows.push(r)}
   if(rows.length!==total)throw Error('Index count mismatch');
  }else rows=loaded[0];
  matches=getMatches();
  const pages=Math.max(1,Math.ceil(matches.length/perPage));page=Math.min(page,pages);stateURL();
  if(!matches.length){set('status','No matching resources','لا توجد نتائج مطابقة');$('notice').textContent=tr('Try a shorter phrase, a different keyword or all sections.','جرّب عبارة أقصر أو كلمة أخرى أو البحث في كل الأقسام.');$('notice').hidden=false}
  else{$('status').textContent=tr(matches.length.toLocaleString('en-US')+' matching resources',matches.length.toLocaleString('en-US')+' نتيجة مطابقة');const start=(page-1)*perPage;$('results').append(...matches.slice(start,start+perPage).map(renderCard))}
  $('pagination').hidden=pages<2;$('prev').disabled=page<=1;$('next').disabled=page>=pages;$('position').textContent=tr('Page '+page+' of '+pages,'صفحة '+page+' من '+pages);
 }catch(err){
  if(token!==revision)return;
  set('status','Search index could not load','تعذّر تحميل فهرس البحث');$('notice').hidden=false;$('notice').replaceChildren(element('p',tr('You can still browse any library section directly using its link below the search field.','لا يزال بإمكانك فتح أي قسم مباشرة من رابطه.')));
  const retry=element('button',tr('Retry','أعد المحاولة'),'secondary');retry.addEventListener('click',render);$('notice').append(retry);
 }
}
$('form').addEventListener('submit',e=>{e.preventDefault();page=1;render()});
$('section').addEventListener('change',()=>{page=1;render()});
$('clear').addEventListener('click',e=>{e.preventDefault();$('query').value='';$('section').value='all';page=1;render();$('query').focus()});
for(const [id,delta] of [['prev',-1],['next',1]])$(id).addEventListener('click',()=>{page+=delta;render();$('status').scrollIntoView({block:'nearest'})});
async function load(){
 set('status','Loading search index…','جارٍ تحميل فهرس البحث…');$('notice').hidden=true;
 try{
  const res=await fetch('./search-manifest-v4.json');if(!res.ok)throw Error('Manifest unavailable');
  const data=await res.json();if(data.schema!==3||!data.counts||!Number.isInteger(data.total))throw Error('Invalid manifest');
  counts=data.counts;total=data.total;manifest=data;render();
 }catch{manifest=null;set('status','Search index could not load','تعذّر تحميل فهرس البحث');$('notice').hidden=false;$('notice').replaceChildren(element('p',tr('You can still browse any library section directly.','لا يزال بإمكانك فتح أي قسم مباشرة.')));
 const retry=element('button',tr('Retry','أعد المحاولة'),'secondary');retry.addEventListener('click',load);$('notice').append(retry);renderSectionLinks();}
}
stateURL();renderSectionLinks();load();
})();
