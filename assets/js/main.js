const S=Data.settings(),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-s]').forEach(e=>{const v=S[e.dataset.s];if(v)e.textContent=v});
document.querySelectorAll('[data-img]').forEach(i=>{i.src=src(S.images[i.dataset.img]);i.onerror=()=>i.style.opacity=0});
document.querySelectorAll('[data-logo]').forEach(i=>{i.src=src(S.logo);i.onerror=()=>i.style.display='none'});
document.querySelectorAll('[data-wa]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();wa()}));
document.querySelectorAll('[data-link]').forEach(a=>{const v=S[a.dataset.link];if(v)a.href=a.dataset.link==='phone'?'tel:'+v:v;else a.style.display='none'});
const nav=document.querySelector('.nav'),burger=document.querySelector('.burger');
const onScroll=()=>{nav.classList.toggle('solid',scrollY>40);document.querySelector('.top')?.classList.toggle('show',scrollY>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
nav.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
if(window.lucide)lucide.createIcons();
if(window.gsap&&!reduce){gsap.registerPlugin(ScrollTrigger);
 const t=gsap.timeline({defaults:{ease:'power3.out'}});
 t.from('.hero-text>*',{y:40,opacity:0,duration:.9,stagger:.12}).from('.hero-img',{scale:1.12,opacity:0,duration:1.4},0)
  .from('.nav',{y:-30,opacity:0,duration:.8},.2);
 gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 85%'}}));
 gsap.utils.toArray('[data-par] img').forEach(im=>gsap.to(im,{yPercent:8,ease:'none',scrollTrigger:{trigger:im.parentElement,scrub:true}}));}
