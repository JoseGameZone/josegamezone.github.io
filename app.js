
'use strict';
const catalog=[
  {
    "id": "game-fire-kirin",
    "name": "Fire Kirin",
    "link": "http://start.firekirin.xyz:8580/",
    "pic": "assets/game-fire-kirin.webp"
  },
  {
    "id": "game-juwa-777",
    "name": "Juwa 777",
    "link": "https://dl.juwa777.com/",
    "pic": "assets/game-juwa-777.webp"
  },
  {
    "id": "game-milky-ways",
    "name": "Milky Ways",
    "link": "https://milkywayapp.xyz/",
    "pic": "assets/game-milky-ways.webp"
  },
  {
    "id": "game-game-vault",
    "name": "Game Vault",
    "link": "https://download.gamevault999.com/",
    "pic": "assets/game-game-vault.webp"
  },
  {
    "id": "game-juwa-20",
    "name": "Juwa 2.0",
    "link": "https://m.juwa2.com",
    "pic": "assets/game-juwa-20.webp"
  },
  {
    "id": "game-orion-stars",
    "name": "Orion Stars",
    "link": "https://start.orionstars.vip:8888/index.html",
    "pic": "assets/game-orion-stars.webp"
  },
  {
    "id": "game-yolo-777",
    "name": "YOLO 777",
    "link": "https://yolo777.game/",
    "pic": "assets/game-yolo-777.webp"
  },
  {
    "id": "game-vegas-sweeps",
    "name": "Vegas Sweeps",
    "link": "https://m.lasvegassweeps.com/",
    "pic": "assets/game-vegas-sweeps.webp"
  },
  {
    "id": "game-cash-machine",
    "name": "Cash Machine",
    "link": "https://www.cashmachine777.com/m",
    "pic": "assets/game-cash-machine.webp"
  },
  {
    "id": "game-gameroom",
    "name": "Gameroom",
    "link": "https://www.gameroom777.com/",
    "pic": "assets/game-gameroom.webp"
  },
  {
    "id": "game-mega-spin",
    "name": "Mega Spin",
    "link": "https://www.megaspinsweeps.com/index.html",
    "pic": "assets/game-mega-spin.webp"
  },
  {
    "id": "game-joker-777",
    "name": "Joker 777",
    "link": "https://www.joker777.win",
    "pic": "assets/game-joker-777.webp"
  },
  {
    "id": "game-panda-master",
    "name": "Panda Master",
    "link": "https://pandamaster.vip:8888/index.html",
    "pic": "assets/game-panda-master.webp"
  },
  {
    "id": "game-cash-frenzy",
    "name": "Cash Frenzy",
    "link": "https://www.cashfrenzy777.com/m",
    "pic": "assets/game-cash-frenzy.webp"
  },
  {
    "id": "game-ultra-thunder",
    "name": "Ultra Thunder",
    "link": "https://www.ultrathunder.mobi/",
    "pic": "assets/game-ultra-thunder.webp"
  },
  {
    "id": "game-ultra-panda",
    "name": "Ultra Panda",
    "link": "https://www.ultrapanda.mobi/",
    "pic": "assets/game-ultra-panda.webp"
  },
  {
    "id": "game-dragon-fury",
    "name": "Dragon Fury",
    "link": "https://www.dragonfury.club/",
    "pic": "assets/game-dragon-fury.webp"
  },
  {
    "id": "game-vblink",
    "name": "VBlink",
    "link": "https://www.vblink777.club",
    "pic": "assets/game-vblink.webp"
  }
];
const contacts=["sms:+19404657243","https://t.me/JoseGameZoneOfficial","https://www.facebook.com/JoseGaming.Official"];
const icons={
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 heart:'<path d="M20.8 5.8c-2.3-2.7-6.6-2.4-8.8.6-2.2-3-6.5-3.3-8.8-.6-2 2.4-1.6 5.8.3 8 2.1 2.4 5.4 5.1 8.5 7.1 3.1-2 6.4-4.7 8.5-7.1 1.9-2.2 2.3-5.6.3-8Z"/>',
 support:'<path d="M3 14v-3a9 9 0 1 1 18 0v4M20.8 16c0 3.7-2.6 5.5-6 5.5H12"/><rect x="3" y="10.5" width="4.8" height="7.1" rx="2.2"/><rect x="16.2" y="10.5" width="4.8" height="7.1" rx="2.2"/>',
 shield:'<path d="M12 2 3.8 5.4v6.2c0 5 4.5 8.8 8.2 10.3 3.7-1.5 8.2-5.3 8.2-10.3V5.4Z"/><path d="m8.6 11.8 2.3 2.3 4.7-5.1"/>',
 search:'<circle cx="10.7" cy="10.7" r="7.6"/><path d="m16.4 16.4 5 5"/>',
 close:'<path d="M5 5l14 14M19 5 5 19"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15.5v3.3A1.2 1.2 0 0 0 5.2 20h13.6a1.2 1.2 0 0 0 1.2-1.2v-3.3"/>',
 info:'<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.3"/>',
 sort:'<path d="M3 6h18M3 12h13M3 18h8"/>',
 chat:'<path d="M4 17a9 9 0 1 1 4 3l-5 1z"/><path d="M7 10h10m-10 4h6"/>',
 telegram:'<path d="M21 3 3 10.7l6 2.7L19 6l-7.8 8.6 6.8 5.7z"/>',
 facebook:'<circle cx="12" cy="12" r="10"/><path d="M11 21v-11a4 4 0 0 1 4-4h1m-8 6h8"/>'
};
const icon=name=>'<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.85" fill="none">'+icons[name]+'</svg>';
const get=s=>document.querySelector(s);
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const input=get('#query'), dialog=get('dialog'),detail=get('#detail'),allById=new Map(catalog.map(g=>[g.id,g]));

