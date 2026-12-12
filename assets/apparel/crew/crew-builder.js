// NOSMO Crew. Money is always stored as integer pence. All totals are planning estimates.
const $=id=>root.getElementById(id),gbp=n=>Number.isFinite(n)?'£'+(n/100).toFixed(2):'Quote',
 price=s=>{const m=String(s).match(/£([\d,]+)\.(\d\d)/);return m?Number(m[1].replaceAll(',',''))*100+Number(m[2]):null},
 positive=n=>Number.isSafeInteger(n)&&n>0&&n<=10000000?n:null
let host,root,db=new Map(),team=[],current=0,notice='',removed=null
async function catalogue(ctx){
 const result=new Map(),messages=[]
 function add(key,name,cat,p,img,note='',etc={}){
 if(!key||!name||result.has(key))return
 let src=''
 try{let u=new URL(img,location.href);if(img&&['https:','http:'].includes(u.protocol))src=u.href}catch{}
 result.set(key,{key,name,cat,price:positive(p),img:src,note,...etc})
 }
 const read=async url=>{const r=await fetch(url,{cache:'no-cache',signal:AbortSignal.timeout(11000)});if(!r.ok)throw Error(url);return r}
 const gallery=read('./multibrand.html').then(r=>r.text()).catch(()=>null)
 const state=read('https://nosmo-crew-quotes.mateusz-furmanski.chatgpt.site/api/catalogue?gallery=1').then(r=>r.json()).catch(()=>null)
 const packs=read('./crew-packs.html').then(r=>r.text()).catch(()=>null)
 const [text,override,packText]=await Promise.all([gallery,state,packs])
 if(!override?.changes)messages.push('Live listing changes unavailable. Check stock before ordering.')
 const changes=override?.changes||{}
 const source=document.createElement('template')
 if(text)source.innerHTML=text
 if(!source.content.querySelector('#products article'))messages.push('Gallery unavailable. The catalogue is incomplete.')
 for(let card of source.content.querySelectorAll('#products article[data-key]')){
  const d=card.dataset,key=d.key,change=changes[key]||{}
  if(change.hidden)continue
  const label=card.querySelector('.price')?.textContent||'',notes=Array.from(card.querySelectorAll('.small'),e=>e.textContent.trim().replace(/(\d)(Guide|Colours:)/g,'$1 $2')).join(' ')
  const tiers=Array.from(notes.matchAll(/(\d+)\+\s*(£[\d,.]+)\/item/g),m=>[Number(m[1]),price(m[2])]).sort((a,b)=>b[0]-a[0])
  const pack=/5 pairs/i.test(label)?[price(label),price(notes.match(/10 pairs\s*(£[\d,.]+)/)?.[1])]:null
  add(key,card.querySelector('.meta').textContent+' · '+card.querySelector('h2').textContent,change.category||d.category,pack?pack[0]:Number(d.price),card.querySelector('img')?.getAttribute('src'),notes,{pack,tiers,hi:change.hi??(d.hivis==='1'),sizes:change.sizes||d.sizes||'',search:d.search,brand:d.brand})
 }
 function manual(x){
 const key='item:'+x.id,p=changes[key]||{}
 if(!x.id||p.hidden||!ctx.isPublicReference(x))return
 add(key,[x.brand,x.sku,x.name].filter(Boolean).join(' · '),p.category||x.category||'Other',x.route==='quote'?null:x.pricePence,x.photos?.[0],'Current listing',{hi:p.hi??(x.category==='Hi-vis'),sizes:p.sizes||x.sizes||''})
 }
 for(const x of override?.products||[])manual(x)
 if(await ctx.publicCatalogueReady){
 const ids=new Set(ctx.publishedCatalogue.searchItems().map(x=>new URL(x.href,location.href).searchParams.get('listing')))
 if(ids.size){
 const listings=await read('https://nosmo-crew-quotes.mateusz-furmanski.chatgpt.site/api/catalogue').then(r=>r.json()).catch(()=>null)
 if(!listings)messages.push('Some partner listings missing.')
 for(let x of listings?.products||[])if(ids.has(String(x.id)))manual(x)
 }
 }
 else messages.push('Partner feed unavailable.')
 for(const m of ctx.models)add('shop:'+m.id,m.name,m.group,Math.round(ctx.retailPence[m.id]*1.2),m.image,'From · UK VAT estimate, delivery extra',{sizes:m.sizes.join(', ')})
 for(const card of document.querySelectorAll('#hivis-grid article,#order-grid article')){
 const hv=card.hasAttribute('data-hivis'),key=hv?'sku:'+card.querySelector('.order-by-email').hash.slice(1):'shop:'+card.id
 if(!changes[key]?.hidden)add(key,card.querySelector('h3').textContent,hv?'Hi-vis':'T-shirts',price(card.querySelector('.tile-price').textContent),card.querySelector('img').getAttribute('src'),card.querySelector('.order-description p:last-of-type').textContent,{hi:hv})
 }
 for(const v of ctx.trouserVariants){
 let st=ctx.trouserStyles.find(t=>t.key===v.styleKey)
 if(st&&ctx.isPublicReference(st))add(v.id,st.brand+' '+st.key+' · '+st.name+' · '+v.detail,'Trousers',v.price,ctx.outfitTrouserPhoto(st,v).querySelector('img')?.getAttribute('src'),'Indicative unprinted price incl. VAT',{tone:v.tone,hi:/hi-vis/i.test(st.purpose)})
 }
 for(const f of ctx.footwearProducts.filter(ctx.isPublicReference))add('shoe:'+ctx.footwearSlug(f),f.name,'Footwear',Math.round(ctx.footwearGuidePrices[f.name]*100),ctx.supplierImages[f.name]?.[0],'UK retail guide per pair · confirm availability')
 for(const a of ctx.expansionCatalogue){
 if(result.has('sku:'+a.model)||changes['sku:'+a.model]?.hidden)continue
 add('ref:'+a.brand+':'+a.model,a.brand+' · '+a.model,a.category,null,a.image,'Enquiry only · '+(a.price||'price to confirm'),{hi:a.category==='Hi-vis'})
 }
 const sheet=packText?.match(/const packPrices\s*=\s*\{([^;]+)\};/)?.[1]||''
 if(!sheet)messages.push('Printed packs require a quote.')
 for(const [key,a] of Object.entries(ctx.crewProducts)){
 const row=sheet.split(key+':')[1]?.split('}')[0]||''
 const pack=[price(row.match(/\b5:\s*'([^']+)'/)?.[1]),price(row.match(/\b10:\s*'([^']+)'/)?.[1])]
 add('printed:'+key,'Uneek '+a.code+' · '+a.title,'Printed packs',pack[0],ctx.crewProductImage(a),'Left chest print · back extra',{pack})
 }
 notice=messages.join(' ');return result
}
function cost(p,qty){
 if(!p?.price)return {total:null,note:'Quote required'}
 if(p.pack){
  const [five,ten]=p.pack
  if(!five)return {total:null,note:'Confirm pack price'}
  let packs=Math.ceil(qty/5),tens=ten&&ten<2*five?Math.floor(packs/2):0,fives=packs-2*tens
  if(ten&&ten<five&&fives){tens++;fives--}
  const extra=10*tens+5*fives-qty
  return {total:tens*(ten||0)+fives*five,note:[tens?tens+' × 10':'',fives?fives+' × 5':'',extra?extra+' spare':''].filter(Boolean).join(' · ')}
 }
 const unit=p.tiers?.find(([min])=>qty>=min)?.[1]||p.price
 return {total:unit*qty,note:gbp(unit)+' each'}
}
function bill(g){
 let total=0,missing=0,pieces=0
 const lines=g.items.map(i=>{
  const p=db.get(i.key),n=g.n*i.qty,c=cost(p,n)
  if(c.total===null)missing++
  else total+=c.total
  if(i.extra)missing++
  pieces+=n
  return {p,i,n,...c}
 })
 return {total,missing,pieces,lines,avg:total/g.n}
}
const money=(n,m)=>m?(n?gbp(n)+' + quote':'Quote'):gbp(n)
const part=key=>({key,qty:1,variant:'',extra:false})
function example(){
 const samples=[['Installation',15,'sku:DX413','tr-t803-black'],['Service',3,'shop:nosmo-core-tee-black','tr-6251-black-black'],['Transport',3,'sku:ES478','tr-t803-black'],['Warehouse',4,'shop:original-sport-tee','tr-6251-black-black'],['Supervisors',5,'shop:nosmo-long-sleeve-black','tr-t803-black']]
 return samples.map(([name,n,...keys],id)=>({name,n,angle:[.2,-.14,0,.15,-.2][id],items:keys.map(part)}))
}
const rings=[["body", "head", "555962", [[1510, 0, 59, 63, 0], [1570, 0, 63, 65, 0], [1582, 0, 51, 68, -28], [1620, 0, 74, 97, -11], [1670, 0, 83, 101, -7], [1727, 0, 81, 95, 0], [1760, 0, 67, 78, 0], [1782, 0, 38, 51, 0], [1789, 0, 6, 10, 0]], 1, 0], ["pants", "waist", "24262b", [[800, 0, 148, 97, 0], [868, 0, 170, 115, 1], [980, 0, 168, 111, 0], [1040, 0, 156, 109, 0]], 1, 0], ["tee", "jersey", "e8fc28", [[862, 0, 191, 140, 0], [875, 0, 190, 138, 0], [906, 0, 186, 136, 0], [946, 0, 193, 138, 0], [970, 0, 188, 136, 0], [983, 0, 180, 129, 0], [1009, 0, 185, 130, 0], [1050, 0, 176, 121, 0], [1140, 0, 169, 118, 0], [1240, 0, 183, 129, 0], [1330, 0, 205, 141, -4], [1390, 0, 213, 146, -5], [1445, 0, 208, 129, -3], [1490, 0, 186, 105, 0], [1533, 0, 93, 86, 0]], 1, 0.023], ["tee", "neck", "3c4045", [[1519, 0, 100, 91, 0], [1536, 0, 89, 83, 0], [1547, 0, 82, 78, 0]], 1, 0], ["tee", "sleeve", "e8fc28", [[1240, 265, 75, 82, 0], [1300, 253, 77, 89, 0], [1400, 220, 83, 103, 0], [1453, 202, 69, 86, 0], [1490, 177, 42, 54, 0], [1506, 148, 12, 22, 0]], -1, 0.029], ["tee", "sleeve", "e8fc28", [[1240, 265, 75, 82, 0], [1300, 253, 77, 89, 0], [1400, 220, 83, 103, 0], [1453, 202, 69, 86, 0], [1490, 177, 42, 54, 0], [1506, 148, 12, 22, 0]], 1, 0.029], ["long", "jersey", "e8fc28", [[862, 0, 191, 140, 0], [875, 0, 190, 138, 0], [906, 0, 186, 136, 0], [946, 0, 193, 138, 0], [970, 0, 188, 136, 0], [983, 0, 180, 129, 0], [1009, 0, 185, 130, 0], [1050, 0, 176, 121, 0], [1140, 0, 169, 118, 0], [1240, 0, 183, 129, 0], [1330, 0, 205, 141, -4], [1390, 0, 213, 146, -5], [1445, 0, 208, 129, -3], [1490, 0, 186, 105, 0], [1533, 0, 93, 86, 0]], 1, 0.023], ["long", "neck", "3c4045", [[1519, 0, 100, 91, 0], [1536, 0, 89, 83, 0], [1547, 0, 82, 78, 0]], 1, 0], ["long", "sleeve", "e8fc28", [[932, 330, 49, 52, 0], [1040, 313, 58, 61, 0], [1140, 290, 64, 65, 0], [1190, 276, 69, 71, 0], [1240, 265, 75, 82, 0], [1300, 253, 77, 89, 0], [1400, 220, 83, 103, 0], [1453, 202, 69, 86, 0], [1490, 177, 42, 54, 0], [1506, 148, 12, 22, 0]], -1, 0.029], ["long", "sleeve", "e8fc28", [[932, 330, 49, 52, 0], [1040, 313, 58, 61, 0], [1140, 290, 64, 65, 0], [1190, 276, 69, 71, 0], [1240, 265, 75, 82, 0], [1300, 253, 77, 89, 0], [1400, 220, 83, 103, 0], [1453, 202, 69, 86, 0], [1490, 177, 42, 54, 0], [1506, 148, 12, 22, 0]], 1, 0.029], ["body", "arm", "555962", [[722, 341, 22, 29, -26], [755, 340, 40, 48, -24], [827, 339, 45, 54, -17], [910, 333, 36, 37, -10], [965, 326, 40, 42, -5], [1100, 298, 54, 58, 0], [1150, 286, 55, 58, 0], [1220, 267, 56, 61, 0], [1320, 238, 61, 70, 0]], -1, 0], ["pants", "leg", "24262b", [[108, 139, 64, 76, 0], [138, 140, 70, 82, 0], [187, 138, 64, 78, 0], [220, 132, 67, 83, 0], [373, 120, 71, 86, 0], [427, 119, 75, 89, -5], [448, 118, 70, 86, -7], [483, 114, 77, 90, -9], [561, 111, 78, 92, -8], [702, 105, 88, 104, 0], [828, 92, 93, 117, 0], [858, 91, 92, 106, 0]], -1, 0.043], ["body", "boot", "16171b", [[9, 142, 77, 149, -61], [31, 142, 79, 152, -61], [67, 141, 77, 145, -58], [89, 140, 73, 118, -33], [112, 140, 66, 90, -9], [175, 140, 60, 71, 0]], -1, 0], ["body", "arm", "555962", [[722, 341, 22, 29, -26], [755, 340, 40, 48, -24], [827, 339, 45, 54, -17], [910, 333, 36, 37, -10], [965, 326, 40, 42, -5], [1100, 298, 54, 58, 0], [1150, 286, 55, 58, 0], [1220, 267, 56, 61, 0], [1320, 238, 61, 70, 0]], 1, 0], ["pants", "leg", "24262b", [[108, 139, 64, 76, 0], [138, 140, 70, 82, 0], [187, 138, 64, 78, 0], [220, 132, 67, 83, 0], [373, 120, 71, 86, 0], [427, 119, 75, 89, -5], [448, 118, 70, 86, -7], [483, 114, 77, 90, -9], [561, 111, 78, 92, -8], [702, 105, 88, 104, 0], [828, 92, 93, 117, 0], [858, 91, 92, 106, 0]], 1, 0.043], ["body", "boot", "16171b", [[9, 142, 77, 149, -61], [31, 142, 79, 152, -61], [67, 141, 77, 145, -58], [89, 140, 73, 118, -33], [112, 140, 66, 90, -9], [175, 140, 60, 71, 0]], 1, 0]]
function mannequin(canvas,g,index){
 const items=g.items.map(i=>db.get(i.key)).filter(Boolean)
 const upper=items.find(p=>/jacket|fleece|softshell|hood|sweat|vest/i.test(p.cat))||items.find(p=>/shirt|top|sleeve|layers|pack|hi-vis|coverall/i.test(p.cat))
 const leg=items.find(p=>/trousers|shorts|coverall/i.test(p.cat)),shoe=items.find(p=>p.cat==='Footwear')
 const tint=(p,def)=>!p?'535963':p.hi?(/orange|ES47|RT23|PW310/i.test(p.name)?'ff792a':'e2f529'):({navy:'344661',black:'26292d',grey:'737983',stone:'a38969',orange:'fc7420',yellow:'d9eb23'})[p.tone]||def
 const top=tint(upper,/yellow|original sport/i.test(upper?.name)?'f3fa39':/hoodie|sweat/i.test(upper?.name)?'324357':'232629'),bottom=tint(leg,'30353d')
 const long=/jacket|softshell|fleece|hood|sweat|long sleeve|coverall/i.test(upper?.cat+' '+upper?.name)
 const c=canvas.getContext('2d'),sin=Math.sin,cos=Math.cos,A=g.angle,faces=[],scale=[1,.93,1.08,.97,1.04][index%5]
 c.clearRect(0,0,320,570)
 for(let [kind,name,hex,rows,sign,fold] of rings){
  if(kind==='long'&&!long||kind==='tee'&&long||name==='sleeve'&&upper?.cat==='Vests')continue
  const isTop=kind==='tee'||kind==='long',isLeg=kind==='pants'
  let base=isTop?top:isLeg?bottom:name==='boot'&&shoe?'1d2023':'70767b'
  let prev
  for(let [z,x,w,d,y] of rows){
   let row=[]
   for(let k=0;k<=32;k++){
    const t=k*Math.PI/16,r=1+fold*(.45*sin(t*8+z*.028)+.3*cos(t*12-z*.009)),X=(x*sign+w*r*sin(t))*scale,Z=d*r*cos(t)-y
    const p=[160+.295*(X*cos(A)+Z*sin(A)),549-z*.295,Z*cos(A)-X*sin(A)]
    row.push(p)
    if(prev&&k){
     const u=t+A-.098,light=.62+.36*cos(u-.45)+.18*Math.abs(sin(u))**8+.055*cos(z*.054+3*t)
     const pts=[prev[k-1],prev[k],p,row[k-1]]
     const colour=isTop&&upper?.hi&&((z===1240&&name==='jersey')||z===1300||z===1140&&name==='jersey')?'ced0ce':isLeg&&leg?.cat==='Shorts'&&z<=483?'70767b':base
     faces.push([pts.reduce((n,v)=>n+v[2],0),pts,'rgb('+colour.match(/../g).map(s=>Math.round(parseInt(s,16)*light)).join(',')+')'])
    }
   }
   prev=row
  }
 }
 c.lineWidth=1.25
 for(let [,pts,fill] of faces.sort((a,b)=>a[0]-b[0])){
  c.fillStyle=c.strokeStyle=fill;c.beginPath();for(let p of pts)c.lineTo(p[0],p[1]);c.closePath();c.fill();c.stroke()
 }
}
const css=`
*{box-sizing:border-box} [hidden]{display:none!important}
dialog{margin:0;max-width:none;max-height:none;width:100%;height:100dvh;padding:0;border:0;background:#101212;color:#f6f7f6;font:14px/1.45 Arial,sans-serif;color-scheme:dark;overscroll-behavior:contain}
header,.line,nav,.tools,.stats{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header,nav{justify-content:space-between}header{padding:14px 3vw;border-bottom:1px solid #343635}
b,h1,h2,p{margin:0}b{font-size:23px;letter-spacing:-1px}em{font:12px monospace;letter-spacing:1.5px;color:#dcff3e}
main{margin:auto;max-width:1580px;padding:26px 3vw 60px}h1{font-size:clamp(26px,3.2vw,47px);line-height:1.1;letter-spacing:-1.4px;margin:6px 0 10px}
button,input,select,.open{border-radius:7px;padding:10px;background:#252929;border:1px solid #434848;color:inherit;font:inherit;min-width:0;max-width:100%}button,.open,summary{cursor:pointer}
button:hover,.open:hover,button.on{border-color:#dafc48}button:disabled{opacity:.4;cursor:default}button.primary{background:#dbff40;color:#111;font-weight:bold;border-color:#dbff40}
p,small{color:#b7bebe}small{display:block;font-size:12px}strong{display:block;line-height:1.3}a{color:#dbff40}
.stats{gap:22px}.stats span{border-left:1px solid #464949;padding-left:18px;color:#b7bebe;font-size:12px}.stats strong{font-size:clamp(20px,2vw,31px);color:#fff}.stats span:last-child strong,.lime{color:#dbff40}
#groups{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:12px 0}
article,.panel{border-radius:12px;border:1px solid #393d3e;background:#1c1f20;min-width:0;overflow:hidden}article.selected{border-color:#dbff40}
.stage{position:relative;background:radial-gradient(ellipse at center,#545c61,#282d30);cursor:grab}.stage span{position:absolute;left:12px;top:10px;color:#dbff40;font:12px monospace}.stage:after{content:'';position:absolute;bottom:1%;left:16%;width:68%;height:5%;background:radial-gradient(ellipse,#0008,transparent 70%);pointer-events:none}
canvas{display:block;width:100%;height:clamp(164px,26vh,294px);object-fit:contain;touch-action:pan-y}
.pad{padding:13px}.pad>input{background:transparent;border:0;padding:0;width:100%;font-size:17px;font-weight:bold}.pad small{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.step{display:flex;margin:12px 0;align-items:center;justify-content:space-between;gap:5px}.step div{display:flex}.step input,.step button{width:33px;padding:5px;text-align:center;border-radius:4px}.step input{width:49px;appearance:textfield;color:#dcff41}.step input::-webkit-inner-spin-button{appearance:none}
.pair{display:flex;justify-content:space-between;gap:5px;font-size:13px;margin:6px 0;flex-wrap:wrap}
.actions{display:flex;gap:5px;margin-top:12px}.actions button{font-size:13px;padding:9px 8px;flex:1}
nav{margin:22px 0 10px}.panel{padding:16px;margin-top:15px}.split{display:grid;grid-template-columns:1fr 1.15fr;gap:16px}h2{font-size:20px;overflow-wrap:anywhere;margin:0 0 8px}
.entry{display:flex;align-items:center;gap:10px;border-top:1px solid #383d3e;padding:12px 0}.entry>div{flex:1;min-width:0;overflow-wrap:anywhere}.entry img{width:58px;height:72px;border-radius:5px;object-fit:contain;background:#fff}.entry button{padding:7px 9px}
.entry input[type=number]{width:62px;padding:6px}.entry label{font-size:12px}.variant{width:100%;padding:6px;margin:7px 0}
#running{position:sticky;top:0;z-index:3;background:#181c1c;border-block:1px solid #434748;padding:10px 3vw;font-size:14px;display:flex;flex-wrap:wrap;gap:5px 22px;justify-content:space-between}#results{overflow:auto;max-height:560px;padding-right:6px}#results .entry{min-height:85px}.tools>*{flex:1}#find{width:100%;margin-bottom:9px}
#status{color:#ffcc81;margin:12px 0}.cost{margin:12px 0 4px;font-size:18px}.txt{color:#adb5b9;font-size:12px;margin:12px 0}
@media(max-width:1100px){#groups{grid-template-columns:repeat(3,minmax(0,1fr))}.stats{margin-top:10px}}
@media(max-width:740px){#groups{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.split{grid-template-columns:minmax(0,1fr)}.stats{gap:10px}.stats span{padding-left:9px}.stats strong{font-size:19px}.pad,.panel{padding:10px}.step{flex-wrap:wrap}.actions button,button,.open{padding:8px 6px;font-size:12px}.actions{flex-wrap:wrap}.step input{width:41px}.step button{width:28px}.pair{font-size:12px}header{gap:6px}main{padding-top:14px}.entry img{width:42px;height:53px}.tools{display:grid;grid-template-columns:1fr 1fr}.line{gap:6px}}
`
const html=`<style>${css}</style><dialog aria-label="Outfit your crew">
<header><div><b>NOSMO</b>　<em>CREW</em></div><div class=line><label class=open>Load plan<input id=load type=file accept=".json" hidden></label><button id=save>Save plan</button><button id=csv>Export CSV ↓</button><button class="primary quote">Email for a quote</button><button id=close>Back to shop ×</button></div></header>
<main><div id=status role=status>Loading shop catalogue…</div><div id=body hidden>
<nav><div><h1>Outfit your crew</h1><p>Build a kit once. Choose how many people wear it.</p></div>
<div class=stats><span>People<strong id=count></strong></span><span>Average / person<strong id=average></strong></span><span>Crew estimate<strong id=total></strong></span></div></nav>
<p id=scope></p>
<nav><div class=line><button id=new>＋ New group</button><button id=spin>Turn all ↻</button><button id=undo disabled>Undo removal</button></div><div class=line><button id=example>30-person example</button><button id=empty>Start empty</button></div></nav>
<div id=groups></div>
<small>Drag to rotate. The mannequin only illustrates the main layers. Check the listed items and product photos for the actual kit. Copy starts an independent group of one.</small>
<div id=running aria-live=polite></div><div class=split id=editor style='scroll-margin:112px'><div class=panel><h2 id=title></h2><div class=line><button id=add>Browse items</button><button id=remove>Remove group</button></div><div id=kit></div><div id=amount class=cost></div><small id=detail></small></div>
<div class=panel id=catalog style="scroll-margin:106px"><h2>Shop catalogue</h2><input id=find type=search placeholder="Search product, brand or SKU" aria-label="Search products">
<div class=tools><select id=cat aria-label="Category"></select><select id=brand aria-label="Brand"></select></div>
<p class=txt id=matches></p><div id=results></div></div></div>
<div class=panel><strong>How the estimate works</strong><p>GBP guide prices, not a final offer. Items per person are multiplied by headcount. Quantity rates and whole packs are worked out separately for each product in each group. The per-person share is rounded for display. No unlisted discount, VAT, delivery or branding charge is added. Confirm mixed sizes, availability and final charges before ordering.</p><p>Extra decoration needs a quote and approval. This planner does not certify PPE or approve print locations. Files stay on your device. Save before leaving.</p><p><button class="primary quote">Email this plan for a quote</button></p><small>Opens your email app. Nothing is sent until you press send.</small></div>
</div></main></dialog>`
const el=(tag,text,cls)=>{const a=document.createElement(tag);if(text!=null)a.textContent=text;if(cls)a.className=cls;return a}
function button(text,fn,cls){const a=el('button',text,cls);a.onclick=fn;return a}
function quantity(obj,field,label,onChange,max=9999){
 const n=el('input');n.type='number';n.min=1;n.max=max;n.value=obj[field];n.setAttribute('aria-label',label)
 n.oninput=()=>{if(n.validity.valid&&n.value){obj[field]=Number(n.value);onChange()}}
 n.onchange=()=>{n.value=obj[field]};n.onblur=n.onchange;return n
}
function draw(){
 $('groups').replaceChildren()
 team.forEach((g,k)=>{
 const card=el('article',null,k===current?'selected':''),stage=el('div',null,'stage'),cv=el('canvas')
 cv.width=320;cv.height=570;stage.append(el('span',String(k+1).padStart(2,'0')),cv);mannequin(cv,g,k)
 let last;cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);last=e.clientX}
 cv.onpointermove=e=>{if(last!=null){g.angle+=(e.clientX-last)*.025;last=e.clientX;mannequin(cv,g,k)}};cv.onlostpointercapture=()=>last=null
 const pad=el('div',null,'pad'),name=el('input');name.maxLength=42;name.value=g.name;name.setAttribute('aria-label','Group '+(k+1)+' name')
 name.oninput=()=>{g.name=name.value.trim()||'Group '+(k+1);totals()};name.onblur=()=>name.value=g.name
 const info=el('small'),step=el('div',null,'step'),controls=el('div')
 const qty=quantity(g,'n','People in group '+(k+1),totals)
 const change=d=>{qty.value=g.n=Math.max(1,Math.min(9999,g.n+d));totals()}
 controls.append(button('−',()=>change(-1)),qty,button('+',()=>change(1)))
 step.append('People',controls)
 const actions=el('div',null,'actions'),copy=button('Copy',()=>{
 if(team.length>=9)return
 const c=structuredClone(g);c.name=g.name.slice(0,34)+' · copy';c.n=1;c.items.forEach(i=>i.variant='')
 team.splice(k+1,0,c);current=k+1;draw()
 })
 copy.disabled=team.length>=9
 actions.append(button('Edit kit',()=>{current=k;draw();$('editor').scrollIntoView({block:'start'})},'primary'),copy)
 pad.append(name,info,step)
 for(let label of ['Per person','Group']){let p=el('div',null,'pair');p.append(label,el('strong',null,label==='Group'?'lime':''));pad.append(p)}
 pad.append(actions);card.append(stage,pad);$('groups').append(card)
 })
 $('new').disabled=team.length>=9;$('remove').disabled=team.length===1;$('undo').disabled=!removed||team.length>=9
 renderKit();totals();results()
}
function totals(){
 $('matches').textContent=$('matches').textContent.split(' · adding to ')[0]+' · adding to '+team[current].name
 let n=0,t=0,m=0
 team.forEach((g,k)=>{
 const b=bill(g),card=$('groups').children[k],vals=card.querySelectorAll('strong')
 vals[0].textContent=money(b.avg,b.missing);vals[1].textContent=money(b.total,b.missing)
 const desc=card.querySelector('small')
 desc.textContent=g.items.map(i=>db.get(i.key)?.name||i.key).join(' • ')||'Empty kit';desc.title=desc.textContent
 n+=g.n;t+=b.total;m+=b.missing
 if(k===current){
 $('title').textContent=g.name+' · '+g.n+' people'
 $('amount').textContent=money(b.avg,b.missing)+' / person  ·  '+money(b.total,b.missing)+' group'
 $('detail').textContent=b.pieces+' items required · '+(b.missing?'Partial estimate. Quote needed.':'Guide prices only.')
 b.lines.forEach((l,i)=>{const s=$('kit').children[i].querySelector('.subtotal');s.textContent=l.n+' needed · '+l.note+' · '+money(l.total,l.total===null||l.i.extra)})
 }
 })
 $('count').textContent=n;$('average').textContent=money(t/n,m);$('total').textContent=money(t,m)
 let chosen=team[current],b=bill(chosen)
 const top=$('running')
 top.replaceChildren(el('strong',chosen.name+' · '+money(b.avg,b.missing)+' / person'),el('strong',chosen.n+' people · '+money(b.total,b.missing)),el('strong','Crew · '+money(t,m),'lime'))
 const empty=team.filter(a=>!a.items.length).length
 $('scope').textContent=(m?'Partial estimate · '+m+' lines or extras need a quote. ':'')+(empty?empty+' empty group(s) included in headcount. ':'')+'Prices shown in GBP. Delivery and personalisation depend on the product.'
}
function row(p){
 let r=el('div',null,'entry'),d=el('div')
 if(p.img){let img=el('img');img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();img.src=p.img;r.append(img)}
 d.append(el('strong',p.name),el('small',p.cat+(p.sizes?' · '+p.sizes:'')));r.append(d);return [r,d]
}
function renderKit(){
 const g=team[current];$('kit').replaceChildren()
 if(!g.items.length)$('kit').append(el('p','Choose a product to start this kit.','txt'))
 g.items.forEach((i,k)=>{
 const p=db.get(i.key)||{name:i.key,cat:'Unavailable · replace this item'}
 const [r,d]=row(p),line=el('div',null,'line'),n=quantity(i,'qty','Units per person for '+p.name,totals,999)
 line.append(n,el('small','per person'),button('Remove',()=>{g.items.splice(k,1);draw()}))
 let v=el('input');v.className='variant';v.placeholder='Sizes / colours, e.g. 2 M, 3 L';v.maxLength=150;v.value=i.variant;v.setAttribute('aria-label','Sizes and colours for '+p.name);v.oninput=()=>i.variant=v.value
 let label=el('label'),check=el('input');check.type='checkbox';check.checked=i.extra;check.onchange=()=>{i.extra=check.checked;totals()}
 label.append(check,' Extra logo / print · quote')
 d.append(line,v,label,el('strong',null,'subtotal'));$('kit').append(r)
 })
}
function results(){
 let term=$('find').value.toLowerCase().trim().split(/\s+/)
 const rows=[...db.values()].filter(p=>(!$('cat').value||p.cat===$('cat').value)&&(!$('brand').value||p.brand===$('brand').value)&&term.every(t=>[p.key,p.name,p.search,p.cat,p.hi?'hi-vis hi vis':''].join(' ').toLowerCase().includes(t)))
 $('matches').textContent=rows.length+' of '+db.size+' products · adding to '+team[current].name
 const list=$('results'),pos=list.scrollTop;list.replaceChildren()
 let at=0
 function more(){
  for(let p of rows.slice(at,at+30)){
   const [r,d]=row(p)
   d.append(el('small',p.note),el('strong',p.pack&&p.price?gbp(p.price)+' / 5'+(p.pack[1]?' · '+gbp(p.pack[1])+' / 10':''):gbp(p.price),'lime'))
   const existing=team[current].items.find(i=>i.key===p.key)
   const add=button(existing?'＋1':'Add',()=>{
    let g=team[current],i=g.items.find(i=>i.key===p.key)
    if(i)i.qty=Math.min(999,i.qty+1);else g.items.push(part(p.key))
    add.textContent='＋1';renderKit();totals();mannequin($('groups').children[current].querySelector('canvas'),g,current)
   });add.setAttribute('aria-label','Add '+p.name);r.append(add);list.append(r)
  }
  at+=30
  if(at<rows.length){let next=button('More products',()=>{next.remove();more()});list.append(next)}
 }
 more();list.scrollTop=pos
}
function download(name,text,type){
 const a=el('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
}
function exportCSV(){
 const table=[['Group','People','Product','Key','Each','Required','Sizes / colours','Price basis','Line GBP','Extra print','Average GBP','Group GBP','Status']]
 let sum=0,people=0,missing=0
 for(let g of team){
  let b=bill(g);sum+=b.total;people+=g.n;missing+=b.missing
  for(let l of b.lines)table.push([g.name,g.n,l.p?.name||'Unavailable',l.i.key,l.i.qty,l.n,l.i.variant,l.note,l.total===null?'Quote':(l.total/100).toFixed(2),l.i.extra?'Quote':'','','','Guide'])
  table.push([g.name,g.n,'Group subtotal','','','','','','','',(b.avg/100).toFixed(2),(b.total/100).toFixed(2),b.missing?'Partial':g.items.length?'Estimate':'Empty'])
 }
 table.push(['CREW',people,'Total','','','','','','','',(sum/people/100).toFixed(2),(sum/100).toFixed(2),missing?'Partial':'Estimate'])
 const escape=s=>'"'+String(s).replace(/^\s*[=+@-]/,"'$&").replaceAll('"','""')+'"'
 download('NOSMO-crew.csv','\ufeff'+table.map(r=>r.map(escape).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
async function emailQuote(){
 const lines=['Hello NOSMO, please quote this crew kit.','','Name / company:','Delivery postcode:','']
 let sum=0,missing=0,people=0
 for(const g of team){
  const b=bill(g);sum+=b.total;missing+=b.missing;people+=g.n
  lines.push(g.name+' - '+g.n+(g.n===1?' person':' people'))
  for(const l of b.lines)lines.push('- '+(l.p?.name||l.i.key)+', '+l.i.qty+' per person ('+l.n+' total)'+(l.i.variant?', sizes/colours: '+l.i.variant:'')+(l.i.extra?', extra logo/print':''))
  if(!b.lines.length)lines.push('- no items chosen yet')
  lines.push('')
 }
 lines.push('People: '+people,'Site guide estimate: '+money(sum,missing))
 const text=lines.join('\n'),mail=body=>'mailto:hello@nosmo.tech?subject='+encodeURIComponent('Crew kit quote - '+people+(people===1?' person':' people'))+'&body='+encodeURIComponent(body)
 let url=mail(text)
 // Some mail apps cut off long mailto links, so long plans travel by clipboard or file.
 if(url.length>1800){
  let body='Hello NOSMO, please quote my crew kit. I have pasted the plan below:\n\n'
  try{await navigator.clipboard.writeText(text);$('status').textContent='Plan copied. Paste it into the email to hello@nosmo.tech.'}
  catch{download('NOSMO-quote.txt',text,'text/plain;charset=utf-8');body='Hello NOSMO, please quote my crew kit. I have attached NOSMO-quote.txt.';$('status').textContent='Plan downloaded. Attach NOSMO-quote.txt to the email to hello@nosmo.tech.'}
  $('status').scrollIntoView({block:'center'})
  url=mail(body)
 }
 location.href=url
}
function loadPlan(o){
 let rows=o.groups
 if(o.version==='crew-09'){
  const keys={'T803':'tr-t803-black','6251':'tr-6251-black-black','awdis-jc001-yellow':'sku:JC001','awdis-jc001-black':'sku:JC001','nosmo-long-sleeve-black':'shop:nosmo-long-sleeve-black'}
  rows=o.list.map(a=>({name:a.name,n:a.num,angle:a.angle,items:a.items.map(p=>({
   key:keys[p.sku]||'sku:'+p.sku,qty:1,extra:p.image!=null||p.brand||p.values.patch!=='0'||p.values.style!=='0',
   variant:(p.sku==='awdis-jc001-yellow'?'Electric Yellow · ':p.sku==='awdis-jc001-black'?'Jet Black · ':'')+p.counts.map((n,k)=>n?n+' '+['XS','S','M','L','XL','2XL'][k]:'').filter(Boolean).join(', ')
  }))}))
 }else if(o.version!=='nosmo-crew-10')throw Error()
 if(!Array.isArray(rows)||!rows.length||rows.length>9)throw Error()
 const clean=rows.map(a=>{
 if(typeof a.name!=='string'||a.name.length>42||!Number.isInteger(a.n)||a.n<1||a.n>9999||!Array.isArray(a.items)||a.items.length>1500)throw Error()
 return {name:a.name,n:a.n,angle:Number.isFinite(a.angle)?a.angle:0,items:a.items.map(i=>{
 if(typeof i.key!=='string'||!i.key||i.key.length>160||!Number.isInteger(i.qty)||i.qty<1||i.qty>999||typeof i.variant!=='string'||i.variant.length>150)throw Error()
 return {key:i.key,qty:i.qty,variant:i.variant,extra:!!i.extra}
 })}
 })
 team=clean;current=0;removed=null;draw()
 $('status').textContent=notice+(o.version==='crew-09'?' Studio 09 quantities and base references imported. Artwork excluded. Confirm exact base models and print charges.':' Plan re-priced at current catalogue rates.')
}
function launch(){
 $('body').hidden=false;$('status').textContent=notice
 for(let p of db.values())p.brand=p.brand||p.name.split(' · ')[0].split(' ')[0]
 for(let field of ['cat','brand']){
 let select=$(field);select.add(new Option(field==='cat'?'All categories':'All brands',''))
 for(let v of [...new Set([...db.values()].map(p=>p[field]))].sort())select.add(new Option(v,v))
 select.onchange=()=>{$('results').scrollTop=0;results()}
 }
 $('find').oninput=()=>{$('results').scrollTop=0;results()}
 $('save').onclick=()=>download('NOSMO-plan.json',JSON.stringify({version:'nosmo-crew-10',groups:team}),'application/json')
 $('load').onchange=async e=>{try{let f=e.target.files[0];if(!f||f.size>130000000)throw Error();let o=JSON.parse(await f.text());if(confirm('Replace the current groups with this plan?'))loadPlan(o)}catch{$('status').textContent='Invalid crew plan.'}finally{$('load').value=''}}
 $('csv').onclick=exportCSV
 for(const q of root.querySelectorAll('.quote'))q.onclick=emailQuote
 $('spin').onclick=()=>{team.forEach((g,i)=>{g.angle+=Math.PI;mannequin($('groups').children[i].querySelector('canvas'),g,i)})}
 $('new').onclick=()=>{if(team.length>=9)return;team.push({name:'Group '+(team.length+1),n:1,items:[],angle:0});current=team.length-1;draw();$('editor').scrollIntoView()}
 $('remove').onclick=()=>{if(team.length===1)return;removed=[current,team.splice(current,1)[0]];current=Math.min(current,team.length-1);draw()}
 $('undo').onclick=()=>{if(removed&&team.length<9){current=Math.min(removed[0],team.length);team.splice(current,0,removed[1]);removed=null;draw()}}
 $('add').onclick=()=>{$('catalog').scrollIntoView();$('find').focus({preventScroll:true})}
 for(let k of ['empty','example'])$(k).onclick=()=>{if(confirm('Replace all current groups?')){current=0;removed=null;team=k==='empty'?[{name:'Group 1',n:1,angle:0,items:[]}]:example();draw()}}
 team=example();draw()
}
export async function openPlanner(ctx){
 if(host){if(!root.querySelector('dialog').open)root.querySelector('dialog').showModal();return}
 host=el('div');document.body.append(host);root=host.attachShadow({mode:'open'});root.innerHTML=html
 const dialog=root.querySelector('dialog');dialog.showModal()
 $('close').onclick=()=>{if(ctx.snapshot)location.href='https://nosmotechnology.co.uk/assets/apparel/crew/';else dialog.close()}
 try{
 if(ctx.snapshot){db=new Map(ctx.snapshot.map(p=>[p.key,p]));notice='Saved catalogue snapshot · check the live store for current prices.'}
 else db=await catalogue(ctx)
 launch()
 }catch(err){console.error(err);$('status').textContent='Catalogue failed to load. Reload the shop to retry.'}
}
