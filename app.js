'use strict';
const $=s=>document.querySelector(s), id=s=>$('#'+s);
const {projects,about,contact}=window.PORTFOLIO;
const work=id('work'), tiles=id('tiles'), project=id('project'), drawer=$('aside');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const pad=(n,k=2)=>String(n).padStart(k,'0'), num=i=>'N°'+pad(i+1,3);
const short=['Vinyl','OKO','Tsekh','Planetarium','Posters'];
const descriptions=['Orange record sleeve with a black vinyl record','OKO magazine on a woven chair','Blue hoodie at the ice rink','Planetarium illustration on a laptop','Horse collage on a gallery wall'];
const items=projects.map((p,i)=>({i,g:{src:''+short[i].toLowerCase()+(i===1?'.png':'.jpg'),alt:descriptions[i]}}));
const mod=(a,b)=>(a%b+b)%b;
let layout;
function arrange(){
 layout=innerWidth<630?[[-1,-1],[1,-1],[-1,1],[1,1],[0,2]]:
 [[-1,-1],[1,-1],[-2,0],[2,0],[-1,1]];
}
let x=0,y=0,cell,scale,vx=0,vy=0,drag,raf,stopClick=false,active=-1,slide=0,last,origin,opened=false;
const cache=new Map();
function make(n){
 const {g,i}=items[n],el=document.createElement('button');
 el.className='tile'; el.dataset.index=n;
 el.setAttribute('aria-label',projects[i].title);
 el.innerHTML='<span class="label"><span>'+num(i)+'</span><strong>'+short[i]+'</strong></span><span class="media"><img draggable="false" alt=""></span>';
 el.querySelector('img').src=g.src;
 el.onclick=e=>{
  if(stopClick&&e.detail)return;
  origin=el;go(projects[i].slug+'/1')
 };
 tiles.append(el);cache.set(n,el);return el
}
function draw(){
 if(!cell||!innerWidth||!innerHeight)return;
 const dx=x%cell,dy=y%cell;
 $('#work>.grid').style.transform='translate3d('+dx+'px,'+dy+'px,0)';
 work.style.setProperty('--dx',dx+'px');work.style.setProperty('--dy',dy+'px');
 id('coords').innerHTML='<span>X </span>'+(-x).toFixed(2)+'<br><span>Y </span>'+(-y).toFixed(2);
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
 const old=cell;cell=Math.floor(innerWidth<630?Math.min(innerWidth/2.95,innerHeight/5.6):Math.min(280,innerWidth/4.95,(innerHeight-62)/2.93));
 if(old){x*=cell/old;y*=cell/old}
 scale=cell/280;document.documentElement.style.setProperty('--cell',cell+'px');draw()
}
size();addEventListener('resize',size);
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
const photo=id('photo');
function display(){
 const g=items[active].g;
 photo.alt=g.alt;photo.src=g.src
}
id('nextProject').onclick=()=>go(projects[(active+1)%projects.length].slug+'/1',true);
function zoom(on){
 document.body.classList.toggle('zoom',on);
 id('expand').setAttribute('aria-label',on?'Close enlarged image':'Enlarge image');
 project.querySelectorAll('article').forEach(el=>el.inert=on)
}
id('expand').onclick=()=>zoom(!document.body.classList.contains('zoom'));
function panel(on){
 if(!on&&opened&&history.state?.drawer){history.back();return}
 stop();opened=on;drawer.inert=!on;id('shade').hidden=!on;
 $('main').inert=$('header').inert=on;
 id('contact').setAttribute('aria-expanded',on);
 if(on){last=document.activeElement;id('close').focus()}else last?.focus({preventScroll:true});
 nav()
}
function nav(){
 [id('home'),id('info'),id('contact')].forEach((el,i)=>{
 if(i===(opened?2:!id('about').hidden?1:0))el.setAttribute('aria-current','page');else el.removeAttribute('aria-current')
 })
}
function go(hash,replace=false){
 if(opened){history.replaceState({inside:true},'',location.href);panel(false);replace=true}
 if(location.hash!=='#'+hash)history[replace?'replaceState':'pushState']({inside:true},'','#'+hash);
 render()
}
function render(){
 stop();zoom(false);
 if(opened)panel(false);
 const [slug,s]=location.hash.slice(1).split('/'),a=slug==='about',old=active;
 active=projects.findIndex(p=>p.slug===slug);
 const p=projects[active];
 const from=origin?.isConnected&&!work.hidden?origin.querySelector('img').getBoundingClientRect():null;
 project.hidden=!p;work.hidden=id('coords').hidden=!!p||a;id('about').hidden=!a;
 document.title=(p?.title||(a?'About':'Portfolio'))+' — Anna Slepchenko';
 nav();
 if(p){
  slide=Math.max(0,Math.min(p.gallery.length-1,parseInt(s)-1||0));
  id('number').textContent=num(active);id('title').textContent=short[active];id('title').className=p.slug;
  id('meta').innerHTML=[['Discipline',p.category],['Type',p.type],['Status',p.status],['Year',p.year],['Role',p.role]].filter(row=>row[1]).map(([k,v])=>'<div><span>'+k+'</span>'+v+'</div>').join('');
  id('desc').textContent=p.description;display();project.scrollTop=0;id('back').focus({preventScroll:true});
  if(from){
   const to=photo.getBoundingClientRect();
   const factor=Math.max(from.width/to.width,from.height/to.height);
   motion(photo,[{transform:'translate('+(from.x+from.width/2-to.x-to.width/2)+'px,'+(from.y+from.height/2-to.y-to.height/2)+'px) scale('+factor+')'},{transform:'none'}],680)
  }
 }else if(!a){
  draw();if(old>=0){(origin?.isConnected?origin:work).focus({preventScroll:true});motion(tiles,[{opacity:.25},{opacity:1}],330)}
 }
}
function back(){if(history.state?.inside)history.back();else go('work',true)}
id('back').onclick=back;
id('contact').onclick=()=>{
 if(!opened){history.pushState({...history.state,drawer:true},'',location.href);panel(true)}
 else panel(false)
};
id('close').onclick=id('shade').onclick=()=>panel(false);
id('brand').onclick=()=>{x=y=0;origin=null;go('work')};
id('home').onclick=()=>go('work');id('info').onclick=()=>go('about');
window.onpopstate=()=>{
 if(history.state?.drawer){render();panel(true)}
 else if(opened)panel(false);
 else render()
};
window.onkeydown=e=>{
 if(id('loader')){if(e.key==='Escape')id('loader').remove();return}
 if(e.key==='Escape'){
  if(opened)panel(false);else if(document.body.classList.contains('zoom'))zoom(false);else if(active>=0||!id('about').hidden)back();return
 }
 if(opened||e.metaKey||e.altKey||e.ctrlKey)return;
 const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!d)return;
 if(active>=0&&d[0])go(projects[mod(active+d[0],projects.length)].slug+'/1',true);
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
 if(reduced.matches||location.hash){loader.remove();return}
 const cards=[1,2,4,3,0].map((n,i)=>{
  const src=[...cache.values()].filter(e=>+e.dataset.index===n).sort((a,b)=>Math.abs(a.getBoundingClientRect().x-innerWidth/2)-Math.abs(b.getBoundingClientRect().x-innerWidth/2))[0]||[...cache.values()][i];
  const img=new Image();img.src=items[n].g.src;img.style.opacity=0;stack.append(img);return [img,src]
 });
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const t=performance.now();
 function count(now){const u=Math.min(1,(now-t)/1600);loader.querySelector('b').textContent=pad(Math.round(100*u*u*(3-2*u)),3);if(u<1)requestAnimationFrame(count)}
 requestAnimationFrame(count);
 await wait(1600);
 for(const [i,[img]] of cards.entries()){
  img.style.opacity=1;img.style.rotate=[-4,4,-3,2,0][i]+'deg';
  motion(img,[{opacity:0,transform:'perspective(1400px) translateY(70%) rotateX(-55deg) rotate(12deg) scale(.8)'},{opacity:1,transform:'none'}],760,i*140)
 }
 await wait(1430);
 loader.querySelector('b').hidden=true;
 const box=stack.getBoundingClientRect();
 cards.forEach(([img,el],i)=>{
  let r=el.querySelector('img').getBoundingClientRect();
  img.animate([{},{transform:'translate('+(r.x+r.width/2-box.x-box.width/2)+'px,'+(r.y+r.height/2-box.y-box.height/2)+'px) scale('+r.width/box.width+')',rotate:'0deg',opacity:0}],{duration:930,delay:i*40,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'})
 });
 loader.animate([{backgroundColor:'white'},{backgroundColor:'transparent'}],{duration:950,fill:'forwards'});
 loader.firstElementChild.animate([{},{top:'12px',transform:'translateY(50%)',opacity:0}],{duration:1050,fill:'forwards',easing:'cubic-bezier(.76,0,.24,1)'});
 await wait(1100);loader.remove();motion($('nav'),[{transform:'translateY(200%)'},{transform:'none'}],690)
}
intro().catch(()=>id('loader')?.remove());
