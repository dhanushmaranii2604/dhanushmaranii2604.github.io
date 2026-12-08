const $=s=>document.querySelector(s),h=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.innerHTML=x;return e};
const chips=a=>a.map(x=>`<span class="chip">${x}</span>`).join(""),P=document.body.dataset.page,app=$("#app");
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

D.projects.forEach((p,i)=>{p.s=slug(p.n);p.hue=[172,215,265,25,330][i%5]});
D.posts.forEach(p=>p.s=slug(p.t));

const mins=p=>Math.max(1,Math.round(p.b.join(" ").split(/\s+/).length/200));
const pages=[["index.html","Home","home"],["about.html","About","about"],["projects.html","Projects","projects"],["blog.html","Blog","blog"],["contact.html","Contact","contact"]];

$("#hd").innerHTML=`<div class="w"><a class="logo" href="index.html"><i>DM</i>Dhanush M</a><nav id="nav">${pages.map(p=>`<a href="${p[0]}"${p[2]===P?' aria-current="page"':""}>${p[1]}</a>`).join("")}<a class="btn sm" href="${D.resume}" target="_blank" rel="noopener">Resume</a><button id="sb" class="sbtn" aria-label="Open search and commands">Search <kbd>Ctrl K</kbd></button><button id="th" aria-label="Toggle light and dark theme">Theme</button></nav><button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></div>`;

$("#ft").innerHTML=`<div class="w"><div><b>Dhanush M</b><br>ERP and Application Support Engineer, Bengaluru &middot; <span class="clk"></span></div><div><a href="${D.gh}" target="_blank" rel="noopener">GitHub</a><a href="${D.li}" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:${D.email}">${D.email}</a></div></div>`;

const R=document.documentElement;let sv;try{sv=localStorage.getItem("th")}catch(e){}
R.dataset.theme=sv||"dark";

$("#th").onclick=()=>{const d=R.dataset.theme==="dark"?"light":"dark";R.dataset.theme=d;try{localStorage.setItem("th",d)}catch(e){}};
$("#menu").onclick=e=>{const o=$("#nav").classList.toggle("on");e.target.setAttribute("aria-expanded",o)};

const sec=(x,id)=>`<section class="w"${id?` id="${id}"`:""}>${x}</section>`,head=(t,s)=>`<h2>${t}</h2>${s?`<p class="sub">${s}</p>`:""}`;

const ART={"Data and BI":'<rect x="14" y="36" width="14" height="20" rx="3"/><rect x="36" y="24" width="14" height="32" rx="3"/><rect x="58" y="30" width="14" height="26" rx="3"/><rect x="80" y="10" width="14" height="46" rx="3"/><path d="M14 30l22-12 22 8 22-18" fill="none" stroke-width="3"/>',"AI and automation":'<circle cx="60" cy="30" r="10"/><circle cx="22" cy="14" r="6"/><circle cx="98" cy="14" r="6"/><circle cx="22" cy="48" r="6"/><circle cx="98" cy="48" r="6"/><path d="M28 17l24 9M92 17L68 26M28 45l24-9M92 45L68 36" stroke-width="2.5"/>',"Machine learning":'<circle cx="20" cy="16" r="6"/><circle cx="20" cy="44" r="6"/><circle cx="60" cy="10" r="6"/><circle cx="60" cy="30" r="6"/><circle cx="60" cy="50" r="6"/><circle cx="100" cy="30" r="6"/><path d="M26 16L54 10M26 16l28 14M26 44l28-14M26 44l28 6M66 10l28 20M66 30h28M66 50l28-20" stroke-width="2"/>',"Software":'<path d="M40 14L18 30l22 16M80 14l22 16-22 16M68 8L52 52" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',"Web":'<rect x="14" y="8" width="92" height="44" rx="6" fill="none" stroke-width="3"/><path d="M14 20h92" stroke-width="3"/><circle cx="24" cy="14" r="2"/><circle cx="32" cy="14" r="2"/>'};

