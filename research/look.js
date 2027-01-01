// The drawings under the findings. Nothing to press: the walk follows the finger or the mouse, the other drawings are only looked at
(()=>{
const NS='http://www.w3.org/2000/svg',SV=new Set('svg g path rect line circle text image'.split(' ')),K='#0b0b0b',G1='#5c5c5c',G2='#9a9a9a',G3='#d4d4d4';
const E=(t,a,...c)=>{const e=SV.has(t)?document.createElementNS(NS,t):document.createElement(t);for(const[k,v]of Object.entries(a||{}))if(v!=null&&v!==false){if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}e.append(...c.flat(9).filter(x=>x!=null&&x!==false));return e};
const O=['hessa','rashid','saddah','waqayan','manaei','fatima'],SH={hessa:'Hessa',rashid:'Al-Rashid',saddah:'Al-Saddah',waqayan:'Al-Waqayan',manaei:'Al-Manaei',fatima:'Fatima'};
const HIGH={hessa:[10,'under the dome'],rashid:[21,'under the dome'],saddah:[5,'under the dome'],waqayan:[13,'under the two skylights'],manaei:[0,'no dome'],fatima:[100,'the hall is the dome']};
const f=(v,n=1)=>String(+(+v).toFixed(n)),I='research/img/';
let need;
const LAY={"hessa":{"w":47.17,"h":99.58,"lift":[0.0,10.65,22.26,46.25],"l":[[0.86,72.64,45.32,25.82],[0.86,60.04,45.32,27.57],[4.61,43.04,41.11,26.18],[0.75,0.75,45.64,49.29]]},"rashid":{"w":61.72,"h":96.34,"lift":[0.0,10.65,22.26,44.95],"l":[[1.68,65.75,58.64,29.61],[1.68,53.18,58.64,31.29],[4.11,36.71,55.71,29.04],[0.75,0.75,60.18,47.46]]},"saddah":{"w":70.77,"h":81.16,"lift":[0.0,10.65,22.26,43.04],"l":[[0.79,51.93,69.14,28.46],[0.75,39.32,69.21,30.25],[16.82,23.79,52.57,30.54],[0.75,0.75,69.25,33.11]]},"waqayan":{"w":46.03,"h":81.19,"lift":[0.0,10.65,22.26,42.95],"l":[[0.79,57.39,44.43,23.04],[0.79,44.5,44.43,25.14],[8.18,27.96,36.25,24.36],[0.75,0.75,44.5,34.64]]},"manaei":{"w":31.22,"h":58.64,"lift":[0.0,10.65,22.26,35.25],"l":[[0.79,41.57,29.54,15.75],[0.79,28.96,29.54,17.46],[1.36,15.46,28.43,16.36],[0.75,0.75,29.68,19.11]]},"fatima":{"w":52.92,"h":88.46,"lift":[0.0,10.65,22.26,45.64],"l":[[1.25,57.39,50.21,30.32],[1.25,45.14,50.21,31.54],[12.71,31.04,38.07,24.29],[0.75,0.79,51.39,39.18]]}};
const one=u=>new Promise((ok,no)=>{const q=document.createElement('script');q.src=u;q.onload=ok;q.onerror=()=>{q.remove();no()};document.head.append(q)});
const data=()=>need||(need=Promise.all([window.RD||one('research/data.js'),window.RSD||one(I+'drawings_data.js')]).catch(()=>{need=null;throw 0}));
const T=(x,y,t,o={})=>E('text',{x:x.toFixed(1),y:y.toFixed(1),'font-size':o.s||16,'text-anchor':o.a||'middle','font-weight':o.w||500,fill:o.c||K,...(o.h?{'paint-order':'stroke',stroke:'#fff','stroke-width':6}:{})},t);
const L=(a,b,c,d,o={})=>E('line',{x1:a.toFixed(1),y1:b.toFixed(1),x2:c.toFixed(1),y2:d.toFixed(1),stroke:K,...o});
const man=(x,y,p,c)=>E('g',{transform:`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(1.7*p/4.57).toFixed(4)})`,fill:c},E('circle',{cx:0,cy:-4.15,r:.42}),E('path',{d:'M-.62 0V-2.9q0-.7 .62-.7t.62 .7V0z'}));
const pp=(q,X,Y)=>q.map(([d,h])=>`${X(d).toFixed(2)} ${Y(h).toFixed(2)}`).join('L');
const air=(k,X,Y,c=true)=>RD.out[k].air.map(q=>'M'+pp(c?[[q[0][0],0],...q,[q[q.length-1][0],0]]:q,X,Y)+(c?'Z':'')).join('');
const sky=(x0,x1,y,t,n)=>{const g=E('g');for(let x=x0+n/2;x<x1;x+=n)g.append(L(x,y,x,t,{stroke:G2,'stroke-width':.8}));return g};
const skyOf=k=>RD.line[k].seg.find(q=>q.t==='room'&&RD.mosques[k].spaces[q.i].sky);
// his heights, each over its own part of the walk
function his(k){const l=RD.line[k],o=[];RD.mosques[k].spaces.forEach((z,i)=>{if(!z.height)return;const g=l.seg.find(q=>q.t==='room'&&q.i===i),a=k==='waqayan'&&i===0?l.inner[0]:g;o.push({h:z.height,a:a.a,b:a.b,n:z.name,src:z.height_src,i});for(const q of z.inner||[]){const w=l.inner.find(v=>v.name===q.name);if(w)o.push({h:q.height,a:w.a,b:w.b,n:q.name,src:q.src,i})}});return o}
const pic=(n,b,alt)=>E('img',{src:I+n+'.webp',alt,decoding:'async',width:Math.round((b[1]-b[0])*26),height:Math.round((b[3]-b[2])*26)});
 function walk(k,w,st,rd){const h=Math.round(Math.min(w*.53,420)),l=RD.line[k],o=RD.out[k],len=l.b-l.a+(k==='fatima'?4:5),p=Math.min((w-4)/len,(h-34)/18.4),gy=(h+17.5*p)/2,x0=(w+len*p)/2,X=d=>x0-(d-l.a+1)*p,Y=z=>gy-z*p,g=E('svg',{width:w,height:h,role:'img','aria-label':'The walk in '+FN[k]+' as one black space'});
  const z=skyOf(k);if(z){g.append(sky(X(z.b),X(z.a),gy,Y(13),p),T((X(z.a)+X(z.b))/2,Y(13)-8,'open to the sky'))}
  const nq=o.niche,ni=E('path',{d:'M'+pp([[nq[0][0],0],...nq,[nq[nq.length-1][0],0]],X,Y)+'Z',fill:G2}),ai=E('path',{d:air(k,X,Y),fill:K});g.append(...(o.screen?[ai,ni]:[ni,ai]),L(0,gy,w,gy,{'stroke-width':2}));
  const H=his(k);for(const q of H){g.append(L(X(q.b)+2,Y(q.h),X(q.a)-2,Y(q.h),{'stroke-dasharray':'0.1 5','stroke-linecap':'round','stroke-width':2.4,stroke:'#fff',style:'mix-blend-mode:difference'}));
   let x=(X(q.a)+X(q.b))/2;const c=H.find(y=>y!==q&&y.i===q.i&&y.a>q.a+.4&&y.b<q.b);if(q.n==='Raised middle')x=X(q.a)+6;else if(c)x=X(q.a);if(q.n!=='Raised middle'||w>600)g.append(T(x,Y(q.h)-8,(q.src==='about'?'about ':'')+f(q.h),{h:1,a:q.n==='Raised middle'?'start':c?'end':'middle'}))}
  const mk=E('g'),lo=l.a+.3,hi=l.b-.3;g.append(mk);let d=RD.sits[k].d;
  const put=()=>{const e=l.seg.find(q=>d>=q.a&&d<q.b)||l.seg[l.seg.length-1],sp=RD.mosques[k].spaces[e.i],pt=l.pts.reduce((a,b)=>Math.abs(b[0]-d)<Math.abs(a[0]-d)?b:a),open=pt[1]==null,x=X(d),sit=RD.sits[k],here=Math.abs(d-sit.d)<1,q=here?[sit.words,sit.page]:RD.say[k][e.i],m=e.t==='room'&&H.filter(y=>y.i===e.i&&d>=y.a&&d<y.b).pop();
   mk.replaceChildren(man(x,gy,p,open?K:'#fff'),...(open?[]:[L(x,gy-1.95*p,x,Y(pt[1])+1,{stroke:'#fff'})]));
   const rnd=m&&(m.n==='Dome'||k==='fatima'&&(m.n==='Blue dome'||m.n==='Main prayer hall'));
   rd.replaceChildren(E('b',{},e.t==='door'?'Door to the '+sp.name.toLowerCase():sp.name),(m&&m.n==='Dome'?', under the dome':'')+', '+(open?'open to the sky':(m?(m.src==='about'?'about ':'')+f(m.h):f(pt[1]))+(rnd?' m at the top':' m high')),...(q&&e.t!=='door'?[E('br'),`“${q[0]}” `,E('a',{href:'#booklet-'+q[1]},'Page '+q[1])]:[]))};
  put();const to=v=>{d=Math.min(hi,Math.max(lo,v));put()},ev=e=>to((x0-(e.clientX-g.getBoundingClientRect().left))/p+l.a-1);
  g.style.touchAction='pan-y';g.style.cursor='ew-resize';g.setAttribute('tabindex','0');g.addEventListener('pointerdown',ev);g.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.buttons)ev(e)});
  g.addEventListener('keydown',e=>{const v={ArrowLeft:1,ArrowRight:-1}[e.key];if(v){e.preventDefault();to(d+v)}});st.replaceChildren(g)}
