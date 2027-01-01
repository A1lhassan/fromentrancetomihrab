// The diagrams. Drawn from data.js, without a chart library. One scale inside each drawing, entrance on the right.
(()=>{
const {el,svg,src,stand,page,choose,fit,order,names,short}=RS;
const K='#0b0b0b',G1='#5c5c5c',G2='#9a9a9a',G3='#d4d4d4';
const f=(v,n=1)=>String(+(+v).toFixed(n)),r1=v=>(+v).toFixed(1),M=k=>RD.mosques[k],L=k=>RD.line[k],hallI=k=>M(k).spaces.length-1;
const low=s=>s[0].toLowerCase()+s.slice(1);
const say=(q,cls)=>el('p',{class:'rs-say '+(cls||'')},/[.]$/.test(q[0])||/^[A-Z]/.test(q[0])?q[0]:'... '+q[0]);
const pl=p=>el('a',{href:page(p)},'Page '+p);
const st=(k,d)=>el('a',{href:stand(k,d)},'Stand here');
const mid=(k,i)=>{const s=L(k).seg.find(s=>s.t==='room'&&s.i===i);return (s.a+s.b)/2};

const T=(x,y,t,o={})=>el('text',{x:x.toFixed(1),y:y.toFixed(1),'font-size':o.s||13,'text-anchor':o.a||'middle','font-weight':o.w,style:`fill:${o.c||K}`,...o.at},t);
const line=(x1,y1,x2,y2,o={})=>el('line',{x1:x1.toFixed(1),y1:y1.toFixed(1),x2:x2.toFixed(1),y2:y2.toFixed(1),stroke:K,'stroke-width':1,...o});
const DOT={'stroke-dasharray':'0.1 4.4','stroke-linecap':'round','stroke-width':2.2};
const INV={stroke:'#fff',style:'mix-blend-mode:difference'},paper=(w,h)=>el('rect',{x:-3,y:-3,width:w+6,height:h+6,fill:'#fff'});      // black on white, white on black
// the person of the booklet, 1.7 m tall
const man=(x,y,p,c)=>{const s=1.7*p/4.57;return el('g',{class:'rs-man',transform:`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})`,fill:c||'#fff'},el('circle',{cx:0,cy:-4.15,r:.42}),el('path',{d:'M-.62 0V-2.9q0-.7 .62-.7t.62 .7V0z'}))};
const poly=(pts,x,y,p,o)=>el('path',{d:'M'+pts.map(([a,z])=>`${(x+a*p).toFixed(2)} ${(y-z*p).toFixed(2)}`).join('L')+'Z',fill:K,...o});
const ck=(k,i,b,p,w)=>({'data-ck':`${k}:${i}:${w||b}`,'data-b':b,'data-p':p.toFixed(5)});       // for the test script: this mark must be as big as the number
const skyLines=(x0,x1,y,top,step)=>{const g=el('g',{class:'rs-sky'});for(let x=x0;x<=x1+.1;x+=step)g.append(line(x,y,x,top,{stroke:G2,'stroke-width':.8}));return g};

// ---- shapes of the rooms, in metres around the middle, floor = 0. The real forms: domes are round, the hall of Fatima is a cone
const arc=(c,z,rx,rz)=>Array.from({length:61},(_,i)=>[c-rx*Math.cos(Math.PI*i/60),z+rz*Math.sin(Math.PI*i/60)]);
function shape(k,i,along){const s=M(k).spaces[i],w=along?s.length:s.width,h=s.height;
 if(i===hallI(k)&&(!along||k==='fatima'))return RD.hall[k];                                             // the hall cut across, as in the booklet
 if(i===hallI(k)){const o=RD.out[k],q=o.air[o.air.length-1].filter(p=>p[0]>=o.hall-.01&&!(p[0]<=o.hall+.01&&p[1]<h-.1)),m=(o.hall+o.b)/2,x=w/(o.b-o.hall);return[[-w/2,0],...q.map(p=>[(p[0]-m)*x,p[1]]),[w/2,0]]}
 if(k==='fatima'&&i===1)return[[-w/2,0],[-w/2,5.5],...arc(0,5.55,3.95,h-5.55),[w/2,5.5],[w/2,0]];
 if(k==='waqayan'&&i===0){const o=(along?RD.shaft.length:RD.shaft.width)/2,a=s.around;return[[-w/2,0],[-w/2,a],[-o,a],[-o,h],[o,h],[o,a],[w/2,a],[w/2,0]]}
 return box(w,h)}
const box=(w,h)=>[[-w/2,0],[-w/2,h],[w/2,h],[w/2,0]],top=q=>Math.max(...q.map(p=>p[1])),ckey=(k,i)=>i===hallI(k)?'top':'height';

// ---- the true inside outline of a mosque, cut along the walk (outline.py). X and Y turn metres into pixels
const pp=(q,X,Y)=>q.map(([d,h])=>`${X(d).toFixed(2)} ${Y(h).toFixed(2)}`).join('L');
const air=(k,X,Y,closed=true)=>RD.out[k].air.map(q=>'M'+pp(closed?[[q[0][0],0],...q,[q[q.length-1][0],0]]:q,X,Y)+(closed?'Z':'')).join('');
const nichePath=(k,X,Y)=>{const q=RD.out[k].niche;return'M'+pp([[q[0][0],0],...q,[q[q.length-1][0],0]],X,Y)+'Z'};
// his heights, each over its own part of the walk: [height, from, to, where the number is written, text]
function his(k){const l=L(k),o=[];M(k).spaces.forEach((s,i)=>{if(!s.height)return;const g=l.seg.find(q=>q.t==='room'&&q.i===i),sk=k==='waqayan'&&i===0?l.inner[0]:g;o.push({h:s.height,a:sk.a,b:sk.b,n:s.name,src:s.height_src,i});
  for(const q of s.inner||[]){const z=l.inner.find(v=>v.name===q.name);if(z)o.push({h:q.height,a:z.a,b:z.b,n:q.name,src:q.src,i})}});return o}
const where=(k,d)=>{const l=L(k),s=l.seg.find(q=>d>=q.a&&d<q.b)||l.seg[l.seg.length-1],sp=M(k).spaces[s.i],p=l.pts.reduce((a,b)=>Math.abs(b[0]-d)<Math.abs(a[0]-d)?b:a),hs=his(k).filter(q=>s.t==='room'&&q.i===s.i&&d>=q.a&&d<q.b).pop();
 return{s,sp,h:p[1],mine:hs}};

const fig=(id,title,text,note,...body)=>el('figure',{class:'rs-fig',id:'fig-'+id},el('div',{class:'rs-head'},el('h3',{},title),el('p',{},text)),...body,note?el('p',{class:'rs-note'},note):null);

// ================= 1 the ceiling line
const EXT=48.6,TOP=18.4;                                                                               // metres across and up that every one of the six drawings shows
function lineSvg(k,w,style){const p=w/EXT,gy=TOP*p+16,X=d=>w-(d+2.6)*p,Y=h=>gy-h*p,l=L(k),s=svg(w,gy+3,{'aria-hidden':'true',width:w,height:gy+3});
 s.append(paper(w,gy+3));const skyS=l.seg.find(q=>q.t==='room'&&M(k).spaces[q.i].sky);
 if(skyS){s.append(skyLines(X(skyS.b),X(skyS.a),gy,Y(TOP-.6),p));const t=T((X(skyS.a)+X(skyS.b))/2,Y(11.4),'open to the sky',{at:{'paint-order':'stroke',stroke:'#fff','stroke-width':8}});s.append(t)}
 const ni=el('path',{d:nichePath(k,X,Y),fill:G2}),ai=el('path',{d:air(k,X,Y),fill:K,class:'rs-air','data-line':k,'data-p':p.toFixed(5)});s.append(...(RD.out[k].screen?[ai,ni]:[ni,ai]),line(0,gy,w,gy));
 for(const q of his(k)){s.append(line(X(q.b)+2,Y(q.h),X(q.a)-2,Y(q.h),{...DOT,...INV,'data-his':`${k}:${q.i}:${q.n}`,'data-g':gy.toFixed(2),'data-p':p.toFixed(5)}))
  let x=(X(q.a)+X(q.b))/2,a='middle';const nest=his(k).find(z=>z!==q&&z.i===q.i&&z.a>q.a+.4&&z.b<q.b);if(nest&&q.n!=='Raised middle'){x=(X(q.a)+X(nest.a))/2}if(q.n==='Raised middle'){x=X(nest.a)+7;a='start'}
  s.append(T(x,Y(q.h)-6,(q.src==='about'?'about ':'')+f(q.h),{a}))}
 return{s,X,Y,p,gy}}
function walkCard(k){const l=L(k),sit=RD.sits[k];let d=sit.d,X,Y,p,gy,mk,W;
 const read=el('div',{class:'rs-read'}),box=el('div',{class:'rs-walk',tabindex:'0',role:'slider','aria-label':'Walk through '+names[k],'aria-valuemin':0,'aria-valuemax':Math.round(l.b)});
 const f1=fit(w=>{const r=lineSvg(k,w);({X,Y,p,gy}=r);W=w;mk=el('g',{});r.s.append(mk);queueMicrotask(put);return r.s});box.append(f1);
 function put(){if(!mk)return;const q=where(k,d),x=X(d),sky=q.h==null;mk.replaceChildren(man(x,gy,p,sky?K:'#fff'),...(sky?[]:[line(x,gy-1.95*p,x,Y(q.h)+1,{stroke:'#fff'})]));
  const nm=q.s.t==='door'?'Door into the '+low(q.sp.name):q.s.t==='entry'?'Entrance':q.mine&&q.mine.n!==q.sp.name?q.sp.name+', '+low(q.mine.n):q.sp.name,at=d<.5?'At the entrance':'At '+Math.round(d)+' m';
  const sits=Math.abs(d-sit.d)<.8,words=sits?[sit.words,sit.page]:q.mine&&q.mine.n==='Dome'&&k==='hessa'?RD.top.hessa:q.s.t==='room'?RD.say[k][q.s.i]:null;
  const ht=sky?['open to the sky']:q.s.t==='door'?[f(q.sp.door||q.h),' m high ',src('model')]:['ceiling '+f(q.h)+' m ',src('model'),...(q.mine?['  my number '+(q.mine.src==='about'?'about ':'')+f(q.mine.h)+' m ',src(q.mine.src)]:[])];
  read.replaceChildren(el('p',{},el('b',{},at+'. '+nm+(sits?', where I sit':'')),', ',...ht),words?say(words):el('p',{class:'rs-say'},' '),el('p',{class:'rs-links'},st(k,d),words?pl(words[1]):null));
  box.setAttribute('aria-valuenow',Math.round(d));box.setAttribute('aria-valuetext',`${at}, ${nm}, ${sky?'open to the sky':f(q.h)+' metres high'}`)}
 const to=v=>{d=Math.min(l.b-.13,Math.max(l.a+.13,v));put()},ev=e=>{const r=f1.getBoundingClientRect();to((W-(e.clientX-r.left)*W/r.width)/p-2.6)};
 box.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.pressure>0)ev(e)});box.addEventListener('pointerdown',ev);
 box.addEventListener('keydown',e=>{const v={ArrowLeft:1,ArrowUp:1,ArrowRight:-1,ArrowDown:-1}[e.key];if(v){e.preventDefault();to(d+v*(e.shiftKey?5:1))}else if(e.key==='Home'){e.preventDefault();to(l.a)}else if(e.key==='End'){e.preventDefault();to(l.b)}});
 return el('div',{class:'rs-card1'},el('h4',{},names[k]),box,read)}