const cover=p=>p.img&&p.img[0]?`<img class="cv" src="${p.img[0]}" alt="${p.n} screenshot" loading="lazy">`:`<div class="cv" style="--h:${p.hue}" aria-hidden="true"><svg viewBox="0 0 120 60" fill="currentColor" stroke="currentColor">${ART[p.c]||ART.Web}</svg></div>`;

const card=p=>`<a class="card pc" href="projects.html#${p.s}">${cover(p)}<small>${p.c}</small><h3>${p.n}</h3><p>${p.d}</p><div>${chips(p.t.slice(0,4))}</div><em>View project &rarr;</em></a>`;

const certs=()=>D.certs.map(c=>`<div class="card"><h3>${c[0]}</h3><p style="color:var(--mute);font-size:15px">${c[1]}</p>${c[2]?`<p style="color:var(--mute);font-size:13px;margin-top:6px">${c[2]}</p>`:""}${c[3]?`<p style="margin-top:8px"><a href="${c[3]}" target="_blank" rel="noopener" style="color:var(--ac);font-weight:600">Verify credential</a></p>`:""}</div>`).join("");

const STATS=()=>`<div class="stats">${[[D.projects.length,"Projects on GitHub"],[D.certs.length,"Certifications"],[Object.values(D.skills).flat().length,"Tools and skills"],[2,"Degrees (BCA, MCA)"]].map(s=>`<div class="tile"><b data-n="${s[0]}">0</b><span>${s[1]}</span></div>`).join("")}</div>`;

const STEPS=[["Receive","A store raises an incident through Ginesys Care. I log it, check the details and follow up with the client for anything missing."],["Diagnose","I trace the root cause across the ERP and POS application, and check the Oracle database through TOAD when the data needs validating."],["Resolve","I fix the issue or guide the store staff, using AnyDesk, TeamViewer or UltraViewer for remote support, within SLA targets."],["Document","I document the fix and follow up with the client, so the ticket is closed properly and the knowledge can be reused."]];

const STEP=()=>`<div class="sh"><h2>How I handle a support ticket</h2></div><div class="step card"><div class="tabs" role="tablist" aria-label="Ticket steps">${STEPS.map((s,i)=>`<button role="tab" data-i="${i}" aria-selected="${i===0}"><i>${i+1}</i>${s[0]}</button>`).join("")}</div><div class="pane" id="pane" aria-live="polite"><h3>${STEPS[0][0]}</h3><p>${STEPS[0][1]}</p></div></div>`;

const JOURNEY=()=>`${head("Journey","Education and work so far.")}<div class="tl">${[["2020 to 2023","BCA","Seshadripuram First Grade College, Bengaluru City University"],["2023 to 2025","MCA","Nitte Meenakshi Institute of Technology, VTU. Completed August 2025"],["May 2026 to now","IT Support Executive","Wildfox Business Advocacy, Bengaluru: Ginesys ERP and POS support"],["Next","ERP functional consultant","The direction I am working toward"]].map(t=>`<div class="ti"><small>${t[0]}</small><h3>${t[1]}</h3><p>${t[2]}</p></div>`).join("")}</div>`;

