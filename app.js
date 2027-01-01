const pages=[...document.querySelectorAll('.page')],controls=document.querySelector('.controls'),progress=document.getElementById('progress'),dots=[...document.querySelectorAll('.dots i')],prev=document.getElementById('prev'),next=document.getElementById('next'),music=document.getElementById('music'),openButton=document.getElementById('open'),envelope=document.querySelector('.opening-effect'),beam=document.querySelector('.energy-effect');
let current=0,timer,animationTimer,started=false,opening=false,transitioning=false;music.volume=.4;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
function schedule(){clearTimeout(timer);if(!document.hidden&&current>0&&current<pages.length-1)timer=setTimeout(()=>show(current+1),16000)}
function show(index,withBeam=true){
  const target=Math.max(0,Math.min(pages.length-1,index));
  if(target===current||transitioning)return;
  clearTimeout(timer);clearTimeout(animationTimer);
  const animated=withBeam&&!reduceMotion.matches;
  function reveal(){
    pages.forEach((page,i)=>{page.hidden=i!==target;page.classList.remove('enter')});
    current=target;const active=pages[current];
    active.classList.add('enter');animationTimer=setTimeout(()=>active.classList.remove('enter'),550);
    controls.hidden=current===0;prev.disabled=current===1;next.hidden=current===pages.length-1;
    progress.textContent=`0${current} / 0${pages.length-1}`;
    dots.forEach((dot,i)=>dot.classList.toggle('active',i===current-1));
  }
  if(!animated){reveal();schedule();return}
  transitioning=true;beam.classList.remove('firing');void beam.offsetWidth;beam.classList.add('firing');
  setTimeout(reveal,650);
  setTimeout(()=>{transitioning=false;beam.classList.remove('firing');schedule()},1500);
}
openButton.addEventListener('click',()=>{if(opening)return;opening=true;if(!started){started=true;music.play().catch(()=>{started=false})}if(reduceMotion.matches){show(1,false);opening=false;return}envelope.classList.add('playing');setTimeout(()=>{show(1,false);envelope.classList.remove('playing');opening=false},2500)});
prev.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));document.getElementById('restart').addEventListener('click',()=>show(0));document.addEventListener('visibilitychange',schedule);
const mute=document.getElementById('mute');mute.addEventListener('click',()=>{music.muted=!music.muted;mute.setAttribute('aria-pressed',String(music.muted));mute.querySelector('span').textContent=music.muted?'UNMUTE':'MUTE'});
function countdown(id,when){const el=document.getElementById(id),n=Date.parse(when)-Date.now();if(n<=0){el.textContent='THE DAY IS HERE';return}const s=Math.floor(n/1000);el.textContent=`${Math.floor(s/86400)} DAYS · ${Math.floor(s%86400/3600)} HRS · ${Math.floor(s%3600/60)} MIN`}
function update(){countdown('wedding-count','2027-03-15T10:15:00+05:30');countdown('reception-count','2027-03-16T17:00:00+05:30')}update();setInterval(update,1000);
