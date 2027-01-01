// Sources: the references of the booklet (page 118), how to cite this website, downloads
(()=>{
const {el}=RS,I=t=>el('i',{},t);
const URL_='https://a1lhassan.github.io/fromentrancetomihrab/';
RS.add({id:'sources',quiet:true,n:8,title:'Sources',intro:'What I read, how to cite this website, and the files you can take with you.',mount(b){
 const cite=`Alhassan, Abdulmuhsin. “From Entrance to Mihrab: Drawing the Journey Through Mosques in Kuwait.” ARCH 485 Architectural Research, College of Architecture, Kuwait University, Fall 2026/2027. ${URL_}`;
 const done=el('span',{'aria-live':'polite',class:'rs-ok'});
 const copy=el('button',{type:'button',class:'rs-btn',onclick:async()=>{try{await navigator.clipboard.writeText(cite);done.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(c);const s=getSelection();s.removeAllRanges();s.addRange(r);done.textContent='Selected. Now copy it.'}}},'Copy');
 const c=el('p',{class:'rs-ref'},cite.replace(URL_,''),el('a',{href:URL_},URL_));
 b.append(el('div',{class:'rs-srcs'},
  el('section',{},el('h3',{},'References'),
   el('p',{class:'rs-ref'},'Groat, Linda N., and David Wang. ',I('Architectural Research Methods'),'. 2nd ed. Hoboken, NJ: Wiley, 2013.'),
   el('p',{class:'rs-ref'},'Heidegger, Martin. “Building Dwelling Thinking.” In ',I('Poetry, Language, Thought'),', translated by Albert Hofstadter, 143-61. New York: Harper & Row, 1971.'),
   el('p',{class:'rs-ref'},'Pallasmaa, Juhani. ',I('The Eyes of the Skin: Architecture and the Senses'),'. Chichester: Wiley-Academy, 2005.'),
   el('p',{class:'rs-ref'},'Sharr, Adam. ',I('Heidegger for Architects'),'. Thinkers for Architects. Abingdon: Routledge, 2007.')),
  el('section',{},el('h3',{},'How to cite this website'),c,el('div',{class:'rs-row0'},copy,done)),
  el('section',{},el('h3',{},'Downloads'),el('div',{class:'rs-dl'},
   el('a',{class:'rs-btn',href:RS.here+'../booklet/From_Entrance_to_Mihrab.pdf',download:'From_Entrance_to_Mihrab.pdf'},'The booklet, PDF'),
   el('button',{type:'button',class:'rs-btn',onclick:()=>RS.saveCsv&&RS.saveCsv()},'The data, CSV')))))}});
})();