const PG={
home(){app.innerHTML=`<section class="w hero"><div><p class="badge">Open to ERP, Application Support and IT Support roles</p><h1>Dhanush M</h1><p class="role">ERP and Application Support Engineer</p><p class="lead">Ginesys ERP and POS support, SQL and Power BI reporting. IT Support Executive at Wildfox Business Advocacy, Bengaluru.</p><a class="btn" href="${D.resume}" target="_blank" rel="noopener">Download resume</a><a class="btn o" href="projects.html">View projects</a><a class="btn o" href="contact.html">Contact me</a><p class="meta" style="margin:6px 0 0"><a href="mailto:${D.email}">${D.email}</a> &middot; Bengaluru <span class="clk"></span></p></div>
<div class="bento"><div class="tile big"><b>Ginesys ERP and POS</b><span>L1/L2 support across multiple retail client stores</span></div><div class="tile"><b>10 to 20</b><span>tickets resolved daily within SLA targets</span></div><div class="tile"><b>MCA 2025</b><span>NMIT, VTU</span></div><div class="tile"><b>SQL + Power BI</b><span>reporting and dashboards</span></div><div class="tile"><b>Since May 2026</b><span>Wildfox Business Advocacy</span></div></div></section>`
+sec(STATS()+STEP())
+sec(`<div class="sh"><h2>Featured projects</h2><a href="projects.html">All projects &rarr;</a></div><div class="g">${D.projects.filter(p=>p.f).map(card).join("")}</div>`)
+sec(`<div class="sh"><h2>What I work with</h2><a href="about.html#skills">All skills &rarr;</a></div><div class="g">${["ERP","IT support","Databases","Data and analytics"].map(k=>`<div class="card"><h3>${k}</h3>${chips(D.skills[k])}</div>`).join("")}</div>`)
+(D.posts.length?sec(`<div class="sh"><h2>Latest writing</h2><a href="blog.html">All articles &rarr;</a></div><div class="g">${D.posts.slice(0,3).map(bcard).join("")}</div>`):"")
+sec(`<div class="card cta"><h2>Hiring or collaborating?</h2><p>I am open to ERP, application support, IT support and business analyst roles.</p><a class="btn" href="contact.html">Get in touch</a><a class="btn o" href="${D.resume}" target="_blank" rel="noopener">Download resume</a></div>`)},

about(){app.innerHTML=sec(head("About","IT support professional growing into ERP consulting.")+`<div class="ab"><div class="card"><p>I am an MCA graduate working as an IT Support Executive at Wildfox Business Advocacy (WFX), providing L1/L2 support for Ginesys ERP and POS applications across retail client environments.</p><p>I troubleshoot ERP and POS incidents, work with Oracle database environments through TOAD, and use SQL and Power BI to turn support data into useful business insights.</p><p>I am looking for roles in ERP functional consulting, application support, IT and technical support, business analysis.</p></div><div class="card"><dl>${D.edu.map(e=>`<dt>${e[0]}</dt><dd>${e[1]}</dd>`).join("")}</dl></div></div>`)
+sec(head("Experience","Hands-on Ginesys ERP and POS support for retail clients.")+`<div class="card xp"><div class="hd"><div><b>IT Support Executive</b><br>Wildfox Business Advocacy (WFX), Bengaluru</div><span>May 2026 to present</span></div><ul>${D.xp.map(x=>`<li>${x}</li>`).join("")}</ul></div>`,"experience")
+sec(head("Achievements","Impact I have delivered at work.")+`<div class="g">${D.ach.map(a=>`<div class="card"><h3>${a[0]}</h3><p style="color:var(--mute)">${a[1]}</p><p style="color:var(--mute);margin-top:8px">${a[2]}</p></div>`).join("")}</div>`,"achievements")
+sec(JOURNEY())
+sec(head("Skills","Grouped by what I use day to day.")+`<div class="g">${Object.entries(D.skills).map(([k,v])=>`<div class="card"><h3>${k}</h3>${chips(v)}</div>`).join("")}</div>`,"skills")
+sec(head("Certifications","Courses and credentials I have completed.")+`<div class="g">${certs()}</div>`,"certs")},

projects(){
const hs=location.hash.slice(1),p=D.projects.find(x=>x.s===hs);
if(p){
document.title=p.n+" | Dhanush M";
const gal=p.img&&p.img.length>1?`<div class="gal">${p.img.map(i=>`<a href="${i}" target="_blank" rel="noopener"><img src="${i}" alt="${p.n} screenshot" loading="lazy"></a>`).join("")}</div>`:"";
app.innerHTML=sec(`<a class="back" href="projects.html">&larr; All projects</a><div class="dt"><div>${cover(p)}${gal}</div><div><small>${p.c}</small><h1 class="h2">${p.n}</h1>${p.st?`<p class="meta">Status: ${p.st}</p>`:""}<p class="sub">${p.d}</p>${p.pr?`<h3>Problem</h3><p style="color:var(--mute)">${p.pr}</p>`:""}${p.ft?`<h3>Key features</h3><ul>${p.ft.map(x=>`<li>${x}</li>`).join("")}</ul>`:""}<h3>Technologies</h3>${chips(p.t)}<p style="margin-top:24px">${p.demo?`<a class="btn" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>`:""}<a class="btn o" href="${p.u}" target="_blank" rel="noopener">GitHub repository</a></p></div></div>`);return}

document.title="Projects | Dhanush M";let K="All",Q="";
app.innerHTML=sec(head("Projects","Select a project to see details. All source code is on GitHub.")+`<div class="f" id="f"></div><div class="g" id="pg"></div>`);
const draw=()=>{const L=D.projects.filter(p=>(K==="All"||p.c===K)&&(p.n+p.d+p.t.join()).toLowerCase().includes(Q));$("#pg").innerHTML=L.length?L.map(card).join(""):"<p>No projects match.</p>";$("#f").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===K))};
["All",...new Set(D.projects.map(p=>p.c))].forEach(k=>{const b=h("button","",k);b.onclick=()=>{K=k;draw()};$("#f").append(b)});
const s=h("input");s.type="search";s.placeholder="Search projects";s.setAttribute("aria-label","Search projects");s.oninput=()=>{Q=s.value.toLowerCase();draw()};$("#f").append(s);draw()
},