const clean=()=>'Black is the inside of each mosque, cut along the walk through its 3D model. Dotted lines are my own heights. Grey is the mihrab. Lamps, small beams and ribs are left out. The number under each drawing is the ceiling straight above that point. A dome has my number only at its highest point. The place where I sit is the middle of the hall in Hessa, and the end of the walk in the model in the others.';
const d1=()=>fig('line','The ceiling line','The ceiling above me on six walks, all at one scale. Move along a drawing to walk it.',clean(),el('p',{class:'rs-ends','aria-hidden':'true'},el('span',{},'Mihrab'),el('span',{},'Entrance')),el('div',{class:'rs-two'},...order.map(walkCard)));

// ================= 2 same length
const d2=()=>{let on=1;const dr=fit(w=>{const p=w<600?w/31:w/42,r=w<600?30:44,W=w-r,gy=TOP*p,H=gy+44,s=svg(w,H,{width:w,height:H,role:'img','aria-label':`Six ceiling lines at the same length. ${names[order[on]]} is black.`});
  const mk=k=>{const o=RD.out[k];return d=>W-(d-o.a)/(o.b-o.a)*W},Y=h=>gy-h*p,k=order[on];
  for(const h of[5,10,15])s.append(line(0,Y(h),W,Y(h),{stroke:G3}),T(w,Y(h)+4,h+' m',{a:'end',c:G1}));
  const sk=L(k).seg.find(q=>q.t==='room'&&M(k).spaces[q.i].sky);if(sk){s.append(skyLines(mk(k)(sk.b),mk(k)(sk.a),gy,Y(TOP-.4),p*1.4));s.append(T((mk(k)(sk.a)+mk(k)(sk.b))/2,Y(11.4),'open to the sky',{at:{'paint-order':'stroke',stroke:'#fff','stroke-width':8}}))}
  s.append(el('path',{d:air(k,mk(k),Y),fill:K}));
  for(const q of order)if(q!==k)s.append(el('path',{d:air(q,mk(q),Y,false),fill:'none',stroke:G2,'stroke-width':1.5,'stroke-linejoin':'round'}));
  s.append(line(0,gy,W,gy));
  const hx=q=>mk(q)(RD.out[q].hall);
  for(const q of order)if(q!==k)s.append(line(hx(q),gy+3,hx(q),gy+11,{stroke:G2,'stroke-width':1.5}));
  const x=hx(k);s.append(line(x,gy,x,gy+20,{'stroke-width':3}),T(x+(x<135?8:-8),gy+24,'the main hall starts',{a:x<135?'start':'end'}));
  if(x>215)s.append(T(0,gy+24,'Mihrab',{a:'start',c:G1}));s.append(T(W,gy+24,'Entrance',{a:'end',c:G1}));return s});
 return fig('same','The same length','Each walk is stretched to one length, so you can see where on the way it goes up.','Heights are true. Lengths are not, so a round dome can look wider than it is: the real walks are '+order.map(k=>f(RD.out[k].b-RD.out[k].a,0)).reduce((a,b)=>[Math.min(a[0],b),Math.max(a[1],b)],[99,0]).join(' to ')+' m long. The real lengths are in the ceiling line.',el('div',{class:'rs-pick'},choose(order.map(k=>short[k]),i=>{on=i;dr.redraw()},1)),dr)};

