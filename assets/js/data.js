// Data layer. Everything goes through Data.* so Supabase can replace it later (see README).
const R=location.pathname.includes('/admin')?'../':'';
const src=p=>!p?'':(/^(data:|http)/.test(p)?p:R+p);
const DB={get(k,d){try{const v=localStorage.getItem('ks_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem('ks_'+k,JSON.stringify(v));return true}catch(e){alert('Storage full. Use smaller photos.');return false}}};
const DEFAULTS={
 settings:{whatsapp:CONFIG.whatsapp,phone:CONFIG.phone,facebook:CONFIG.facebook,hours:CONFIG.hours,address:CONFIG.address,
  tagline:"Authentic Taste. Unforgettable Experience.",storyTitle:"More Than Just Food.",
  storyText:"At Kabab Station, we bring together the rich flavours of kebabs, comforting ramen, signature biryani and much more — all under one roof.",
  logo:"assets/logo/logo.png",
  images:{hero:"assets/images/hero.jpg",story:"assets/images/story.jpg",kebab:"assets/images/kebab.jpg",ramen:"assets/images/ramen.jpg",biryani:"assets/images/biryani.jpg",chinese:"assets/images/chinese.jpg"}},
 menu:[
  {id:1,name:"Chicken Seekh Kebab (demo)",cat:"Kebab",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/kebab.jpg",available:true,featured:true},
  {id:2,name:"Tikka Skewers (demo)",cat:"Kebab",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/kebab.jpg",available:true,featured:false},
  {id:3,name:"Shoyu Ramen (demo)",cat:"Ramen",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/ramen.jpg",available:true,featured:true},
  {id:4,name:"Hariyali Pordha Biryani (demo)",cat:"Biryani",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/biryani.jpg",available:true,featured:true},
  {id:5,name:"Chowmein (demo)",cat:"Chinese",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/chinese.jpg",available:true,featured:false},
  {id:6,name:"Thai Soup (demo)",cat:"Thai",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/g5.jpg",available:false,featured:false},
  {id:7,name:"Fried Chicken (demo)",cat:"Fast Food",desc:"Demo item. Replace with real dish.",price:null,img:"assets/images/g4.jpg",available:true,featured:false}],
 gallery:["assets/images/g1.jpg","assets/images/g2.jpg","assets/images/g3.jpg","assets/images/g4.jpg","assets/images/g5.jpg"]};
const Data={
 settings(){const s=DB.get('settings',{});return{...DEFAULTS.settings,...s,images:{...DEFAULTS.settings.images,...(s.images||{})}}},
 menu:()=>DB.get('menu',DEFAULTS.menu),gallery:()=>DB.get('gallery',DEFAULTS.gallery),orders:()=>DB.get('orders',[]),
 save:(k,v)=>DB.set(k,v),reset(){['settings','menu','gallery','orders'].forEach(k=>localStorage.removeItem('ks_'+k))}};
function wa(msg){const n=(Data.settings().whatsapp||'').replace(/\D/g,'');
 if(!n){alert('WhatsApp number is not set yet. Add it in Admin > Settings or assets/js/config.js');return}
 window.open('https://wa.me/'+n+'?text='+encodeURIComponent(msg||CONFIG.waMessage),'_blank','noopener')}