blog(){
const hs=location.hash.slice(1),p=D.posts.find(x=>x.s===hs);
if(p){document.title=p.t+" | Dhanush M";const rel=D.posts.filter(x=>x!==p&&x.c===p.c).slice(0,2);app.innerHTML=sec(`<a class="back" href="blog.html">&larr; All articles</a><small style="color:var(--ac2);font-weight:700">${p.c}</small><h1 class="h2">${p.t}</h1><p class="meta">${p.d} &middot; ${mins(p)} min read</p><div class="art">${p.b.map(x=>`<p>${x}</p>`).join("")}</div>${rel.length?`<h3 style="margin:30px 0 14px">Related articles</h3><div class="g">${rel.map(bcard).join("")}</div>`:""}`);return}

document.title="Blog | Dhanush M";if(!D.posts.length){app.innerHTML=sec(head("Blog","Notes on ERP support, data and what I am learning.")+`<div class="card"><h3>No articles yet</h3><p style="color:var(--mute)">The first article is coming soon. In the meantime, see my <a href="projects.html" style="color:var(--ac)">projects</a>.</p></div>`);return}
let K="All",Q="";app.innerHTML=sec(head("Blog","Notes on ERP support, data and what I am learning.")+`<div class="f" id="f"></div><div class="g" id="pg"></div>`);
const draw=()=>{const L=D.posts.filter(p=>(K==="All"||p.c===K)&&(p.t+p.b.join()).toLowerCase().includes(Q));$("#pg").innerHTML=L.length?L.map(bcard).join(""):"<p>No articles match.</p>";$("#f").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===K))};
["All",...new Set(D.posts.map(p=>p.c))].forEach(k=>{const b=h("button","",k);b.onclick=()=>{K=k;draw()};$("#f").append(b)});
const s=h("input");s.type="search";s.placeholder="Search articles";s.setAttribute("aria-label","Search articles");s.oninput=()=>{Q=s.value.toLowerCase();draw()};$("#f").append(s);draw()
},