// a grid with one small drawing for each mosque, all at one scale
const cell=(d,...t)=>[d,el('div',{class:'rs-txt'},...t)];
const six=(cls,make)=>el('div',{class:'rs-six '+(cls||'')},...order.map(k=>el('div',{class:'rs-cell'},...[].concat(make(k)))));
const HW=47.4;                                                                                         // metres across every small hall drawing

// ================= 3 the step at the hall door
const d3=()=>fig('step','The step at the door of the hall','White is the room before. Black is the main hall. Both are cut across, at one scale.',['A dashed edge means the width is read from the model. In Fatima the hall has no flat ceiling: ×5.3 goes to the highest point, and the ceiling just inside the door is about '+f(L('fatima').pts.find(p=>p[0]>=17)[1],0)+' m ',src('model'),'. The corridor there opens from 2 to 5.6 m near its end. The thin line is the dome or the skylight above the hall.'],
 six('rs-gr',k=>{const i=hallI(k),b=M(k).spaces[i],a=M(k).spaces[i-1],w2=b.width/a.width;
  return cell(fit(w=>{const p=w/HW,gy=(top(RD.hall[k])+.3)*p,c=b.width*p/2+.5,s=svg(w,gy+1,{width:w,height:gy+1,role:'img','aria-label':`${names[k]}: ${a.name} ${a.width} by ${a.height} m, main hall ${b.width} by ${b.height} m`});
    if(k==='fatima')s.append(poly(RD.hall[k],c,gy,p,ck(k,i,'height',p)));else s.append(poly(RD.hall[k],c-(k==='saddah'?.6*p:0),gy,p,{fill:'none',stroke:K,'stroke-width':1}),poly(box(b.width,b.height),c,gy,p,ck(k,i,'height',p)));s.append(line(0,gy,w,gy));
    const x=c-a.width*p/2,h=a.height*p,ww=a.width*p;s.append(el('rect',{x,y:gy-h,width:ww,height:h,fill:'#fff',...ck(k,i-1,'height',p)}));
    if(a.width_src==='model')for(const q of[x,x+ww])s.append(line(q,gy-h,q,gy,{'stroke-dasharray':'5 4','stroke-width':3}));
    if(a.width===b.width)for(const q of[x+.5,x+ww-.5])s.append(line(q,gy,q,gy-b.height*p));
    s.append(man(c,gy,p,K));return s}),
   el('h4',{},short[k]),el('p',{class:'rs-big'},'×'+r1(b.step)),
   el('p',{},a.height===b.height?`${f(a.height)} m high, both rooms `:`${f(a.height)} to ${f(b.height)} m high `,src(b.height_src)),el('p',{},a.width===b.width?`${a.width_src==='maps'?'about ':''}${f(a.width)} m wide, both rooms `:a.width_src===b.width_src?`${f(a.width)} to ${f(b.width)} m wide, ×${r1(w2)} `:[f(a.width)+' ',src(a.width_src),` to ${b.width_src==='maps'?'about ':''}${f(b.width)} m wide, ×${r1(w2)} `],src(b.width_src)),
   el('p',{class:'rs-q'},RD.say[k][i][0],' ',pl(RD.say[k][i][1])))}));