get('#year').textContent=String(new Date().getFullYear());
let favorites=new Set(),view='games',sorted=false;
const favoriteKey='jgz:favorites:v1';
const pageKey='jg:catalog:'+location.pathname;
const simplify=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
function validFavorites(raw){
  try{
    const ids=JSON.parse(raw||'[]');
    return new Set(Array.isArray(ids)?ids.filter(id=>allById.has(id)):[]);
  }catch{return new Set()}
}
try {
  favorites=validFavorites(localStorage.getItem(favoriteKey)??localStorage.getItem('jgz-2027-preview:favorites'));
}catch{}

const elements=new Map();
for(const game of catalog){
  const card=document.createElement('article');
  card.id=game.id;
  function destination(label,cssClass){
    const el=document.createElement('a');
    el.className=cssClass;
    el.setAttribute('aria-label',label+' (opens in a new tab)');
    el.href=game.link;
    el.target='_blank';
    el.rel='noopener noreferrer';
    return el;
  }
  const art=destination('View '+game.name+' download','art loading');
  const img=document.createElement('img');
  img.alt='';
  img.draggable=false;
  img.decoding='async';
  img.loading=elements.size<8?'eager':'lazy';
  img.onload=()=>art.classList.remove('loading');
  img.onerror=()=>{
    img.onerror=null;
    art.classList.remove('loading');
    img.classList.add('fallback');
    img.src='assets/logo.png';
  };
  if(['game-joker-777','game-cash-machine','game-panda-master'].includes(game.id)){
    art.classList.add('portrait');
    art.style.setProperty('--scene','url("'+game.pic+'")');
  }
  img.src=game.pic;
  art.append(img);
  const details=document.createElement('div');
  details.className='info';
  details.innerHTML='<div class="idline"><h3></h3><button class="heart" aria-pressed="false">'+icon('heart')+'</button></div>';
  details.querySelector('h3').textContent=game.name;
  const heart=details.querySelector('.heart');
  heart.dataset.like=game.id;
  heart.setAttribute('aria-pressed',favorites.has(game.id));
  heart.setAttribute('aria-label','Favorite '+game.name);
  const download=destination('Download '+game.name,'action');
  download.innerHTML=icon('download')+'Download';
  details.append(download);
  card.append(art,details);
  elements.set(game.id,card);
}