contact(){
app.innerHTML=sec(head("Contact","Hiring or have a project in mind? Send me a message.")+`<div class="ct"><div class="card"><a class="row" href="mailto:${D.email}"><small>Email</small>${D.email}</a><a class="row" href="${D.li}" target="_blank" rel="noopener"><small>LinkedIn</small>dhanush-thetechie</a><a class="row" href="${D.gh}" target="_blank" rel="noopener"><small>GitHub</small>dhanushmaranii2604</a>${D.phone?`<a class="row" href="tel:${D.phone.replace(/[^\d+]/g,"")}"><small>Phone</small>${D.phone}</a><a class="row" href="https://wa.me/${D.phone.replace(/\D/g,"")}" target="_blank" rel="noopener"><small>WhatsApp</small>Message me on WhatsApp</a>`:""}<div class="row"><small>Location</small>Bengaluru, India</div><p style="margin-top:16px"><button id="cp">Copy email</button> <button id="vc">Save contact</button></p></div>
<form class="card fm" id="cf" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot"><input type="hidden" name="form-name" value="contact"><p hidden><label>Leave empty <input name="bot"></label></p><label>Full name *<input name="name" required autocomplete="name"></label><label>Email *<input name="email" type="email" required autocomplete="email"></label><label>Phone (optional)<input name="phone" type="tel" autocomplete="tel"></label><label>Company (optional)<input name="company" autocomplete="organization"></label><label class="full">I am contacting you about *<select name="reason" required><option value="">Choose one</option><option>Job opportunity</option><option>Project or freelance work</option><option>Collaboration</option><option>Other</option></select></label><label class="full">Message *<textarea name="message" required maxlength="2000"></textarea></label><div class="full"><button class="btn" type="submit">Send message</button> <span id="fm" role="status" style="color:var(--mute);font-size:15px"></span></div></form></div>`);
$("#cp").onclick=async e=>{try{await navigator.clipboard.writeText(D.email);e.target.textContent="Email copied"}catch(_){location.href="mailto:"+D.email}};
$("#vc").onclick=()=>{const v=`BEGIN:VCARD\nVERSION:3.0\nFN:Dhanush M\nTITLE:IT Support Executive\nORG:Wildfox Business Advocacy\nEMAIL:${D.email}${D.phone?"\nTEL:"+D.phone:""}\nURL:${D.li}\nEND:VCARD`;const a=h("a");a.href=URL.createObjectURL(new Blob([v],{type:"text/vcard"}));a.download="Dhanush_M.vcf";a.click()};
$("#cf").onsubmit=async e=>{e.preventDefault();const f=e.target,m=$("#fm"),b=f.querySelector("button");b.disabled=true;m.textContent="Sending...";try{const r=D.formspree?await fetch(D.formspree,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}}):await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;f.reset();m.textContent="Thank you! Your message was sent. I will reply soon."}catch(_){const d=new FormData(f);m.innerHTML=`Could not send from here. <a href="mailto:${D.email}?subject=${encodeURIComponent("Portfolio enquiry from "+d.get("name"))}&body=${encodeURIComponent(d.get("message")+"\n\n"+d.get("name")+"\n"+d.get("email")+"\n"+d.get("phone"))}">Send by email instead</a>.`}b.disabled=false}
}};

function bcard(p){return`<a class="card pc" href="blog.html#${p.s}"><small>${p.c}</small><h3>${p.t}</h3><p>${p.b[0].slice(0,140)}...</p><em>${p.d} &middot; ${mins(p)} min read</em></a>`}