// ================= 4 every room
const N4=['Under each room: width × height, then width divided by height. 1 is as wide as it is high. A dashed edge means the width is read from the model. The first room of Al-Waqayan is 13.6 m high only under its skylight, around it the model reads 4.5 m. The front prayer hall of Al-Rashid opens from 11.2 to 25.9 m, and is drawn at its widest. The number of a main hall is its ceiling, without the dome.','Under each room: length × height. A dashed edge means the length is read from the model. The first room of Al-Waqayan is 13.6 m high only under its skylight, around it the model reads 4.5 m. The number of a main hall is its ceiling, without the dome.'];
const d4=(rows=()=>order)=>{let along=0;const note=el('p',{class:'rs-note'},N4[0]);const dr=fit(w=>{const gap=22,lab=s=>Math.max(along?96:96,s.name.length*7.4),dim=s=>along?s.length:s.width;
  let p=14;const tot=(k,p)=>M(k).spaces.reduce((q,s)=>q+Math.max(dim(s)*p,lab(s))+gap,-gap);while(p>3&&order.some(k=>tot(k,p)>w))p-=.05;
  let y=0;const g=el('g',{}),ks=rows();
  for(const k of ks){const sp=M(k).spaces,mh=Math.max(...sp.map((s,i)=>s.sky?9:top(shape(k,i,along))));y+=Math.max(mh*p,40)+30;let x=w;
   g.append(T(w,y-Math.max(mh*p,40)-10,names[k],{a:'end',s:16,w:700,at:{x:w}}));
   sp.forEach((s,i)=>{const ww=Math.max(dim(s)*p,lab(s)),c=x-ww/2;x-=ww+gap;
    if(s.sky){g.append(skyLines(c-dim(s)*p/2,c+dim(s)*p/2,y,y-9*p,p),line(c-dim(s)*p/2,y,c+dim(s)*p/2,y),man(c,y,p,K))}
    else{const m=s[along?'length_src':'width_src']==='model';g.append(poly(shape(k,i,along),c,y,p,{...ck(k,i,'height',p,ckey(k,i)),'data-w':`${k}:${i}:${along?'length':'width'}`}));
     if(m)for(const e of[-1,1]){const q=c+e*dim(s)*p/2;g.append(line(q,y,q,y-s.height*p,{stroke:'#fff','stroke-width':2.4,'stroke-dasharray':'4 4'}))}
     g.append(man(c,y,p))}
    g.append(T(c,y+18,s.name),T(c,y+35,s.sky?`${f(dim(s))} m, open`:`${f(dim(s))} × ${f(s.height)} m`,{c:G1}));if(!along&&!s.sky)g.append(T(c,y+53,r1(s.ratio),{s:15,w:700}))});
   y+=along?64:82}
  return svg(w,y,{width:w,height:y,role:'img','aria-label':`Every room of ${ks.length>1?'the six mosques':names[ks[0]]} as a black shape with one person`},g)});
 const all=fig('rooms','Every room, one scale','Each room as a black shape with one person in it. Entrance on the right.',null,
  el('div',{class:'rs-pick'},choose(['Cut across','Cut along'],i=>{along=i;note.textContent=N4[i];dr.redraw()})),RS.wide(860,true,dr),note);all.redraw=dr.redraw;return all};

// ================= 5 how much of the hall is high (his idea, Dec 31). Pictures: crew/avg/draw.py
const HIGH={"hessa": {"w": [994, 404], "p": [316, 303], "r": 10, "t": "under the dome", "a": 6.9}, "rashid": {"w": [994, 377], "p": [316, 402], "r": 21, "t": "under the dome", "a": 9.1}, "saddah": {"w": [994, 322], "p": [316, 458], "r": 5, "t": "under the dome", "a": 7.4}, "waqayan": {"w": [994, 317], "p": [316, 233], "r": 13, "t": "under the two skylights", "a": 7.7}, "manaei": {"w": [994, 205], "p": [316, 165], "r": 0, "t": "no dome", "a": 4.9}, "fatima": {"w": [994, 382], "p": [316, 315], "r": 100, "t": "the hall is the dome", "a": 8.9}};
const d5=()=>fig('high','How much of the hall is high?','A dome can go up to 17 m and still cover a small part of the room. In Fatima the whole hall is the dome.','The black shape is the walk, from the entrance at the right to the mihrab at the left, heights in metres. The dashed line is the average ceiling of the main hall. Then the hall from above: darker is higher. The averages are read from the 3D models.',
 el('div',{class:'rs-high'},RS.order.map(k=>{const h=HIGH[k],im=(n,z,c,a)=>el('img',{src:RS.here+`img/hall_${k}_${n}.webp`,width:z[0],height:z[1],loading:'lazy',decoding:'async',class:c,alt:a});
  return el('div',{class:'rs-hrow'},el('h4',{},names[k]),im('walk',h.w,'a',`${names[k]}, the walk as one black shape`),im('plan',h.p,'b',`The main hall from above, darker is higher`),el('p',{},el('b',{},h.r+'%'),el('span',{},h.t),el('strong',{},`average ${f(h.a)} m`)))})));

// ================= 6 up and down
const steps=k=>{const o=[];let pr=null;M(k).spaces.forEach((s,i)=>{if(i)o.push({n:s.name,v:s.height&&pr?s.height-pr:null,x:s.height&&pr?s.height/pr:null});pr=s.height;let q=s.height;for(const z of s.inner||[])if(!z.beside){o.push({n:z.name,v:z.height-q,x:z.height/q,inn:1,ab:z.src==='about'});q=z.height}});return o};
const two=(x,y,n,g)=>{const w=n.split(' '),a=w.length>2?[w[0],w.slice(1).join(' ')]:w;a.forEach((t,j)=>g.append(T(x,y+j*16,t)))};
const d6=()=>fig('updown','Up and down','How many metres the ceiling goes up or down each time I pass into the next room.','White goes up, black goes down. Dashed bars are inside the main hall, under its middle and its dome. From the courtyard of Al-Manaei there is no number, because the sky has no height. The first drop in Al-Waqayan starts under the skylight, not from the ceiling around it.',
 six('rs-lines',k=>[el('h4',{},short[k]),fit(w=>{const p=9.4,z=13.8*p+24,H=z+10.2*p+66,o=steps(k),sl=Math.min(96,w/4),s=svg(w,H,{width:w,height:H,role:'img','aria-label':names[k]+': '+o.map(q=>`${q.n} ${q.v==null?'from the sky':f(q.v)+' m'}`).join(', ')});
   const e=sl*o.length;s.append(line(0,z,e,z));o.forEach((q,j)=>{const x=e-sl*(j+.5),B=22;two(x,H-24,q.n,s);if(q.v==null){s.append(T(x,z-8,'from the sky',{c:G1}));return}const h=Math.abs(q.v)*p;
    if(h>.5)s.append(el('rect',{x:x-B/2,y:q.v>0?z-h:z,width:B,height:h,fill:q.v>0?'#fff':K,stroke:K,'stroke-width':1.2,'stroke-dasharray':q.inn?'4 3':null,'data-step':`${k}:${j}`,'data-v':q.v.toFixed(3),'data-p':p}));
    s.append(T(x,q.v>=0?z-h-8:z+h+18,(q.ab?'about ':'')+(Math.abs(q.v)<.05?'0':(q.v>0?'+':'−')+f(Math.abs(q.v))),{w:700,s:14}));});return s})]));

