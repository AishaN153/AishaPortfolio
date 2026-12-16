(()=>{
const S=window.SITE,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
document.documentElement.classList.add('js');
$$('[data-c]').forEach(e=>e.textContent=e.dataset.c.split('.').reduce((a,k)=>a&&a[k],S)||'');
let rid=0;const ring=(t,fs)=>{const id='rp'+rid++;return `<svg class="ring" viewBox="0 0 200 200" aria-hidden="true"${fs?` style="font-size:${fs}px"`:''}><defs><path id="${id}" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0"/></defs><text><textPath href="#${id}" textLength="500" lengthAdjust="spacing">${esc(t)}</textPath></text></svg>`};
const M=S.motto+' • ';$('#hero-ring').innerHTML=ring(M);$('.disc').innerHTML=ring(M);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
const watch=()=>$$('.reveal:not(.in)').forEach(e=>RM?e.classList.add('in'):io.observe(e));
$('#about-text').innerHTML=S.about.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('');
$('#offers').innerHTML=S.about.offers.map(o=>`<li><b>${esc(o.t)}</b>${esc(o.d)}</li>`).join('');
$('#journey').innerHTML=S.about.journey.map(j=>`<li><h3>${esc(j.t)}</h3>${j.o?`<p class="org">${esc(j.o)}</p>`:''}<p>${esc(j.d)}</p></li>`).join('');
$('#certs').innerHTML=S.about.certs.map(c=>`<li>${esc(c)}</li>`).join('');
$('#skills-grid').innerHTML=S.skills.map(g=>`<article class="card reveal"><h3>${esc(g.group)}</h3><ul class="chips">${g.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></article>`).join('');
const mono=t=>{const s=document.createElement('span');s.className='mono';s.textContent=t;return s};const ini=n=>n.split(/[ /]+/).map(w=>w[0]).join('').slice(0,2);
$('#tools').innerHTML=`<p class="legend"><span><span class="dot on"></span>Hands-on experience</span><span><span class="dot"></span>Training and developing</span></p>`+S.tools.map(g=>`<h3>${esc(g.group)}</h3><div class="tgrid">${g.items.map(t=>`<div class="card tool reveal" tabindex="0"><div class="tl">${t.logo?`<img src="${esc(t.logo)}" alt="" data-m="${ini(t.name)}">`:`<span class="mono">${ini(t.name)}</span>`}</div><b>${esc(t.name)}</b><small><span class="dot ${t.level==='hands-on'?'on':''}"></span>${t.level==='hands-on'?'Hands-on':'Developing'}</small></div>`).join('')}</div>`).join('');
$$('.tl img').forEach(i=>i.onerror=()=>i.replaceWith(mono(i.dataset.m)));
$('#svc').innerHTML=S.services.map(s=>`<article class="card reveal" tabindex="0"><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></article>`).join('');
const slot=(src,hint,alt)=>src?`<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.replaceWith(document.createTextNode('Image unavailable'))">`:`<div class="ph"><b>Your work goes here</b><span>${esc(hint)}</span></div>`;
function media(p,c){const f=p.frame||c.frame,im=p.images||[];
if(p.video)return `<video src="${esc(p.video)}" controls preload="metadata"${p.poster?` poster="${esc(p.poster)}"`:''}></video>`;
if(p.embed)return `<iframe src="${esc(p.embed)}" title="${esc(p.title)}" loading="lazy" allowfullscreen></iframe>`;
const s=slot(im[0],f==='video'?`assets/videos/${slug(p.title)}.mp4 or set embed:"https://..."`:`assets/images/${c.id}/${slug(p.title)}-1.jpg`,p.title);
if(f==='phone'){const v=p.device||'instagram-post';return `<div class="phone ${v}"><i></i><div class="scr"><em>${v.replace('-',' ')}</em>${s}</div></div>`}
if(f==='browser'||f==='email')return `<div class="win"><div class="bar"><i></i><i></i><i></i><span>${f==='email'?'Inbox':esc(p.url||'yourwebsite.com')}</span></div>${s}</div>`;
return s}
const card=(p,c,ci,pi)=>{const n=(p.images||[]).length;return `<article class="pcard reveal ${c.frame}" tabindex="0" data-c="${ci}" data-p="${pi}"><div class="pm">${media(p,c)}</div><div class="pi"><h3>${esc(p.title)}</h3><p>${esc(p.client||c.label)}${n>1?`, ${n} images`:''}</p>${p.placeholder?'<span class="tag">Placeholder</span>':''}</div></article>`};
const brandCard=(p,c,ci,pi)=>{const im=p.images||[],pal=p.palette&&p.palette.length?p.palette:['#D8D3DD','#C4BCCB','#AFA4B9','#9A8CA6','#857592'],b=`assets/images/${c.id}/${slug(p.title)}`;
return `<article class="pcard brandcard reveal" tabindex="0" data-c="${ci}" data-p="${pi}"><div class="bc"><div>${slot(im[0],b+'-logo.png',p.title+' logo')}</div><div><h3>${esc(p.title)}</h3><div class="sw">${pal.map(h=>`<i style="background:${esc(h)}" title="${esc(h)}"></i>`).join('')}</div><p class="type"><span>Aa</span>${esc(p.fonts||'Add fonts in content.js')}</p><div class="mk">${[1,2].map(n=>slot(im[n],`${b}-mockup-${n}.jpg`,p.title+' mockup')).join('')}</div>${p.placeholder?'<span class="tag">Placeholder</span>':''}</div></div></article>`};
const tabs=$('#tabs'),panel=$('#panel'),dlg=$('#dlg');
const IC={'graphic-design':'<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>','brand-identity':'<circle cx="9" cy="9" r="5"/><circle cx="15" cy="15" r="5"/>','motion-video':'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>','social-media':'<rect x="7" y="2" width="10" height="20" rx="3"/><path d="M11 18h2"/>','seo-digital':'<circle cx="11" cy="11" r="6"/><path d="M16 16l5 5"/>','email-content':'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>','campaigns':'<path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18 9a4 4 0 0 1 0 6"/>','web-digital':'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>'};
tabs.innerHTML=S.portfolio.map((c,i)=>`<button class="cat" role="tab" id="t${i}" aria-selected="false" aria-controls="panel"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[c.id]||''}</svg><b>${esc(c.label)}</b><small>${esc(c.intro.split('. ')[0].replace(/\.$/,''))}</small></button>`).join('');
function show(i){$$('button',tabs).forEach((b,j)=>b.setAttribute('aria-selected',j===i));const c=S.portfolio[i];panel.setAttribute('aria-labelledby','t'+i);
const live=c.projects.some(p=>!p.placeholder);panel.innerHTML=`<p class="intro">${esc(c.intro)}</p>`+(live?`<div class="grid">${c.projects.map((p,pi)=>p.placeholder?'':c.frame==='brand'&&(p.fonts||(p.palette&&p.palette.length))?brandCard(p,c,i,pi):card(p,c,i,pi)).join('')}</div>`:'<p class="soon">New work for this collection is on its way. Check back soon.</p>');watch()}
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b){show($$('button',tabs).indexOf(b));if(panel.getBoundingClientRect().top>innerHeight*.55)panel.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}});
function open(ci,pi){const c=S.portfolio[ci],p=c.projects[pi];
const rows=[['Client or brand',p.client],['Category',c.label],['Objective',p.objective],['My role',p.role],['Tools used',p.tools],['Creative process',p.process],['Final outcome',p.outcome]].filter(r=>r[1]||p.placeholder);
dlg.innerHTML=`<button class="x" aria-label="Close">×</button><h3>${esc(p.title)}</h3><div class="dm ${c.frame}">${media(p,c)}</div><dl>${rows.map(r=>`<dt>${r[0]}</dt><dd>${r[1]?esc(r[1]):'<i>Add this in js/content.js</i>'}</dd>`).join('')}</dl><div class="more">${(p.images||[]).slice(1).map(s=>`<img src="${esc(s)}" alt="" loading="lazy">`).join('')}</div>`;dlg.showModal()}
const pick=e=>{const a=e.target.closest('.pcard');if(a)open(+a.dataset.c,+a.dataset.p)};
panel.addEventListener('click',pick);panel.addEventListener('keydown',e=>{if(e.key==='Enter')pick(e)});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.classList.contains('x'))dlg.close()});
show(0);
const C=S.contact;$('#clinks').innerHTML=`<li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li><li><a href="tel:${esc(C.phoneIntl)}">${esc(C.phone)}</a></li><li><a href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn profile</a></li><li><a href="assets/Aisha_Isaacs_CV.pdf" download>Download my CV (PDF)</a></li>`;
const f=$('#cform');if(C.formEndpoint){f.action=C.formEndpoint;f.method='post'}
f.addEventListener('submit',e=>{if(C.formEndpoint)return;e.preventDefault();const d=Object.fromEntries(new FormData(f));location.href=`mailto:${C.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message+'\n\n'+d.name+' ('+d.email+')')}`;$('#fnote').textContent='Opening your email app. If nothing happens, email '+C.email+' directly.'});
$('#foot').textContent='© '+new Date().getFullYear()+' '+S.name+'. '+S.motto;
const secs=$$('main>section'),links=$$('.nav nav a'),wheel=$('#wheel');let cur=0;
wheel.innerHTML='<b id="wa">↓</b>';
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){cur=secs.indexOf(e.target);const last=cur===secs.length-1;links.forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id));$('#wa').textContent=last?'↑':'↓';wheel.setAttribute('aria-label',last?'Back to top':'Next section: '+secs[cur+1].id)}}),{rootMargin:'-45% 0px -50% 0px'});secs.forEach(s=>so.observe(s));
wheel.onclick=()=>secs[cur===secs.length-1?0:cur+1].scrollIntoView({behavior:RM?'auto':'smooth'});
let tick=0;const sc=()=>{if(tick)return;tick=1;requestAnimationFrame(()=>{tick=0;const h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.transform=`scaleX(${h>0?scrollY/h:0})`;if(!RM)document.documentElement.style.setProperty('--rot',scrollY*.12+'deg')})};
addEventListener('scroll',sc,{passive:true});sc();
if(!RM&&matchMedia('(pointer:fine)').matches)$('#home').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('[data-depth]').forEach(t=>t.style.transform=`translate(${x*t.dataset.depth}px,${y*t.dataset.depth}px)`)});
watch();
})();
