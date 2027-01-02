// The Present tab. #present = choose, #presenter-5 = his screen, #viewer-5 = only the slide.
// Loaded by one line in index.html. Slides: slides.js (made from slides.json by build.py). See FORMAT.md
(()=>{'use strict';
const D=document,W=window,el=(t,c,h)=>{const e=D.createElement(t);if(c)e.className=c;if(h!=null)e.textContent=h;return e};
const file=location.protocol==='file:',local=file||/^(localhost|127\.0\.0\.1)$/.test(location.hostname),TT='From Entrance to Mihrab';
const safe=f=>{try{return f()}catch{}};
const RT=/^#(present|presenter|viewer)(?:-(\d+))?$/,route=()=>RT.exec(location.hash);
const hide=v=>{let s=D.getElementById('pt-hide');if(v&&!s){s=el('style');s.id='pt-hide';s.textContent='#site,#view{display:none!important}body{background:#000}';D.head.append(s)}if(!v&&s)s.remove()};
const add=(t,o)=>new Promise((ok,no)=>{const s=Object.assign(D.createElement(t),o);s.onload=ok;s.onerror=()=>{s.remove();no(Error(o.src||o.href))};D.head.append(s)});
let S=[],ready=null,end=null,CU={},root=null;
const load=()=>ready||(ready=Promise.all([add('link',{rel:'stylesheet',href:'present/present.css'}),add('script',{src:'present/slides.js'})]).then(()=>{S=W.PT_SLIDES.slides}).catch(e=>{ready=null;throw e}));

// ---------- the slide: one drawing of it for the viewer, the presenter and the list
const steps=s=>s.type==='video'&&s.start!=='now'?1:s.type==='drawing'?s.steps||0:s.type==='picture'?(s.more||[]).length:s.type==='words'&&s.reveal?s.words.length-1:0;
function make(s,mode){const e=el('div',`pt-s pt-${s.type} ${s.type==='black'||s.ground==='black'?'pt-k':'pt-w'}`),pic=(src,alt)=>{const i=el('img');i.src=src;i.alt=alt||'';i.draggable=false;if(mode==='list')i.loading='lazy';return i};
 const lines=(c,a)=>{const d=el('div',c);a.forEach(t=>d.append(el('p','',t)));if(s.small)d.append(el('small','',s.small));return d};
 e.go=()=>{};e.off=()=>{};
 if(s.type==='picture'){const f=el('figure');f.append(pic(s.src,s.alt));if(s.more&&mode!=='list'){s.more.forEach(m=>f.append(pic(m,s.alt)));e.go=n=>[...f.children].forEach((g,i)=>g.classList.toggle('pt-wait',i>n))}if(s.fit==='cover'||s.fit==='full')f.className='pt-'+s.fit;e.append(f);if(s.words){e.classList.add('pt-two','pt-'+(s.side||'left'));e.append(lines('pt-few',s.words))}}
 if(s.type==='words'){const d=lines('pt-big',s.words);e.append(d);if(s.reveal)e.go=n=>[...d.querySelectorAll('p')].forEach((p,i)=>p.classList.toggle('pt-wait',i>n))}
 if(s.type==='number'){const d=el('div','pt-num'),b=el('b','',s.number);if(s.unit)b.append(el('span','',' '+s.unit));d.append(b);if(s.small)d.append(el('small','',s.small));e.append(d)}
 if(s.type==='drawing'){const d=el('div','pt-svg');d.innerHTML=s.svg;const g=d.querySelector('svg');if(g){g.setAttribute('role','img');g.setAttribute('aria-label',s.alt||s.name||'')}e.append(d);e.go=n=>{for(const q of d.querySelectorAll('[data-step]'))q.classList.toggle('pt-wait',+q.dataset.step>n)}}
 if(s.type==='video'){if(mode==='next'||mode==='list'){if(s.poster)e.append(pic(s.poster,s.alt))}else{
  const v=el('video');Object.assign(v,{muted:true,defaultMuted:true,playsInline:true,preload:'auto',src:s.src,loop:!!s.loop});if(s.poster)v.poster=s.poster;v.setAttribute('aria-label',s.alt||s.name||'Film, no sound');v.disablePictureInPicture=true;e.append(v);e.video=v;let on=0;
  e.go=(n,t)=>{const play=n>=1||s.start==='now';if(!play){on=0;v.pause();if(v.currentTime)v.currentTime=0;if(s.poster&&v.played.length)v.load();return}if(on===(t||1))return;on=t||1;
   // after a reload the film goes on where it was, not from the beginning
   const at=()=>{const d=t?(Date.now()-t)/1e3:0;if(d>1.5&&v.duration)v.currentTime=s.loop?d%v.duration:Math.min(d,v.duration-.04);else if(v.currentTime)v.currentTime=0;v.play().catch(()=>{})};v.readyState?at():v.addEventListener('loadedmetadata',at,{once:true})};
  e.off=()=>{on=0;v.pause()};e.end=()=>{v.pause();v.removeAttribute('src');v.load()}}}
 if(s.type==='model'){if(s.src)e.append(pic(s.src,s.alt));e.append(el('span','pt-tag',mode==='view'?'':'3D model'));
  if(mode==='view'){const k=e.lastChild;
   e.live=q=>{const u=new URL(`models/${q.model}/index.html#${q.at||'view=iso'}&clean=1`,location.href).href;let f=e.querySelector('iframe');if(f){if(f.dataset.u!==u){f.dataset.u=u;f.contentWindow.location.replace(u)}return}
    k.hidden=true;f=el('iframe');f.title='3D model';f.src=u;f.dataset.u=u;e.append(f);e.frame=f};
   // a guest on a phone: the model would catch every swipe, so it is a link
   e.link=q=>{if(k.firstChild)return;const a=el('a','','Open the 3D model');a.href='#'+q.model+(q.at?'@'+q.at:'');k.append(a)}}}
 // stops: leave the slide for a place on the website (a model, a page) and come back with one button. [words, address]
 if(s.stops&&(mode==='view'||mode==='now')){const b=el('div','pt-stops');for(const[t,h]of s.stops){const a=el('a','',t);a.href=h;if(mode==='view')warm(h);a.onclick=ev=>{ev.preventDefault();ev.stopPropagation();mode==='view'?stop(t,h):line.say({k:'stop',t,h})};b.append(a)}e.append(b)}
 return e}
let SO=null,SOX=null,far='';
// a stop on a laptop: a black sheet over the slide. A model opens alone, without the website's menu; "@walk" starts the walk. A film plays at once and goes back by itself.
const MK=/^#(hessa|rashid|saddah|waqayan|manaei|fatima)(-video)?(?:@([a-z0-9=.,&-]*))?$/;
// the model of a slide that is near is fetched before he asks for it, so the stop opens without a wait (not on a phone)
const warmed=new Set;function warm(h){const m=MK.exec(h);if(!m||m[2]||warmed.has(m[1])||file||matchMedia('(pointer:coarse)').matches||innerWidth<600)return;warmed.add(m[1]);const u=`models/${m[1]}/`,get=x=>fetch(x).then(r=>r.blob());fetch(u+'index.html').then(r=>r.text()).then(t=>{const q=/model\.js\?v=\w+/.exec(t);return Promise.all([get(u+(q?q[0]:'model.js')),get('models/three.min.js')])}).catch(()=>{})}
function unstop(){if(!SO)return;const o=SO;SO=null;clearInterval(o.iv);clearTimeout(o.to);clearTimeout(o.mt);if(o.off)o.off();if(o.v){o.v.pause();o.v.removeAttribute('src');o.v.load()}o.remove();W.focus();if(SOX)SOX()}
function stop(t,h){unstop();if(!/^#[a-z0-9@=.,&-]+$/.test(h))return;if(matchMedia('(pointer:coarse)').matches||innerWidth<600){safe(()=>sessionStorage.setItem('pt-back',location.hash));location.hash=h;return}
 const m=MK.exec(h),o=SO=el('div','pt-stop'),bar=el('div','pt-stopbar'),b=el('button','','\u2039 Back to the slide'),note=el('p','pt-stopnote'),show=()=>o.classList.add('pt-in');o.t=t;b.type='button';b.onclick=unstop;bar.append(b,el('span','',t),el('small','','Key O'));
 o.addEventListener('mousemove',()=>{o.classList.add('pt-mv');clearTimeout(o.mt);o.mt=setTimeout(()=>o.classList.remove('pt-mv'),1800)});
 // the keys inside the frame belong to the model or the page, but Esc and O still come back
 const keys=w=>safe(()=>w.addEventListener('keydown',e=>{if(o!==SO||e.metaKey||e.ctrlKey||e.altKey||e.target.matches&&e.target.matches('input:not([type=range]),textarea'))return;if(e.key==='Escape'||e.key==='o'||e.key==='O'){e.preventDefault();if(!e.repeat)unstop()}}));
 if(m&&m[2]){const v=o.v=el('video');Object.assign(v,{muted:true,defaultMuted:true,playsInline:true,autoplay:true,preload:'auto',src:`video/${m[1]}.mp4`});v.disablePictureInPicture=true;v.setAttribute('aria-label',t+', no sound');o.classList.add('pt-film');
  v.onplaying=show;v.onended=()=>{o.to=setTimeout(()=>{if(o===SO)unstop()},1500)};v.onerror=()=>{note.textContent='The film could not load.'};v.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();
  o.append(bar,v,note);D.body.append(o);if(SOX)SOX();v.play().catch(()=>{});return}
 const f=el('iframe');f.title=t;f.allow='fullscreen';
 if(m){const q=(m[3]||'').split('&').filter(Boolean),walk=q.includes('walk')||q.includes('walk=1'),at=q.filter(x=>!/^walk\b/.test(x)).concat(walk?['walk=1']:[]).join('&');f.src=`models/${m[1]}/index.html`+(at?'#'+at:'');note.textContent='Loading the 3D model';
  o.iv=setInterval(()=>safe(()=>{const p=f.contentDocument.getElementById('pc');if(p)note.textContent='Loading the 3D model'+p.textContent}),150);
  const msg=e=>{if(o!==SO||e.source!==f.contentWindow||!e.data||typeof e.data!=='object')return;
   if(e.data.ready){clearInterval(o.iv);safe(()=>{const w=f.contentWindow,d=w.document;if(walk){w.MODEL.play();for(const i of['shut','ht']){const k=d.getElementById(i);if(k&&k.getAttribute('aria-expanded')==='true')k.click()}}f.focus();d.getElementById('view3').focus({preventScroll:true})});show()}
   if(e.data.error){clearInterval(o.iv);safe(()=>{const a=f.contentDocument.getElementById('film');if(a)a.onclick=ev=>{ev.preventDefault();stop('Its film','#'+m[1]+'-video')}});show()}};
  addEventListener('message',msg);o.off=()=>removeEventListener('message',msg);o.to=setTimeout(show,20000);f.onload=()=>keys(f.contentWindow)}
 else{f.src=location.pathname+location.search+h;f.onload=()=>{keys(f.contentWindow);f.focus();show()};o.to=setTimeout(show,6000)}
 o.append(bar,f,note);D.body.append(o);if(SOX)SOX()}

// ---------- the line between the two windows: opener, BroadcastChannel and localStorage, all at once. Every message may come three times, that is harmless
const line={kids:new Set,bc:null,on:null,
 open(on){this.on=on;const take=(d,src)=>{if(d&&typeof d==='object'&&d.pt===1&&this.on)this.on(d,src)};
  this.m=e=>{if(!file&&e.origin!==location.origin||e.source===W)return;if(e.data&&e.data.pt===1)take(e.data,e.source)};addEventListener('message',this.m);
  this.s=e=>{if(e.key==='pt-line'&&e.newValue)take(safe(()=>JSON.parse(e.newValue)))};addEventListener('storage',this.s);
  this.bc=safe(()=>{const b=new BroadcastChannel('pt-line');b.onmessage=e=>take(e.data);return b})||null},
 say(o,to){o.pt=1;const m=w=>safe(()=>w.postMessage(o,file?'*':location.origin));if(to)m(to);for(const k of this.kids)k.closed?this.kids.delete(k):k!==to&&m(k);if(W.opener&&!W.opener.closed&&!to)m(W.opener);
  safe(()=>this.bc&&this.bc.postMessage(o));safe(()=>localStorage.setItem('pt-line',JSON.stringify({...o,x:Math.random()})))},
 close(){removeEventListener('message',this.m);removeEventListener('storage',this.s);safe(()=>this.bc&&this.bc.close());this.bc=this.on=null;this.kids.clear()}};

// ---------- keys, a clicker and touch. f(c,i): n next, p back, b blank, g go to slide i, f full screen, l list
function hands(f,box,tap){let num='',nt=0;const key=e=>{if(SO){const k=e.key,v=SO.v;if(e.metaKey||e.ctrlKey||e.altKey)return;if(k==='Escape'||k==='o'||k==='O'){e.preventDefault();if(!e.repeat)unstop()}else if(v&&k===' '){e.preventDefault();if(!e.repeat)v.paused?v.play().catch(()=>{}):v.pause()}else if(v&&(k==='ArrowRight'||k==='ArrowLeft')){e.preventDefault();v.currentTime=Math.max(0,Math.min((v.duration||1)-.1,v.currentTime+(k==='ArrowRight'?5:-5)))}return}
  if(/^[oOvV]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(far){e.preventDefault();if(!e.repeat)f('x');return}const l=[...D.querySelectorAll('.pt-v .pt-on .pt-stops a,#pt-now .pt-stops a')],a=/v/i.test(e.key)?l.find(q=>/-video$/.test(q.getAttribute('href'))):l[0];if(a){e.preventDefault();if(!e.repeat)a.click()}return}if(e.metaKey||e.ctrlKey||e.altKey||e.target.matches&&e.target.matches('input,textarea'))return;const k=e.key,c={ArrowRight:'n',ArrowDown:'n',PageDown:'n',' ':'n',ArrowLeft:'p',ArrowUp:'p',PageUp:'p',Backspace:'p',b:'b',B:'b','.':'b',f:'f',F:'f',l:'l',L:'l',Escape:'x',Home:'g',End:'g'}[k];
  if(/^\d$/.test(k)){num+=k;clearTimeout(nt);nt=setTimeout(()=>num='',2500);return}
  if(k==='Enter'){if(num){e.preventDefault();f('g',+num-1);num='';return}if(D.activeElement&&D.activeElement.matches('button,a,label'))return;e.preventDefault();if(!e.repeat)f('n');return}
  if(!c)return;if(c!=='x')e.preventDefault();if(e.repeat)return;k==='Home'?f('g',0):k==='End'?f('g',S.length-1):f(c)};
 addEventListener('keydown',key,true);
 // a button that keeps the focus would answer the space bar too
 const up=()=>setTimeout(()=>{const a=D.activeElement;if(a&&a.matches('button,label'))a.blur()});box.addEventListener('click',up);
 let t=null,moved=0;const d=e=>{t=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},u=e=>{if(!t)return;const c=e.changedTouches[0],x=c.clientX-t[0],y=c.clientY-t[1];t=null;if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4){moved=Date.now();f(x<0?'n':'p')}},k=e=>{if(tap&&Date.now()-moved>500&&!e.target.closest('a'))f(e.clientX<innerWidth*.3?'p':'n',null,'tap')};
 box.addEventListener('touchstart',d,{passive:true});box.addEventListener('touchend',u,{passive:true});box.addEventListener('click',k);
 return()=>removeEventListener('keydown',key,true)}
const fullscreen=()=>{const r=D.documentElement;D.fullscreenElement?D.exitFullscreen():r.requestFullscreen?r.requestFullscreen().catch(()=>{}):r.webkitRequestFullscreen&&r.webkitRequestFullscreen()};
function awake(){let l=null,on=true;const a=()=>{if(on&&!D.hidden&&navigator.wakeLock)navigator.wakeLock.request('screen').then(q=>on?l=q:q.release()).catch(()=>{})};a();D.addEventListener('visibilitychange',a);return()=>{on=false;D.removeEventListener('visibilitychange',a);if(l)l.release()}}
const lim=i=>Math.max(0,Math.min(S.length-1,i|0));
// one press. Going back to a film shows its first picture again; going back to a drawing shows all of it
function move(q,c,i){const s=S[q.i];if(c==='n'){if(q.s<steps(s))return{i:q.i,s:q.s+1};return q.i<S.length-1?{i:q.i+1,s:0}:null}if(c==='p'){if(q.s>0)return{i:q.i,s:q.s-1};if(!q.i)return null;const b=S[q.i-1];return{i:q.i-1,s:b.type==='video'?0:steps(b)}}if(c==='g')return{i:lim(i),s:0};return null}
// the address keeps the slide, the browser's own history entry keeps the rest: a reload comes back to the same place, also from a folder
const keep=(r,o)=>safe(()=>history.replaceState({...history.state,pt:o},'',`#${r}-${o.i+1}`));
const kept=()=>history.state&&history.state.pt;

// ---------- VIEWER
function viewer(n){D.title=TT;const box=root=el('div','pt-v');D.body.append(box);if(matchMedia('(pointer:coarse)').matches||innerWidth<600){const x=el('a','pt-x','\u00d7');x.href='#abstract';x.setAttribute('aria-label','Leave the slides');box.append(x)}const k=kept();let q={i:lim(k&&n==null?k.i:(n||1)-1),s:0,b:false,t:0},v=0,pid=null,heard=0;const got=new Set;let cur=null,ft=0;if(k&&k.i===q.i){q.s=Math.min(k.s||0,steps(S[q.i]));q.b=!!k.b;q.t=k.t||0}
 const L=new Map,key=i=>{const s=S[i];if(s.type!=='model')return'i'+i;while(i&&S[i-1].type==='model'&&S[i-1].model===s.model)i--;return'm'+i};
 const put=i=>{const g=key(i);let e=L.get(g);if(!e){e=make(S[i],'view');L.set(g,e);box.append(e)}return e};
 function draw(){const s=S[q.i],on=put(q.i),want=new Set([key(q.i)]);if(on!==cur){clearTimeout(ft);for(const e of L.values())e.classList.remove('pt-was');if(cur){const o=cur;o.classList.add('pt-was');for(const[g,e]of L)if(e===o)want.add(g);ft=setTimeout(()=>o.classList.remove('pt-was'),400)}cur=on}
  for(const d of[1,2,-1]){const i=q.i+d;if(S[i]){want.add(key(i));const e=put(i);if(S[i].type==='model'&&pid&&d===1&&s.type!=='video')e.live(S[i]);if(e!==on&&S[i].type!=='video')e.go(d<0?steps(S[i]):0)}}
  if(s.type==='model')pid?on.live(s):on.link(s);
  for(const[g,e]of L){if(!want.has(g)){if(e.end)e.end();e.remove();L.delete(g)}else if(e!==on){e.classList.remove('pt-on');e.off()}}
  on.classList.add('pt-on');on.go(q.s,q.t);box.classList.toggle('pt-dark',q.b);keep('viewer',q)}
 const own=(c,i)=>{if(c==='b'){q.b=!q.b;draw();return}const m=move(q,c,i);if(!m)return;q={...m,b:false,t:S[m.i].type==='video'&&(m.s||S[m.i].start==='now')?Date.now():0};draw()};
 line.open((d,src)=>{if(src&&box.contains(D.activeElement)&&L.size&&[...L.values()].some(e=>e.frame&&e.frame.contentWindow===src))return;
  if(d.k==='stop'){stop(String(d.t||''),String(d.h||''));return}if(d.k==='unstop'){unstop();return}
  if(d.k!=='st')return;heard=Date.now();if(d.re)got.delete(d.re);const first=!pid;
  if(d.v>v){v=d.v;pid=d.p;if(lim(d.i)!==q.i)unstop();q={i:lim(d.i),s:d.s|0,b:!!d.b,t:+d.t||0};draw()}else if(first){pid=d.p;draw()}
  here()});
 const here=()=>line.say({k:'here',i:q.i,s:q.s,b:q.b,v,w:innerWidth,h:innerHeight,f:!!D.fullscreenElement||innerHeight>=screen.height-2,so:SO?SO.t||'1':''});SOX=here;
 const ready3d=e=>{for(const l of L.values())if(l.frame&&e.source===l.frame.contentWindow&&e.data&&e.data.ready)l.classList.add('pt-live')};addEventListener('message',ready3d);
 const hello=()=>{if(Date.now()-heard>4500)line.say({k:'hello',w:innerWidth,h:innerHeight})};hello();const t=setInterval(hello,1200);
 // the presenter decides. If the clicker's press lands in this window it is passed on; if nobody answers, the viewer turns the slide itself
 const off=hands((c,i,how)=>{if(c==='f')return fullscreen();if(c==='x'||c==='l')return;if(!pid)return own(c,i);if(how==='tap')return;const id=Date.now()+'.'+Math.random();got.add(id);line.say({k:'do',c,i,p:pid,id});setTimeout(()=>{if(got.delete(id))own(c,i)},700)},box,true);
 box.addEventListener('dblclick',()=>{if(pid)fullscreen()});
 // the mouse may turn the 3D model, but the keys stay with the talk
 const blur=()=>setTimeout(()=>{const a=D.activeElement;if(a&&a.tagName==='IFRAME'&&box.contains(a)){a.blur();W.focus()}});addEventListener('blur',blur);
 let mt=0;const mouse=()=>{box.classList.remove('pt-still');clearTimeout(mt);mt=setTimeout(()=>box.classList.add('pt-still'),1800)};box.addEventListener('mousemove',mouse);mouse();
 const sleep=awake();draw();
 return()=>{SOX=null;unstop();off();sleep();clearInterval(t);clearTimeout(mt);clearTimeout(ft);removeEventListener('message',ready3d);removeEventListener('blur',blur);for(const e of L.values())if(e.end)e.end();line.close()}}

// ---------- PRESENTER
const mmss=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function cueText(t){t=t.replace(/\r/g,'');const a=t.indexOf('`'),b=t.lastIndexOf('`');if(a>=0&&b>a)t=t.slice(a+1,b);const o={};let id=null;for(const l of t.split('\n')){const m=/^#\s+([a-z0-9-]+)\s*$/.exec(l);if(m){id=m[1];o[id]=''}else if(id)o[id]+=l+'\n'}for(const k in o)o[k]=o[k].trim();return o}
async function presenter(n){D.title='Presenter | '+TT;
 const box=root=el('div','pt-p');D.body.append(box);
 box.innerHTML=`<header><div class="pt-clock"><b id="pt-t">0:00</b><span id="pt-plan"></span></div><div class="pt-clock pt-this"><b id="pt-st"></b><span>this slide</span></div><p id="pt-late" role="status"></p><div class="pt-tools"><button id="pt-run">Start clock</button><button id="pt-zero">Clock to zero</button><button id="pt-full">Full screen</button><a href="#present">Close</a></div></header>
<main><section id="pt-cue" aria-label="Cue words"></section><section class="pt-side"><div><p id="pt-nl"></p><div id="pt-now" class="pt-stage"></div></div><div><p id="pt-xl"></p><div id="pt-next" class="pt-stage"></div></div><div class="pt-link"><button id="pt-open">Open the viewer screen</button><p id="pt-seen" role="status"></p></div></section></main>
<footer><button id="pt-back">Back</button><button id="pt-blank" aria-pressed="false">Blank screen</button><button id="pt-list">All slides</button><button id="pt-go">Next</button></footer><div id="pt-all" hidden></div><input type="file" id="pt-file" accept=".js,.txt,text/plain,text/javascript" hidden>`;
 const $=i=>D.getElementById('pt-'+i),pid=Date.now().toString(36)+Math.random().toString(36).slice(2,6),now=()=>Date.now(),total=S.reduce((a,s)=>a+(s.time||0),0),till=i=>S.slice(0,i+1).reduce((a,s)=>a+(s.time||0),0);
 const k=kept();let q=k&&k.pr?{...k}:{pr:1,i:0,s:0,b:false,t:0,acc:0,t0:0,se:0};if(n!=null)if(q.i!==lim(n-1)){q.i=lim(n-1);q.s=0;q.t=0}q.i=lim(q.i);q.s=Math.min(q.s,steps(S[q.i]));
 let hold=0,v=0,here=0,big=false,cue={},nowE=null,done=[],wasLate=null;
 const el_=()=>q.acc+(q.t0?(now()-q.t0)/1e3:0);
 const bump=()=>{v=Math.max(now(),v+1)},state=()=>({k:'st',p:pid,v,i:q.i,s:q.s,b:q.b,t:q.t}),save=()=>{keep('presenter',q);safe(()=>localStorage.setItem('pt-last',JSON.stringify({...q,at:now()})))};
 const stage=(b,s,mode)=>{const e=make(s,mode);e.classList.add('pt-on');const o=b.firstChild;if(o&&o.end)o.end();b.replaceChildren(e);return e};
 const name=i=>S[i].name||S[i].id;let shown=-1;
 function draw(){const s=S[q.i],last=q.i===S.length-1;if(shown!==q.i){nowE=stage($('now'),s,'now');last?$('next').replaceChildren():stage($('next'),S[q.i+1],'next');cues();shown=q.i}nowE.go(q.s,q.t);
  $('nl').textContent=`${q.i+1} of ${S.length}  ${name(q.i)}`;const more=q.s<steps(s);$('go').textContent=far?'Back to the slide':'Next';$('xl').textContent=far?`The viewer screen is inside: ${far}. Next press, O or Esc: back to the slide`:more?s.type==='video'?'Next press: the film plays':'Next press: one part more':last?'This is the last slide':'Next: '+name(q.i+1);
  $('now').classList.toggle('pt-dim',q.b);$('blank').setAttribute('aria-pressed',q.b);$('blank').textContent=q.b?'Screen is blank. Show it':'Blank screen';$('back').disabled=!q.i&&!q.s;$('go').disabled=last&&!more;tick()}
 function act(c,i){if(far&&'xnp'.includes(c)){far='';line.say({k:'unstop'});draw();return}if(c==='f')return fullscreen();if(c==='l')return list($('all').hidden);if(c==='x')return list(false);list(false);
  if(c==='b')q.b=!q.b;else{const m=move(q,c,i);if(!m){if(q.b&&c==='n'){q.b=false}else return}else{if(c==='n'&&!q.t0&&!q.acc)q.t0=now();if(m.i!==q.i)q.se=el_();Object.assign(q,m,{b:false});q.t=S[q.i].type==='video'&&(q.s||S[q.i].start==='now')?now():0}}
  bump();draw();save();line.say(state())}
 // the cue words fill their place: as large as they fit
 function cues(){const c=$('cue'),t=cue[S[q.i].id];c.replaceChildren();if(!Object.keys(cue).length){c.append(el('p','pt-none','The cue words are not on this website. They are in a file on my laptop.'));const b=el('button','','Open my cue words');b.onclick=()=>$('file').click();c.append(b);c.style.fontSize='';return}
  const d=el('div','pt-words',t||'');if(!t)d.append(el('span','pt-none','No words for this slide.'));c.append(d);fitCue()}
 function fitCue(){const c=$('cue'),d=c.firstChild;if(!d||!d.matches('.pt-words'))return;const top=innerWidth<800?34:64;let f=top;c.style.fontSize=f+'px';while(f>20&&d.scrollHeight>c.clientHeight-8){f-=2;c.style.fontSize=f+'px'}}
 function tick(){const e=el_(),s=S[q.i],lt=e>till(q.i)+2,ls=s.time&&e-q.se>s.time;$('t').textContent=mmss(e);$('plan').textContent='of '+mmss(total);$('st').textContent=mmss(e-q.se)+' of '+mmss(s.time||0);$('st').classList.toggle('pt-grey',!!ls);$('t').classList.toggle('pt-grey',lt);
  const d=Math.round((e-till(q.i))/60);let m=lt?d<1?'A little after the plan':d+' min after the plan':'';const f=nowE&&nowE.video;if(f&&(q.s||s.start==='now')&&f.duration)m='Film '+mmss(f.currentTime)+' of '+mmss(f.duration);if(m!==wasLate)$('late').textContent=wasLate=m;
  $('run').textContent=q.t0?'Stop clock':'Start clock';const ok=now()-here<5000;if(now()>=hold)$('seen').textContent=ok?big?'The viewer screen is following, full screen.':'The viewer screen is following. Move it to the projector, click on it and press F.':'No viewer screen is open. Open it, move it to the projector, click on it and press F.'}
 function list(on){const a=$('all');if(!on){a.hidden=true;return}if(!a.firstChild)S.forEach((s,i)=>{const b=el('button');const g=el('span','pt-stage');const m=make(s,'list');m.classList.add('pt-on');m.go(9);g.append(m);b.append(g,el('span','',`${i+1}  ${name(i)}`));b.onclick=()=>act('g',i);a.append(b)});a.hidden=false;[...a.children].forEach((b,i)=>b.toggleAttribute('aria-current',i===q.i));a.children[q.i].scrollIntoView({block:'center'})}
 const ids=new Set;
 line.open((d,src)=>{if(d.k==='hello'){if(src)line.kids.add(src);line.say(state(),src)}
  if(d.k==='here'){if(src)line.kids.add(src);here=now();big=!!d.f;{const z=String(d.so||'');if(z!==far){far=z;draw()}}if(d.w>0&&d.h>0)box.style.setProperty('--ar',Math.max(.4,Math.min(3,d.w/d.h)).toFixed(4));if(d.v===v&&(d.i!==q.i||d.s!==q.s||d.b!==q.b)){bump();line.say(state())}}
  if(d.k==='do'&&d.p===pid&&!ids.has(d.id)){ids.add(d.id);if('npbg'.includes(d.c))act(d.c,d.i);line.say({...state(),re:d.id})}});
 const beat=setInterval(()=>line.say(state()),2000),clock=setInterval(tick,250),off=hands(act,box,false),sleep=awake(),rs=()=>fitCue();addEventListener('resize',rs);
 $('go').onclick=()=>act('n');$('back').onclick=()=>act('p');$('blank').onclick=()=>act('b');$('list').onclick=()=>list($('all').hidden);$('full').onclick=fullscreen;
 $('run').onclick=()=>{if(q.t0){q.acc=el_();q.t0=0}else q.t0=now();save();tick()};
 let z=0;$('zero').onclick=()=>{if(now()-z>3000){z=now();$('zero').textContent='Press again';setTimeout(()=>{if(box.isConnected)$('zero').textContent='Clock to zero'},3000);return}z=0;q.acc=0;q.t0=0;q.se=0;$('zero').textContent='Clock to zero';save();tick()};
 $('open').onclick=()=>{const w=W.open(location.href.split('#')[0]+'#viewer-'+(q.i+1),'pt-viewer','popup,width=1280,height=720');if(w){line.kids.add(w);w.focus()}else{hold=now()+6000;$('seen').textContent='The browser stopped the window. Allow pop-ups for this page and press again.'}};
 $('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;const t=await f.text(),o=cueText(t);if(!S.some(s=>o[s.id])){const c=$('cue');c.querySelector('.pt-none').textContent='This file has no cue words for these slides.';return}cue=o;safe(()=>localStorage.setItem('pt-cues',t));cues()};
 // a closed window: offer the place and the clock again
 const l=safe(()=>JSON.parse(localStorage.getItem('pt-last')));if(!(k&&k.pr)&&n==null&&l&&l.i>0&&l.i<S.length&&now()-l.at<36e5){const b=el('button','pt-cont',`Go on at slide ${l.i+1}`);b.onclick=()=>{q={...l};q.s=Math.min(q.s,steps(S[q.i]));bump();shown=-1;draw();save();line.say(state());b.remove()};$('run').before(b);done.push(()=>b.remove())}
 // the words: a file next to this one in the offline copy, or the file he opened in this browser. Never asked for on the public site
 const old=safe(()=>localStorage.getItem('pt-cues'));if(old)cue=cueText(old);bump();draw();keep('presenter',q);line.say(state());
 if(local)add('script',{src:'present/cues.js'}).then(()=>{if(box.isConnected&&typeof W.CUES==='string'){cue=cueText('`'+W.CUES+'`');cues()}}).catch(()=>{});
 return()=>{far='';off();sleep();clearInterval(beat);clearInterval(clock);removeEventListener('resize',rs);if(nowE&&nowE.end)nowE.end();line.close()}}

// ---------- the tab itself
function home(){let m=D.getElementById('pt-home');if(!m){m=el('main');m.id='pt-home';m.tabIndex=-1;m.className='w';m.innerHTML=`<h1>Present</h1><div class="pt-two-doors"><a href="#viewer"><h2>Viewer</h2><p>Only the slides, on the whole screen. On your own phone you swipe by yourself.</p></a><a href="#presenter"><h2>Presenter</h2><p>My screen during the talk: this slide, the next slide, my cue words and a clock.</p></a></div><p class="pt-note">The viewer follows the presenter only when both are open on the same computer. On any other phone or computer nothing is connected, and you turn the slides yourself.</p>`;const ft=D.querySelector('#site>footer');ft?ft.before(m):D.getElementById('site').append(m)}
 for(const q of D.querySelectorAll('#site>main'))q.hidden=q!==m;m.hidden=false;for(const a of D.querySelectorAll('nav [aria-current]'))a.removeAttribute('aria-current');for(const a of tabs)a.setAttribute('aria-current','page');D.title='Present | '+TT;scrollTo(0,0);return()=>{m.hidden=true;for(const a of tabs)a.removeAttribute('aria-current')}}
// links written in index.html are used as they are. Without them: alone at the right of the menu, and on a phone in the page foot
let tabs=[...D.querySelectorAll('a[href="#present"]')];
if(!tabs.length){const s=el('style');s.textContent='#nav .pt-tab{margin-left:auto}.pt-foot{color:inherit;min-height:44px;display:none;align-items:center;text-underline-offset:4px}@media(max-width:700px){#nav .pt-tab{display:none}.pt-foot{display:inline-flex}.pt-foot[hidden]{display:none}}';D.head.append(s);
 for(const[c,w]of[['pt-tab','#nav'],['pt-foot','#site>footer>.w']]){const h=D.querySelector(w);if(h){const a=el('a',c,'Present');a.href='#present';h.append(a);tabs.push(a)}}}
let turn=0;
function ret(h){let a=D.getElementById('pt-ret');if(!h){if(a)a.remove();D.documentElement.classList.remove('pt-ret');return}
 if(!D.getElementById('pt-ret-s')){const s=el('style');s.id='pt-ret-s';s.textContent="#pt-ret{position:fixed;left:0;right:0;top:0;z-index:200;height:40px;display:flex;align-items:stretch;background:#0b0b0b;font:700 15px/1 'Space Grotesk',Arial,sans-serif}#pt-ret a{flex:1;display:flex;align-items:center;padding:0 14px 0 max(14px,env(safe-area-inset-left));color:#fff;text-decoration:none}#pt-ret button{width:48px;margin-right:env(safe-area-inset-right);background:none;border:0;color:#fff;font:400 24px/1 Arial,sans-serif}html.pt-ret #view{top:40px}html.pt-ret body{padding-top:40px}html.pt-ret #nav{top:40px}";D.head.append(s)}
 if(!a){a=el('div');a.id='pt-ret';const l=el('a','','\u2039 Back to the slides'),x=el('button','','\u00d7');x.type='button';x.setAttribute('aria-label','Stay on the website');x.onclick=()=>{safe(()=>sessionStorage.removeItem('pt-back'));ret(null)};a.append(l,x);D.body.append(a)}
 a.firstChild.href=h;D.documentElement.classList.add('pt-ret')}
async function go(){const r=route(),me=++turn;{let bk=null;safe(()=>{bk=sessionStorage.getItem('pt-back')});if(r){safe(()=>sessionStorage.removeItem('pt-back'));ret(null)}else ret(bk&&/^#viewer(-\d+)?$/.test(bk)?bk:null)}if(end){end();end=null}if(root){root.remove();root=null}
 if(!r){hide(false);D.body.style.overflow='';return}const big=r[1]!=='present';hide(big);if(big)D.body.style.overflow='hidden';
 try{await load()}catch(e){console.error(e);hide(false);for(const a of tabs)a.hidden=true;location.hash='#abstract';return}if(me!==turn)return;
 const n=r[2]?+r[2]:null;end=r[1]==='present'?home():r[1]==='viewer'?viewer(n):await presenter(n)}
addEventListener('hashchange',go);go()})();