// ================= 7 thresholds
const tri=(x,y,up,c)=>el('path',{d:up?`M${x-6} ${y+10}h12l-6 -10z`:`M${x-6} ${y}h12l-6 10z`,fill:up?'#fff':K,stroke:K,'stroke-width':1.2});
const stepSign=(x,y)=>el('path',{d:`M${x+9} ${y}h-6v-5h-6v-5h-6`,fill:'none',stroke:K,'stroke-width':1.6});
const d7=()=>{const before=k=>{const g=L(k).seg.find(q=>q.t==='room'&&q.i===hallI(k));return Math.round(g.a-L(k).a)};
 const dr=fit(w=>{const E=54.4,p=w/E,X=d=>w-(d+10.6)*p,R=104,s=svg(w,R*6,{width:w,height:R*6,role:'img','aria-label':'Six walks as lines, with doors, steps in the floor and changes of the ceiling'});
  order.forEach((k,r)=>{const l=L(k),y=R*r+66,g=l.seg.find(q=>q.t==='room'&&q.i===hallI(k));s.append(T(w,y-42,short[k],{a:'end',s:16,w:700}));
   const rise=l.rise,out=-rise[0][1];if(out>.05){const d0=rise.filter(q=>q[1]<-.02).pop()[0],df=rise.find(q=>q[1]>rise[0][1]+.02)[0],xm=(X(d0)+X(df))/2;s.append(line(X(l.a),y,X(df)+8,y,{stroke:G2}),stepSign(xm,y),T(xm+14,y-5,f(out,2)+' m',{a:'start'}))}
   s.append(line(X(l.a),y,X(g.a),y),el('rect',{x:X(l.b),y:y-3,width:X(g.a)-X(l.b),height:6,fill:K,'data-hall':k,'data-p':p.toFixed(5)}),T((X(l.b)+X(g.a))/2,y+22,'main hall',{c:G1}));
   l.seg.filter(q=>q.t==='door').forEach(q=>{const x=X((q.a+q.b)/2);s.append(line(x,y-22,x,y+8,{'stroke-width':3}),T(x,y-28,f(M(k).spaces[q.i].door,2)))});
   if(k==='waqayan'){const x=X(l.inner[0].a),e=l.pts.find(q=>q[0]>=-2)[1];s.append(tri(x,y+13,true),T(x,y+38,`${f(e)} to ${f(M(k).spaces[0].height)}`))}
   const sp=M(k).spaces;sp.forEach((q,i)=>{if(!i)return;const a=sp[i-1].height,b=q.height,sg=l.seg.find(z=>z.t==='room'&&z.i===i),dr=l.seg.find(z=>z.t==='door'&&z.i===i),x=X(dr?(dr.a+dr.b)/2:sg.a);if(b===a)return;const up=a!=null&&b>a;s.append(tri(x,y+13,up),w>700?T(x,y+38,a==null?'sky to '+f(b):`${f(a)} to ${f(b)}`):null)});
  });return s});
 return fig('doors','The boundaries I cross','The doors, the steps in the floor and the changes of the ceiling on the way to the main hall.',['Door heights and floor levels are read from the 3D models ',src('model'),', not collected on site. In Fatima no door is drawn into the blue dome and into the main hall, because the ceiling line shows no lower door there. From the entrance door to the main hall it is about '+order.map(k=>before(k)+' m in '+short[k]).join(', ')+'.'],
  el('p',{class:'rs-key'},el('span',{},svg(20,24,{width:20,height:24,style:'width:20px'},line(10,2,10,22,{'stroke-width':3})),'door, with its height in metres'),el('span',{},svg(26,24,{width:26,height:24,style:'width:26px'},stepSign(13,18)),'steps up from the street'),el('span',{},svg(20,24,{width:20,height:24,style:'width:20px'},tri(10,7,true)),'ceiling goes up'),el('span',{},svg(20,24,{width:20,height:24,style:'width:20px'},tri(10,7,false)),'ceiling comes down')),RS.wide(760,true,dr))};

// ================= 8 metres under each height
const BAND=[['under 4 m',0,4,K],['4 to 6 m',4,6,'#6b6b6b'],['6 to 8.5 m',6,8.5,'#b9b9b9'],['above 8.5 m',8.5,99,'#fff'],['sky',null,null,null]];
const bands=k=>BAND.map(([,a,b])=>L(k).pts.filter(p=>a==null?p[1]==null:p[1]!=null&&p[1]>=a&&p[1]<b).length*.25);
const swatch=(c)=>{const s=svg(30,16,{width:30,height:16,style:'width:30px'});s.append(c?el('rect',{x:.5,y:.5,width:29,height:15,fill:c,stroke:K}):skyLines(1,29,16,0,4));return s};
const d8=()=>fig('metres','Metres under each height','How much of each walk is under a low ceiling, and how much is under a high one.','Sorted from low to high, starting at the right, not in the order of the walk. Read from the cleaned ceiling lines, so a dome counts with its own height at every point.'+(L('fatima').stretched?' The peak of Fatima is counted up to 17 m, as in the corrected model.':'')+' Doors count as low. The numbers are metres of walking.',
 el('p',{class:'rs-key'},...BAND.map(b=>el('span',{},swatch(b[3]),b[0]))),
 fit(w=>{const p=w/45.6,R=66,s=svg(w,R*6,{width:w,height:R*6,role:'img','aria-label':order.map(k=>short[k]+': '+bands(k).map((v,i)=>v?f(v,0)+' m '+BAND[i][0]:'').filter(Boolean).join(', ')).join('. ')});
  order.forEach((k,r)=>{let x=w-.5;const y=R*r+24;s.append(T(w,y-7,short[k],{a:'end',s:15,w:700}));bands(k).forEach((v,i)=>{if(!v)return;const ww=v*p;x-=ww;const c=BAND[i][3];
   if(c)s.append(el('rect',{x,y,width:ww,height:26,fill:c,stroke:K,'data-band':`${k}:${i}`,'data-v':v,'data-p':p.toFixed(5)}));else s.append(skyLines(x,x+ww,y+26,y,Math.max(5,p/2)),el('rect',{x:x+ww/2-15,y:y+4,width:30,height:18,fill:'#fff'}));
   if(ww>22)s.append(T(x+ww/2,y+18,f(v,0),{c:i<2?'#fff':K,w:500}))})});return s}));

