// The Research tab. The site shell calls RS.open(element, anchor). Each part file calls RS.add({id,n,title,intro,mount(el)}).
(()=>{
const HERE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');      // .../research/
const FILES=['part_progress','part_method','part_making','part_data','part_diagrams','part_drawings','part_tests','part_sources'];
const NS='http://www.w3.org/2000/svg',SVGT=new Set('svg g path rect line circle ellipse polygon polyline text tspan defs pattern clipPath use title desc image mask'.split(' '));
const parts=[];let ready=null,host=null,wanted=null;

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
 add(p){if(!parts.some(q=>q.id===p.id)){parts.push(p);parts.sort((a,b)=>a.n-b.n)}},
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

 open(element,anchor,tab='research'){
  const a=String(anchor||'').replace(/^#?((research|process)-)?/,'').replace(/^(research|process)$/,'');wanted=a;
  return load().then(()=>{if(host!==element||!element.querySelector('.rs-part'))build(element,tab);if(wanted)jump(wanted)})}
};

const script=n=>new Promise(ok=>{const s=document.createElement('script');s.src=HERE+n;s.onload=()=>ok(true);s.onerror=()=>{s.remove();ok(false)};document.head.append(s)});
function load(){return ready||(ready=(async()=>{if(!window.RD&&!await script('data.js'))ready=null;await Promise.all(FILES.map(f=>script(f+'.js')))})())}

function mount(sec){if(sec.dataset.on)return;sec.dataset.on='1';const p=parts.find(q=>'research-'+q.id===sec.id),b=sec.querySelector('.rs-body');
 try{const r=p.mount(b);if(r&&r.catch)r.catch(e=>drop(sec,p,e))}catch(e){drop(sec,p,e)}}
function drop(sec,p,e){console.error('Research part "'+p.id+'" did not open:',e);sec.hidden=true;const l=host.querySelector(`.rs-toc a[href$="-${p.id}"]`);if(l)l.hidden=true}

function jump(id){const t=host&&document.getElementById('research-'+id);if(!t){scrollTo(0,0);return}
 for(const s of host.querySelectorAll('.rs-part')){mount(s);if(s===t)break}                          // what stands above is opened first, so the target does not move
 const go=()=>t.scrollIntoView({block:'start'});go();let free=false;const stop=()=>{free=true};
 for(const e of['wheel','touchstart','keydown','pointerdown'])addEventListener(e,stop,{once:true,passive:true});
 for(const ms of[80,300,900])setTimeout(()=>{if(!free&&t.offsetParent)go()},ms)}

function build(e,tab){host=e;e.classList.add('rs');const TAB=tab||'research',parts=RS.parts.filter(p=>(p.tab||'research')===TAB);
 e.replaceChildren(el('div',{class:'rs-w'},el('h1',{},TAB==='process'?'Process':'Research'),el('div',{class:'rs-bar'}),
  el('nav',{class:'rs-toc','aria-label':'Parts of this page'},...parts.map((p,i)=>el('a',{href:'#'+TAB+'-'+p.id,onclick:v=>{if(v.metaKey||v.ctrlKey||v.shiftKey)return;v.preventDefault();history.replaceState(history.state,'','#'+TAB+'-'+p.id);jump(p.id)}},el('span',{},String(i+1)),p.title))),
  ...parts.map(p=>el('section',{class:'rs-part',id:'research-'+p.id,'aria-labelledby':'rs-h-'+p.id},el('h2',{id:'rs-h-'+p.id},p.title),p.intro?el('p',{class:'rs-intro'},p.intro):null,el('div',{class:'rs-body'})))));
 const io=new IntersectionObserver(l=>{for(const q of l)if(q.isIntersecting){io.unobserve(q.target);mount(q.target)}},{rootMargin:'900px 0px'});
 for(const s of e.querySelectorAll('.rs-part'))io.observe(s)}
})();
