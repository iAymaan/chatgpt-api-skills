'use strict';
(() => {
const $=id=>document.getElementById(id), params=new URLSearchParams(location.search);
const ar=params.get('lang')==='ar', loc=ar?'ar':'en', tr=(en,a)=>ar?a:en;
const section=document.body.dataset.librarySection, image=section==='image-prompts';
document.documentElement.lang=loc;document.documentElement.dir=ar?'rtl':'ltr';
document.title=(ar?document.body.dataset.titleAr:document.body.dataset.titleEn)+' | '+tr('AI Workkit','عُدّة AI');
function localize(root){
 for(const el of root.querySelectorAll('[data-en][data-ar]'))el.textContent=el.dataset[loc];
 for(const el of root.querySelectorAll('a[data-local]')){const u=new URL(el.getAttribute('href'),location.href);u.searchParams.set('lang',loc);el.href=u.href}
}
localize(document);
const missingNotice=document.createElement('p');missingNotice.className='review-note';missingNotice.hidden=true;missingNotice.setAttribute('role','status');$('kit').before(missingNotice);
const l=$('language'), search=$('search-kit'), kit=$('kit'), category=$('category-select'), format=$('format-select'), result=$('result-count'), empty=$('empty'), paging=$('ref-paging'), prev=$('ref-prev'), next=$('ref-next'), position=$('ref-position');
const pageSize=image?12:8;
let page=1, rows=null, fullRows=null, fullPromise=null, found=[], ready=false, revision=0;
const shardCache=new Map();
const normalize=s=>String(s??'').normalize('NFKC').normalize('NFD').replace(/\p{M}/gu,'').replace(/[أإآٱ]/g,'ا').toLowerCase().trim();
search.placeholder=tr('Search by name or description','ابحث بالاسم أو الوصف');
paging.setAttribute('aria-label',tr('Page navigation','التنقل بين الصفحات'));
const originalEmpty=empty.textContent;
function languageLink(){const u=new URL(location.href);u.searchParams.set('lang',ar?'en':'ar');l.href=u.href;l.lang=ar?'en':'ar';l.textContent=tr('العربية','English')}
function readState(){
 const p=new URLSearchParams(location.search);search.value=p.get('q')||'';
 category.value=[...category.options].some(o=>o.value===(p.get('category')||''))?(p.get('category')||''):'';
 if(format)format.value=image?'image':(['text','image','video'].includes(p.get('format'))?p.get('format'):'');
 page=/^\d{1,6}$/.test(p.get('page')||'')?Math.max(1,Number(p.get('page'))):1;
}
function persist(keepHash=false){
 const u=new URL(location.href);const values=[['q',search.value.trim()],['category',category.value],['page',page===1?'':String(page)]];
 if(format&&!image)values.push(['format',format.value]);
 for(const [key,value] of values){if(value)u.searchParams.set(key,value);else u.searchParams.delete(key)}
 if(!keepHash)u.hash='';history.replaceState(null,'',u);languageLink();
}
async function getShard(n){
 if(shardCache.has(n)){const value=shardCache.get(n);shardCache.delete(n);shardCache.set(n,value);return value}
 const promise=readKitArchive('./library-'+section+'-v4-part-'+n+'.json.gz').then(data=>{
  if(data.schema!==3||data.section!==section||data.part!==n||!Array.isArray(data.cards))throw Error('Invalid data part');
  return data.cards;
 }).catch(e=>{shardCache.delete(n);throw e});
 shardCache.set(n,promise);while(shardCache.size>4)shardCache.delete(shardCache.keys().next().value);
 return promise;
}
function item(r, markup){
 const t=document.createElement('template');t.innerHTML=markup;
 const card=t.content.firstElementChild;if(!card||card.id!==r[0]||!card.classList.contains('kit-card'))throw Error('Invalid resource');
 localize(card);
 const body=card.querySelector('.resource-body'), a=card.querySelector('.download');
 if(body&&a){const md='# '+card.querySelector('h2').textContent+'\n\n'+body.textContent;
 a.href='data:text/markdown;charset=utf-8,'+encodeURIComponent(md);a.download=card.id+'-'+loc+'.md'}
 return card;
}
async function getFullIndex(){
 if(fullRows)return fullRows;
 if(!fullPromise)fullPromise=readKitArchive('./library-'+section+'-v4.json.gz').then(data=>{
  if(data.schema!==3||data.section!==section||data.count!==rows.length||!Array.isArray(data.rows))throw Error('Invalid search index');
  fullRows=data.rows;return fullRows;
 }).catch(e=>{fullPromise=null;throw e});
 return fullPromise;
}
async function render(anchor=''){
 if(!ready)return;const token=++revision;missingNotice.hidden=true;
 if(anchor&&!rows.some(r=>r[0]===anchor)){
  if(section==='prompts'){try{const response=await fetch('./image-redirects.json');if(response.ok){const redirects=await response.json();if(token!==revision)return;if(Object.prototype.hasOwnProperty.call(redirects,anchor)){const u=new URL('./image-prompts.html',location.href);u.searchParams.set('lang',loc);u.hash=redirects[anchor];location.replace(u.href);return}}}catch{}}
  if(token!==revision)return;missingNotice.textContent=tr('This resource is no longer in the reviewed collection. Browse the retained resources below.','هذا المورد لم يعد ضمن المجموعة المراجعة. تصفّح الموارد المنتقاة أدناه.');missingNotice.hidden=false;search.value='';category.value='';if(format&&!image)format.value='';page=1;anchor='';persist();
 }
 const terms=normalize(search.value).split(/\s+/).filter(Boolean), sel=category.value, fmt=format?.value||'';
 let pool=rows;
 if(terms.length){
  result.textContent=tr('Loading search index…','جارٍ تحميل فهرس البحث…');kit.replaceChildren();empty.hidden=true;
  try{pool=await getFullIndex()}catch(err){if(token!==revision)return;result.textContent=tr('Search index could not load.','تعذّر تحميل فهرس البحث.');empty.hidden=false;empty.replaceChildren(document.createTextNode(tr('You can still browse categories. ','يمكنك تصفّح الأقسام دون بحث. ')));const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=tr('Retry','أعد المحاولة');b.addEventListener('click',()=>render(anchor));empty.append(b);return}
  if(token!==revision)return;
 }
 found=pool.filter(r=>(!sel||sel===r[1])&&(!fmt||fmt===r[2])&&terms.every(term=>r[3].includes(term)));
 let idx=anchor?found.findIndex(r=>r[0]===anchor):-1;
 if(anchor&&idx<0&&rows.some(r=>r[0]===anchor)){search.value='';category.value='';if(format&&!image)format.value='';found=rows.filter(r=>!image||r[2]==='image');idx=found.findIndex(r=>r[0]===anchor)}
 const pages=Math.max(1,Math.ceil(found.length/pageSize));
 if(idx>=0)page=Math.floor(idx/pageSize)+1;
 page=Math.min(Math.max(1,page),pages);
 const start=(page-1)*pageSize;
 const visible=found.slice(start,start+pageSize), parts=[...new Set(visible.map(r=>r[4]))];
 kit.replaceChildren();empty.hidden=true;result.textContent=tr('Loading results…','جارٍ تحميل النتائج…');
 try{
   const loaded=new Map(await Promise.all(parts.map(async n=>[n,await getShard(n)])));
   if(token!==revision)return;
   const fragment=document.createDocumentFragment();
   for(const r of visible)fragment.append(item(r,loaded.get(r[4])[r[5]]));
   kit.replaceChildren(fragment);
 }catch(error){
   if(token!==revision)return;
   result.textContent=tr('Could not load this page of resources.','تعذّر تحميل موارد هذه الصفحة.');
   empty.hidden=false;empty.replaceChildren();
   const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=tr('Retry','أعد المحاولة');b.addEventListener('click',()=>render(anchor));empty.append(b);return;
 }
 empty.textContent=originalEmpty;empty.hidden=found.length>0;
 result.textContent=tr(found.length+' of '+rows.length+' resources',found.length+' نتيجة من '+rows.length);
 paging.hidden=pages===1;prev.disabled=page===1;next.disabled=page===pages;
 position.textContent=tr('Page '+page+' of '+pages,'صفحة '+page+' من '+pages);
 if(idx>=0){const target=$(anchor);target?.querySelector('details')?.setAttribute('open','');persist(true);requestAnimationFrame(()=>target?.scrollIntoView({block:'start'}))}
}
function update(){page=1;render();persist()}
function navigate(delta){page+=delta;render();persist();result.scrollIntoView({block:'nearest'});if(document.activeElement.disabled)(delta>0?prev:next).focus()}
kit.addEventListener('click',async e=>{
 const b=e.target.closest('.copy');if(!b)return;const card=b.closest('.kit-card'),body=card.querySelector('.resource-body'),status=card.querySelector('.copy-status');
 try{await navigator.clipboard.writeText(body.textContent);status.textContent=tr('Copied','تم النسخ')}
 catch{const selection=getSelection(),range=document.createRange();range.selectNodeContents(body);selection.removeAllRanges();selection.addRange(range);status.textContent=tr('Text selected. Copy it manually or use Download.','حددنا النص؛ انسخه يدويًا أو نزّله.')}
});
let timer;search.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(update,90)});category.addEventListener('change',update);format?.addEventListener('change',update);prev.addEventListener('click',()=>navigate(-1));next.addEventListener('click',()=>navigate(1));
function linked(){let anchor='';try{anchor=decodeURIComponent(location.hash.slice(1))}catch{}render(anchor);languageLink()}
window.addEventListener('hashchange',linked);window.addEventListener('popstate',()=>{readState();linked()});
async function load(){
 ready=false;kit.replaceChildren();result.textContent=tr('Loading resource library…','جارٍ تحميل المكتبة…');empty.hidden=true;search.disabled=true;category.disabled=true;if(format)format.disabled=true;
 try{
  const data=await readKitArchive('./library-'+section+'-v4-browse.json.gz');
  if(data.schema!==3||data.section!==section||!Array.isArray(data.rows)||data.count!==data.rows.length)throw Error('Invalid library data');
  rows=data.rows;
  ready=true;search.disabled=false;category.disabled=false;if(format&&!image)format.disabled=false;
  readState();linked();
 }catch(err){result.textContent=tr('Library could not load.','تعذّر تحميل المكتبة.');empty.hidden=false;empty.replaceChildren(document.createTextNode(tr('Try again. Use an up-to-date browser with JavaScript enabled. ','حاول مرة أخرى باستخدام متصفح حديث يدعم جافاسكريبت. ')));const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=tr('Retry','أعد المحاولة');b.addEventListener('click',load);empty.append(b)}
}
readState();languageLink();load();
})();
