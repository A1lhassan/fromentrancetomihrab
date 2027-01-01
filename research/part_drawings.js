// part 6: drawings taken from the six 3D models. Pictures and outlines are computed by /crew/drawings/make.py, nothing is drawn by hand.
RS.add({id:'drawings',n:3,title:'Drawings',intro:'The six 3D models, drawn in other ways to see height and proportion.',async mount(el){
const E=RS.el,N=RS.order;
if(!window.RSD)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=RS.here+'img/drawings_data.js';s.onload=ok;s.onerror=()=>no(Error('drawings_data.js'));document.head.append(s)});
const D=window.RSD,K=N.filter(k=>D[k]&&D[k].long),has=(k,q)=>D[k]&&D[k][q],P=(k,q)=>RS.here+`img/drawings_${k}_${q}.webp`;
if(!document.getElementById('dw-css'))document.head.append(E('style',{id:'dw-css'},`
.dw-row{display:flex;flex-wrap:wrap;gap:34px 28px;align-items:flex-end}
.dw-row figure,.dw-one{margin:0;flex:none;max-width:100%}
.dw-row img,.dw-one img{display:block;width:100%;height:auto}
.rs .dw-row figcaption,.rs .dw-cap{font-size:15px;line-height:1.35;margin-top:10px;font-weight:500}
.rs .dw-cap small,.dw-row figcaption small{display:block;font-size:14px;font-weight:400;color:var(--g1)}
.dw-line{display:flex;align-items:flex-end;gap:22px;width:max-content;margin:0 auto}
.dw-line figure{margin:0;flex:none}
.dw-line .g{border-bottom:2px solid var(--k)}
.dw-line img{display:block}
.dw-black{background:#000;color:#fff;padding:clamp(18px,3vw,44px)}
.dw-black img{filter:invert(1)}
.rs .dw-black svg text{fill:#fff}
.dw-stage{display:grid;grid-template-columns:minmax(0,1fr);gap:18px}
.dw-ctl{display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;margin-bottom:22px}
.dw-range{flex:1 1 260px;display:flex;align-items:center;gap:14px;min-height:44px}
.dw-range input{flex:1;height:44px;margin:0;accent-color:#0b0b0b;min-width:0}
.dw-range output{font-weight:700;font-size:20px;letter-spacing:-.02em;white-space:nowrap;min-width:5.2em;font-variant-numeric:tabular-nums}
.dw-two{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:34px;align-items:end}
.dw-two img{display:block;width:100%;height:auto}
.dw-doors{display:flex;flex-wrap:wrap;gap:30px 26px;align-items:flex-end}
.dw-doors figure{margin:0;flex:none;max-width:100%}
.dw-m{margin-top:44px}.dw-m:first-child{margin-top:0}.rs .dw-m h4{margin-bottom:16px}
@media(max-width:800px){.dw-two{grid-template-columns:minmax(0,1fr);gap:22px}.dw-row{gap:30px 18px}}`));

const fig=(title,text,...kids)=>E('figure',{class:'rs-fig'},E('div',{class:'rs-head'},E('h3',{},title),E('p',{},text)),...kids);
const note=t=>E('p',{class:'rs-note'},t);
const img=(k,q,alt,at={})=>{const b=D[k][q].box;return E('img',{src:P(k,q),alt,loading:'lazy',decoding:'async',width:Math.round((b[1]-b[0])*26),height:Math.round((b[3]-b[2])*26),...at})};
const num=v=>String(+(+v).toFixed(1));
// all six at one scale: pixels per metre from the space there is
const six=(q,alt,cap,o={})=>RS.fit(w=>{const W=k=>D[k][q].box[1]-D[k][q].box[0],ks=K.filter(k=>has(k,q)),gap=28,cols=w>900?3:w>560?2:1,big=Math.max(...ks.map(W));
  let s=(w-gap*(cols-1)-2)/(cols*big);
  if(cols>1){const fits=z=>{let row=0,x=0;for(const k of ks){const c=W(k)*z;if(x&&x+gap+c>w){row++;x=0}x+=(x?gap:0)+c}return row+1<=Math.ceil(ks.length/cols)};while(fits(s*1.02)&&s<30)s*=1.02}
  return E('div',{},E('div',{class:'dw-row'},ks.map(k=>E('figure',{style:`width:${(W(k)*s).toFixed(1)}px`},img(k,q,`${RS.names[k]}: ${alt}`),E('figcaption',{},RS.short[k],cap?E('small',{},cap(k)):null)))),bar(s,o))});
const nice=s=>s*20<230?20:10;
// scale bar and a person, always at the scale of the drawings above it
const bar=(s,o={})=>{const n=nice(s),w=n*s+120,h=Math.max(1.75*s,12)+26,y=h-22,c=o.white?'#fff':'#0b0b0b',px=n*s+16+.4*s;
  return E('svg',{viewBox:`0 0 ${w} ${h}`,width:w,height:h,role:'img','aria-label':`Scale bar of ${n} metres, and a person of 1.7 metres`,style:'display:block;margin-top:26px'},
   E('path',{d:`M.5 ${y-5}V${y}H${n*s/2}V${y-5}M${n*s/2} ${y}H${n*s-.5}V${y-5}`,fill:'none',stroke:c,'stroke-width':1.5}),E('text',{x:0,y:h-4,'font-size':13},'0'),E('text',{x:n*s,y:h-4,'font-size':13,'text-anchor':'middle'},n+' m'),
   E('path',{d:D.person,transform:`translate(${px} ${y}) scale(${s/100})`,fill:c}),E('text',{x:px+.5*s+6,y:y,'font-size':13},'1.7 m'))};
const lab=(x,y,t,at={})=>E('text',{x,y,'font-size':13,...at},t);

// ---------- six on one line
{const V=[['long','Section','long section, entrance on the right, mihrab on the left'],['plan','Plan','plan, entrance on the right, mihrab on the left'],['front','Front','front']];let v=0;
 const box=E('div',{});const show=()=>{const[q,,alt]=V[v],W=k=>D[k][q].box[1]-D[k][q].box[0];
  box.replaceChildren(RS.fit(w=>{const tot=K.reduce((a,k)=>a+W(k),0),gap=22,s=Math.max((w-gap*(K.length-1)-4)/tot,w>900?3.6:5.2),top=Math.max(...K.map(k=>q==='plan'?(D[k].plan.box[3]-D[k].plan.box[2]):D[k][q].box[3]));
   return E('div',{},RS.wide(tot*s+gap*(K.length-1),false,E('div',{class:'dw-line',style:q==='plan'?'align-items:center':''},K.map(k=>{const b=D[k][q].box,lift=q==='plan'?0:-b[2]*s;return E('figure',{style:`width:${(W(k)*s).toFixed(1)}px`},img(k,q,`${RS.names[k]}: ${alt}`,{style:`width:100%;height:auto`}))})),
     E('div',{class:'dw-line'},K.map(k=>E('div',{class:'dw-cap',style:`width:${(W(k)*s).toFixed(1)}px;flex:none`},RS.short[k])))),bar(s))}))};
 show();
 el.append(fig('Six on one ground line','All six mosques at one scale. Black is what the cut goes through.',E('div',{class:'dw-ctl'},RS.choose(V.map(q=>q[1]),i=>{v=i;show()})),E('p',{class:'rs-note rs-small rs-hint'},'Swipe the drawing sideways to see all six.'),box,note('In the section and the plan the entrance is on the right and the mihrab is on the left. Palm trees and people are left out.')))}

// ---------- sheet: section, plan, front in white lines
{let c=0;const box=E('div',{});const show=()=>{const k=K[c],a=D[k].long.box,p=D[k].plan.box,f=D[k].front.box;
  box.replaceChildren(RS.fit(w=>{const pad=w>800?44:18,iw=w-2*pad,A=a[1]-a[0],F=f[1]-f[0],side=w>800,s=side?Math.min((iw-40)/(A+F),16):iw/Math.max(A,F),g=side?40:26;
   const im=(q,b)=>img(k,q,`${RS.names[k]}, ${q==='long'?'long section':q}`,{style:`display:block;width:${((b[1]-b[0])*s).toFixed(1)}px;height:auto`});
   const cell=(t,x)=>E('div',{},x,E('p',{class:'dw-cap',style:'color:#fff'},t));
   return E('div',{class:'dw-black'},E('div',{style:side?`display:grid;grid-template-columns:auto auto;gap:${g}px;justify-content:center;align-items:end`:`display:grid;gap:${g}px`},cell('Section',im('long',a)),cell('Front',im('front',f)),cell('Plan, cut at '+num(D[k].plan.z)+' m',im('plan',p)),E('div',{style:'align-self:end'},E('h4',{style:'color:#fff'},RS.names[k]),bar(s,{white:1}))))}))};
 show();el.append(fig('White lines on black','One mosque on one sheet. The plan stands under the section, so every wall lines up.',E('div',{class:'dw-ctl'},RS.choose(K.map(k=>RS.short[k]),i=>{c=i;show()},c)),box))}

// ---------- slices
{const ks=K.filter(k=>has(k,'slices'));
 const scan=RS.fit(w=>{const W=k=>D[k].slices.hi[0]-D[k].slices.lo[0],big=Math.max(...ks.map(W)),n=w>1100?9:w>700?6:3,s=(w-(n-1)*14)/(n*big);
  return E('div',{},ks.map(k=>{const z=D[k].slices,ww=W(k)*s,h=(z.hi[2]+.3)*s+2;return E('div',{class:'dw-m'},E('h4',{},RS.names[k]),E('div',{style:'display:flex;flex-wrap:wrap;gap:16px 14px;align-items:flex-end'},z.list.map(q=>E('div',{style:`width:${ww.toFixed(1)}px;flex:none`},E('svg',{viewBox:`0 0 ${ww} ${h}`,width:ww,height:h,style:'display:block','aria-hidden':'true'},E('path',{d:q.p,'fill-rule':'evenodd',transform:`translate(${-z.lo[0]*s} ${h-1}) scale(${s/100})`}),E('path',{d:`M0 ${h-.5}H${ww}`,stroke:'#0b0b0b'})),E('div',{style:'font-size:13px;color:var(--g1);line-height:1.3;margin-top:3px'},q.d+' m')))))}),bar(s))});
 el.append(fig('One slice every 2 metres','The inside space cut across, again and again, from the entrance to the mihrab. Black is the space, not the wall.',scan,note('The number is the distance from the entrance door. Al-Manaei starts with its open courtyard, drawn as high as its lowest wall.')));
 // slider
 let c=0,i=0;const pic=E('img',{alt:'',decoding:'async'}),map=E('div',{}),out=E('output',{}),cap=E('p',{class:'dw-cap'}),rg=E('input',{type:'range',min:0,max:1,step:1,value:0,'aria-label':'Distance from the entrance'});
 const seen={};const draw=()=>{const k=ks[c],z=D[k].slices,q=z.list[i],f=n=>P(k,'cut'+String(n).padStart(2,'0'));rg.max=z.list.length-1;rg.value=i;out.textContent=q.d+' m';rg.setAttribute('aria-valuetext',q.d+' metres from the entrance');pic.src=f(i);pic.width=Math.round((z.box[1]-z.box[0])*26);pic.height=Math.round((z.box[3]-z.box[2])*26);
  const sp=[...window.RD.mosques[k].spaces].reverse().find(t=>q.d>=t.d0)||window.RD.mosques[k].spaces[0];cap.textContent=`${RS.names[k]}, ${sp.name}`;pic.alt=`${RS.names[k]} cut across ${q.d} metres from the entrance, looking to the mihrab`;
  for(const n of[i-1,i+1])if(z.list[n]&&!seen[f(n)]){seen[f(n)]=new Image;seen[f(n)].src=f(n)}
  const L=z.hi[1]-z.lo[1],H=z.hi[2]+1,x=-(z.y0+q.d)*100;map.replaceChildren(E('svg',{viewBox:`${-z.hi[1]*100} ${-H*100} ${L*100} ${H*100+60}`,width:'100%',style:'display:block;height:auto',role:'img','aria-label':'Where this slice is on the long section'},E('path',{d:z.sec,'fill-rule':'evenodd',fill:'#d4d4d4'}),E('path',{d:`M${x} ${-H*100}V40`,stroke:'#0b0b0b','stroke-width':32}),E('path',{d:`M${-z.hi[1]*100} 6H${-z.lo[1]*100}`,stroke:'#0b0b0b','stroke-width':12})))};
 rg.oninput=()=>{i=+rg.value;draw()};
 const ch=RS.choose(ks.map(k=>RS.short[k]),n=>{const d=D[ks[c]].slices.list[i].d;c=n;i=Math.max(0,Math.min(D[ks[c]].slices.list.length-1,Math.round((d-1)/2)));draw()});draw();
 el.append(fig('Move through the slices','Pull the slider to go from the entrance to the mihrab. You look to the mihrab.',E('div',{class:'dw-ctl'},ch,E('label',{class:'dw-range'},rg,out)),E('div',{class:'dw-two'},E('div',{},pic),E('div',{},map,cap,E('p',{class:'dw-cap'},E('small',{},'The line shows where the cut is. Entrance on the right.'))))))}

// ---------- all slices in one frame
{const ks=K.filter(k=>has(k,'slices'));
 el.append(fig('All slices in one frame','The same slices, one on top of the other. Close lines mean that the space stays the same. A jump between lines is a change of height or width.',RS.fit(w=>{const W=k=>D[k].slices.hi[0]-D[k].slices.lo[0],cols=w>900?3:w>560?2:1,s=(w-28*(cols-1))/(cols*Math.max(...ks.map(W)));
  return E('div',{},E('div',{class:'dw-row'},ks.map(k=>{const z=D[k].slices,ww=W(k)*s,h=(z.hi[2]+.3)*s+3;return E('figure',{style:`width:${ww}px`},E('svg',{viewBox:`0 0 ${ww} ${h}`,width:ww,height:h,style:'display:block',role:'img','aria-label':`${RS.names[k]}: outlines of all slices together`},z.list.map(q=>E('path',{d:q.p,transform:`translate(${-z.lo[0]*s} ${h-2}) scale(${s/100})`,fill:'none',stroke:'#0b0b0b','stroke-width':.8,'vector-effect':'non-scaling-stroke'})),E('path',{d:D.person,transform:`translate(${(z.list[0].x-z.lo[0])*s} ${h-2}) scale(${s/100})`})),E('figcaption',{},RS.short[k]))})),bar(s))})))}

// ---------- the air
el.append(fig('The space as a solid','The walls are taken away. Only the space inside them is left.',six('air','the inside space as one black solid, seen from above',null),note('All six are seen from the same angle, with the entrance side at the front left. White lines are edges, doors and windows. The courtyard of Al-Manaei is open to the sky, so it is drawn only as high as its lowest wall.')));

// ---------- ceiling plan
{const tone=h=>Math.round(255*(1-(.10+.90*Math.pow(Math.min(1,h/18),1.15)))),st=[2.5,3.5,5,7,9,12,15,17];
 el.append(fig('Looking up','The ceiling seen from the floor. Dark is high, light is low.',E('div',{class:'dw-ctl',style:'gap:0',role:'img','aria-label':'Grey tones and their heights in metres'},st.map(h=>E('div',{style:'flex:0 1 74px'},E('div',{style:`height:34px;background:rgb(${tone(h)},${tone(h)},${tone(h)})`}),E('div',{style:'font-size:14px;margin-top:6px'},h+' m')))),six('ceil','ceiling plan, dark is high',k=>`highest point ${num(D[k].ceil.top)} m${D[k].ceil.sky?', courtyard open to the sky':''}`),note('Heights here are read from the 3D models. The mihrab is at the top and the entrance is at the bottom. Around the rooms, black is outside, and in Fatima white is outside. The large black part of Al-Manaei is its open courtyard.')))}

// ---------- worm's eye
el.append(fig('Seen from below','The floor is taken away and you look up into the rooms. The black line is the wall, cut 1\u00a0m above the floor.',six('worm','seen from below without the floor',null),note('The lamps are left out so that the ceiling can be read.')));

// ---------- exploded
{let c=0;const ks=K.filter(k=>has(k,'explode')),box=E('div',{class:'dw-one'});const show=()=>{const k=ks[c],b=D[k].explode.box,S=18,W=(b[1]-b[0]),H=b[3]-b[2];
  box.replaceChildren(E('div',{style:`max-width:${Math.round(860*W/H)}px;margin:0 auto`},E('img',{src:P(k,'explode'),alt:`${RS.names[k]} taken apart: roof, space, walls and floor`,loading:'lazy',decoding:'async',width:Math.round(W*S),height:Math.round(H*S)}),E('p',{class:'dw-cap'},RS.names[k],E('small',{},'From top to bottom: the roof, the space above '+num(D[k].explode.zc)+' m, the walls cut at '+num(D[k].explode.zc)+' m, the floor with the walk line.'))))};show();
 el.append(fig('Taken apart','Roof, space, walls and floor, lifted one from the other.',E('div',{class:'dw-ctl'},RS.choose(ks.map(k=>RS.short[k]),i=>{c=i;show()})),box))}

// ---------- unrolled walk
{const ks=K.filter(k=>has(k,'unroll'));
 el.append(fig('The walk, unrolled','The cut follows the walk and not a straight line. Then the bends are pulled straight.',RS.fit(w=>{const Lm=Math.max(...ks.map(k=>D[k].unroll.box[1])),two=w>900,wide=two?w:Math.max(w,760),s=(two?(w-44)/2:wide)/Lm;
  return E('div',{},RS.wide(two?0:wide,true,E('div',{style:two?'display:grid;grid-template-columns:1fr 1fr;gap:0 44px;align-items:end':''},ks.map(k=>{const u=D[k].unroll,b=u.box,W=b[1]*s,X=v=>W-v*s,h=(b[3]-b[2])*s,pts=u.path,mx=Math.max(...pts.map(p=>p[1])),mn=Math.min(...pts.map(p=>p[1])),ph=Math.max(10,(mx-mn)*s)+8,sp=window.RD.mosques[k].spaces;
   return E('div',{style:`margin:0 0 46px auto;width:${W}px`},E('img',{src:P(k,'unroll'),alt:`${RS.names[k]}: section along the walk`,loading:'lazy',decoding:'async',width:Math.round(b[1]*26),height:Math.round((b[3]-b[2])*26),style:'display:block;width:100%;height:auto'}),
    E('svg',{viewBox:`0 0 ${W} ${ph+48}`,width:W,height:ph+48,style:'display:block;overflow:visible',role:'img','aria-label':`The line of the walk seen from above. It moves ${num(u.off)} metres to the side.`},E('path',{d:'M'+pts.map(p=>`${X(p[0]).toFixed(1)} ${(12+(p[1]-mn)*s).toFixed(1)}`).join('L'),fill:'none',stroke:'#0b0b0b','stroke-width':3}),u.marks.map(q=>E('path',{d:`M${X(q)} 4V${ph+10}`,stroke:'#9a9a9a'})),
     E('text',{x:W,y:ph+38,'text-anchor':'end','font-size':15,'font-weight':700},RS.names[k]),E('text',{x:0,y:ph+38,'font-size':13},u.off<.15?'straight walk':`moves ${num(u.off)} m to the side`)))}))),bar(s))}),note('The thin line under each section is the walk seen from above. Grey marks are where one space ends and the next one starts. Entrance on the right.')))}

// ---------- thresholds
{const span=q=>{const n=q.room.match(/-?\d+/g).map(Number).filter((_,i)=>i%2===0);return(Math.max(...n)-Math.min(...n))/100};const ks=K.filter(k=>has(k,'doors'));
 el.append(fig('Thresholds','Every door on the walk, seen straight on. Black is the door or the opening. Grey is the room behind it, as if the wall was not there.',RS.fit(w=>{const big=Math.max(...ks.flatMap(k=>D[k].doors.list.map(()=>D[k].doors.hi[0]-D[k].doors.lo[0]))),row=Math.max(...ks.map(k=>D[k].doors.list.reduce((a,q)=>a+span(q),0))),s=w>900?Math.min(14,(w-90)/row):Math.min(8.1,(w-2)/big);
  return E('div',{},ks.map(k=>E('div',{class:'dw-m'},E('h4',{},RS.names[k]),E('div',{class:'dw-doors'},D[k].doors.list.map(q=>{const nums=q.room.match(/-?\d+/g).map(Number);let x0=1e9,x1=-1e9,y0=0;for(let i=0;i<nums.length;i+=2){x0=Math.min(x0,nums[i]);x1=Math.max(x1,nums[i]);y0=Math.min(y0,nums[i+1])}const ww=(x1-x0)/100*s,h=-y0/100*s+3,tr=`translate(${-x0/100*s} ${h-2}) scale(${s/100})`;
   return E('figure',{style:`width:${Math.max(ww,136)}px`},E('svg',{viewBox:`0 0 ${ww} ${h}`,width:ww,height:h,style:'display:block',role:'img','aria-label':`Door of ${num(q.door)} metres into ${q.name}`},E('path',{d:q.room,transform:tr,fill:'#d4d4d4','fill-rule':'evenodd'}),E('path',{d:q.p,transform:tr,'fill-rule':'evenodd'}),E('path',{d:D.person,transform:`translate(${(q.x*100-x0)/100*s} ${h-2}) scale(${s/100})`,fill:'#fff'}),E('path',{d:`M0 ${h-1}H${ww}`,stroke:'#0b0b0b','stroke-width':2})),
    E('div',{class:'dw-cap'},q.name,E('small',{},Math.abs(q.read-q.door)>.15?`opening ${+q.read.toFixed(2)} m `:`door ${+q.door.toFixed(2)} m `,RS.src('model')),E('small',{},q.sky?'open to the sky':[`ceiling ${num(q.height)} m `,RS.src(q.src)]),q.inner?E('small',{},`highest ${num(q.inner)} m`):null))})))),bar(s))}),RS.legend?RS.legend():null))}
}});
