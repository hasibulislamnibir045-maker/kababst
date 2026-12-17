const grid=document.getElementById('grid'),q=document.getElementById('q'),tabs=document.getElementById('tabs');
const CATS=['All','Kebab','Ramen','Biryani','Chinese','Thai','Fast Food'];let cat='All';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
tabs.innerHTML=CATS.map(c=>`<button class="${c===cat?'on':''}">${c}</button>`).join('');
tabs.addEventListener('click',e=>{if(e.target.tagName!=='BUTTON')return;cat=e.target.textContent;tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===e.target));draw()});
q.addEventListener('input',draw);
function draw(){const k=q.value.trim().toLowerCase();
 const items=Data.menu().filter(m=>(cat==='All'||m.cat===cat)&&(!k||(m.name+m.desc+m.cat).toLowerCase().includes(k)));
 grid.innerHTML=items.length?items.map(m=>`<article class="mc ${m.available?'':'off'}"><div class="mi"><img loading="lazy" src="${src(m.img)}" alt="${esc(m.name)}" onerror="this.style.opacity=0">${m.featured?'<span class="tag">Featured</span>':''}${m.available?'':'<span class="tag na">Unavailable</span>'}</div>
 <div class="mb"><h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p><div class="mr"><b>${m.price?'৳'+esc(m.price):'Price TBA'}</b>
 <button class="btn sm" data-id="${m.id}" ${m.available?'':'disabled'}>Order</button></div></div></article>`).join(''):'<p class="empty">No dishes found. Try another word or category.</p>'}
grid.addEventListener('click',e=>{const b=e.target.closest('button[data-id]');if(!b)return;const m=Data.menu().find(x=>x.id==b.dataset.id);if(!m)return;
 const o=Data.orders();o.unshift({id:Date.now(),time:new Date().toLocaleString(),item:m.name,qty:1,status:'New'});Data.save('orders',o);
 wa(`Hello Kabab Station! I would like to order: ${m.name}`)});
draw();
