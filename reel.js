
const modal=$('dialog'),frames=all('#screen article'),tl=gsap.timeline({paused:true,});
// Start each wipe just before its spoken phrase.
const cues=[0,3.26,4.88,6.49,8.76,12.88,15.22,19.6];
frames.forEach((frame,i)=>{
const t=cues[i];
if(i)tl.fromTo(frame,{clipPath:'polygon(115% 0,115% 0,100% 100%,100% 100%)'},{clipPath:'polygon(0% 0,115% 0,100% 100%,-15% 100%)',duration:motion?.4:.01,ease:'power3.inOut'},t);
tl.fromTo(frame.querySelector('img'),{scale:motion&&i<frames.length-1?1.12:1},{scale:1,duration:cues[i+1]-t,ease:'none'},t)
.fromTo(frame.querySelector('h2'),{opacity:0,y:motion?30:0},{opacity:1,y:0,duration:motion?.32:.01},t+.15)
});

const narration=$('#floating audio'), grip=$('#move'), pauseButton=$('#pause');
const sound=$('#sound'), reopen=$('#reopen');
let drag,raf,autoTimer,silent=false;
function label(){pauseButton.textContent=tl.progress()>=1?'Play again':(silent?tl.paused():narration.paused)?'Resume':'Pause'}
function tick(){
 tl.time(narration.currentTime);
 if(!narration.paused)raf=requestAnimationFrame(tick)
}
function run(){
 if(silent){tl.play();label();return}
 narration.play().catch(()=>{pauseButton.textContent='Play'})
}
function stop(){cancelAnimationFrame(raf);tl.pause();narration.pause();label()}
tl.eventCallback('onComplete',label);
narration.onplay=()=>{cancelAnimationFrame(raf);tick();label()};
narration.onpause=()=>{cancelAnimationFrame(raf);label()};
narration.onended=()=>{tl.progress(1);label()};
function replay(){narration.currentTime=0;tl.time(0);run()}
function place(x,y){
 modal.style.left=Math.max(6,Math.min(innerWidth-modal.offsetWidth-6,x))+'px';
 modal.style.top=Math.max(6,Math.min(innerHeight-modal.offsetHeight-6,y))+'px';
 modal.style.right=modal.style.bottom='auto'
}
function fit(){if(modal.open&&modal.style.left)place(modal.offsetLeft,modal.offsetTop)}
window.addEventListener('resize',fit);
grip.onpointerdown=e=>{
 grip.setPointerCapture(e.pointerId);
 drag=[e.clientX-modal.offsetLeft,e.clientY-modal.offsetTop]
};
grip.onpointermove=e=>{if(drag&&grip.hasPointerCapture(e.pointerId))place(e.clientX-drag[0],e.clientY-drag[1])};
grip.onlostpointercapture=()=>drag=null;
grip.onkeydown=e=>{
 const delta={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]}[e.key];
 if(delta){e.preventDefault();place(modal.offsetLeft+delta[0],modal.offsetTop+delta[1])}
};
function dock(){
 modal.classList.remove('large');
 $('#grow').textContent='Expand';
 modal.style.cssText='';
}
function showPlayer(automatic){
 clearTimeout(autoTimer);
 stop();dock();reopen.hidden=true;
 silent=automatic;
 narration.muted=automatic;
 sound.textContent=automatic?'Unmute':'Mute';
 if(!modal.open){
   // Avoid moving keyboard focus when the preview appears.
   if(automatic)modal.setAttribute('open','');else modal.show();
 }
 if(automatic&&!motion){tl.time(1);label()}
 else replay();
}
function openReel(){if(timer)play();showPlayer(false)}
$('#watch').onclick=openReel;
reopen.onclick=openReel;
$('#restart').onclick=replay;
pauseButton.onclick=()=>{
 if(tl.progress()>=1)replay();
 else if(silent?tl.paused():narration.paused)run();
 else stop()
};
sound.onclick=()=>{
 if(silent){
   silent=false;tl.pause();narration.muted=false;
   narration.currentTime=tl.progress()>=1?0:tl.time();run()
 }else narration.muted=!narration.muted;
 sound.textContent=narration.muted?'Unmute':'Mute'
};
$('#grow').onclick=()=>{
 if(modal.classList.contains('large'))return dock();
 modal.classList.add('large');$('#grow').textContent='Shrink';
 place((innerWidth-modal.offsetWidth)/2,(innerHeight-modal.offsetHeight)/2)
};
function dismiss(){
 stop();modal.close();reopen.hidden=false;
 try{sessionStorage.setItem('pil.reel.closed','yes')}catch{}
}
$('#exit').onclick=dismiss;
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.open)dismiss()});
let closedEarlier=false;
try{closedEarlier=sessionStorage.getItem('pil.reel.closed')==='yes'}catch{}
if(closedEarlier)reopen.hidden=false;
else autoTimer=setTimeout(()=>showPlayer(true),1250);
all('#work .list div').forEach((card,i)=>{
const name=['Polaris Bank — VULTe','NSIA Insurance — Mobile AD','A. A. Rano — Prepared to Serve You','Nasarawa Investment Summit 2022'][i];
let a=document.createElement('a');a.className='jump';a.textContent='Request project details ↗';a.href='mailto:hello@poweradinternational.com?subject='+encodeURIComponent('Project enquiry | '+name)+'&body='+encodeURIComponent('Hello PowerAD, could you share more about your work on '+name+', including the campaign formats and any public examples?');card.append(a)
});
if(motion){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){gsap.from(e.target,{y:25,opacity:0,duration:.55,delay:.055*(+e.target.dataset.order||0)});observer.unobserve(e.target)}}));all('#work .list div,#about img,#services img').forEach((el,i)=>{el.dataset.order=i%4;observer.observe(el)})}

// Keep compact controls labelled as their playback state changes.
function syncReelButtons(){
 for(const button of all('#controls button')){
  button.title=button.textContent;
  button.setAttribute('aria-label',button.textContent);
 }
 pauseButton.toggleAttribute('data-play',pauseButton.textContent!=='Pause');
 sound.toggleAttribute('data-muted',sound.textContent==='Unmute');
}
new MutationObserver(syncReelButtons).observe($('#controls'),{childList:true,subtree:true});
syncReelButtons();
