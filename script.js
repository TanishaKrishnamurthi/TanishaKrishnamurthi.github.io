/* All website behaviour uses ordinary browser JavaScript. */
const isProject = document.body.dataset.page === "project";
const root = isProject ? "../../" : "";
const $ = (selector) => document.querySelector(selector);
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
/* Brand logos are bundled locally; conceptual/unbranded skills use a small symbol. */
const skillLogos = {
  "Python":"python", "C":"c", "JavaScript":"javascript", "Kotlin":"kotlin",
  "Scikit-learn":"scikitlearn", "TensorFlow":"tensorflow", "LangGraph":"langgraph",
  "OpenAI API":"openai", "Gemini API":"gemini", "Streamlit":"streamlit", "PyTorch":"pytorch",
  "Ollama":"ollama", "HTML":"html", "CSS":"css", "React.js":"react", "React":"react",
  "Node.js":"nodejs", "Express.js":"express", "Flask":"flask", "FastAPI":"fastapi",
  "Microsoft Azure":"azure", "Azure":"azure", "Azure Virtual Machines":"azure",
  "Terraform (HCL)":"terraform", "Terraform":"terraform", "Argo CD":"argocd",
  "GitHub Actions":"githubactions", "MySQL":"mysql", "PostgreSQL":"postgresql", "ChromaDB":"chromadb",
  "Git":"git", "GitHub":"github", "Gitea":"gitea", "Linux":"linux", "SSH":"ssh",
  "Keycloak SSO (familiarity)":"keycloak", "VS Code":"vscode", "Postman":"postman",
  "Google Colab":"googlecolab", "Jupyter Notebook":"jupyter", "Jupyter":"jupyter",
  "Claude Code":"claude", "OpenAI Codex CLI":"openai", "TypeScript":"typescript",
  "Keras":"keras", "Pandas":"pandas", "Jetpack Compose":"jetpackcompose", "Stability AI API":"stabilityai"
};
const conceptMarks={"BERT":"BERT","REST APIs":"API","VNets":"VNET","NSGs":"NSG","CI/CD":"CI","GitOps":"GIT","Branch management":"BR","Pull requests":"PR","Qwen":"Q","OCR":"OCR","LSTM":"LSTM","NLP":"NLP","RAG":"RAG","AI Agents":"AI"};
const tags = (items, visual=false) => '<div class="tag-row'+(visual?' skill-tiles':'')+'">'+items.map(item=>{
  if(!visual)return '<span class="tag">'+escapeHtml(item)+'</span>';
  const logo=skillLogos[item];
  return '<span class="skill-tile">'+(logo?'<span class="skill-logo"><img src="'+asset("assets/logos/"+logo+".svg")+'" alt="" loading="lazy"></span>':'<span class="skill-logo concept-logo" aria-hidden="true">'+escapeHtml(conceptMarks[item]||item.split(" ").map(w=>w[0]).join("").slice(0,3).toUpperCase())+'</span>')+'<span>'+escapeHtml(item)+'</span></span>';
}).join("")+'</div>';
const asset = path => /^(https?:\/\/|data:)/i.test(path) ? path : root + path;
const urlFor = slug => root + "projects/" + slug + "/index.html";
const icons = {code:"&lt;/&gt;",brain:"✳",web:"▦",cloud:"☁",database:"▤",terminal:"&gt;_",education:"◇",award:"✧"};
const external = (url,text,cls="") => '<a href="'+escapeHtml(url)+'" class="'+cls+'" target="_blank" rel="noopener noreferrer">'+escapeHtml(text)+'</a>';

