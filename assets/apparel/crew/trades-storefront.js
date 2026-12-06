// Public navigation and cross-category trade catalogue; no new checkout or PPE suitability claims.
const trades=[
 ['joiner','Joiners & carpenters','Carpentry, shopfitting and installation',/precision|grip|mechanical|fingerless|power tool|cut protection/i],
 ['electrician','Electricians','Installation and maintenance — not electrical insulation',/precision|fingerless|general grip/i],
 ['plumber','Plumbers & heating engineers','Installation, maintenance and wet conditions',/water|oil|grip|precision/i],
 ['welder','Welders & fabricators','Welding-specific gloves and general workwear',/welding|cut|impact/i],
 ['mechanic','Mechanics & automotive','Workshop handling and maintenance',/mechanical|oil|nitrile|precision|impact|power tool/i],
 ['construction','Builders & groundworkers','Construction and site work',/grip|impact|cut|cold|water|vibration/i],
 ['decorator','Painters & decorators','Finishing, preparation and general handling',/precision|grip|disposable/i],
 ['warehouse','Warehouse & logistics','Stock handling and distribution',/grip|precision|cut|cold/i],
 ['roofing','Roofers & scaffolders','Outdoor work and material handling',/grip|cold|water|cut|impact/i],
 ['landscape','Landscapers & gardeners','Outdoor and grounds maintenance',/grip|cold|water|cut/i],
 ['cleaning','Cleaning & facilities','General maintenance and cleaning; check chemical compatibility',/disposable|water|grip/i],
 ['site','Site managers & supervisors','General workwear and site clothing',/grip|precision/i]
];
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
const href=(key,val)=>'?'+new URLSearchParams({[key]:val}).toString();
const link=(text,url,cls)=>{const a=el('a',text,cls);a.href=url;return a};
const make=(name,category,line,url,detail,extra={})=>({name,category,line,url,detail,...extra});
export function mountTrades({models,crewCatalogue,trouserStyles,footwearProducts,rangeKeys}) {
 const selection=document.getElementById('selection');if(!selection)return;
 const nav=selection.querySelector('.shop-actions');if(!nav)return;
 const tradeNav=link('Trades',href('trade','all'),'shop-cart trades-nav');
 tradeNav.setAttribute('aria-label','Shop by trade');nav.prepend(tradeNav);
 const menu=selection.querySelector('.range-switch');
 if(menu)menu.append(link('Trades',href('trade','all'),'trade-menu-link'),link('Gloves',href('trade','gloves'),'trade-menu-link'));
 const requested=new URLSearchParams(location.search).get('trade');
 if(!requested)return;
 const allowed=new Set(['all','gloves',...trades.map(t=>t[0])]);
 const chosen=allowed.has(requested)?requested:'all';
 tradeNav.setAttribute('aria-current','page');
 const panel=el('section','','trade-browser');panel.id='trade-browser';panel.setAttribute('aria-labelledby','trade-title');
 selection.append(panel);selection.classList.add('trade-mode');
 // Existing shop controls remain functional by taking the visitor back to the normal catalogue route.
 selection.querySelector('header.shop-nav')?.addEventListener('click',event=>{
   const b=event.target.closest('[data-range],[data-shop-jump]');if(!b)return;
   const name=b.dataset.range||b.dataset.shopJump;
   const key=name==='Work trousers'?'trousers':rangeKeys[name];if(!key)return;
   event.preventDefault();event.stopImmediatePropagation();location.href=href('collection',key);
 },true);
 const title=el('h2',chosen==='gloves'?'Work gloves':chosen==='all'?'Shop by trade':trades.find(t=>t[0]===chosen)[1]);title.id='trade-title';panel.append(title);
 panel.append(el('p',chosen==='gloves'?'Browse our upcoming glove range. Not yet available to order.':'Browse existing workwear by occupation. These are catalogue groupings, not certified PPE recommendations. Always check the task-specific risk assessment.','trade-note'));
 const routes=el('nav','','trade-routes');routes.setAttribute('aria-label','Choose a trade or gloves');
 for(const [id,label] of [['all','All trades / products'],...trades,['gloves','All gloves']]){const a=link(label,href('trade',id),'trade-chip');if(chosen===id)a.setAttribute('aria-current','page');routes.append(a)}
 panel.append(routes);
 const filterRow=el('div','','trade-filters');const search=el('input');search.type='search';search.placeholder='Search brand, model or application';search.setAttribute('aria-label','Search products');
 const category=el('select');category.setAttribute('aria-label','Product category');const opt=(s,v)=>{const o=el('option',s);o.value=v;return o};category.append(opt('All categories',''));
 const line=el('select');line.setAttribute('aria-label','Quality line');line.append(opt('All quality lines',''),...['Mandatory','Professional','Quantum'].map(x=>opt(x,x)));
 filterRow.append(search,category,line);panel.append(filterRow);
 const count=el('p','','trade-note');count.setAttribute('role','status');panel.append(count);
 const grid=el('div','','trade-grid');panel.append(grid);
 const products=[];
 for(const m of models)products.push(make(m.name,m.group,m.series?m.series[0].toUpperCase()+m.series.slice(1):'',href('model',m.id),m.detail,{state:'View product'}));
 for(const [slug,{product:p}] of crewCatalogue)products.push(make(p.title+' · '+p.code,p.category,p.qualityLine?p.qualityLine[0].toUpperCase()+p.qualityLine.slice(1):'',href('model',slug),p.description,{state:'View crew quote'}));
 for(const s of trouserStyles){if(s.status==='hidden')continue;if(!s.colours.some(c=>['black','grey','yellow'].includes(c[0])&&(!c[2]||['black','grey','yellow'].includes(c[2]))))continue;products.push(make(s.brand+' '+s.name,'Work trousers',s.qualityLine||'','?collection=trousers&trouser='+encodeURIComponent(s.key),s.purpose,{state:'View trousers'}))}
 for(const p of footwearProducts){if(p.status==='hidden')continue;const slug=p.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');products.push(make(p.name,'Footwear',p.footwearCollection||'','?collection=footwear&model='+encodeURIComponent(slug),p.group,{state:'View footwear'}))}
 const generalLinks=[['Hi-vis','hi-vis'],['PPE & accessories','ppe'],['Crew Packs','crew']];
 const extra=el('nav','','trade-routes');extra.setAttribute('aria-label','Other shop ranges');
 for(const [label,id] of generalLinks)extra.append(link(label,id==='crew'?'./crew-packs.html':href('collection',id),'trade-chip'));panel.append(extra);
 const matchesTrade=p=>{if(chosen==='all')return true;if(chosen==='gloves')return p.category==='Gloves';if(p.category==='Gloves')return trades.find(t=>t[0]===chosen)[3].test(p.detail);if(p.category==='Work trousers'){if(/painter/i.test(p.detail))return chosen==='decorator';return true}return true;};
 function render(){
   const q=search.value.trim().toLowerCase();
   const selected=products.filter(matchesTrade).filter(p=>(!category.value||p.category===category.value)&&(!line.value||p.line===line.value)&&[p.name,p.category,p.detail,p.line,p.colour].join(' ').toLowerCase().includes(q));
   grid.replaceChildren();count.textContent=selected.length+' products and previews';
   for(const p of selected){const a=el('article','','trade-product');a.append(el('p',[p.category,p.line].filter(Boolean).join(' · '),'trade-note'),el('h3',p.name),el('p',p.detail,'trade-note'));
     if(p.colour)a.append(el('p',p.colourPending?'Colour variant awaiting confirmation':p.colour,'trade-note'));
     if(p.packs)a.append(el('p',p.packs,'trade-note'));
     if(p.url)a.append(link(p.state,p.url,'trade-product-link'));else a.append(el('p','Coming soon · price and delivery to be confirmed','trade-status'));
     grid.append(a);
   }
 }
 function categories(){const old=category.value;category.replaceChildren(opt('All categories',''));for(const c of [...new Set(products.filter(matchesTrade).map(p=>p.category))].sort())category.append(opt(c,c));if([...category.options].some(o=>o.value===old))category.value=old;}
 for(const c of [search,category,line])c.addEventListener(c===search?'input':'change',render);
 categories();render();
 const load=el('p','Loading glove previews…','trade-note');panel.append(load);
 fetch('./gloves-public.json').then(r=>{if(!r.ok)throw Error('Gloves unavailable');return r.json()}).then(rows=>{
   for(const p of rows)products.push(make(p.model,'Gloves',p.line,null,p.application,{colour:p.colour,colourPending:p.colourPending,packs:'Proposed '+(p.packOptions||[]).join(' / ')+' '+p.packUnit+(p.unitsPerBox?' · '+p.unitsPerBox+' gloves per box':'')}));
   load.remove();categories();render();
 }).catch(()=>{load.textContent='Glove previews could not load. Please refresh.'});
}
