'use strict';
const $=s=>document.querySelector(s), id=s=>$('#'+s);
const {projects,about,contact}=window.PORTFOLIO;
const work=id('work'), tiles=id('tiles'), project=id('project'), drawer=$('aside');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pad=(n,k=2)=>String(n).padStart(k,'0');
const short=['Vinyl','OKO','Tsekh','Planetarium','Posters'];
const details=[
  [
    "Music",
    "Art Direction, Record Sleeve Design, Typography",
    "A vinyl sleeve exploring the relationship between sound, typography and visual rhythm. Circular compositions and experimental lettering translate music into a graphic language."
  ],
  [
    "Publishing",
    "Editorial Design, Typography, Art Direction",
    "An editorial exploration of reflection through photography, typography and spatial composition. The magazine brings together different ways of seeing and interpreting everyday surroundings."
  ],
  [
    "Sport",
    "Visual Identity, Merchandise, Graphic Design",
    "An evolving visual identity for a figure skating studio. Lettering, merchandise and printed materials bring a shared visual language to different aspects of the skating community."
  ],
  [
    "Science & Culture",
    "Illustration, Visual Design, Web Design",
    "A visual interpretation of the St. Petersburg Planetarium. Original illustrations and atmospheric graphics explore how astronomical ideas can be communicated through a digital experience."
  ],
  [
    "Art & Culture",
    "Collage, Poster Design, Visual Experimentation",
    "A collection of visual experiments with collage, typography and composition. Each piece explores unexpected relationships between images, scale and meaning."
  ]
];
const items=projects.map((p,i)=>({i,g:{src:'index/'+short[i].toLowerCase()+'.jpg',alt:p.coverAlt}}));
projects[0].gallery.unshift({src:"slide-vinyl-original.jpg",caption:"Original sleeve mockup",alt:"Original vinyl sleeve mockup"});
projects[4].gallery.unshift({src:'slide-horse.png',caption:'Horse collage',alt:'Horse collage with a red ring'});
const mod=(a,b)=>(a%b+b)%b;
let layout;
function arrange(){
 layout=innerWidth<630?[[-1,-1],[1,-1],[-1,1],[1,1],[0,2]]:
 innerWidth<1240?[[-.5,-.5],[1.5,-.5],[-1.5,.5],[1.5,.5],[-.5,.5]]:
 [[-1,-.5],[1,-.5],[-2,.5],[2,.5],[-1,.5]];
}
let x=0,y=0,cell,scale,vx=0,vy=0,drag,raf,stopClick=false,active=-1,slide=0,last,origin,opened=false;
const cache=new Map();
function make(n){
 const {g,i}=items[n],el=document.createElement('button');
 el.className='tile'; el.dataset.index=n;
 el.setAttribute('aria-label',projects[i].title);
 el.innerHTML='<span class="label"><span>2026</span><strong>'+short[i]+'</strong></span><span class="media"><img draggable="false" alt=""></span>';
 el.querySelector('img').src=g.src;
 el.onclick=e=>{
  if(stopClick&&e.detail)return;
  origin=el;go(projects[i].slug+'/1')
 };
 tiles.append(el);cache.set(n,el);return el
}
function draw(){
 if(!cell||!innerWidth||!innerHeight)return;
 id('coord-x').textContent=signed(-x);id('coord-y').textContent=signed(-y);
 const dx=x%cell,dy=y%cell;
 $('#work>.grid').style.transform='translate3d('+dx+'px,'+dy+'px,0)';
 work.style.setProperty('--dx',dx+'px');work.style.setProperty('--dy',dy+'px');
 const w=innerWidth,h=innerHeight;
 // One unique node per project, wrapping only beyond the visible area.
 const wrap=(v,length)=>mod(v+length/2,length)-length/2;
 const periodW=(Math.ceil(w/cell)+1)*cell, periodH=(Math.ceil(h/cell)+1)*cell;
 layout.forEach(([c,r],n)=>{
  const el=cache.get(n)||make(n);
  const a=w/2+wrap(x+c*cell,periodW),b=h/2+wrap(y+r*cell,periodH);
  el.style.transform='translate3d('+a+'px,'+b+'px,0) translate(-50%,-50%) scale('+scale+')'
 })
}
function size(){
 if(!innerWidth||!innerHeight)return;
 arrange();
 const old=cell;
 cell=Math.floor(innerWidth<630?Math.min(innerWidth/2.95,innerHeight/5.6):innerWidth<1240?Math.min(280,innerWidth/4):innerWidth*.207);
 if(old){x*=cell/old;y*=cell/old}
 scale=cell/280;document.documentElement.style.setProperty('--cell',cell+'px');
 work.style.setProperty('--grid-x',innerWidth>=630&&innerWidth<1240?'50%':'calc(50% + var(--cell)/2)');
 work.style.setProperty('--grid-y',innerWidth>=630?'50%':'calc(50% + var(--cell)/2)');draw()
}
const signed=n=>(n<0?'-':'+')+Math.abs(n).toFixed(2).padStart(7,'0');size();addEventListener('resize',size);
function stop(){cancelAnimationFrame(raf);vx=vy=0}
function glide(){
 if(reduced.matches||Math.hypot(vx,vy)<.15)return;
 let prev=performance.now();
 function step(t){
  const dt=Math.max(.2,Math.min(3,(t-prev)/16.67));prev=t;
  x+=vx*dt;y+=vy*dt;vx*=.915**dt;vy*=.915**dt;draw();
  if(Math.hypot(vx,vy)>.15)raf=requestAnimationFrame(step)
 }
 raf=requestAnimationFrame(step)
}
work.onpointerdown=e=>{
 if(id("loader")||e.button||!e.isPrimary)return;
 stop();stopClick=false;drag={a:e.clientX,b:e.clientY,t:e.timeStamp,x,y}
};
work.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const dx=e.clientX-drag.a,dy=e.clientY-drag.b;
 if(!stopClick&&Math.hypot(dx,dy)<5)return;
 if(!stopClick){work.setPointerCapture(e.pointerId);document.body.classList.add('drag');stopClick=true}
 const dt=Math.max(9,e.timeStamp-drag.t);
 vx=.5*vx+.5*(drag.x+dx-x)*16/dt;vy=.5*vy+.5*(drag.y+dy-y)*16/dt;
 x=drag.x+dx;y=drag.y+dy;drag.t=e.timeStamp;draw()
};
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end);
function end(e){
 if(!drag)return;
 if(stopClick&&e.timeStamp-drag.t<85)glide();
 drag=null;document.body.classList.remove('drag')
}
work.onwheel=e=>{
 if(e.ctrlKey||id("loader"))return;e.preventDefault();stop();
 x-=e.shiftKey?e.deltaY:e.deltaX;y-=e.shiftKey?0:e.deltaY;draw()
};
id('bio').textContent=about;
contact.forEach(c=>{
 const a=document.createElement('a');a.href=c.href;a.target='_blank';a.rel='noopener';
 a.innerHTML='<span>'+c.label+'</span>'+c.value+' ↗';id('links').append(a)
});
const motion=(el,frames,duration=540,delay=0)=>!reduced.matches&&el.animate(frames,{duration,easing:'cubic-bezier(.76,0,.24,1)',delay,fill:'backwards'});
const stage=id('gallery-stage');
let photo=null, displayTicket=0;
const imageCache=new Map();
const galleries=projects.map((p,i)=>[
  {...items[i].g,src:'./projects/'+short[i].toLowerCase()+'.jpg',caption:'Cover',isCover:true},
  ...p.gallery
]);
const pager=id('pager');
// Keep decoded slides ready; never replace the visible image with an unloaded one.
function prepareImage(g){
 const key=g.src;
 if(imageCache.has(key))return imageCache.get(key);
 const img=new Image();
 img.decoding='async';img.draggable=false;img.className='gallery-photo';
 img.alt=g.alt||'';img.style.objectFit=g.isCover?'cover':'contain';
 const entry={img,ready:false,promise:null};
 entry.promise=new Promise((resolve,reject)=>{
  img.onload=async()=>{try{await img.decode()}catch{}entry.ready=true;resolve(img)};
  img.onerror=()=>{imageCache.delete(key);reject(new Error('Image not available'))};
  img.src=key;
 });
 // The request may be prepaid before display; handle its rejection once.
 entry.promise.catch(()=>{});
 imageCache.set(key,entry);
 return entry;
}
function warmGallery(n){
 if(!galleries[n])return;
 galleries[n].forEach(prepareImage);
}
function display(animate=false,from=null){
 const n=active,requested=slide,g=galleries[n][requested],ticket=++displayTicket;
 const entry=prepareImage(g);
 pager.querySelectorAll('button').forEach((b,i)=>{
   b.setAttribute('aria-pressed',String(i===requested));
   b.classList.toggle('current',i===requested);
 });
 id('slide-status').textContent=(requested+1)+' of '+galleries[n].length+': '+g.caption;
 function commit(img){
  if(ticket!==displayTicket||active!==n||slide!==requested)return;
  if(photo===img)return;
  const previous=photo;
  previous?.getAnimations().forEach(a=>a.cancel());
  img.getAnimations().forEach(a=>a.cancel());
  img.style.transform='';
  photo=img;
  if(animate&&previous&&previous.isConnected&&!reduced.matches){
   stage.replaceChildren(previous,img);
   const transition=img.animate([{opacity:0},{opacity:1}],{duration:155,easing:'ease-out',fill:'both'});
   transition.finished.then(()=>{
    if(photo===img){stage.replaceChildren(img);transition.cancel()}
   }).catch(()=>{});
  }else{
   stage.replaceChildren(img);
   if(from&&!reduced.matches){
    const to=stage.getBoundingClientRect();
    const factor=Math.min(1,Math.max(from.width/to.width,from.height/to.height));
    motion(img,[{opacity:.55,transform:'scale('+factor+')'},{opacity:1,transform:'none'}],360);
   }
  }
 }
 if(entry.ready)commit(entry.img);
 else {
  // On first entry, use the already cached homepage preview only until the
  // full-resolution frame is decoded. Subsequent slides retain the last frame.
  if(!photo){
   const preview=prepareImage({...items[n].g,isCover:true});
   const placeholder=img=>{if(!photo&&ticket===displayTicket)commit(img)};
   if(preview.ready)placeholder(preview.img);else preview.promise.then(placeholder).catch(()=>{});
  }
  entry.promise.then(commit).catch(()=>{
  if(ticket!==displayTicket||active!==n)return;
  // Retain a visible image even if a single asset fails.
  const fallback=prepareImage({...items[n].g,isCover:true});
  fallback.promise.then(commit).catch(()=>{});
  });
 }
}
function makePager(){
 pager.replaceChildren();
 const gs=galleries[active];
 pager.hidden=gs.length<=1;
 gs.forEach((g,i)=>{
  const b=document.createElement('button');
  b.type='button';b.className='slide-dot';b.setAttribute('aria-label','Image '+(i+1)+': '+g.caption);b.title=g.caption;
  b.onclick=()=>setSlide(i);pager.append(b);
 });
}
function setSlide(i){
 if(active<0)return;
 const count=galleries[active].length;
 const next=mod(i,count);
 if(next===slide)return;
 slide=next;
 history.replaceState({inside:true},'','#'+projects[active].slug+'/'+(slide+1));
 display(true);
}
function moveProject(dir){if(active>=0)go(projects[mod(active+dir,projects.length)].slug+'/1',true)}
id('nextProject').onclick=()=>moveProject(1);
// Wheel and trackpad input: short time-based gating, not a blocking gesture latch.
let swipe=null,wheelDelta=0,wheelLast=0,wheelStep=-Infinity,wheelDir=0;
function resetWheel(){wheelDelta=0;wheelLast=0;wheelStep=-Infinity;wheelDir=0;swipe=null}
stage.addEventListener('wheel',e=>{
 if(active<0||opened||e.ctrlKey||e.metaKey)return;
 const raw=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
 if(!raw)return;
 e.preventDefault();
 const now=performance.now(),d=raw*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
 const dir=Math.sign(d),fresh=now-wheelLast>115||dir!==wheelDir;
 if(fresh)wheelDelta=0;
 wheelLast=now;wheelDir=dir;
 wheelDelta+=d;
 // Discrete mouse notches respond immediately; smooth scrolling can continue
 // across slides without lifting fingers. A short interval prevents flicker.
 if((fresh||now-wheelStep>=150)&&Math.abs(wheelDelta)>=12){
  wheelStep=now;wheelDelta=0;setSlide(slide+dir);
 }else if(Math.abs(wheelDelta)>36)wheelDelta=dir*36;
},{passive:false});
stage.ondragstart=e=>e.preventDefault();
stage.onpointerdown=e=>{
 if(e.pointerType==='mouse'||!e.isPrimary)return;
 swipe={x:e.clientX,y:e.clientY};
 stage.setPointerCapture(e.pointerId);
};
stage.onpointerup=stage.onpointercancel=e=>{
 if(!swipe)return;
 const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
 swipe=null;
 if(e.type==='pointerup'&&Math.abs(dx)>24&&Math.abs(dx)>Math.abs(dy)*1.2)setSlide(slide+(dx<0?1:-1));
};
const bioPanel=id('about');
function panel(on,kind='contact'){
 stop();opened=on?kind:false;
 drawer.inert=!on||kind!=='contact';bioPanel.hidden=!on||kind!=='about';
 id('shade').hidden=!on;work.inert=project.inert=$('header').inert=on;
 for(const [key,name] of [['info','about'],['contact','contact']])id(key).setAttribute('aria-expanded',opened===name);
 if(on){last=document.activeElement;id(kind==='about'?'dismiss':'close').focus()}else last?.focus({preventScroll:true});
 nav()
}
function nav(){
 [id('home'),id('info'),id('contact')].forEach((el,i)=>{
 if(i===(opened==='contact'?2:opened==='about'?1:0))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')
 })
}
function go(hash,replace=false){
 if(opened){history.replaceState({inside:true},'',location.href);panel(false);replace=true}
 if(location.hash!=='#'+hash)history[replace?'replaceState':'pushState']({inside:true},'','#'+hash);
 render()
}
function render(){
 stop();resetWheel();++displayTicket;
 if(opened)panel(false);
 const [slug,s]=location.hash.slice(1).split('/'),a=slug==='about',old=active;
 active=projects.findIndex(p=>p.slug===slug);
 const p=projects[active];
 const from=origin?.isConnected&&!work.hidden?origin.querySelector('img').getBoundingClientRect():null;
 project.hidden=!p;work.hidden=$('.coordinates').hidden=!!p;if(a)panel(true,'about');
 document.title=(p?.title||(a?'About':'Portfolio'))+' — Anna Slepchenko';
 nav();
 if(p){
  slide=Math.max(0,Math.min(galleries[active].length-1,parseInt(s)-1||0));
  id('title').textContent=short[active];id('title').className=p.slug;id('discipline').textContent=p.category;
  const [sector,services,description]=details[active];
  id('meta').innerHTML=[['Year','2026'],['Sector',sector],['Services',services.split(', ').join('<br>')],['Images',pad(galleries[active].length)]].map(([k,v])=>'<div><span>'+k+'</span><b>'+v+'</b></div>').join('');
  id('desc').textContent=description;makePager();
  if(old!==active){stage.replaceChildren();photo=null}
  // Start with the requested slide, then prefetch every other image in this case.
  display(false,from);warmGallery(active);project.scrollTop=0;
  for(const [key,dir] of [['nextProject',1]]){const b=id(key),name=short[mod(active+dir,projects.length)];b.querySelector('span').textContent=name;b.setAttribute('aria-label',(dir<0?'Previous project: ':'Next project: ')+name)}
  id('title').focus({preventScroll:true});

 }else if(!a){
  draw();if(old>=0){(origin?.isConnected?origin:work).focus({preventScroll:true});motion(tiles,[{opacity:.25},{opacity:1}],330)}
 }
}
function back(){go('work',true)}

