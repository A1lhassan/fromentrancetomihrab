// The Research tab. The site shell calls RS.open(element, anchor). Each part file calls RS.add({id,n,title,intro,mount(el,one)}).
// Views: #research and #process = the cards, #research-<id> = only that part (mount gets one=true, and p.one may replace the intro). The names a visitor sees are Compare and Making; the addresses stay research and process.
(()=>{
const HERE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');      // .../research/
const FILES=['part_progress','part_method','part_making','part_data','part_diagrams','part_drawings','part_light','part_tests','part_sources'];
const NS='http://www.w3.org/2000/svg',SVGT=new Set('svg g path rect line circle ellipse polygon polyline text tspan defs pattern clipPath use title desc image mask'.split(' '));
const parts=[];let ready=null;

const el=(tag,at,...kids)=>{const svg=SVGT.has(tag)&&tag!=='title'||tag==='svgtitle',e=svg?document.createElementNS(NS,tag==='svgtitle'?'title':tag):document.createElement(tag);
 for(const[k,v]of Object.entries(at||{})){if(v==null||v===false)continue;
  if(k.startsWith('on')&&typeof v==='function')e.addEventListener(k.slice(2),v);
  else if(k==='style'&&typeof v==='object')for(const[a,b]of Object.entries(v))a.startsWith('--')?e.style.setProperty(a,b):e.style[a]=b;
  else e.setAttribute(k==='className'?'class':k,v===true?'':v)}
 e.append(...kids.flat(9).filter(q=>q!=null&&q!==false));return e};

const RS=window.RS={
 parts,here:HERE,el,
 order:['hessa','rashid','saddah','waqayan','manaei','fatima'],
 names:{hessa:'Hessa Zaid Al-Subaiei Mosque',rashid:'Abdulaziz Al-Rashid Mosque',saddah:'Al-Saddah Mosque',waqayan:'Al-Waqayan Mosque',manaei:'Al-Manaei Mosque',fatima:'Al-Shaikha Fatima Mosque'},
 short:{hessa:'Hessa',rashid:'Al-Rashid',saddah:'Al-Saddah',waqayan:'Al-Waqayan',manaei:'Al-Manaei',fatima:'Fatima'},
 add(p){if(p.id!=='all'&&!parts.some(q=>q.id===p.id)){parts.push(p);parts.sort((a,b)=>a.n-b.n)}},
 // svg element with a viewBox, as wide as its box
 svg:(w,h,at,...kids)=>el('svg',{viewBox:`0 0 ${w} ${h}`,width:'100%',style:'display:block;height:auto',...at},...kids),
 // links: a place inside a model, a page of the booklet
 stand:(k,d)=>`#${k}@at=${+(+d).toFixed(1)}`,
 page:p=>`#booklet-${p}`,
 // where a number comes from
 SRC:{site:['●','collected on site, on my sketch'],maps:['◐','from Google Maps'],about:['◐','about, estimated'],model:['○','read from the 3D model']},
 src(s){const m=RS.SRC[s]||RS.SRC.model;return el('span',{class:'rs-src',role:'img','aria-label':m[1],title:m[1]},m[0])},
 legend:()=>el('p',{class:'rs-legend'},...[['●','collected on site'],['◐','Google Maps, or about'],['○','read from the 3D model']].map(([a,b])=>el('span',{},el('span',{class:'rs-src','aria-hidden':'true'},a),' '+b))),
 // picture that loads when it is near. src: a name in research/img/, or a longer path
 pic(src,alt,caption){const u=/^(https?:|data:|\/)/.test(src)?src:src.startsWith('research/')?HERE+src.slice(9):src.startsWith('img/')?HERE+src:src.includes('/')?src:HERE+'img/'+src;
  return el('figure',{class:'rs-pic'},el('img',{src:u,alt:alt||'',loading:'lazy',decoding:'async'}),caption?el('figcaption',{},caption):null)},
 // a row of buttons, one is pressed. returns the row; row.pick(i) presses from code
 choose(labels,onpick,start=0){const row=el('div',{class:'rs-choose',role:'group'}),bs=labels.map((t,i)=>el('button',{type:'button','aria-pressed':String(i===start),onclick:()=>row.pick(i)},t));
  row.append(...bs);row.pick=(i,quiet)=>{bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));if(!quiet)onpick(i,labels[i])};return row},
 // a box for a wide drawing: it scrolls sideways inside itself, and starts at the entrance (right end) when right=true
 wide(minWidth,right,...kids){const inn=el('div',{style:`min-width:${minWidth}px`},...kids),b=el('div',{class:'rs-wide',tabindex:'0',role:'region','aria-label':'Wide drawing, scrolls sideways'},inn);
  if(right){let done=false;const o=new ResizeObserver(()=>{if(!done&&b.clientWidth){b.scrollLeft=b.scrollWidth;if(b.scrollWidth>b.clientWidth+4)done=true}});o.observe(b);b.addEventListener('pointerdown',()=>{done=true},{once:true})}return b},
 // draws again when the box changes width, so text keeps its real size. draw(width) returns a node
 fit(draw,cls){const b=el('div',{class:cls||''});let w=0;b.redraw=()=>{if(w)b.replaceChildren(draw(w))};
  new ResizeObserver(()=>{const n=Math.floor(b.clientWidth);if(n&&n!==w){w=n;b.redraw()}}).observe(b);return b},

 // opens one view in the element: the cards (''), 'all' (every part on one page) or one part. Returns the title of the part, if one is open.
 // A view that was open before comes back as it was, with its choices. Asking for the view that is open changes nothing
 async open(element,anchor,tab='research'){
  let id=String(anchor||'').replace(/^#?((research|process)-?)?/,'');element.dataset.want=id;await load();if(element.dataset.want!==id)return null;
  const of=q=>(q.tab||'research')===tab,p=parts.find(q=>q.id===id);
  if(p&&!of(p)){location.replace('#'+(p.tab||'research')+'-'+id);return null}                           // a part that lives in the other tab
  if(!(p&&!p.bad))id='';
  const views=element.views||(element.views={}),now=element.dataset.view;
  if(now!==id){const old=views[now];if(old)old.side=[...old.querySelectorAll('.rs-wide')].map(w=>[w,w.scrollLeft]);      // sideways places are lost when a view is taken out
   const ps=parts.filter(q=>of(q)&&!q.bad&&!q.quiet),key=ps.map(q=>q.id).join();let v=views[id];
   if(!v||v.key!==key&&!p){v=views[id]=p?single(p,tab):cards(ps,tab);v.key=key}
   if(p)turn(v,p,ps,tab);element.classList.add('rs');element.dataset.view=id;element.replaceChildren(v);for(const[w,x]of v.side||[])w.scrollLeft=x;
   if(moved){moved=false;const f=p?v.querySelector('h1'):now&&v.querySelector(`.rs-cards a[href$="-${now}"]`);if(f)f.focus({preventScroll:true})}}
  return p&&!p.bad?p.title:null}
};

// the cards: one picture and one short line for each part. A picture shows something that is inside that part
const thumb=(label,draw)=>()=>el('svg',{viewBox:'0 0 160 100',role:'img','aria-label':label},...draw()),shot=(src,alt,at)=>()=>el('img',{src:HERE+'img/'+src+'.webp',alt,decoding:'async',style:at});
const tx=(x,y,t,at)=>el('text',{x,y,'font-size':11,...at},t);
const CARD={
 method:['From the visit to the drawing',shot('method_3','My sketch of Al-Rashid, with its dimensions','object-position:50% 0;filter:brightness(1.06);clip-path:inset(3% 0 0 3%)')],
 data:['Length, width and height',thumb('Four lines of the table, the heights in Hessa',()=>{const s=RD.mosques.hessa.spaces,r=s.flatMap(q=>[q,...(q.inner||[]).filter(z=>z.name==='Dome')]);
  return[...r.flatMap((q,i)=>[tx(12,19+i*23,q.name),tx(148,19+i*23,q.height+' m',{'text-anchor':'end','font-weight':700}),i<3?el('path',{d:`M12 ${26.5+i*23}H148`,stroke:'#d4d4d4','stroke-width':.7}):null])]})],
 diagrams:['How the ceiling goes up and down',thumb('The ceiling line of Hessa, one black shape',()=>{const o=RD.out.hessa,p=152/(o.b-o.a),X=d=>156-(d-o.a)*p,Y=h=>92-h*p;
  return[el('path',{d:RS.airPath('hessa',X,Y)}),el('path',{d:'M0 92H160',stroke:'#0b0b0b','stroke-width':.8})]})],
 drawings:['Cut, opened, seen from below',shot('drawings_hessa_explode','Hessa taken apart: roof, space, walls and floor','object-position:50% 50%')],
 tests:['How close they are to my numbers',shot('tests_lamps_rashid_on','The model of Al-Rashid with its lamps on')],
 sources:['What I read, and files to take',thumb('The four references: Groat and Wang, Heidegger, Pallasmaa, Sharr',()=>[['Groat, Wang',2013],['Heidegger',1971],['Pallasmaa',2005],['Sharr',2007]].flatMap(([a,y],i)=>[tx(12,24+i*20,a,{'font-weight':700,'font-size':13}),tx(148,24+i*20,y,{'text-anchor':'end','font-size':13})]))],
 light:['Three pictures of each mosque',()=>el('img',{src:HERE+'light/hessa_windows.webp',alt:'Light from three windows, in the model of Hessa',decoding:'async'})],
 progress:['How they started, and now',shot('progress_early_hessa','An early model of Hessa','transform:scale(1.16)')],
 making:['My photographs, my sketch and AI',shot('method_5','The 3D model of Al-Rashid')]};
const LEAD={research:'The six mosques compared: how high, how wide, and where the light comes in.',process:'How I made the six 3D models, from my visit to the finished model.'};

const script=n=>new Promise(ok=>{const s=document.createElement('script');s.src=HERE+n;s.onload=()=>ok(true);s.onerror=()=>{s.remove();ok(false)};document.head.append(s)});
function load(){return ready||(ready=(async()=>{if(!window.RD&&!await script('data.js'))ready=null;await Promise.all(FILES.map(f=>script(f+'.js')))})())}

function mount(sec,p,one){if(sec.dataset.on)return;sec.dataset.on='1';const b=sec.querySelector('.rs-body');
 try{const r=p.mount(b,one);if(r&&r.then)r.then(()=>step(p,b)).catch(e=>drop(sec,p,e));else step(p,b)}catch(e){drop(sec,p,e)}}
// a part that fails: its card, its line in the contents and its section go away. If it stands alone, the cards open instead
function drop(sec,p,e){console.error('Research part "'+p.id+'" did not open:',e);p.bad=true;sec.hidden=true;const v=sec.closest('.rs-view'),l=v&&v.querySelector(`.rs-toc a[href$="-${p.id}"]`);if(l)l.hidden=true;
 if(v&&v.dataset.one)setTimeout(()=>{const t='#'+(p.tab||'research');if(location.hash===t+'-'+p.id)location.replace(t)})}

// Moving inside the tab. A card is a real step in the history, so Back returns to the cards. Previous and next take the place of the part that is open, so Back still returns to the cards.
// up: the step before this one is the cards. The shell keeps it with the step (RS.carry)
let moved=false;const plain=v=>!(v.metaKey||v.ctrlKey||v.shiftKey||v.altKey);
const open1=v=>{if(plain(v)){moved=true;RS.carry={up:1}}};
const swap=v=>{if(!plain(v))return;v.preventDefault();moved=true;RS.carry={up:history.state&&history.state.up};location.replace(v.currentTarget.getAttribute('href'))};
const back=v=>{if(!plain(v))return;moved=true;if(history.state&&history.state.up){v.preventDefault();history.back()}};
const name=tab=>tab==='process'?'Making':'Compare',view=(...k)=>el('div',{class:'rs-w rs-view'},...k);
const head=tab=>[el('h1',{},tab==='process'?'Making the models':'Compare the six'),el('div',{class:'rs-bar'}),el('p',{class:'rs-intro'},LEAD[tab])];

function cards(ps,tab){return view(head(tab),el('ul',{class:'rs-cards'},...ps.map(p=>{const[line,pic]=CARD[p.id]||[p.intro||''];let d=null;try{d=pic&&pic()}catch(e){console.error('card',p.id,e)}
 return el('li',{},el('a',{href:`#${tab}-${p.id}`,onclick:open1},el('div',{class:'rs-cpic'},d),el('h2',{},p.title),el('p',{},line)))})))}

const section=(p,...top)=>el('section',{class:'rs-part',id:'research-'+p.id,'aria-labelledby':'rs-h-'+p.id},...top,el('div',{class:'rs-body'}));
function single(p,tab){const s=section(p,el('h1',{id:'rs-h-'+p.id,tabindex:'-1'},p.title),el('div',{class:'rs-bar'}),el('p',{class:'rs-intro'},p.one||p.intro)),
 v=view(el('a',{class:'rs-back',href:'#'+tab,onclick:back},el('span',{'aria-hidden':'true'},'←'),' Back to '+name(tab)),s,el('nav',{class:'rs-turn','aria-label':'Other parts'}));v.dataset.one='1';mount(s,p,true);return v}
function turn(v,p,ps,tab){const i=ps.indexOf(p),go=(q,w,c)=>q?el('a',{class:c,href:`#${tab}-${q.id}`,onclick:swap},el('small',{},w),el('b',{},q.title)):null;
 v.querySelector('.rs-turn').replaceChildren(...[go(ps[i-1],'← Previous',''),i<0?null:go(ps[i+1],'Next →','rs-nxt')].filter(Boolean))}

// one figure at a time. SHOW: part -> [button, title of the figure]. A figure that is not in the list is not on the website any more
const SHOW={
 drawings:[['One scale','Six on one ground line'],['Slices','Move through the slices'],['Looking up','Looking up'],['Taken apart','Taken apart']],
 tests:[['How close','How close is the model?'],['First sight','First sight of the mihrab'],['My view','What I see as I walk'],['Lamps','Lamps on, lamps off']],
 making:[['What goes in','What goes in, what comes out'],['Side by side','Photograph and model'],['Correct','Compare and correct'],['Measured','Measured and not measured'],['Limits','The limits'],['Do it','Do it yourself']],
 progress:[['All six','Six early models, and the models now'],['Hessa, three times','Hessa: three models'],['Eight changes','What changed in the models']]};
const PHONE=matchMedia('(max-width:820px)');
function step(p,b){const L=SHOW[p.id];
 const pickBox=(box,labels,name,where)=>{const only=i=>[...box.children].forEach((c,j)=>c.classList.toggle('rs-off',i!==j)),row=RS.choose(labels,only);row.setAttribute('aria-label',name);row.classList.add('rs-mq');only(0);where.before(el('div',{class:'rs-pick rs-small'},row))};
 if(p.id==='method'){const m=b.querySelector('.me');b.classList.add('rs-one');pickBox(m,['1 Visit','2 Feel','3 Sketch','4 Write','5 Model','6 Draw'],'Step',m);return}
 if(!L)return;const figs=[...b.querySelectorAll(':scope > .rs-fig')],mine=L.map(([t,h])=>[t,figs.find(f=>f.querySelector('h3')&&f.querySelector('h3').textContent===h)]).filter(q=>q[1]);if(mine.length<2)return;
 for(const f of figs)if(!mine.some(q=>q[1]===f))f.remove();
 const pick=i=>mine.forEach(([,f],j)=>{f.hidden=i!==j}),row=RS.choose(mine.map(q=>q[0]),pick);row.classList.add('rs-menu');row.setAttribute('aria-label','Choose one');b.classList.add('rs-one');[...b.children].find(c=>mine.some(q=>q[1]===c)).before(row);
 // these boxes are drawn again when the width changes, so the choice is kept on the figure and style.css hides the other five
 for(const[t,f]of mine)if(t==='Looking up'||t==='First sight'){f.dataset.only='1';const row=RS.choose(RS.order.map(k=>RS.short[k]),i=>{f.dataset.only=i+1});row.classList.add('rs-mq');row.setAttribute('aria-label','Mosque');f.querySelector('.rs-head').after(el('div',{class:'rs-pick rs-small'},row))}
 for(const[,f]of mine){const six=[...f.querySelectorAll('.pg-six,.pg-log,.mak-seen,.mk-pairs')][0];if(!six)continue;
  if(six.matches('.pg-six'))pickBox(six,RS.order.map(k=>RS.short[k]),'Mosque',six);
  else if(six.matches('.mak-seen'))pickBox(six,RS.order.map(k=>RS.short[k]),'Mosque',six);
  else if(six.matches('.pg-log'))pickBox(six,[...six.children].map((_,i)=>String(i+1)),'Change',six)}
 pick(0)}
})();
