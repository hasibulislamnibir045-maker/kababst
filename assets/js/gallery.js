const gal=document.getElementById('galRow'),lb=document.getElementById('lb'),lbImg=lb.querySelector('img');
const list=Data.gallery();let cur=0;
gal.innerHTML=list.map((p,i)=>`<button class="gi" data-i="${i}" aria-label="Open photo ${i+1}"><img loading="lazy" src="${src(p)}" alt="Kabab Station food photo ${i+1}" onerror="this.style.opacity=0"></button>`).join('');
function show(i){cur=(i+list.length)%list.length;lbImg.src=src(list[cur]);lb.classList.add('on');document.body.style.overflow='hidden';
 if(window.gsap&&!matchMedia('(prefers-reduced-motion:reduce)').matches)gsap.fromTo(lbImg,{scale:.92,opacity:0},{scale:1,opacity:1,duration:.4})}
const hide=()=>{lb.classList.remove('on');document.body.style.overflow=''};
gal.addEventListener('click',e=>{const b=e.target.closest('.gi');if(b)show(+b.dataset.i)});
document.getElementById('viewGal').onclick=()=>show(0);
lb.querySelector('.x').onclick=hide;lb.querySelector('.pv').onclick=()=>show(cur-1);lb.querySelector('.nx').onclick=()=>show(cur+1);
lb.addEventListener('click',e=>{if(e.target===lb)hide()});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});
