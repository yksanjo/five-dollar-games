import init,*as G from'./game.js';import*as A from'./sound.js';
const $=i=>document.getElementById(i);
const NAMES=['Storm Rigs','Ember Gorge','Night Harbor'],ORD=['1st','2nd','3rd','4th'];
let course=0,total=0,playing=false,auto=false,chase=false,pt=null,keys={},stick=[0,0],count=3;
function toast(t,ms=900,color='#fff'){const e=$('toast');e.textContent=t;e.style.color=color;e.classList.add('on');clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove('on'),ms)}
function setAuto(v){auto=v;G.autopilot(v);$('auto').classList.toggle('on',v);$('auto').querySelector('small').textContent=v?'on':'off';if(playing)toast(v?'Autopilot on':'You have control',900,'#7dffb0')}
function sheet(h,p,big,label,f){$('box').innerHTML=`<h2>${h}</h2><p>${p}</p><div class="big">${big}</div>`;const b=document.createElement('button');b.className='go';b.textContent=label;b.onclick=f;$('box').append(b);$('sheet').hidden=false}
function hit(){const r=$('rush');r.classList.add('hit');clearTimeout(r.t);r.t=setTimeout(()=>r.classList.remove('hit'),260)}
function race(c){course=c;$('title').hidden=true;$('sheet').hidden=true;$('hud').hidden=false;pt=null;keys={};$('stick').hidden=true;G.new_race(c);A.weather(c);G.pause(false);playing=true;toast(`Race ${c+1} of 3: ${NAMES[c]}`,2400,'#7fe9ff')}
const EV={
 count:n=>{count=+n;$('count').textContent=n;A.fx('count')},
 go:()=>{$('count').textContent='GO';A.fx('go');setTimeout(()=>$('count').textContent='',600)},
 gate:(c)=>{A.fx('gate',+c);if(+c%5===0)toast(`${c} gate chain!`,900,'#ff6ad5')},
 duck:()=>{toast('▼ DUCK ▼',900,'#ffb020');A.fx('duck')},
 under:(c,g)=>{A.fx('under');toast(c==='1'?`Close shave! +${g}`:`Under! +${g}`,800,c==='1'?'#ff6ad5':'#7dffb0');if(c==='1')navigator.vibrate?.(15)},
 flip:s=>{A.fx('flip');toast(['Barrel roll!','Front flip!','Double roll!'][+s],800,'#d98bff')},
 knife:()=>{toast('Knife edge!',600,'#ffd23f');A.fx('knife')},
 slot:(c,g)=>{A.fx('under');toast(c==='1'?`Hair's width! +${g}`:`Through! +${g}`,800,c==='1'?'#ff6ad5':'#7dffb0');if(c==='1')navigator.vibrate?.(15)},
 bolt:()=>A.thunder(),
 crash:()=>{toast('Clipped it!',1100,'#ff5470');A.fx('miss');A.fx('scrape');hit();navigator.vibrate?.(120)},
 miss:()=>{toast('Missed the gate',800,'#ff5470');A.fx('miss');hit();navigator.vibrate?.(60)},
 scrape:()=>{A.fx('scrape');hit();navigator.vibrate?.(30)},
 whoosh:side=>A.whoosh(+side,.75,.6),
 pass:n=>toast(`Up to ${ORD[n-1]}`,800,'#ffd23f'),
 final:()=>{toast('Final lap',1600,'#ffd23f');A.fx('final')},
 finish:n=>{const p=+n,s=+G.state().split(' ')[8],t=+G.state().split(' ')[4],ok=p<=3;A.fx(ok?'win':'lose');playing=false;pt=null;$('stick').hidden=true;
  setTimeout(()=>{G.pause(true);A.fly(0,0);
   if(!ok)return sheet('4th place',`Top three goes through. Tap autopilot if you want it to show you the line.`,t.toFixed(1)+'s','Race again',()=>race(course));
   total+=s;if(course<2)return sheet(`${ORD[p-1]} place`,`${NAMES[course]} in ${t.toFixed(1)}s.`,total,'Next race',()=>race(course+1));
   const best=Math.max(total,+(localStorage.getItem('apex3-best')||0));localStorage.setItem('apex3-best',best);
   sheet(p===1?'Night Apex III champion':'Cup complete',`${ORD[p-1]} on ${NAMES[2]}. Best ${best}.`,total,'Race the cup again',()=>{total=0;race(0)})},1600)}};
