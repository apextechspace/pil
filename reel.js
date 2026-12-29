
const modal=$('dialog'),frames=all('#screen article'),tl=gsap.timeline({paused:true,onComplete:()=>$('#pause').textContent='Play again'});
frames.forEach((frame,i)=>{
if(i)frame.querySelector('img').src=i===4?$('header img').src:slides[i-1];
const t=i*3.6;
if(i)tl.fromTo(frame,{clipPath:'polygon(115% 0,115% 0,100% 100%,100% 100%)'},{clipPath:'polygon(0% 0,115% 0,100% 100%,-15% 100%)',duration:motion?.65:.01,ease:'power3.inOut'},t);
tl.fromTo(frame.querySelector('img'),{scale:motion&&i<4?1.12:1},{scale:1,duration:3.6,ease:'none'},t)
.fromTo(frame.querySelector('h2'),{opacity:0,y:motion?30:0},{opacity:1,y:0,duration:.55},t+.36)
});
function replay(){tl.restart();$('#pause').textContent='Pause'}
$('#watch').onclick=()=>{if(timer)play();modal.showModal();replay()};
$('#restart').onclick=replay;
$('#pause').onclick=()=>{if(tl.progress()===1)return replay();tl.paused(!tl.paused());$('#pause').textContent=tl.paused()?'Resume':'Pause'};
$('#exit').onclick=()=>modal.close();modal.onclose=()=>tl.pause();
all('#work .list div').forEach((card,i)=>{
const name=['Polaris Bank — VULTe','NSIA Insurance — Mobile AD','A. A. Rano — Prepared to Serve You','Nasarawa Investment Summit 2022'][i];
let a=document.createElement('a');a.className='jump';a.textContent='Request project details ↗';a.href='mailto:hello@poweradinternational.com?subject='+encodeURIComponent('Project enquiry | '+name)+'&body='+encodeURIComponent('Hello PowerAD, could you share more about your work on '+name+', including the campaign formats and any public examples?');card.append(a)
});
if(motion){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){gsap.from(e.target,{y:25,opacity:0,duration:.55,delay:.055*(+e.target.dataset.order||0)});observer.unobserve(e.target)}}));all('#work .list div,#about img,#services img').forEach((el,i)=>{el.dataset.order=i%4;observer.observe(el)})}
