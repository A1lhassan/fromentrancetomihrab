// Light: 18 still pictures from the models, three for each mosque, one at a time.
(()=>{
const{el}=RS;
// [file, button, what lets the light in]
const L={
 hessa:[['windows','Windows','Three tall windows, right of the mihrab'],['hall','Hall','Tall windows and ceiling lamps'],['dome','Dome','16 small windows under the dome']],
 rashid:[['windows','Windows','Tall arched side windows'],['hall','Hall','Side windows and the small dome windows'],['dome','Dome','16 small windows and the glass bowl lamp']],
 saddah:[['lamps','Vestibule','Two lace lamps in the vestibule'],['hall','Hall','Lit ceiling panels'],['dome','Dome','14 small windows in the dome']],
 waqayan:[['shaft','Front hall','A high strip of glass on the left'],['hall','Hall','The left skylight, through its star screen'],['skylight','Skylight','The left skylight, from below']],
 manaei:[['court','Courtyard','Open sky and the stepped arches'],['hall','Hall','The open middle door'],['globes','Lamps','White globe lamps and barred openings']],
 fatima:[['corridor','Corridor','Hidden lamps in the hall ahead'],['hall','Hall','Hidden lamps in the rings, and the chandelier'],['rings','Dome','The chandelier, and no window']]};
const CSS=`#research-light>h1{font-size:44px;padding-top:0}#research-light>.rs-bar{height:12px;margin-top:10px}#research-light>.rs-intro{font-size:18px;margin-top:10px}#research-light>.rs-body{margin-top:14px}
.lt{display:grid;gap:12px 40px;grid-template-areas:'mos' 'pic' 'shot' 'cap' 'not'}
.lt-mos{grid-area:mos;display:grid;grid-template-columns:repeat(3,1fr);width:100%}.lt-pic{grid-area:pic}.lt-cap{grid-area:cap}.lt-shot{grid-area:shot;display:grid;grid-template-columns:repeat(3,1fr);width:100%}.lt-not{grid-area:not}
.lt-pic{display:block;border:0;padding:0;background:#000;aspect-ratio:16/9;width:100%;cursor:pointer;touch-action:pan-y}
.lt-pic img{display:block;width:100%;height:100%;object-fit:contain}
.rs .lt-name{font-size:14px;color:var(--g1)}.rs .lt-say{font-size:20px;font-weight:500;line-height:1.25;min-height:1.25em;margin-top:2px}
.rs .lt-not{font-size:15px;border-top:1px solid var(--k);padding-top:10px;max-width:none}
.lt-big{border:0;padding:0;background:#000;width:100vw;height:100dvh;max-width:none;max-height:none}.lt-big img{width:100%;height:100%;object-fit:contain}
@media(max-width:700px){.rs .lt-mos button{padding:0 4px;font-size:14px}.lt{gap:10px}.lt-pic{margin:0 -16px;width:calc(100% + 32px)}}
@media(min-width:900px){.lt{grid-template-columns:340px minmax(0,1fr);grid-template-areas:'mos pic' 'shot pic' 'cap pic' 'not pic';grid-template-rows:auto auto auto 1fr;max-width:calc((100vh - 270px)*1.7778 + 380px)}.lt-mos{grid-template-columns:repeat(2,1fr)}.lt-shot,.lt-mos{align-self:start}.lt-pic{align-self:start}.lt-not{align-self:end}}`;

RS.add({id:'light',n:4,title:'Light',intro:'Where the light comes into each mosque, in my 3D models.',
mount(box){
 if(!document.getElementById('lt-css'))document.head.append(el('style',{id:'lt-css'},CSS));
 let m=0,s=0;const keys=RS.order;
 const img=el('img',{decoding:'async'}),big=el('img',{alt:''}),dlg=el('dialog',{class:'lt-big',onclick:()=>dlg.close()},big);
 const name=el('p',{class:'lt-name'}),say=el('p',{class:'lt-say'});
 const mos=RS.choose(keys.map(k=>RS.short[k]),i=>{m=i;s=0;draw()});mos.className+=' lt-mos';mos.setAttribute('aria-label','Mosque');
 let shots=el('div');
 const url=(k,a)=>`${RS.here}light/${k}_${a}.webp`;
 function draw(){const k=keys[m],[f,,t]=L[k][s];
  img.src=url(k,f);img.alt=`${RS.names[k]}: ${t}. A picture from the 3D model.`;big.src=img.src;name.textContent=RS.names[k];say.textContent=t;
  const row=RS.choose(L[k].map(q=>q[1]),i=>{s=i;draw();shots.children[i].focus()},s);row.className+=' lt-shot';row.setAttribute('aria-label','Picture');shots.replaceWith(row);shots=row;
  for(const q of L[k]){new Image().src=url(k,q[0])}}
 let x=null,swiped=false;const step=d=>{s=(s+d+3)%3;draw()};
 const pic=el('button',{type:'button',class:'lt-pic','aria-label':'Show this picture full screen',
  onpointerdown:e=>{x=e.clientX;swiped=false},onpointerup:e=>{if(x!=null&&Math.abs(e.clientX-x)>40){swiped=true;step(e.clientX<x?1:-1)}x=null},
  onclick:()=>{if(!swiped)dlg.showModal()},onkeydown:e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}},img);
 box.append(el('div',{class:'lt'},mos,pic,el('div',{class:'lt-cap'},name,say),shots,el('p',{class:'lt-not'},'This light is from my 3D models, and many of my photographs are at night.'),dlg));
 draw();
}});
})();