function renderHeader(){
  const sections=["About","Skills","Projects","Experience","Certifications"];
  const home=root+"index.html";
  $("#site-header").innerHTML='<nav class="nav container" aria-label="Main navigation">'+
    '<a class="brand" href="'+home+'"><span class="brand-mark" aria-hidden="true">TK</span><span>'+escapeHtml(portfolio.shortName)+'</span></a>'+
    '<div class="nav-links" id="nav-links">'+sections.map(s=>'<a href="'+(isProject?home:"")+'#'+s.toLowerCase()+'">'+s+'</a>').join("")+
    '<a href="'+(isProject?home:"")+'#contact" class="mobile-contact">Contact</a></div>'+
    '<a class="nav-contact" href="'+(isProject?home:"")+'#contact">Get in touch ↗</a><button type="button" class="menu-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation">☰</button></nav>';
  const menu=$(".menu-toggle"), links=$("#nav-links");
  function close(){menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation");links.classList.remove("open");menu.textContent="☰";}
  menu.addEventListener("click",()=>{if(links.classList.contains("open"))close();else{links.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Close navigation");menu.textContent="×";}});
  links.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
  document.addEventListener("keydown",e=>{if(e.key==="Escape") close();});
  $("#site-footer").innerHTML='<div class="container footer-inner"><span>© '+new Date().getFullYear()+' '+escapeHtml(portfolio.shortName)+'</span><div>'+external(portfolio.github,"GitHub ↗")+' &nbsp; · &nbsp; '+external(portfolio.linkedin,"LinkedIn ↗")+'</div></div>';
}
function renderCard(p){
  return '<article class="project-card" style="--project-accent:'+p.color+'">'+
    '<a class="project-art-link" href="'+urlFor(p.slug)+'" aria-label="Explore '+escapeHtml(p.name)+'"><img alt="'+escapeHtml(p.name)+' project thumbnail" src="'+asset(p.poster)+'" loading="lazy">'+(p.video?'<span class="media-badge">▶ Demo</span>':'')+'</a>'+
    '<div class="project-body"><span class="project-category">'+escapeHtml(p.category)+' · '+escapeHtml(p.status)+'</span><h3><a href="'+urlFor(p.slug)+'">'+escapeHtml(p.name)+'</a></h3><p>'+escapeHtml(p.description)+'</p>'+tags(p.stack)+
    '<div class="card-footer"><a href="'+urlFor(p.slug)+'">View project ↗</a>'+external(p.repo,"GitHub ↗")+'</div></div></article>';
}
function enableTilt(){
  if(matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches)return;
  document.querySelectorAll(".project-card").forEach(card=>{
    card.addEventListener("pointermove", e=>{
      const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      card.style.transform="rotateY("+x*5+"deg) rotateX("+(-y*5)+"deg) translateY(-2px)";
    });
    card.addEventListener("pointerleave",()=>card.style.transform="");
  });
}
function renderHome(){
  $("#hero-description").textContent=portfolio.heroDescription;
  $("#about-text").textContent=portfolio.about;
  $("#hero-resume").href=portfolio.resumeDrive || asset(portfolio.resume);
  if(portfolio.resumeDrive){$("#hero-resume").removeAttribute("download");$("#hero-resume").target="_blank";$("#hero-resume").rel="noopener noreferrer";}
  $("#hero-links").innerHTML=external(portfolio.github,"GitHub ↗")+external(portfolio.linkedin,"LinkedIn ↗");
  $("#all-repos").href=portfolio.github;
  if(portfolio.photo){
    const photo=new Image();photo.alt="Portrait of "+portfolio.shortName;
    photo.onload=()=>{$("#profile-portrait").replaceChildren(photo);$("#profile-portrait").setAttribute("aria-label","Profile photograph");};
    photo.onerror=()=>{};
    photo.src=asset(portfolio.photo);
  }
  $("#education-card").innerHTML='<div class="panel-icon">'+icons.education+'</div><span class="small-label" style="margin-top:14px">Education · '+escapeHtml(portfolio.educationYears)+'</span><h3>'+escapeHtml(portfolio.education)+'</h3><p>'+escapeHtml(portfolio.college)+'</p>';
  $("#skills-grid").innerHTML=portfolio.skills.map(s=>'<div class="panel skill-panel"><div class="skill-heading"><span class="panel-icon" aria-hidden="true">'+icons[s.icon]+'</span><h3>'+escapeHtml(s.group)+'</h3></div>'+tags(s.items,true)+'</div>').join("");
  const categories=["All",...new Set(portfolio.projects.map(p=>p.category))];
  $("#project-filters").innerHTML=categories.map((c,i)=>'<button type="button" class="filter" aria-pressed="'+(i===0)+'">'+escapeHtml(c)+'</button>').join("");
  function filterProjects(category){
    $("#project-grid").innerHTML=portfolio.projects.filter(p=>category==="All"||p.category===category).map(renderCard).join("");
    enableTilt();
  }
  filterProjects("All");
  $("#project-filters").addEventListener("click",e=>{
    if(!e.target.matches(".filter"))return;
    $("#project-filters").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===e.target)));
    filterProjects(e.target.textContent);
  });
  $("#experience-list").innerHTML=portfolio.experience.map(e=>'<article class="panel timeline-card"><div class="timeline-logo" aria-hidden="true">'+(e.logo?'<img alt="" src="'+asset(e.logo)+'">':icons[e.icon])+'</div><div><div class="timeline-meta"><span class="company">'+escapeHtml(e.company)+'</span><span class="time">'+escapeHtml(e.dates)+'</span></div><h3>'+escapeHtml(e.role)+'</h3><ul>'+e.details.map(d=>'<li>'+escapeHtml(d)+'</li>').join("")+'</ul>'+tags(e.stack)+'</div></article>').join("");
  $("#leadership-card").innerHTML='<div class="panel-icon">'+icons.award+'</div><span class="small-label">Campus leadership</span><h3>'+escapeHtml(portfolio.leadership.title)+'</h3><p style="color:var(--text);margin-bottom:10px">'+escapeHtml(portfolio.leadership.organization)+'</p><p>'+escapeHtml(portfolio.leadership.description)+'</p>';
  const certificates=[portfolio.certificate,...(portfolio.additionalCertificates||[])];
  $("#certificate-card").innerHTML=certificates.map(c=>'<article class="panel certificate-card"><div class="certificate-thumb">'+(c.image?'<img src="'+asset(c.image)+'" alt="Certificate issued by '+escapeHtml(c.issuer)+'">':'<div><div class="certificate-symbol">✧</div><small>'+(c.verified?'Verified certificate':'Certificate image placeholder')+'</small></div>')+'</div><div><span class="small-label">'+escapeHtml(c.date)+'</span><h3>'+escapeHtml(c.title)+'</h3><p style="color:var(--text)">'+escapeHtml(c.issuer)+'</p><p>'+escapeHtml(c.description)+'</p>'+(c.image?external(asset(c.image),"View certificate ↗","text-link"):"")+(c.verification?external(c.verification,"View & verify certificate ↗","text-link"):"")+'</div></article>').join("");
  const resumeLink=portfolio.resumeDrive
    ? external(portfolio.resumeDrive,"Download Resume ↗","button secondary")
    : '<a class="button secondary" href="'+asset(portfolio.resume)+'" download>Download Resume ↓</a>';
  $("#contact-links").innerHTML=external(portfolio.linkedin,"LinkedIn ↗","button primary")+external(portfolio.github,"GitHub ↗","button secondary")+resumeLink;
  // Public contact fields are optional. A separate professional inbox is safest.
  const emails=[portfolio.contactEmail, portfolio.contactEmailAlternate].filter(Boolean);
  const email=emails.length ? '<div class="contact-item"><small>Email</small>'+emails.map(address=>'<span><a href="mailto:'+escapeHtml(address)+'">'+escapeHtml(address)+'</a></span>').join("")+'</div>' : '<div class="contact-item"><small>Email</small><span>Professional email to be added</span></div>';
  const phone=portfolio.contactPhone ? '<a class="contact-item" href="tel:'+escapeHtml(portfolio.contactPhone.replace(/[^+0-9]/g,""))+'"><small>Phone</small><span>'+escapeHtml(portfolio.contactPhone)+'</span></a>' : '<div class="contact-item"><small>Phone</small><span>Not published</span></div>';
  $("#contact-details").innerHTML=email+phone;
  drawNeuralField("#neural-canvas","#hero-visual",64,0.85);
  drawNeuralField("#project-neural-canvas","#project-field",42,0.5);
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll(".nav-links a").forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id));}});},{rootMargin:"-20% 0px -65% 0px"});
    document.querySelectorAll("main section[id]").forEach(s=>observer.observe(s));
  }
}
function drawNeuralField(canvasSelector,hostSelector,nodeCount=64,opacity=1){
  const canvas=$(canvasSelector), host=$(hostSelector);
  if(!canvas || !host || !canvas.getContext)return;
  const ctx=canvas.getContext("2d");
  if(!ctx)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width=0,height=0,mouse={x:0,y:0},smooth={x:0,y:0};
  const nodes=Array.from({length:nodeCount},(_,i)=>{
    const y=1-2*(i+.5)/nodeCount, angle=i*Math.PI*(3-Math.sqrt(5)), r=Math.sqrt(1-y*y);
    return {x:r*Math.cos(angle),y,z:r*Math.sin(angle)};
  });
  const links=[];
  nodes.forEach((a,i)=>nodes.slice(i+1).forEach((b,j)=>{
    const d=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
    if(d<.58)links.push([i,i+j+1]);
  }));
  function resize(){
    const r=host.getBoundingClientRect(),scale=Math.min(devicePixelRatio||1,2);
    width=r.width;height=r.height;canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
  }
  resize();window.addEventListener("resize",resize);
  if(!reduced){
    host.addEventListener("pointermove",e=>{const r=host.getBoundingClientRect();mouse={x:(e.clientX-r.left)/r.width-.5,y:(e.clientY-r.top)/r.height-.5};});
    host.addEventListener("pointerleave",()=>mouse={x:0,y:0});
  }
  let visible=true;
  if("IntersectionObserver" in window)new IntersectionObserver(es=>visible=es[0].isIntersecting).observe(host);
  function draw(time){
    if(!visible&&!reduced){requestAnimationFrame(draw);return;}
    ctx.clearRect(0,0,width,height);
    ctx.globalAlpha=opacity;
    const cx=width/2,cy=height/2,s=Math.min(width,height)*.345;
    smooth.x+=(mouse.x-smooth.x)*.05;smooth.y+=(mouse.y-smooth.y)*.05;
    const ry=(reduced?.7:time*.00016)+smooth.x*.55,rx=.25+smooth.y*.55;
    const points=nodes.map(n=>{
      let x=n.x*Math.cos(ry)+n.z*Math.sin(ry),z=-n.x*Math.sin(ry)+n.z*Math.cos(ry);
      let y=n.y*Math.cos(rx)-z*Math.sin(rx);z=n.y*Math.sin(rx)+z*Math.cos(rx);
      const perspective=2.75/(2.75-z);
      return {x:cx+x*s*perspective,y:cy+y*s*perspective,z};
    });
    links.forEach(([i,j])=>{
      const a=points[i],b=points[j];ctx.strokeStyle="rgba(255,176,144,"+(.09+.18*(1+(a.z+b.z)/2)/2)+")";
      ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    });
    points.sort((a,b)=>a.z-b.z).forEach(p=>{
      ctx.beginPath();ctx.arc(p.x,p.y,1.15+Math.max(0,p.z)*1.9,0,Math.PI*2);
      ctx.fillStyle="rgba(255,241,211,"+(.32+.55*(1+p.z)/2)+")";ctx.fill();
    });
    for(let i=0;i<2;i++){ctx.save();ctx.translate(cx,cy);ctx.rotate((i?-.5:.5));ctx.strokeStyle="rgba(255,176,144,.27)";ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(0,0,s*1.42,s*(i?.48:.68),0,0,Math.PI*2);ctx.stroke();ctx.restore();}
    if(!reduced)requestAnimationFrame(draw);
  }
  draw(0);
  if(reduced)window.addEventListener("resize",()=>draw(0));
}
function renderProject(){
  const p=portfolio.projects.find(item=>item.slug===document.body.dataset.project);
  if(!p){$("#main").innerHTML='<div class="container project-page"><h1>Project not found</h1><a class="text-link" href="'+root+'index.html#projects">Back to projects</a></div>';return;}
  document.title=p.name+" | "+portfolio.shortName;
  const next=portfolio.projects[(portfolio.projects.indexOf(p)+1)%portfolio.projects.length];
  const media=p.video;
  let player='<div class="player" id="project-player">';
  if(media){player+='<button type="button" class="video-cover" id="play-video" aria-label="Play '+escapeHtml(p.name)+' demonstration"><img src="'+asset(p.poster)+'" alt="'+escapeHtml(p.name)+' video thumbnail"><span class="play-circle" aria-hidden="true">▶</span><span class="player-caption">Project demonstration</span></button>';}
  else{player+='<img src="'+asset(p.poster)+'" alt="'+escapeHtml(p.name)+' illustrated project overview"><span class="player-caption">Project illustration · Video not supplied</span>';}
  player+='</div>';
  $("#main").innerHTML='<div class="container project-page"><nav class="breadcrumb" aria-label="Breadcrumb"><a href="'+root+'index.html">Home</a><span>/</span><a href="'+root+'index.html#projects">Projects</a><span>/</span><span>'+escapeHtml(p.name)+'</span></nav>'+
    '<div class="case-layout"><article class="case-main">'+player+'<span class="case-status">'+escapeHtml(p.category)+' · '+escapeHtml(p.status)+'</span><h1 class="case-title">'+escapeHtml(p.name)+'</h1><p class="case-subtitle">'+escapeHtml(p.description)+'</p><div class="buttons" style="margin-top:14px">'+external(p.repo,"View GitHub repository ↗","button primary")+(media?external(media.url,"Open original demo ↗","button secondary"):"")+'</div>'+
    '<section class="case-content"><h2>Project overview</h2><p>'+escapeHtml(p.overview)+'</p><h2>Problem statement</h2><p>'+escapeHtml(p.problem)+'</p><h2>Approach</h2><p>'+escapeHtml(p.approach)+'</p><h2>System workflow</h2><div class="flow-diagram">'+p.flow.map(step=>'<div class="flow-node">'+escapeHtml(step)+'</div>').join("")+'</div><h2>Technical highlights</h2><ul>'+p.features.map(f=>'<li>'+escapeHtml(f)+'</li>').join("")+'</ul>'+
    (p.metrics?'<h2>Reported evaluation</h2><div class="case-metrics">'+p.metrics.map(m=>'<div class="metric"><b>'+escapeHtml(m.value)+'</b><span>'+escapeHtml(m.label)+'</span></div>').join("")+'</div>':'')+(p.note?'<p class="case-note">'+escapeHtml(p.note)+'</p>':'')+'</section></article>'+
    '<aside class="case-aside"><section class="panel"><h2>Technology stack</h2>'+tags(p.stack)+'<p style="margin-top:18px">Review the original repository for implementation details and project documentation.</p>'+external(p.repo,"Source code ↗","button secondary")+'</section><section class="panel"><h2>Next project</h2><a class="next-link" href="'+urlFor(next.slug)+'"><img loading="lazy" src="'+asset(next.poster)+'" alt=""><strong>'+escapeHtml(next.name)+'</strong><span class="text-link">Explore project ↗</span></a></section></aside></div></div>';
  if(media){
    $("#play-video").addEventListener("click",()=>{
      const parent=$("#project-player");
      if(media.type==="mp4"){
        const v=document.createElement("video");v.controls=true;v.playsInline=true;v.preload="metadata";v.poster=asset(p.poster);v.src=asset(media.path);v.setAttribute("aria-label",p.name+" demonstration");
        parent.replaceChildren(v);v.focus();v.play().catch(()=>{});
      } else if(media.type==="drive"){
        const frame=document.createElement("iframe");frame.src="https://drive.google.com/file/d/"+encodeURIComponent(media.id)+"/preview";frame.title=p.name+" demonstration";frame.allow="fullscreen";frame.allowFullscreen=true;parent.replaceChildren(frame);
      }
    });
  }
}
renderHeader();
if(isProject)renderProject();else renderHome();