// ================= 9 the body
const tall=k=>{const o=[];for(const s of M(k).spaces){if(s.height)o.push([s.name,s.height,s.height_src]);for(const z of s.inner||[])o.push([z.name,z.height,z.src])}return o};
let cid=0;
const d9=()=>fig('body','My body as the measure','How many of me, standing on each other, reach the ceiling.','The figure is 1.7 m tall. That is the size of the person in all the drawings.',
 six('rs-lines',k=>[el('h4',{},short[k]),fit(w=>{const p=13,gy=17.7*p+22,H=gy+42,o=tall(k),sl=Math.min(92,w/Math.max(4,o.length)),s=svg(w,H,{width:w,height:H,role:'img','aria-label':names[k]+': '+o.map(q=>`${q[0]} ${f(q[1]/1.7)} persons`).join(', ')});
  const e=sl*o.length;s.append(line(0,gy,e,gy));o.forEach(([n,h,sr],j)=>{const x=e-sl*(j+.5),y=gy-h*p,id='rsc'+(++cid),g=el('g',{'clip-path':`url(#${id})`});s.append(el('clipPath',{id},el('rect',{x:x-20,y,width:40,height:h*p})));
   for(let q=0;q<h/1.7;q++)g.append(man(x,gy-q*1.7*p,p,K));s.append(g,line(x-15,y,x+15,y,{'data-body':`${k}:${j}`,'data-g':gy.toFixed(2),'data-v':h,'data-p':p}),T(x,y-7,(sr==='about'?'about ':'')+f(h/1.7),{w:700,s:14}));two(x,gy+18,n,s)});return s})]));

// ================= 10 proportion map
const d10=()=>{let on=0;const dr=fit(w=>{const m=26,p=(w-m-8)/48,H=17.6*p+34,gy=H-24,X=v=>m+v*p,Y=h=>gy-h*p,k=order[on],s=svg(w,H,{width:w,height:H,role:'img','aria-label':'All rooms by width and height. '+names[k]+': '+M(k).spaces.filter(q=>q.height).map(q=>`${q.name} ${q.width} by ${q.height} m`).join(', ')});
  for(const[r,t]of[[1,'as wide as high'],[3,'3 times'],[6,'6 times']]){const e=Math.min(48,17.2*r);s.append(line(X(0),Y(0),X(e),Y(e/r),{stroke:G3}));s.append(r===1?T(X(15.4)+6,Y(15.4)+9,t,{a:'start',c:G1}):T(X(e)-4,Y(e/r)-6,t,{a:'end',c:G1}))}
  s.append(line(X(0),gy,w,gy),line(X(0),gy,X(0),Y(17.4)));for(const v of[10,20,30,40])s.append(line(X(v),gy,X(v),gy+5),T(X(v),gy+19,v+(v===40?' m wide':''),{c:G1}));for(const v of[5,10,15])s.append(line(X(0)-5,Y(v),X(0),Y(v)),T(X(0)-8,Y(v)+4,v,{a:'end',c:G1}));
  for(const q of order)if(q!==k)for(const z of M(q).spaces)if(z.height)s.append(el('circle',{cx:X(z.width),cy:Y(z.height),r:3.5,fill:G2}));
  const rs=M(k).spaces.map((z,i)=>({z,i})).filter(q=>q.z.height);
  for(const{z,i}of rs)s.append(el('rect',{x:X(0),y:Y(z.height),width:z.width*p,height:z.height*p,fill:'none',stroke:K,'stroke-width':1.1,'stroke-dasharray':z.width_src==='model'?'5 4':null,...ck(k,i,'height',p),'data-w':`${k}:${i}:width`}));
  s.append(man(X(0)+Math.max(8,p*.9),gy,p,K));
  const lab=rs.map(({z,i})=>({x:X(z.width),y:Y(z.height),t:`${i+1} ${z.name}, ${r1(z.ratio)}`,e:X(z.width)>w*.62})).sort((a,b)=>a.y-b.y);let ly=[-99,-99];
  for(const q of lab){const c=q.e?1:0;q.ty=Math.max(q.y-9,ly[c]+17);if(q.e&&q.ty<q.y-9)q.ty=q.y-9;ly[c]=q.ty;s.append(el('circle',{cx:q.x,cy:q.y,r:5,fill:K}),T(q.x+(q.e?-10:11),q.e?q.ty:q.ty+(q.ty>q.y-5?0:4),q.t,{a:q.e?'end':'start',w:500,at:{'paint-order':'stroke',stroke:'#fff','stroke-width':3}}))}
  return s});
 return fig('map','Wide or tall','Each rectangle is a room cut across, all standing in the same corner. Flat means wide, upright means tall.','The last number is width divided by height. The first room of Al-Waqayan counts with the height under its skylight, and Fatima with its highest point. Dashed means the width is read from the model. This is a map of the rooms, not a result.',el('div',{class:'rs-pick'},choose(order.map(k=>short[k]),i=>{on=i;dr.redraw()})),RS.wide(800,false,dr))};