function drain(){for(const l of G.events().split('\n')){if(!l)continue;const[k,...a]=l.split(' ');EV[k]?.(...a)}}
let last=0;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||0);last=now;
 if(playing){
  if(window.BOT)G.bot();
  else{let x=stick[0],y=stick[1];
   if(!pt){const k=(a,b)=>keys[a]||keys[b]?1:0;x=k('arrowright','d')-k('arrowleft','a');y=k('arrowup','w')-k('arrowdown','s')}
   G.steer(x,y)}
 }
 drain();
 const[phase,c,lap,place,time,speed,combo]=G.state().split(' ');
 $('place').textContent=ORD[place-1];$('lap').textContent=`LAP ${lap}/2`;$('time').textContent=(+time).toFixed(1);$('kmh').textContent=Math.round(speed*3.6);$('combo').textContent=+combo>1?`×${combo} chain`:'';
 $('rush').style.opacity=$('rush').classList.contains('hit')?1:Math.min(1,.25+Math.max(0,speed-35)/28);
 if(playing)A.fly(phase==='Countdown'?8:+speed,Math.min(1,Math.hypot(...stick)))
}
$('start').onclick=()=>{A.start();total=0;race(0)};
$('mute').onclick=()=>{$('mute').style.opacity=A.toggle()?.4:1};
$('flip').onclick=()=>{if(playing)G.stunt()};
$('auto').onclick=()=>setAuto(!auto);
$('cam').onclick=()=>{chase=!chase;G.chase(chase);toast(chase?'Chase view':'Cockpit view',800)};
const stage=$('stage');
stage.onpointerdown=e=>{if(!playing||pt)return;try{stage.setPointerCapture(e.pointerId)}catch{}pt={id:e.pointerId,x:e.clientX,y:e.clientY};stick=[0,0];const s=$('stick');s.hidden=false;s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.firstElementChild.style.transform=''};
stage.onpointermove=e=>{if(!pt||e.pointerId!==pt.id)return;let dx=(e.clientX-pt.x)/52,dy=(e.clientY-pt.y)/52;const l=Math.hypot(dx,dy);
 if(l>1){ // the stick's centre follows the thumb, so turning back answers at once
  pt.x+=(dx-dx/l)*52;pt.y+=(dy-dy/l)*52;dx/=l;dy/=l;$('stick').style.left=pt.x+'px';$('stick').style.top=pt.y+'px'}
 stick=[dx,-dy];$('stick').firstElementChild.style.transform=`translate(${dx*44}px,${dy*44}px)`};
stage.onpointerup=stage.onpointercancel=e=>{if(pt&&e.pointerId===pt.id){pt=null;stick=[0,0];$('stick').hidden=true}};
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;if(k===' '||k.startsWith('arrow'))e.preventDefault();if(k===' '&&!e.repeat&&playing)setAuto(!auto);if(k==='f'&&!e.repeat&&playing)G.stunt();if(k==='c'&&!e.repeat&&playing)$('cam').click()});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);addEventListener('blur',()=>{keys={};pt=null;stick=[0,0]});
addEventListener('contextmenu',e=>e.preventDefault());
// flat hosting: textures sit beside the page, and the engine is stored gzipped
const realFetch=window.fetch.bind(window);
window.fetch=(u,o)=>realFetch(typeof u==='string'?u.replace(/(^|\/)assets\/img\//,'$1img-'):u,o);
const engine=()=>realFetch('game.wasmz').then(r=>{if(!r.ok)throw new Error('download failed');return new Response(r.body.pipeThrough(new DecompressionStream('gzip')),{headers:{'Content-Type':'application/wasm'}})});
(async()=>{await init({module_or_path:engine()});try{G.run()}catch(e){if(!String(e).includes('exceptions for control flow'))console.error(e)}
 window.dt={G,race,get state(){return G.state()}};$('start').disabled=false;$('start').textContent='Take off';requestAnimationFrame(frame)})();
