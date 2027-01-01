// Part 1, Progress: earlier models beside the models now. Pictures only of the models, the sections and the films.
RS.add({id:'progress',tab:'process',n:3,title:'Before and after',intro:'The models did not start the way they look now. These are earlier models beside the final ones.',mount(el){
const h=RS.el,fig=(t,p,...k)=>h('article',{class:'rs-fig'},h('div',{class:'rs-head'},h('h3',{},t),p?h('p',{},p):null),...k);
const row=(n,L)=>h('div',{class:'pg-row pg-'+n},L.map(([i,c])=>RS.pic(i+'.webp',c,c)));
const X=[
['Al-Manaei: three columns, not two','The model had two columns in the prayer hall. My photographs show three in one row.','making_colm'],
['Hessa: no columns','The model had two columns at the back of the main hall. No photograph shows them. There are none.','making_colh'],
['Al-Rashid: one column, not two','My photographs show one column in the front prayer hall. The second one was a guess.','making_colr'],
['Al-Manaei: the door in the courtyard','The model missed a door on the right side of the courtyard. The whole side was built again from my photograph.','making_court'],
['Hessa: the building behind','A small building stood behind the mosque in the model, because one appears in a photograph. It is not part of the mosque.','making_behind'],
['The people','The first figures looked wrong to me. Now they are white and faceted, without faces.','making_people'],
['Closed spaces are black','The spaces above the ceilings looked like strange rooms in the section. Now they are solid black. This is Fatima.','making_closed'],
['Chandeliers are not cut','A chandelier hangs in the room. It is not part of the building, so it should not be black in the section. This is Al-Rashid.','making_lamp']];
el.append(h('style',{},`.pg-row{display:grid;gap:20px;align-items:end}.pg-3{grid-template-columns:repeat(3,minmax(0,1fr))}.pg-2{grid-template-columns:repeat(2,minmax(0,1fr))}.pg-row img{display:block;width:100%;height:auto;border:1px solid var(--g3)}.pg-row figcaption{font-weight:500;color:var(--k)}
.pg-log{display:grid;grid-template-columns:1fr 1fr;gap:48px 40px}.pg-log h4{font-size:20px;margin-bottom:8px}.pg-log .p{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;align-items:end}.pg-log img{border:1px solid var(--g3)}
.pg-six{display:grid;grid-template-columns:1fr 1fr;gap:44px 40px}.pg-six h4{font-size:20px;margin-bottom:10px}.pg-six .pg-row{gap:8px}
@media(max-width:1000px){.pg-log,.pg-six{grid-template-columns:1fr}}@media(max-width:600px){.pg-3,.pg-2{grid-template-columns:1fr;gap:26px}.pg-six .pg-2{grid-template-columns:1fr 1fr;gap:6px}}`),
fig('Six early models, and the models now','The first models were simple boxes with the right lengths and heights. On the left is an early model, on the right the model now, from the same kind of place.',h('div',{class:'pg-six'},RS.order.map(k=>h('div',{},h('h4',{},RS.names[k]),h('div',{class:'pg-row pg-2'},RS.pic('progress_early_'+k+'.webp','An early model of '+RS.names[k],'Early model'),RS.pic('progress_now_'+k+'.webp','The model of '+RS.names[k]+' now','Model now')))))),
fig('Hessa: three models','Hessa was the first mosque I modelled. This is the same building, three times.',row(3,[['progress_hessa_1','The first model'],['progress_hessa_2','The second model'],['progress_hessa_3','The model now']])),
fig('Hessa: three sections','Each of the three models, cut along the walk.',row(3,[['progress_hsec_1','The first model'],['progress_hsec_x','The second model. The dome has two layers.'],['making_dome_b','The model now. One dome, 17.7 m high.']])),
fig('Al-Manaei: two models',null,row(2,[['progress_manaei_1','An early model'],['progress_manaei_2','The model now']])),
fig('Fatima: the ceiling','The ceiling of the main prayer hall was too low in the earlier model.',row(2,[['progress_fatima_1','An earlier section. The ceiling stops at about 15.6 m.'],['progress_fatima_2','The section now. The ceiling reaches 17 m at its highest point.']])),
fig('What changed in the models','Before is on the left, after is on the right.',h('div',{class:'pg-log'},X.map(([t,p,i])=>h('div',{},h('h4',{},t),h('p',{},p),h('div',{class:'p'},RS.pic(i+'_a.webp',t+', before','Before'),RS.pic(i+'_b.webp',t+', after','After'))))),h('p',{class:'rs-note'},'In the plans, a ring shows a column or the door. A dashed ring shows a column that was taken away.')),
fig('The films','The same walk in Hessa, in a first film and in the film now.',row(2,[['progress_film_1','A first film'],['progress_film_2','The film now. A small section shows where I am.']])))}});
