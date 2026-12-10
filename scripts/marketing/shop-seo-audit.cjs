// Static, dependency-free marketing audit. No network, deployment or commercial writes.
// Run from checkout root: node scripts/marketing/shop-seo-audit.cjs
// Scope: explicitly listed public shop pages, not a general HTML parser or a browser test.
const fs=require("node:fs");
const audit=function audit(input){
 const root="assets/apparel/crew/",host="https://"+input["CNAME"].trim(),pages=["index.html","crew-packs.html","hi-vis.html","gloves.html","multibrand.html"],issues=[];
 const urls=[...input["sitemap.xml"].matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1].trim());
 const blocked=[...input["robots.txt"].matchAll(/^Disallow:\s*(.+)$/gm)].map(m=>m[1].trim());
 if(new Set(urls).size!==urls.length)issues.push("Duplicate sitemap URL");
 if(urls.some(u=>!u.startsWith(host+"/")||blocked.some(b=>u.slice(host.length).startsWith(b))))issues.push("Wrong host or blocked sitemap entry");
 if(!input["robots.txt"].includes("Sitemap: "+host+"/sitemap.xml"))issues.push("robots sitemap mismatch");
 const titles=[],descriptions=[];
 const results=pages.map(page=>{
  const html=input[root+page],head=html.match(/<head\b[^>]*>[\s\S]*?<\/head>/i)?.[0]||"";
  const attrs=(tag,k)=>tag.match(new RegExp("(?:^|\\s)"+k+"\\s*=\\s*([\"'])(.*?)\\1","i"))?.[2];
  const tags=(s,re)=>[...s.matchAll(re)].map(m=>m[0]);
  const meta=tags(head,/<meta\b[^>]*>/gi),links=tags(head,/<link\b[^>]*>/gi);
  const title=head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim()||"";
  const getMeta=(key,val)=>meta.find(t=>attrs(t,key)?.toLowerCase()===val);
  const desc=attrs(getMeta("name","description")||"","content")||"";
  const canonical=links.filter(t=>attrs(t,"rel")?.toLowerCase()==="canonical").map(t=>attrs(t,"href"));
  const og=attrs(getMeta("property","og:url")||"","content");
  const expected=host+"/"+root+(page==="index.html"?"":page);
  if(canonical.length!==1||canonical[0]!==expected||og!==expected||!urls.includes(expected))issues.push(page+": canonical/og/sitemap mismatch");
  if(!title||!desc)issues.push(page+": missing title or description");
  if(/noindex/i.test(attrs(getMeta("name","robots")||"","content")||""))issues.push(page+": noindex");
  if(!getMeta("name","viewport"))issues.push(page+": missing viewport");
  titles.push(title);descriptions.push(desc);
  const clean=html.replace(/<!--[\s\S]*?-->/g,"").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,"").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"");
  const imgs=tags(clean,/<img\b[^>]*>/gi),anchors=tags(clean,/<a\b[^>]*>/gi);
  const h1=tags(clean,/<h1\b[^>]*>/gi).length;
  const articleCount=tags(clean,/<article\b[^>]*>/gi).length;
  let products=0,offers=0,invalidJson=0;
  for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){
   try{const j=JSON.parse(m[1]);for(const x of (Array.isArray(j)?j:j["@graph"]||[j]))if(x["@type"]==="Product"){products++;if(x.offers)offers++;}}
   catch{invalidJson++;}
  }
  if(invalidJson)issues.push(page+": malformed JSON-LD");
  const missingAlt=imgs.filter(t=>attrs(t,"alt")===undefined).length;
  if(missingAlt)issues.push(page+": missing img alt attribute");
  return {page,htmlChars:html.length,h1,images:imgs.length,missingAlt,emptyAlt:imgs.filter(t=>attrs(t,"alt")==="").length,lazy:imgs.filter(t=>attrs(t,"loading")==="lazy").length,explicitDimensions:imgs.filter(t=>attrs(t,"width")&&attrs(t,"height")).length,hrefs:anchors.filter(t=>attrs(t,"href")).length,articles:articleCount,products,offers};
 });
 if(new Set(titles).size!==titles.length||new Set(descriptions).size!==descriptions.length)issues.push("Duplicate page title or description");
 return {sitemapURLs:urls.length,blockedRules:blocked.length,issues,results};
};
const paths=["sitemap.xml","robots.txt","CNAME","assets/apparel/crew/index.html","assets/apparel/crew/crew-packs.html","assets/apparel/crew/hi-vis.html","assets/apparel/crew/gloves.html","assets/apparel/crew/multibrand.html"];
const input=Object.fromEntries(paths.map(p=>[p,fs.readFileSync(p,"utf8")]));
const result=audit(input);
console.log(JSON.stringify(result,null,2));
if(result.issues.length)process.exitCode=1;
