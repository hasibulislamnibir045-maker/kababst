const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const view=$('#view');let cur='overview',editId=null,tmp='';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800)};
function pick(cb){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>{const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1000/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(f)};i.click()}
const ST=['New','Preparing','Delivered','Cancelled'],CATS=['Kebab','Ramen','Biryani','Chinese','Thai','Fast Food'];
const V={
overview(){const o=Data.orders(),m=Data.menu();return`<h1>Overview</h1><div class="stats"><div class="st"><b>${o.length}</b><span>Total orders</span></div><div class="st"><b>${o.filter(x=>x.status==='New').length}</b><span>New orders</span></div><div class="st"><b>${m.length}</b><span>Menu items</span></div><div class="st"><b>${m.filter(x=>!x.available).length}</b><span>Unavailable</span></div></div>
<h2>Latest orders</h2>${ordTable(o.slice(0,5))}<p class="hint" style="margin-top:14px">Demo mode: data is saved in this browser only. It moves to Supabase after client approval.</p>`},
orders(){return`<h1>Orders</h1><div class="row" style="margin-bottom:14px"><button class="b" id="demoOrd">Add demo order</button></div>${ordTable(Data.orders(),1)}`},
menu(){const m=Data.menu(),e=m.find(x=>x.id===editId)||{name:'',cat:'Kebab',desc:'',price:'',img:'',available:true,featured:false};tmp=e.img||'';
return`<h1>Menu</h1><div class="box"><h2 style="margin-top:0">${editId?'Edit dish':'Add dish'}</h2><form id="mf"><div class="fr"><label>Name<input name="name" required value="${esc(e.name)}"></label><label>Category<select name="cat">${CATS.map(c=>`<option ${c===e.cat?'selected':''}>${c}</option>`).join('')}</select></label><label>Price (৳, leave empty if unknown)<input name="price" type="number" min="0" value="${esc(e.price)}"></label></div>
<label>Description<textarea name="desc">${esc(e.desc)}</textarea></label><div class="row" style="margin-bottom:14px"><img class="th" id="pv" ${tmp?`src="${src(tmp)}"`:''} alt=""><button type="button" class="b g" id="up">Upload photo</button><label class="ck" style="margin:0"><input type="checkbox" name="available" ${e.available?'checked':''}>Available</label><label class="ck" style="margin:0"><input type="checkbox" name="featured" ${e.featured?'checked':''}>Featured</label></div>
<div class="row"><button class="b">${editId?'Save changes':'Add dish'}</button>${editId?'<button type="button" class="b g" id="cn">Cancel</button>':''}</div></form></div>
<h2>All dishes</h2><div class="box"><table><tr><th></th><th>Name</th><th>Category</th><th>Price</th><th>Status</th><th></th></tr>${m.map(x=>`<tr><td><img class="th" src="${src(x.img)}" alt="" onerror="this.style.opacity=0"></td><td>${esc(x.name)}${x.featured?' ★':''}</td><td>${x.cat}</td><td>${x.price?'৳'+esc(x.price):'-'}</td><td><button class="b g" data-tg="${x.id}">${x.available?'Available':'Unavailable'}</button></td><td class="row"><button class="b g" data-ed="${x.id}">Edit</button><button class="b d" data-dl="${x.id}">Delete</button></td></tr>`).join('')||'<tr><td colspan=6 class="empty">No dishes yet. Add your first dish above.</td></tr>'}</table></div>`},
gallery(){const s=Data.settings(),g=Data.gallery(),L={hero:'Hero photo',story:'Our Story photo',kebab:'Kebab card',ramen:'Ramen card',biryani:'Biryani card',chinese:'Chinese card'};
return`<h1>Photos</h1><h2 style="margin-top:0">Website photos</h2><p class="hint">Upload a photo to replace a section image. Works from your device (compressed automatically).</p><div class="pg">${Object.keys(L).map(k=>`<div><img src="${src(s.images[k])}" alt="" onerror="this.style.opacity=0"><span>${L[k]}</span><button class="b g" data-im="${k}">Replace</button></div>`).join('')}</div>
<h2>Food gallery</h2><div class="row" style="margin-bottom:14px"><button class="b" id="addG">Add photo</button></div><div class="pg">${g.map((p,i)=>`<div><img src="${src(p)}" alt="" onerror="this.style.opacity=0"><button class="b d" data-gd="${i}">Remove</button></div>`).join('')||'<p class="empty">No gallery photos yet.</p>'}</div>`},
settings(){const s=Data.settings(),F=[['whatsapp','WhatsApp number (8801XXXXXXXXX)'],['phone','Phone number'],['facebook','Facebook page link'],['address','Address'],['tagline','Hero subtitle'],['storyTitle','Story heading']];
return`<h1>Website settings</h1><div class="box"><form id="sf"><div class="fr">${F.map(([k,l])=>`<label>${l}<input name="${k}" value="${esc(s[k])}"></label>`).join('')}</div><label>Opening hours<textarea name="hours">${esc(s.hours)}</textarea></label><label>Story text<textarea name="storyText">${esc(s.storyText)}</textarea></label>
<div class="row" style="margin-bottom:14px"><img class="th" src="${src(s.logo)}" alt="" onerror="this.style.opacity=0"><button type="button" class="b g" id="lg">Upload logo</button></div><div class="row"><button class="b">Save settings</button><button type="button" class="b d" id="rs">Reset all demo data</button></div></form></div>`}};
function ordTable(o,full){return`<div class="box"><table><tr><th>Time</th><th>Item</th><th>Status</th>${full?'<th></th>':''}</tr>${o.map(x=>`<tr><td>${esc(x.time)}</td><td>${esc(x.item)}</td><td>${full?`<select data-os="${x.id}">${ST.map(s=>`<option ${s===x.status?'selected':''}>${s}</option>`).join('')}</select>`:esc(x.status)}</td>${full?`<td><button class="b d" data-od="${x.id}">Delete</button></td>`:''}</tr>`).join('')||'<tr><td colspan=4 class="empty">No orders yet. Orders placed from the menu page appear here.</td></tr>'}</table></div>`}
function go(v){cur=v;editId=null;render()}
function render(){view.innerHTML=V[cur]();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===cur));$('#side').classList.remove('open')}
$('#nav').onclick=e=>{if(e.target.dataset.v)go(e.target.dataset.v)};$('#mt').onclick=()=>$('#side').classList.toggle('open');
const upd=(k,fn)=>{Data.save(k,fn(Data[k]()));render()};
view.addEventListener('click',e=>{const t=e.target,d=t.dataset;
 if(t.id==='demoOrd'){const m=Data.menu()[0];upd('orders',o=>[{id:Date.now(),time:new Date().toLocaleString(),item:m?m.name:'Demo item',qty:1,status:'New'},...o])}
 if(d.od)upd('orders',o=>o.filter(x=>x.id!=d.od));
 if(d.tg)upd('menu',m=>m.map(x=>x.id==d.tg?{...x,available:!x.available}:x));
 if(d.dl&&confirm('Delete this dish?'))upd('menu',m=>m.filter(x=>x.id!=d.dl));
 if(d.ed){editId=+d.ed;render();scrollTo(0,0)}if(t.id==='cn'){editId=null;render()}
 if(t.id==='up')pick(u=>{tmp=u;$('#pv').src=u});
 if(d.im)pick(u=>{const s=Data.settings();s.images[d.im]=u;if(Data.save('settings',s)){toast('Photo replaced');render()}});
 if(t.id==='addG')pick(u=>{if(Data.save('gallery',[...Data.gallery(),u])){toast('Photo added');render()}});
 if(d.gd&&confirm('Remove this photo?'))upd('gallery',g=>g.filter((_,i)=>i!=d.gd));
 if(t.id==='lg')pick(u=>{const s=Data.settings();s.logo=u;if(Data.save('settings',s)){toast('Logo updated');document.querySelectorAll('[data-logo]').forEach(i=>{i.src=u;i.style.display=''});render()}});
 if(t.id==='rs'&&confirm('Reset everything to demo data?')){Data.reset();render();toast('Reset done')}});
view.addEventListener('change',e=>{if(e.target.dataset.os)upd('orders',o=>o.map(x=>x.id==e.target.dataset.os?{...x,status:e.target.value}:x))});
view.addEventListener('submit',e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 if(e.target.id==='mf'){const it={name:f.name,cat:f.cat,desc:f.desc,price:f.price||null,img:tmp,available:!!f.available,featured:!!f.featured},m=Data.menu();
  if(editId)Data.save('menu',m.map(x=>x.id===editId?{...x,...it}:x));else Data.save('menu',[...m,{id:Date.now(),...it}]);editId=null;toast('Saved');render()}
 if(e.target.id==='sf'){Data.save('settings',{...Data.settings(),...f});toast('Settings saved')}});
document.querySelectorAll('[data-logo]').forEach(i=>{i.src=src(Data.settings().logo);i.onerror=()=>i.style.display='none'});
render();