// Permit one changed, missing, extra or transposed character after exact matching.
function nearMatch(query,name){
  if(query.length<3||query.length>name.length+1)return false;
  for(let start=0;start<=name.length-query.length+1;start++){
    const t=name.slice(start,start+query.length+1);
    let i=0;
    while(i<query.length&&query[i]===t[i])i++;
    if(i===query.length||t.slice(i+1).startsWith(query.slice(i+1))||
       t.slice(i+1).startsWith(query.slice(i))||t.slice(i).startsWith(query.slice(i+1))||
       (query[i]===t[i+1]&&query[i+1]===t[i]&&t.slice(i+2).startsWith(query.slice(i+2))))return true;
  }
  return false;
}
function savePosition(){
  try{sessionStorage.setItem(pageKey,JSON.stringify({view,sorted,query:input.value,y:scrollY}))}catch{}
}
function recover(){
  if(allById.has(location.hash.slice(1)))return;
  try{
    const state=JSON.parse(sessionStorage.getItem(pageKey));
    if(!state)return;
    view=state.view==='favorites'?'favorites':'games';
    sorted=!!state.sorted;
    input.value=String(state.query||'').slice(0,64);
    render();
    requestAnimationFrame(()=>window.scrollTo(0,Math.max(0,+state.y||0)));
  }catch{}
}
window.addEventListener('pagehide',savePosition);
document.addEventListener('visibilitychange',()=>{if(document.hidden)savePosition()});
document.addEventListener('click',e=>{if(e.target.closest('a'))savePosition()},true);
window.addEventListener('storage',e=>{
  if(e.key!==favoriteKey&&e.key!==null)return;
  favorites=validFavorites(e.newValue);
  for(const [id,el] of elements)el.querySelector('.heart').setAttribute('aria-pressed',favorites.has(id));
  if(view==='favorites')render();
});
document.addEventListener('pointerdown',e=>{
  const a=e.target.closest('.action');
  if(!a||e.button!==0)return;
  a.classList.add('pressed');
  const events=['pointerup','pointercancel','blur'];
  function release(){
    setTimeout(()=>a.classList.remove('pressed'),75);
    for(const event of events)window.removeEventListener(event,release);
  }
  for(const event of events)window.addEventListener(event,release);
});
document.addEventListener('animationend',e=>{if(e.animationName==='pop')e.target.closest('.heart')?.classList.remove('pop')});