function go(){PG[P]();document.querySelectorAll("main>section").forEach(x=>{if(x.classList.contains("hero")||matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver"in window))return;x.classList.add("rv");new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.05}).observe(x)})}

go();if(P==="projects"||P==="blog")addEventListener("hashchange",()=>{go();scrollTo(0,0)});

/* premium features */
const bar=h("div");bar.id="pr";document.body.prepend(bar);
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?scrollY/m*100:0)+"%"},{passive:true});
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card,.tile");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}},{passive:true});

const tick=()=>{const t=new Date().toLocaleTimeString("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:true});document.querySelectorAll(".clk").forEach(e=>e.textContent=t+" IST")};tick();setInterval(tick,30000);

function toast(m){const t=h("div","toast",m);t.setAttribute("role","status");document.body.append(t);setTimeout(()=>t.remove(),2200)}

document.querySelectorAll("[data-n]").forEach(el=>{const n=+el.dataset.n,run=()=>{let i=0;const t=setInterval(()=>{el.textContent=Math.min(++i,n);if(i>=n)clearInterval(t)},Math.max(30,700/n))};if(matchMedia("(prefers-reduced-motion:reduce)").matches||!("IntersectionObserver"in window))el.textContent=n;else new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){run();o.disconnect()}})).observe(el)});

const tabs=document.querySelectorAll(".tabs button");if(tabs.length){let cur=0,auto=!matchMedia("(prefers-reduced-motion:reduce)").matches;const pick=i=>{cur=i;tabs.forEach((b,j)=>b.setAttribute("aria-selected",j===i));$("#pane").innerHTML=`<h3>${STEPS[i][0]}</h3><p>${STEPS[i][1]}</p>`};tabs.forEach((b,i)=>b.onclick=()=>{auto=0;pick(i)});setInterval(()=>{if(auto&&!document.hidden)pick((cur+1)%STEPS.length)},5000)}

const cmd=h("dialog","cmd");cmd.setAttribute("aria-label","Search");cmd.innerHTML=`<input type="search" id="ci" placeholder="Search pages, projects, actions" aria-label="Search pages, projects and actions"><ul id="cl"></ul><p class="meta">Up and down to move, Enter to open, Esc to close</p>`;document.body.append(cmd);
const nv=u=>()=>{location.href=u},ext=u=>()=>window.open(u,"_blank","noopener");
const items=[...pages.map(p=>["Page",p[1],nv(p[0])]),...D.projects.map(p=>["Project",p.n,nv("projects.html#"+p.s)]),...D.posts.map(p=>["Article",p.t,nv("blog.html#"+p.s)]),["Action","Copy email",async()=>{try{await navigator.clipboard.writeText(D.email);toast("Email copied")}catch(_){location.href="mailto:"+D.email}}],["Action","Download resume",ext(D.resume)],["Action","Toggle light or dark theme",()=>$("#th").click()],["Link","LinkedIn",ext(D.li)],["Link","GitHub",ext(D.gh)],["Link","Send an email",nv("mailto:"+D.email)]];
let sel=0,list=items;const ci=$("#ci"),cl=$("#cl");
const paint=()=>{cl.innerHTML=list.map((x,i)=>`<li role="option" data-i="${i}" aria-selected="${i===sel}"><span>${x[0]}</span>${x[1]}</li>`).join("")||"<li>No results</li>";cl.querySelectorAll("li[data-i]").forEach(li=>li.onclick=()=>{cmd.close();list[+li.dataset.i][2]()})};
const openCmd=()=>{ci.value="";list=items;sel=0;paint();cmd.showModal();ci.focus()};
ci.oninput=()=>{const q=ci.value.toLowerCase();list=items.filter(x=>(x[0]+" "+x[1]).toLowerCase().includes(q));sel=0;paint()};
ci.onkeydown=e=>{if(e.key==="ArrowDown"){e.preventDefault();sel=Math.min(sel+1,list.length-1);paint()}else if(e.key==="ArrowUp"){e.preventDefault();sel=Math.max(sel-1,0);paint()}else if(e.key==="Escape"){e.preventDefault();cmd.close()}else if(e.key==="Enter"&&list[sel]){cmd.close();list[sel][2]()}};
cmd.onclick=e=>e.target===cmd&&cmd.close();$("#sb").onclick=openCmd;
addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();cmd.open?cmd.close():openCmd()}});