// ================= 11 felt beside measured
const row=(l,...v)=>el('div',{},el('dt',{},l),el('dd',{},...v));
function felt(k,i){const s=M(k).spaces[i],q=RD.say[k][i],pr=i?M(k).spaces[i-1]:null;
 return el('article',{class:'rs-felt'},el('div',{class:'rs-f1'},el('h4',{},s.name),q?say(q,'rs-xl'):el('p',{class:'rs-none'},'I have no words for this part.')),
  fit(w=>{const p=w/HW,gy=Math.max(s.sky?9:top(shape(k,i)),4)*p+4,g=svg(w,gy+1,{width:w,height:gy+1,role:'img','aria-label':s.sky?'Open to the sky':`${s.width} m wide, ${s.height} m high`}),c=w/2;
   if(s.sky)g.append(skyLines(c-s.width*p/2,c+s.width*p/2,gy,2,p),man(c,gy,p,K));else{g.append(poly(shape(k,i),c,gy,p,{...ck(k,i,'height',p,ckey(k,i)),'data-w':`${k}:${i}:width`}));if(s.width_src==='model')for(const e of[-1,1])g.append(line(c+e*s.width*p/2,gy,c+e*s.width*p/2,gy-s.height*p,{stroke:'#fff','stroke-width':2.4,'stroke-dasharray':'4 4'}));g.append(man(c,gy,p))}
   g.append(line(0,gy,w,gy));return g},'rs-f2'),
  el('div',{class:'rs-f3'},el('dl',{},row('Height',...(s.sky?['open to the sky']:[f(s.height)+' m ',src(s.height_src)])),...(s.inner||[]).map(z=>row(z.name,(z.src==='about'?'about ':'')+f(z.height)+' m ',src(z.src))),row('Width',(s.width_src==='site'?'':'about ')+f(s.width)+' m ',src(s.width_src)),row('Length',(s.length_src==='site'?'':'about ')+f(s.length)+' m ',src(s.length_src)),s.ratio?row('Width to height',r1(s.ratio)):null,pr&&s.step?row('Height, from the room before','×'+r1(s.step)):null),
   el('p',{class:'rs-links'},st(k,mid(k,i)),q?pl(q[1]):null)))}
const sat=k=>el('article',{class:'rs-felt rs-sat'},el('div',{class:'rs-f1'},el('h4',{},'Where I sit'),say([RD.sits[k].words],'rs-xl')),fit(w=>{const p=w/HW,h=RD.hall[k],t=Math.max(...h.map(q=>q[1])),gy=t*p+4,g=svg(w,gy+1,{width:w,height:gy+1,role:'img','aria-label':'The hall where I sit'});g.append(poly(h,w/2,gy,p),man(w/2,gy,p),line(0,gy,w,gy));return g},'rs-f2'),el('div',{class:'rs-f3'},el('p',{class:'rs-links'},st(k,RD.sits[k].d),pl(RD.sits[k].page))));
const d11=()=>{const box=el('div',{class:'rs-felts'}),set=i=>box.replaceChildren(...(i?[order[i-1]]:order).flatMap(k=>[i?null:el('h4',{class:'rs-mname'},names[k]),...M(k).spaces.map((_,j)=>felt(k,j)),sat(k)]).filter(Boolean));set(1);
 return fig('felt','What I felt, beside what I measured','One row for each room, in the order I met them. My words on one side, the room and its numbers on the other.',['All rooms are at one scale. A dashed edge means the width is read from the model. ',RS.legend()],el('div',{class:'rs-pick'},choose(['All six',...order.map(k=>short[k])],set,1)),box)};

// ================= 12 the words
const d12=()=>fig('words','The words that came back','Words that I used in more than one mosque, with the room I used them for.','These are six visits by one person. The table shows where I used a word. It is not a rule about heights.',
 el('div',{class:'rs-words'},...RD.words.map(([w,cs])=>el('div',{class:'rs-word'},el('h4',{},w),el('div',{},...cs.map(([k,i,q,p])=>{const s=i==='in'?null:M(k).spaces[i==='sit'?hallI(k):i];
  return el('div',{class:'rs-use'},el('p',{class:'rs-q'},/[.]$/.test(q)?q:q+' ...'),el('p',{},el('b',{},short[k]),', '+(i==='in'?'entrance':i==='sit'?'where I sit':low(s.name))),el('p',{},s?`${i==='sit'?'hall ':''}${f(s.height)} m high${i==='sit'?(s.inner||[]).filter(z=>!z.beside).map(z=>`, ${low(z.name)} ${z.src==='about'?'about ':''}${f(z.height)} m`).join(''):''}, width to height ${r1(s.ratio)}`:'no ceiling number'),el('p',{class:'rs-links'},pl(p)))}))))));

RS.lineSvg=lineSvg;RS.airPath=air;RS.man=man;RS.fmt=f;

// ================= 13 height alone was not enough: three walks cut along, one scale. White line = the highest point I walk under
const H3=[['hessa','High, over a small part of the hall',22.9,17.7,14.6,31.2,'it does not feel like much',20,[[1.5,3.7,'3.7'],[8.8,3.3,'3.3 m']]],
 ['waqayan','High, at the very start',3.77,13.6,0,7.3,'I was interrupted by what I saw.',69,[]],
 ['fatima','High everywhere, after a path',29.6,17,16.95,45.1,'I never felt like this in a mosque.',102,[[1.9,2.5,'2.5'],[8.6,9.5,'9.5 m'],[14.7,3.2,'3.2']]]];
