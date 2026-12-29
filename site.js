const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const nav=$('nav'), menu=$('#menu'),photo=$('#hero'),slides=[photo.src,$('#platforms img').src,$('#services img').src],names=['Roadside billboards','Building branding','Brand activations'];
let current=0,timer;
function slide(step){current=(current+step+3)%3;photo.src=slides[current];$('#label').textContent='0'+(current+1)+' / 03　'+names[current];if(motion)gsap.fromTo(photo,{opacity:.35,scale:1.06},{opacity:1,scale:1,duration:1.3,overwrite:true})}
function play(){if(timer){clearInterval(timer);timer=null}else timer=setInterval(()=>slide(1),4700);$('#play').textContent=timer?'Ⅱ':'▶';$('#play').setAttribute('aria-label',timer?'Pause slides':'Play slides')}
$('#play').onclick=play;
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
function closeNav(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
nav.onclick=closeNav;document.onkeydown=e=>{if(e.key==='Escape')closeNav()};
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
const pages=['advia','home','about','platforms','services','work','contact'];
function route(){closeNav();if(timer)play();let id=location.hash.slice(1);if(!pages.includes(id))id='home';
all('[data-pages]').forEach(el=>el.hidden=!el.dataset.pages.split(' ').includes(id));
all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+id));
document.title=({advia:'AdVia PowerAD marketplace',home:'Outdoor advertising in Nigeria',about:'Our agency',work:'Selected campaigns',services:'Services',platforms:'Outdoor platforms',contact:'Campaign brief'})[id]+' | PowerAD International';
scrollTo(0,0);if(motion)gsap.fromTo(id==='advia'?'.product':id==='home'?'#home>div:first-of-type':'.sub:not([hidden]),#contact:not([hidden])>div',{opacity:0,y:20},{opacity:1,y:0,duration:.6,overwrite:true});
}
onhashchange=route;route();
const form=$('form');form.onsubmit=async e=>{e.preventDefault();let body=Array.from(new FormData(form),([k,v])=>k+': '+v).join('\n');if(e.submitter.id==='copy'){try{await navigator.clipboard.writeText(body);$('#status').textContent='Brief copied.'}catch{$('#manual').hidden=false;$('#manual').value=body;$('#manual').select();$('#status').textContent='Copy the selected text below.'}}else{location.href='mailto:hello@poweradinternational.com?subject=Outdoor%20campaign%20brief&body='+encodeURIComponent(body);$('#status').textContent='Send the draft in your email app, or copy your brief and email it to hello@poweradinternational.com.'}};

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
