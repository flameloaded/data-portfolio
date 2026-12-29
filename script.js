const $ = (selector) => document.querySelector(selector);
const filters = ["All", ...new Set(projects.flatMap(p=>[p.category]))];
const container = $("#project-grid");
let active="All";
function node(tag, cls, content) {
  const el=document.createElement(tag); if(cls) el.className=cls; if(content!==undefined) el.textContent=content; return el;
}
function safeLink(url){try{let u=new URL(url,location.href);return ["http:","https:"].includes(u.protocol)?u.href:null}catch{return null}}
function render(){
  container.replaceChildren();
  for(const p of projects.filter(p=>active==="All"||p.category===active)){
    const card=node("article","project-card");
    const visual=node("div","project-visual "+({"Excel":"green","SQL":"blue","Python":"violet","Power BI":"amber"}[p.category]||"blue"));
    if(p.image){const img=node("img");img.src=p.image;img.alt=p.title;visual.append(img)}else{visual.append(node("div","visual-label",p.visual||p.category),node("div","visual-category",p.category))}
    const body=node("div","project-body");
    body.append(node("p","project-context",p.context),node("h3","",p.title),node("p","summary",p.summary));
    const tags=node("div","chips"); p.tools.forEach(t=>tags.append(node("span","",t)));body.append(tags);
    const b=node("button","detail-button","View details");b.type="button";b.addEventListener("click",()=>openDetail(p,b));body.append(b);
    card.append(visual,body);container.append(card)
  }
  if(!container.childElementCount)container.append(node("p","","No work examples match this filter."));
  document.querySelectorAll(".filter-button").forEach(b=>b.setAttribute("aria-pressed",String(b.textContent===active)));
}
for(const f of filters){const b=node("button","filter-button",f);b.type="button";b.addEventListener("click",()=>{active=f;render()});$("#filters").append(b)}
const dialog=$("#details");let lastButton;
function openDetail(p,button){
  lastButton=button;const body=$("#detail-content");body.replaceChildren();
  body.append(node("p","eyebrow",p.evidence),node("h2","",""+p.title));body.lastChild.id="detail-title";
  body.append(node("p","muted",p.context));
  for(const [label,val] of [["Business problem",p.problem],["Approach",p.approach],["Findings / contribution",p.outcome]]){body.append(node("h3","",label),node("p","",val))}
  for(const [label,url] of [["GitHub repository",p.github],["View dashboard",p.dashboard]]){if(url&&safeLink(url)){let a=node("a","detail-link",label);a.href=safeLink(url);a.target="_blank";a.rel="noopener noreferrer";body.append(a)}}
  dialog.showModal();
}
$(".close").addEventListener("click",()=>dialog.close());dialog.addEventListener("close",()=>lastButton?.focus());dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
const nav=$(".nav-toggle");nav.addEventListener("click",()=>{let next=nav.getAttribute("aria-expanded")!=="true";nav.setAttribute("aria-expanded",String(next));$("#nav").classList.toggle("open",next)});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>{nav.setAttribute("aria-expanded","false");$("#nav").classList.remove("open")}));
render();
