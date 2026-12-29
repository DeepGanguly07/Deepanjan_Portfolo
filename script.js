document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}));
document.querySelectorAll('.r').forEach(e=>io.observe(e));
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  // Name "decrypt" effect
  const C='01#$%&*<>/ABCDEF';
  document.querySelectorAll('[data-s]').forEach(el=>{const t=el.textContent;let i=0;const id=setInterval(()=>{
    el.textContent=[...t].map((c,k)=>k<i?c:C[Math.random()*C.length|0]).join('');i+=.34;
    if(i>=t.length){el.textContent=t;clearInterval(id)}},45)});
  // Network background
  const c=document.getElementById('net'),x=c.getContext('2d');let w,h,n;
  const size=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight;n=Array.from({length:Math.min(80,w/14|0)},()=>({x:Math.random()*w,y:Math.random()*h,a:Math.random()-.5,b:Math.random()-.5}))};
  size();addEventListener('resize',size);
  (function draw(){x.clearRect(0,0,w,h);x.fillStyle=x.strokeStyle='#38d6c4';
    n.forEach((p,i)=>{p.x+=p.a*.6;p.y+=p.b*.6;if(p.x<0||p.x>w)p.a*=-1;if(p.y<0||p.y>h)p.b*=-1;
      x.globalAlpha=1;x.fillRect(p.x,p.y,2,2);
      n.slice(i+1).forEach(q=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){x.globalAlpha=(1-d/120)*.5;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}})});
    requestAnimationFrame(draw)})();
}

// Scroll progress and active menu link
const links=[...document.querySelectorAll('nav span a')],bar=document.getElementById('bar');
function onScroll(){bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight)||0})`;
  let cur;links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<innerHeight/2)cur=a});
  links.forEach(a=>a.classList.toggle('on',a===cur));}
addEventListener('scroll',onScroll,{passive:true});onScroll();
// Project filter
document.querySelectorAll('.f button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.f button').forEach(o=>o.setAttribute('aria-pressed',o===b));
  document.querySelectorAll('.p').forEach(p=>{p.hidden=b.dataset.f!=='all'&&p.dataset.c!==b.dataset.f;p.classList.add('on')});});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  addEventListener('pointermove',e=>{document.body.style.setProperty('--mx',e.clientX+'px');document.body.style.setProperty('--my',e.clientY+'px')});
  const term=document.getElementById('term'),full=term.textContent;let i=0;term.textContent='';
  const id=setInterval(()=>{term.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(id)},28);
}