id('contact').onclick=()=>panel(opened!=='contact');
id('info').onclick=()=>panel(opened!=='about','about');
id('dismiss').onclick=id('close').onclick=id('shade').onclick=()=>panel(false);
id('brand').onclick=id('home').onclick=()=>{x=y=0;origin=null;go('work')};
window.onpopstate=render;
window.onkeydown=e=>{
 if(id('loader')){if(e.key==='Escape')id('loader').remove();return}
 if(e.key==='Escape'){
  if(opened)panel(false);else if(active>=0||!id('about').hidden)back();return
 }
 if(opened||e.metaKey||e.altKey||e.ctrlKey)return;
 const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
 if(active>=0&&d[0]){e.preventDefault();setSlide(slide+d[0]);}
 else if(!work.hidden){stop();x-=d[0]*cell;y-=d[1]*cell;draw();work.focus({preventScroll:true})}
};
window.addEventListener('pointermove',e=>{
 const c=id('cursor');document.body.classList.toggle('custom',e.pointerType==='mouse');
 c.classList.toggle('over',!!e.target.closest('.tile'));
 c.style.left=e.clientX+'px';c.style.top=e.clientY+'px';
 c.querySelector('span').style.left=e.clientX>innerWidth-135?'-105px':'24px'
});
document.documentElement.onmouseleave=()=>document.body.classList.remove('custom');
render();
async function intro(){
 const loader=id('loader'),stack=id('stack');
 if(reduced.matches||(location.hash&&location.hash!=='#work')){loader.remove();return}
 const cards=[1,2,4,3,0].map(n=>{
  const img=new Image();img.src=items[n].g.src;img.style.opacity=0;stack.append(img);return img
 });
 loader.querySelector('b').hidden=true;
 motion(loader.querySelector('.logo svg'),[{transform:'scale(.82)'},{transform:'scale(1)'}],180);
 await Promise.allSettled(cards.map(img=>img.decode()));
 if(!loader.isConnected)return;
 cards.forEach((img,i)=>{
 img.style.opacity=1;
 img.animate([{opacity:0,transform:'translateY(18px) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:165,delay:i*155,fill:'backwards',easing:'ease-out'});
 });
 await loader.animate([{opacity:1},{opacity:0}],{duration:300,delay:980,fill:'forwards'}).finished;
 loader.remove()
}
const coverWarmup=()=>{
 galleries.forEach(gs=>prepareImage(gs[0]));
};
intro().catch(()=>id('loader')?.remove()).finally(()=>{
 if('requestIdleCallback' in window)requestIdleCallback(coverWarmup,{timeout:1000});else setTimeout(coverWarmup,0);
});
function warmTile(e){
 const tile=e.target.closest('.tile');
 if(tile)warmGallery(Number(tile.dataset.index));
}
tiles.addEventListener('pointerover',warmTile);
tiles.addEventListener('focusin',warmTile);

