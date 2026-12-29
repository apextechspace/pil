const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=$('nav'), menu=$('#menu'),photo=$('#hero'),slides=[photo.src,$('#platforms img').src,$('#services img').src],names=['Roadside billboards','Building branding','Brand activations'];
let current=0,timer;
function slide(step){current=(current+step+3)%3;photo.src=slides[current];$('#label').textContent='0'+(current+1)+' / 03　'+names[current];if(motion)gsap.fromTo(photo,{opacity:.35,scale:1.06},{opacity:1,scale:1,duration:1.3,overwrite:true})}
function play(){if(timer){clearInterval(timer);timer=null}else timer=setInterval(()=>slide(1),4700);$('#play').textContent=timer?'Ⅱ':'▶';$('#play').setAttribute('aria-label',timer?'Pause slides':'Play slides')}
$('#play').onclick=play;
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
function closeNav(){all("nav details").forEach(d=>d.open=false);nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
nav.onclick=e=>{if(e.target.closest('a'))closeNav()};
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeNav()});
all('nav details').forEach(d=>d.ontoggle=()=>{if(d.open)all('nav details').forEach(o=>{if(o!==d)o.open=false})});document.onkeydown=e=>{if(e.key==='Escape')closeNav()};
const panels=all('#platforms details'),formats=panels.map(el=>el.querySelector('summary').textContent);
formats.forEach((name,i)=>{
$('#gallery').insertAdjacentHTML('beforeend','<div><div class="placement f'+i+'" role="img" aria-label="AdVia concept for '+name+'"></div><h4>'+name+'</h4></div>');
const el=panels[i];el.querySelector('summary').onclick=e=>{
e.preventDefault();panels.forEach(p=>p.open=p===el);
const box=$('#placement');box.className='placement f'+i;box.setAttribute('aria-label','AdVia PowerAD concept for '+name);$('#desc').textContent=name;$('#format').value=name;
if(motion)gsap.fromTo(box,{opacity:.35},{opacity:1,duration:.45,overwrite:true});
if(innerWidth<=850)box.scrollIntoView({behavior:motion?'smooth':'instant',block:'center'})
}});
$('#brief').onclick=()=>$('#format').value=$('#desc').textContent;
const articles={
 'brief-guide':['Strategy','What belongs in an outdoor campaign brief?','building',[
 ['Start with one decision','What should someone do after seeing your message? For a new shop, the answer might be to take the next turning. For a launch, it could be to remember the opening date. Pick one action before you choose a format.'],
 ['Describe a journey','Instead of writing “Abuja”, name the route, the time of day and the people you hope to reach. A morning commute and a weekend shopping trip can take people past very different sites.'],
 ['Give the team boundaries','Include dates, an approved spending range and the assets you already have. Name the person who can approve artwork and ask for production and installation costs to be shown separately.']]],
 'format-guide':['Outdoor media','A billboard or a bus shelter?','hub',[
 ['Look at the viewing time','Think of a café opening near a busy junction. A driver needs a name and a direction. A pedestrian waiting nearby may have time to read the breakfast menu.'],
 ['Match the artwork to the place','For the roadside, try a strong product image with a short line. At the shelter, test a second version with the walking distance and opening hours. Keep the same colours so the two placements feel connected.'],
 ['Walk the route','Check sight lines from the pavement and ask for a recent approach photo of each proposed site. Trees, turns and competing signs can change what people actually see.']]],
 'artwork-guide':['Designs','Before your artwork goes to print','design',[
 ['Get the specifications first','Ask the supplier for the finished dimensions, bleed, file format and colour profile. A poster and a building wrap may share an idea but rarely share one production file.'],
 ['Proof the difficult details','Check phone numbers, dates and directional arrows against the original brief. Print a reduced copy and step away from it. If the key message disappears, simplify the layout.'],
 ['Keep one approved version','Label the final proof with the site, size and approval date. Send a small reference image with the production artwork so the installer can check the orientation before mounting it.']]]
};
const titles={home:'Advertising and media in Abuja',about:'Our agency',media:'Media',designs:'Designs','creative-hub':'Creative Hub',platforms:'Outdoor formats',products:'Products',advia:'AdVia PowerAD marketplace',services:'Services',work:'Our work',insights:'Insights',partnerships:'Delivery partnerships',contact:'Contact us',privacy:'Privacy'};
for(const [slug,[category,title,img]] of Object.entries(articles)){
 titles[slug]=title;
 $('#posts').insertAdjacentHTML('beforeend','<a href="#'+slug+'"><div class="art '+img+'"></div><span>'+category+'　↗</span><h3>'+title+'</h3></a>')
}
function filterGallery(group){
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===group));
 all('#portfolio article').forEach(a=>a.hidden=group!=='All'&&group!==a.dataset.category)
}
formats.forEach((name,i)=>$('#portfolio').insertAdjacentHTML('beforeend','<article data-category="'+['Roadside','Transit','Buildings','Roadside','Transit','Roadside'][i]+'"><div class="placement f'+i+'" role="img" aria-label="'+name+' mockup"></div><h4>'+name+'</h4></article>'));
for(const name of ['All','Roadside','Transit','Buildings']){
 const button=document.createElement('button');button.textContent=name;button.onclick=()=>filterGallery(name);$('#filters').append(button)
}
filterGallery('All');
const topic=$('#topic');
topic.onchange=()=>{$('#formatRow').hidden=$('#format').disabled=topic.value!=='Media campaign';$('#status').textContent='';$('#manual').hidden=true};
all('a[href="#contact"],a[href="/contact"]').forEach(a=>a.addEventListener('click',()=>{topic.value=a.dataset.topic||'Media campaign';topic.onchange()}));
const whatsapp=''; // Set only once the client confirms the international number.
if(/^[1-9]\d{7,14}$/.test(whatsapp)){$('#wa').href='https://wa.me/'+whatsapp;$('#wa').hidden=false}
$('#share').onclick=async()=>{
 try{if(navigator.share)await navigator.share({title:document.title,url:location.href});
 else{await navigator.clipboard.writeText(location.href);$('#share').textContent='Link copied';setTimeout(()=>$('#share').textContent='Share page ↗',1800)}}
 catch(e){if(e.name!=='AbortError')prompt('Copy page address',location.href)}
};
function route(){
 closeNav();if(timer)play();
 const requested=location.hash.slice(1)||location.pathname.split('/')[1];
 const id=Object.hasOwn(titles,requested)?requested:'home';
 if(Object.hasOwn(articles,id)){
  const [category,title,img,paragraphs]=articles[id];
  $('#story').innerHTML='<small>'+category+'</small><h1>'+title+'</h1>'+paragraphs.map(([h,p])=>'<h3>'+h+'</h3><p>'+p+'</p>').join('')+'<a class=jump href="#insights">← All insights</a>'
 }
 all('[data-pages]').forEach(el=>el.hidden=!el.dataset.pages.split(' ').includes(id));
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id||a.pathname==='/'+id));
 document.title=titles[id]+' | PowerAD International';
 scrollTo(0,0);
 if(motion){const first=all('main,section,.sub').find(x=>!x.hidden);if(first)gsap.fromTo(first,{opacity:.3,y:14},{opacity:1,y:0,duration:.4,overwrite:true})}
}
const hosted=location.protocol.startsWith('http');
if(hosted){
 const pathFor=slug=>slug==='home'?'/':'/'+slug;
 all('a[href^="#"]').forEach(a=>{a.href=pathFor(a.hash.slice(1))});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.origin!==location.origin)return;
  const slug=a.pathname.slice(1)||'home';
  if(!Object.hasOwn(titles,slug))return;
  e.preventDefault();history.pushState(null,'',pathFor(slug));route()
 });
 if(location.hash&&Object.hasOwn(titles,location.hash.slice(1)))history.replaceState(null,'',pathFor(location.hash.slice(1)));
 history.scrollRestoration='manual';onpopstate=route
}