const part=(q,a,b)=>{const o=[];for(let i=0;i<q.length;i++){const[x0,z0]=q[i];if(i){const[x1,z1]=q[i-1];for(const c of[a,b])if(x1<c&&c<x0)o.push([c,z1+(z0-z1)*(c-x1)/(x0-x1)])}if(x0>=a&&x0<=b)o.push([x0,z0])}return o};
const d13=()=>fig('alone','Height alone was not enough','Three high ceilings, at one scale.','Entrance at the right, mihrab at the left. The white line is the highest point, and the person is 1.7 m tall. The thin line is what comes after. The shapes are from the 3D models.',
 el('p',{class:'al-key'},el('span',{},el('i',{}),'the room that has the height'),el('span',{},el('i',{class:'al-g'}),'what came before it')),
 el('div',{class:'al'},...H3.map(([k,say1,dl,h,a,b,q,pg,low_])=>el('div',{class:'al-row'},
  el('div',{class:'al-t'},el('h4',{},say1),el('p',{},names[k]),el('p',{class:'rs-say'},'“'+q+'”'),el('p',{},pl(pg))),
  fit(w=>{const p=w/48.5,gy=17.9*p+2,H=gy+3,X=d=>w-(d+2.6)*p,Y=z=>gy-z*p,o=RD.out[k].air[0],end=o[o.length-1][0],s=svg(w,H,{width:w,height:H,role:'img','aria-label':`${names[k]}, cut along the walk. ${say1}: ${f(h)} m.`}),sh=(u,c)=>{if(u.length>1)s.append(el('path',{d:'M'+pp([[u[0][0],0],...u,[u[u.length-1][0],0]],X,Y)+'Z',fill:c}))};
   sh(part(o,o[0][0],a),'#969696');sh(part(o,a,b),K);if(b<end-.1)s.append(el('path',{d:'M'+pp([...part(o,b+.01,end),[end,0]],X,Y),fill:'none',stroke:K,'stroke-width':1.4}));
   const n=RD.out[k].niche;s.append(el('path',{d:'M'+pp([...n,[n[n.length-1][0],0]],X,Y),fill:'none',stroke:K,'stroke-width':1.4}),line(0,gy,w,gy,{'stroke-width':2}));
   const big=w<520?17:24;s.append(line(X(dl),gy,X(dl),Y(h),{stroke:'#fff','stroke-width':w<520?1.6:2.4}),man(X(dl)+1.1*p,gy-1,p),k==='waqayan'?T(X(7.3)-9,Y(10.3),f(h)+' m',{a:'end',s:big,w:700}):T(X(dl)-8,Y(3),f(h)+' m',{a:'end',s:big,w:700,c:'#fff'}));
   for(const[m,z,t]of low_)s.append(T(X(m),Y(z)-6,t,{s:w<520?13:15,w:500,c:G1}));return s})))));

// ================= the short form, when this part is open alone: one drawing at a time.
// [drawing, its name in the row of choices, the box with one child for each mosque, 'own' = it has its own mosque buttons, marks = the three marks need their key]
const LIST=[[d1,'Ceiling line','.rs-two',1],[d3,'Hall door','.rs-six',1],[d5,'High part','.rs-high'],[d11s,'What I felt','own',1],[d13,'Height alone']];
const named=(row,t)=>{row.setAttribute('aria-label',t);return row};
// on a phone one child of the box shows, on a wide screen all of them do (style.css, .rs-off)
const SMALL=matchMedia('(max-width:820px)');
const only=(box,i)=>[...box.children].forEach((c,j)=>c.classList.toggle('rs-off',i!==j));
const picker=(label,names,box,wide)=>{const row=named(choose(names,i=>only(box,i)),label);only(box,0);return el('div',{class:'rs-pick'+(wide?'':' rs-small')},row)};
function d4s(){let i=0;const g=d4(()=>SMALL.matches?[order[i]]:order),row=choose(order.map(k=>short[k]),q=>{i=q;g.redraw()});SMALL.addEventListener('change',()=>g.redraw());g.querySelector('.rs-head').after(el('div',{class:'rs-pick rs-small'},row));return g}
function d11s(){const hold=el('div'),set=i=>{const k=order[i],box=el('div',{class:'rs-felts'},...M(k).spaces.map((_,j)=>felt(k,j)),sat(k));hold.replaceChildren(picker('Room',[...M(k).spaces.map(s=>s.name),'Where I sit'],box),box)};set(0);
 return fig('felt','What I felt, beside what I measured','My words for each room, with the room and its numbers.','All rooms are at one scale. A dashed edge means the width is read from the model.',el('div',{class:'rs-pick'},choose(order.map(k=>short[k]),set)),hold)}
function d12s(){const g=d12(),box=g.querySelector('.rs-words');box.before(picker('Word',RD.words.map(w=>w[0]),box));return g}
function brief(b){let k=0;const made=[],stage=el('div',{class:'rs-stage'});
 const sync=i=>{const g=made[i],m=LIST[i][2];if(!m)return;const row=g.querySelector('.rs-pick .rs-choose');if(row.children[k].getAttribute('aria-pressed')!=='true')row.pick(k)};
 const make=i=>{const[d,,m,marks]=LIST[i],g=d();
  if(m&&m!=='own')g.querySelector('.rs-head').after(picker('Mosque',order.map(q=>short[q]),g.querySelector(m)));
  if(m){const row=named(g.querySelector('.rs-pick .rs-choose'),'Mosque');row.classList.add('rs-mq');row.addEventListener('click',e=>{const q=[...row.children].indexOf(e.target.closest('button'));if(q>=0)k=q})}      // the mosque stays chosen from one drawing to the next
  const wd=g.querySelector('.rs-wide');if(wd)wd.before(el('p',{class:'rs-note rs-small rs-hint'},'Swipe the drawing sideways to see all of it.'));
  if(marks)g.append(RS.legend());stage.append(g);return g};
 const show=i=>{stage.style.minHeight=stage.offsetHeight+'px';                                          // the page holds its height while the next drawing is made, so it does not jump
  if(!made[i])try{made[i]=make(i)}catch(e){console.error('drawing',e);made[i]=el('p',{},'This drawing did not open.');stage.append(made[i])}
  made.forEach((g,j)=>{g.hidden=i!==j});if(made[i].matches('.rs-fig'))sync(i);requestAnimationFrame(()=>requestAnimationFrame(()=>{stage.style.minHeight=''}))};
 const menu=named(choose(LIST.map(q=>q[1]),show),'Drawing');menu.classList.add('rs-menu');b.append(menu,stage);show(0)}

RS.add({id:'diagrams',n:2,title:'Height along the walk',intro:'How high, how wide, and in what order. Every drawing uses the same numbers and the same person, 1.7 m tall.',one:'These drawings show how high and how wide each space is on the walk.',mount(b,one){b.classList.add('rs-dia');if(one){b.classList.add('rs-one');return brief(b)}b.append(RS.legend());
 const mk=[d1,d2,d3,d4,d5,d6,d7,d8,d9,d10,d11,d12];for(const d of mk){try{b.append(d())}catch(e){console.error('drawing',e)}}}});
})();