const FN={hessa:'Hessa Zaid Al-Subaiei Mosque',rashid:'Abdulaziz Al-Rashid Mosque',saddah:'Al-Saddah Mosque',waqayan:'Al-Waqayan Mosque',manaei:'Al-Manaei Mosque',fatima:'Al-Shaikha Fatima Mosque'};
const head=(t,p)=>E('div',{class:'dr-h'},E('h2',{},t),E('p',{},p)),six=(c,f)=>E('div',{class:'dr '+c,tabindex:c.includes('sw')?'0':null,role:c.includes('sw')?'region':null,'aria-label':c.includes('sw')?'Six drawings':null},O.map(k=>E('figure',{},f(k),E('figcaption',{},FN[k]))));
window.Drawings={async make(el){await data();const P=(n,b,alt)=>{const e=pic(n,b,alt);e.loading='lazy';return e};
 el.append(head('The walk','Move along a drawing to walk from the entrance to the mihrab. Dotted lines are the heights I collected.'),E('div',{class:'dr wk'},O.map(k=>{const b=E('div',{class:'dr-w'}),rd=E('p',{class:'dr-t'});let w=0;new ResizeObserver(()=>{const n=Math.floor(b.clientWidth);if(n&&n!==w){w=n;walk(k,n,b,rd)}}).observe(b);return E('figure',{},E('figcaption',{},FN[k]),b,rd)})),
  head('How much of the hall is high','The main hall from above. Darker is higher.'),six('hi',k=>E('div',{class:'dr-n'},E('img',{src:I+`hall_${k}_plan.webp`,alt:'',loading:'lazy'}),E('p',{},E('b',{},HIGH[k][0]+'%'),HIGH[k][1]))),
  head('The space','The walls are taken away. Black is only the space inside.'),six('sw',k=>P(`drawings_${k}_air`,RSD[k].air.box,'The inside space of '+FN[k]+' as one black solid')),
  head('The ceiling','The ceiling seen from the floor. Dark is high, light is low.'),six('sw',k=>P(`drawings_${k}_ceil`,RSD[k].ceil.box,'The ceiling of '+FN[k]+' from below')),
  head('The layers','Pull the slider to lift the roof, the space and the walls from the floor.'));
 const set=[],ly=six('sw ly',k=>{const q=LAY[k],g=E('g');q.l.forEach((l,n)=>g.append(E('image',{href:I+`layer_${k}_${n}.webp`,x:l[0],y:l[1],width:l[2],height:l[3]})));const im=[...g.children];
   // closed: every layer goes down by its lift. The mosque stays in the middle, and it is a little bigger when it is closed
   const c0=Math.min(...q.l.map((l,n)=>l[1]+q.lift[n])),c1=Math.max(...q.l.map((l,n)=>l[1]+q.lift[n]+l[3]));
   set.push(t=>{im.forEach((e,n)=>e.setAttribute('transform',`translate(0 ${(q.lift[n]*(1-t)).toFixed(3)})`));const a=c0*(1-t),b=c1*(1-t)+q.h*t,z=1+(Math.min(q.w/q.w,q.h/(c1-c0),1.0)-1)*(1-t),m=(a+b)/2;g.setAttribute('transform',`translate(${q.w/2} ${q.h/2}) scale(${z.toFixed(4)}) translate(${-q.w/2} ${(-m).toFixed(3)})`)});
   return E('svg',{class:'ly-s',viewBox:`0 0 ${q.w} ${q.h}`,role:'img','aria-label':FN[k]+' in four layers: roof, space, walls and floor'},g)});
 let t=0,hand=false,raf;const go=v=>{t=v;for(const f of set)f(v);rg.value=v*100},rg=E('input',{type:'range',class:'ly-r',min:0,max:100,step:.5,value:0,'aria-label':'Lift the layers',oninput:()=>{hand=true;cancelAnimationFrame(raf);go(rg.value/100)}});
 el.append(E('div',{class:'ly-c'},rg,E('p',{class:'ly-e','aria-hidden':'true'},E('span',{},'Closed'),E('span',{},'Open'))),ly);go(0);
 // it opens once by itself when it is first seen
 new IntersectionObserver((q,o)=>{if(!q.some(e=>e.isIntersecting))return;o.disconnect();if(hand)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches)return go(1);let a;const st=n=>{a??=n;const x=Math.min(1,Math.max(0,(n-a-700)/2600));if(hand)return;go(x*x*(3-2*x));if(x<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)},{threshold:.35}).observe(ly.firstChild)}};
})();