onhashchange=route;route();
const form=$('form');form.onsubmit=async e=>{e.preventDefault();let body=Array.from(new FormData(form),([k,v])=>k+': '+v).join('\n');if(e.submitter.id==='copy'){try{await navigator.clipboard.writeText(body);$('#status').textContent='Brief copied.'}catch{$('#manual').hidden=false;$('#manual').value=body;$('#manual').select();$('#status').textContent='Copy the selected text below.'}}else{location.href='mailto:hello@poweradinternational.com?subject='+encodeURIComponent(topic.value)+'&body='+encodeURIComponent(body);$('#status').textContent='Send the draft in your email app, or copy your brief and email it to hello@poweradinternational.com.'}};

;(()=>{
const tour=document.querySelector('.tour'), v=tour.querySelector('video'), btn=tour.querySelector('.toggleTour');
let stopped=matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData, visible=false;
v.muted=true;
function start(){v.play().catch(()=>{btn.textContent='Play tour'})}
function syncTour(){if(document.fullscreenElement===v||v.webkitDisplayingFullscreen)return;
if(visible&&!stopped&&!document.hidden)start();else v.pause()}
new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.35;syncTour()},{threshold:[0,.35]}).observe(tour);
document.addEventListener('visibilitychange',syncTour);
v.onplaying=()=>btn.textContent='Pause tour';
v.onpause=()=>btn.textContent='Play tour';
btn.onclick=()=>{stopped=!v.paused;if(stopped)v.pause();else start()};
tour.querySelector('.expandTour').onclick=async()=>{
v.controls=true;
try{if(v.requestFullscreen)await v.requestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen();else throw Error()}
catch{window.open(v.src,'_blank','noopener')}
};
function exitFull(){if(!document.fullscreenElement){v.controls=false;stopped=v.paused;syncTour()}}
document.addEventListener('fullscreenchange',exitFull);v.addEventListener('webkitendfullscreen',exitFull);
})();
