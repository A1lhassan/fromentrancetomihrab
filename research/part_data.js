// The data: every space of the six mosques, where each number comes from, and a CSV made in the browser
(()=>{
const {el,src,stand,page,order,names,short}=RS;
const f=v=>v==null?'':String(+(+v).toFixed(2)),r1=v=>v==null?'':(+v).toFixed(1);
function rows(){const o=[];for(const k of order){const m=RD.mosques[k],l=RD.line[k];m.spaces.forEach((s,i)=>{
  const g=l.seg.find(q=>q.t==='room'&&q.i===i),say=RD.say[k][i];
  o.push({k,n:o.length,walk:m.walk,name:s.name,part:'',length:s.length,ls:s.length_src,width:s.width,ws:s.width_src,height:s.height,hs:s.height?s.height_src:'',ratio:s.ratio,step:s.step,door:s.door,words:say?say[0]:'',page:say?say[1]:null,at:+((g.a+g.b)/2).toFixed(1),sky:s.sky,note:s.note||''});
  for(const z of s.inner||[]){const p=l.inner.find(q=>q.name===z.name);o.push({k,n:o.length,walk:m.walk,name:z.name,part:'in the '+s.name[0].toLowerCase()+s.name.slice(1),width:z.width,ws:z.width?z.width_src:'',height:z.height,hs:z.src,words:'',page:null,at:p?+((p.a+p.b)/2).toFixed(1):null,note:z.beside?'beside the walk':''})}})}return o}
function count(R){const c={site:0,maps:0,about:0,model:0,door:0};for(const r of R){for(const[v,s]of[[r.length,r.ls],[r.width,r.ws],[r.height,r.hs]])if(v!=null&&s)c[s]++;if(r.door!=null)c.door++}return c}
const SN={site:'collected on site',maps:'Google Maps',about:'about, estimated',model:'read from the 3D model'};
RS.csv=()=>{const q=v=>{v=v==null?'':String(v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v},H=['walk','mosque','space','part of','length m','length source','width m','width source','height m','height source','width to height','height compared with the room before','door height into it m','door source','my words','booklet page','metres from the entrance in the model','note'];
 const t='\ufeff'+[H,...rows().map(r=>[r.walk,names[r.k],r.name,r.part.replace(/^in the /,''),r.length,SN[r.ls],r.width,SN[r.ws],r.height,SN[r.hs],r.ratio,r.step,r.door,r.door!=null?SN.model:'',r.words,r.page,r.at,(r.sky?'open to the sky':r.note)])].map(l=>l.map(q).join(',')).join('\r\n')+'\r\n';
 return t};
RS.saveCsv=()=>{const a=el('a',{href:URL.createObjectURL(new Blob([RS.csv()],{type:'text/csv;charset=utf-8'})),download:'from_entrance_to_mihrab_data.csv'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
RS.countSources=()=>count(rows());
RS.add({id:'data',n:1,title:'The dimensions of every room',intro:'Every space of the six walks, with its numbers, my words, and a mark that says where each number comes from.',mount(b){
 const R=rows(),c=count(R),all=c.site+c.maps+c.about+c.model;
 const cnt=(n,t,s)=>el('div',{},el('p',{class:'rs-num'},String(n)),el('p',{},src(s),' '+t));
 b.append(el('div',{class:'rs-count'},cnt(c.site,'collected on site, on my sketches','site'),cnt(c.maps+c.about,`${c.maps} widths from Google Maps, ${c.about} height estimated from my photographs`,'maps'),cnt(c.model,'read from the 3D models','model')),
  el('p',{class:'rs-note'},`These are the ${all} lengths, widths and heights of the table. The ${c.door} door heights are counted apart: all of them are read from the 3D models `,src('model'),'.'));
 const NUM=(v,s)=>v==null?el('span',{class:'rs-no'},'–'):el('span',{class:'rs-v'},f(v),' ',src(s));
 const C=[['Space',r=>r.n,r=>[el('b',{},r.name),el('span',{class:'rs-sub'},short[r.k]+(r.part?', '+r.part:''))]],
  ['Length m',r=>r.length,r=>NUM(r.length,r.ls)],['Width m',r=>r.width,r=>NUM(r.width,r.ws)],['Height m',r=>r.sky?1e3:r.height,r=>r.sky?'open sky':NUM(r.height,r.hs)],
  ['Width to height',r=>r.ratio,r=>r1(r.ratio)||'–'],['From the room before',r=>r.step,r=>r.step?'×'+r1(r.step):'–'],['Door m',r=>r.door,r=>NUM(r.door,'model')],
  ['My words',r=>r.words.toLowerCase()||null,r=>r.words||'–','w'],['Page',r=>r.page,r=>r.page?el('a',{href:page(r.page),'aria-label':'Booklet page '+r.page},String(r.page)):'–'],['Model',null,r=>r.at!=null?el('a',{href:stand(r.k,r.at),'aria-label':`Stand in ${r.name}, ${short[r.k]}`},'Stand here'):'–']];
 let by=0,up=true,who='';const body=el('tbody'),ths=C.map((q,i)=>el('th',{scope:'col'},q[1]?el('button',{type:'button',onclick:()=>{up=by===i?!up:true;by=i;fill()}},q[0],el('span',{'aria-hidden':'true'})):q[0]));
 function fill(){const g=C[by][1],s=R.filter(r=>!who||r.k===who).sort((a,z)=>{const x=g(a),y=g(z);if(x==null||y==null)return(x==null)-(y==null)||a.n-z.n;return(x<y?-1:x>y?1:0)*(up?1:-1)||a.n-z.n});
  ths.forEach((t,i)=>{if(!C[i][1])return;t.setAttribute('aria-sort',i===by?(up?'ascending':'descending'):'none');t.querySelector('span').textContent=i===by?(up?' ↑':' ↓'):''});
  body.replaceChildren(...s.map((r,j)=>el('tr',{class:(by===0&&up&&j&&s[j-1].k!==r.k?'rs-new ':'')+(r.part?'rs-in':'')},...C.map((q,i)=>el(i?'td':'th',{scope:i?null:'row',class:q[3]==='w'?'rs-w1':null},...[].concat(q[2](r)))))))}
 const small=matchMedia('(max-width:820px)').matches,pk=RS.choose(['All six',...order.map(k=>short[k])],i=>{who=i?order[i-1]:'';fill()},small?1:0);pk.setAttribute('aria-label','Mosque');pk.style.marginBottom='18px';if(small)who=order[0];
 fill();
 const num=[...b.children];b.append(pk,el('div',{class:'rs-row'},RS.legend(),el('button',{type:'button',class:'rs-btn',onclick:RS.saveCsv},'Download CSV')),
  el('p',{class:'rs-note rs-small rs-hint'},'Swipe the table sideways to see my words and the page.'),el('div',{class:'rs-wide rs-tab',tabindex:'0',role:'region','aria-label':'Table of all spaces, scrolls sideways'},el('table',{},el('thead',{},el('tr',{},...ths)),body)),
  el('p',{class:'rs-note'},'Press a column name to sort. Lengths are my numbers from the sketches and can include a wall. In Al-Waqayan 13.6 m is the height under the skylight, around it the model reads 4.5 m. In Al-Rashid the front prayer hall opens from 11.2 to 25.9 m. In Fatima 17 m is the highest point of the ceiling, and the book corridor opens from 2 to 5.6 m.'),...num)}});
})();