function render(){
  const raw=input.value.trim(),q=simplify(raw),fav=view==='favorites';
  input.placeholder=fav?'Search favorites':'Search games';
  input.setAttribute('aria-label',input.placeholder);
  get('#clear').hidden=!input.value;
  document.querySelectorAll('nav [data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
  const available=catalog.filter(g=>!fav||favorites.has(g.id));
  let found=available.filter(g=>!raw||(q&&simplify(g.name).includes(q)));
  let tentative=false;
  if(!found.length&&q.length>=3&&q.length<=22){
    found=available.filter(g=>nearMatch(q,simplify(g.name)));
    tentative=found.length>0;
  }
  if(sorted)found.sort((a,b)=>a.name.localeCompare(b.name,'en'));
  get('#others').replaceChildren(...found.map(g=>elements.get(g.id)));
  const heading=tentative?'Close matches':fav?'Favorites':raw?'Search results':'All games';
  get('#more-title').textContent=heading+((raw||fav)?' ('+found.length+')':'');
  get('#order').hidden=found.length<2;
  get('#order').setAttribute('aria-pressed',sorted);
  get('#order span').textContent=sorted?'Default order':'Sort A–Z';
  get('.zero').hidden=!!found.length;
  if(!found.length)get('.zero').innerHTML=raw?
    icon('search')+'<h2>No matching games</h2><p>Try another name or clear your search.</p><button class="soft" data-reset>Clear search</button>':
    icon('heart')+'<h2>Save your favorites</h2><p>Tap the heart next to a game to find it here on this device.</p><button class="soft" data-view="games">Browse games</button>';
  get('#announce').textContent=found.length+(found.length===1?' game':' games');
}
function goTop(){window.scrollTo(0,0)}
function choose(v){input.value='';view=v;sorted=false;render();goTop()}
function reset(){input.value='';render();input.focus()}
function show(name){
  const done='<button class="action" data-close>Done</button>';
  const support='<button class="soft" data-modal="support">Contact support</button>';
  let html='';
  if(name==='security'){
    html='<div class="kicker">'+icon('shield')+'Account safety</div><h2 id="dialogTitle">Watch for fake accounts</h2><p>Someone using our name or photo and pretending to be us may send you a message. Check with us in your usual Messenger and Telegram conversation before sending money or personal information.</p><p>Keep your password and one-time codes private.</p><div class="dialogTools">'+support+done+'</div>';
  }else if(name==='support'){
    const names=['Text support','Telegram updates','Facebook page'];
    const handles=['(940) 465-7243','@'+contacts[1].split('/').pop(),contacts[2].split('/').pop()];
    html='<div class="kicker">'+icon('support')+'Jose GameZone</div><h2 id="dialogTitle">Support</h2><p>Need help? Text us or use your usual Messenger and Telegram chat.</p>'+
      [0,2,1].map(i=>'<a href="'+contacts[i]+'" '+(i?'target="_blank" rel="noopener noreferrer"':'')+' class="contact">'+icon(['chat','telegram','facebook'][i])+'<div><strong>'+names[i]+'</strong><small>'+handles[i]+'</small></div><span aria-hidden="true">↗</span></a>').join('')+
      '<p class="minor"><strong>Quick heads-up</strong><br>We’re working on more self-service options. Our team is still here whenever you need help.</p>'+done;
  }else return;
  detail.innerHTML=html;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  get('.close').focus();
}
function toggleFavorite(b){
  const id=b.dataset.like,added=!favorites.has(id);
  if(added)favorites.add(id);else favorites.delete(id);
  let saved=true;
  try{localStorage.setItem(favoriteKey,JSON.stringify([...favorites]))}catch{saved=false}
  b.setAttribute('aria-pressed',added);
  b.classList.toggle('pop',added);
  if(view==='favorites'){
    const idx=Array.from(get('#others').querySelectorAll('.heart')).indexOf(b);
    render();
    const choices=get('#others').querySelectorAll('.heart');
    (choices[idx]||choices[choices.length-1]||get('.zero button'))?.focus();
  }
  get('#announce').textContent=allById.get(id).name+(added?' added to':' removed from')+' favorites'+(saved?'':' for this session');
}
input.addEventListener('input',render);
input.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();reset()}
  else if(e.key==='Enter')input.blur();
});
get('#clear').onclick=reset;
get('#order').onclick=()=>{sorted=!sorted;render();goTop()};
dialog.addEventListener('click',e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
document.addEventListener('click',e=>{
  let b=e.target.closest('button');if(!b)return;
  const a=b.dataset;
  if(a.modal)show(a.modal);
  if('close' in a)dialog.close();
  if('reset' in a)reset();
  if(a.view)choose(a.view);
  if('top' in a){goTop();get('.brand').focus({preventScroll:true})}
  if(a.like)toggleFavorite(b);
});
render();recover();
function jump(){
  const target=allById.get(location.hash.slice(1));
  if(target){
    choose('games');
    const card=elements.get(target.id);
    card.scrollIntoView({block:'center'});
    card.querySelector('.action').focus({preventScroll:true});
  }
}
if(location.hash)jump();
addEventListener('hashchange',jump);
