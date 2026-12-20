'use strict';
// Each chart owns its filters. All estimates use the same validated monthly counts.
const explorerSpecs={emotionTrend:{type:'emotion',trend:true},emotionBars:{type:'emotion'},emotionRadar:{type:'emotion',radar:true},topicBars:{type:'topic'},topicRadar:{type:'topic',radar:true},topicAtlas:{type:'topic',atlas:true}};
const explorerStates={};
const savedExplorer=amExplorerParams();
const explorerText=(en,fr)=>AM_LANG==='fr'?fr:en;
const explorerGroupOptions=level=>level==='source'?all.filter(g=>g in names):D.countries;
const safeList=(v,allowed,defaults)=>Array.isArray(v)?allowed.filter(x=>v.includes(x)):defaults;
const optionsHTML=(list)=>list.map(([v,l])=>`<option value="${esc(v)}">${esc(tr(l))}</option>`).join('');
function explorerInit(id,spec){
 const dimensions=spec.type==='emotion'?E:T,defaultDims=dimensions.map((_,i)=>i),mainDims=defaultDims.filter(i=>spec.type!=='topic'||!['Other','Mix'].includes(dimensions[i])),previous=savedExplorer[id]||{};
 const level=previous.level==='source'&&!spec.atlas?'source':'country',groups=explorerGroupOptions(level);
 const state={level,gs:safeList(previous.gs,groups,[...groups]),start:months.includes(previous.start)?previous.start:WEB_COMMON[0],end:months.includes(previous.end)?previous.end:WEB_COMMON[1],dims:safeList(previous.dims,defaultDims,spec.trend?[0]:mainDims),year:previous.year!==false,t:Number.isInteger(previous.t)&&previous.t>=-1&&previous.t<T.length?previous.t:spec.single?0:-1,atlasGroup:D.countries.includes(previous.atlasGroup)?previous.atlasGroup:'all'};
 if(spec.single){state.gs=state.gs.length?[state.gs[0]]:[groups[0]];if(state.t<0)state.t=0;}
 explorerStates[id]=state;
 const host=$(id+'-filters');
 const choose=(key,title,values,selected)=>`<label>${esc(tr(title))}<select data-field="${key}">${optionsHTML(values)}</select></label>`;
 host.innerHTML=`<div class="local-filter-row">${spec.atlas?choose('atlasGroup','Country',[['all','All countries combined'],...D.countries.map(g=>[g,g])]):choose('level','Group level',[['country','Countries'],['source','Institutions']])}<label>${esc(tr('From'))}<input data-field="start" type="month" min="${months[0]}" max="${months.at(-1)}"></label><label>${esc(tr('To'))}<input data-field="end" type="month" min="${months[0]}" max="${months.at(-1)}"></label>${spec.trend?choose('year','Time resolution',[['true','Yearly'],['false','Monthly']]):''}${spec.trend||spec.single?choose('t','Policy topic',(spec.single?topics.slice(1):topics)):''}<div class="date-actions"><button type="button" data-action="common">${esc(tr('Shared period'))}</button><button type="button" data-action="full">${esc(tr('Full period'))}</button></div></div><div class="local-filter-options">${spec.atlas?'':`<fieldset class="local-group"><legend>${esc(tr('Compare'))}</legend><div data-groups></div></fieldset>`}${spec.type==='topic'?`<fieldset class="special-categories"><legend>${esc(tr('Displayed categories'))}</legend><div class="checks" data-special></div></fieldset>`:''}${spec.single?'':`<details class="local-dimensions" ${dimensions.length<=8?'open':''}><summary>${esc(tr(spec.type==='emotion'?'Emotions':'Themes'))} <span data-dim-count></span></summary><div class="selection-actions"><button type="button" data-action="all">${esc(tr('Select all'))}</button><button type="button" data-action="none">${esc(tr('Clear selection'))}</button></div><div class="checks" data-dims></div></details>`}</div>`;
 const groupHost=host.querySelector('[data-groups]'),dimHost=host.querySelector('[data-dims]'),specialHost=host.querySelector('[data-special]');
 function sync(){
  for(const el of host.querySelectorAll('[data-field]'))el.value=String(state[el.dataset.field]);
  if(groupHost){const opts=explorerGroupOptions(state.level);groupHost.className='checks';groupHost.innerHTML=opts.map(g=>`<label><input type="${spec.single?'radio':'checkbox'}" name="${id}-groups" value="${esc(g)}" ${state.gs.includes(g)?'checked':''}><span class="theme-swatch-text" style="color:${explorerColor(g)};--country-dark:${amDarkColor(explorerColor(g))}">●</span>${esc(tr(label(g)))}</label>`).join('');}
  if(dimHost){dimHost.innerHTML=mainDims.map(i=>{const d=dimensions[i];return `<label><input type="checkbox" value="${i}" ${state.dims.includes(i)?'checked':''}>${esc(tr(d))}</label>`}).join('');host.querySelector('[data-dim-count]').textContent=`(${state.dims.filter(i=>mainDims.includes(i)).length}/${mainDims.length})`;}
  if(specialHost)specialHost.innerHTML=defaultDims.filter(i=>!mainDims.includes(i)).map(i=>`<label><input type="checkbox" value="${i}" ${state.dims.includes(i)?'checked':''}>${esc(tr('Include '+dimensions[i]))}</label>`).join('');
 }
 host.addEventListener('change',ev=>{const el=ev.target,key=el.dataset.field;if(key){if(key==='level'){state.level=el.value;state.gs=explorerGroupOptions(state.level).slice(0,spec.single?1:undefined);if(!spec.single)state.gs=[...explorerGroupOptions(state.level)];}else state[key]=key==='t'?+el.value:key==='year'?el.value==='true':el.value;}else if(el.closest('[data-groups]'))state.gs=[...groupHost.querySelectorAll('input:checked')].map(e=>e.value);else if(el.closest('[data-dims],[data-special]'))state.dims=[...host.querySelectorAll('[data-dims] input:checked,[data-special] input:checked')].map(e=>+e.value).sort((a,b)=>a-b);sync();explorerDraw(id);});
 host.addEventListener('click',ev=>{const action=ev.target.closest('[data-action]')?.dataset.action;if(!action)return;if(action==='common'||action==='full'){[state.start,state.end]=action==='common'?WEB_COMMON:[months[0],months.at(-1)];}else state.dims=[...(action==='all'?mainDims:[]),...state.dims.filter(i=>!mainDims.includes(i))].sort((a,b)=>a-b);sync();explorerDraw(id);});
 state.sync=sync;sync();explorerDraw(id);
}
function explorerColor(g){return AM_COUNTRY_COLORS[g]||({assemblee:'#176c68',senat:'#667a43',italia:'#9b6038',us_congress:'#526ca0',uk_commons:'#945674'}[g])||fixedColor(g);}
function explorerRate(p,g,i,spec,t){return spec.type==='emotion'?avg(periodGet(p,g,t),i):periodShare(p,g,i);}
function explorerDraw(id){
 const s=explorerStates[id],spec=explorerSpecs[id],gs=spec.atlas?(s.atlasGroup==='all'?D.countries:[s.atlasGroup]):s.gs,dims=spec.single?E.map((_,i)=>i):s.dims,dimension=spec.type==='emotion'?E:T;
 const note=$(id+'-note'), alert=$(id+'-alert'), valid=gs.length&&dims.length&&/^\d{4}-\d{2}$/.test(s.start)&&/^\d{4}-\d{2}$/.test(s.end)&&s.start<=s.end;
 if(!valid){document.getElementById(id+'-key')?.remove();clearFixedLegend(id);if(id==='topicBars')$(id).style.minWidth='0';note.textContent='';alert.hidden=false;alert.textContent=tr('Select at least one group, one dimension and a valid date range.');if(spec.atlas){$(id).innerHTML='<div class="empty">'+esc(tr('No eligible observations for this selection.'))+'</div>';}else plot(id,[]);return;}
 alert.hidden=true;alert.textContent='';
 const f={gs,start:s.start,end:s.end,level:s.level,year:spec.atlas||s.year,t:s.t}, {p,time}=aggregation(f), t=spec.single||spec.trend?s.t:-1;
 note.textContent=explorerText('Speeches in the selection: ','Discours dans la sélection : ')+gs.map(g=>tr(label(g))+': '+num(periodGet(p,g,t)?.n||0)).join(' · ')+' · '+explorerText(`Minimum ${min} speeches per estimate.`,`Minimum de ${min} discours par estimation.`);
 if(spec.atlas){clearFixedLegend(id);drawAtlas(id,s,gs,time,dims);return;}
 if(spec.trend){clearFixedLegend(id);const bs=bins(s.start,s.end,s.year),traces=gs.flatMap(g=>dims.map((e,j)=>({type:'scatter',mode:bs.length===1?'markers':'lines',name:label(g)+(dims.length>1?' · '+tr(E[e]):''),x:bs,y:bs.map(b=>avg(time.get(b+'|'+g+'|'+t),e)),customdata:bs.map(b=>time.get(b+'|'+g+'|'+t)?.n||0),line:{color:explorerColor(g),dash:['solid','dash','dot','dashdot','longdash','longdashdot','solid','dash'][j%8],width:2.5},marker:{symbol:['circle','square','diamond','cross','triangle-up','triangle-down','star','x'][j%8],size:6},connectgaps:false,hovertemplate:'%{x}<br>%{y:.2f}%<br>n=%{customdata}<extra>%{fullData.name}</extra>'})));plot(id,traces,{height:Math.min(850,430+Math.ceil(traces.length/4)*24),margin:{l:65,r:24,t:18,b:100},legend:{orientation:'h',y:-.16},yaxis:{title:'Detection frequency (%)',rangemode:'tozero'},xaxis:{type:s.year?'category':'date',automargin:true}});return;}
 const rows=gs.map(g=>({name:label(g),color:explorerColor(g),v:dims.map(i=>explorerRate(p,g,i,spec,t))}));
 if(spec.radar||spec.single){drawExplorerRadar(id,dims.map(i=>dimension[i]),rows);return;}
 const horizontal=spec.type==='emotion',axes=dims.map(i=>dimension[i]),nGroups=gs.length;
 if(id==='topicBars')$(id).style.minWidth=Math.max(0,100+dims.length*(20+12*nGroups))+'px';
 const fixedLegend=id==='topicBars';
 const traces=rows.map(r=>({type:'bar',name:r.name,orientation:horizontal?'h':'v',x:horizontal?r.v:axes,y:horizontal?axes:r.v,marker:{color:r.color},hovertemplate:horizontal?'%{y}: %{x:.2f}%<extra>%{fullData.name}</extra>':'%{x}: %{y:.2f}%<extra>%{fullData.name}</extra>'}));
 plot(id,traces,{showlegend:!fixedLegend,barmode:'group',bargap:.22,bargroupgap:.08,height:horizontal?Math.max(280,110+dims.length*(21+25*nGroups)):Math.max(420,365+Math.ceil(dims.length/8)*42),margin:horizontal?{l:148,r:22,t:15,b:64}:{l:62,r:20,t:15,b:Math.min(170,86+dims.length*4)},legend:{orientation:'h',y:horizontal?-.06:-.14},xaxis:horizontal?{title:'Detection frequency (%)',rangemode:'tozero',automargin:true}:{type:'category',categoryorder:'array',categoryarray:axes,tickangle:dims.length>7?-45:0,automargin:true},yaxis:horizontal?{type:'category',categoryorder:'array',categoryarray:axes,autorange:'reversed',automargin:true,ticklabelstandoff:14}:{title:'Topic shares (%)',rangemode:'tozero',automargin:true}});
 fixedLegend?renderFixedLegend(id,rows):clearFixedLegend(id);
}
function drawExplorerRadar(id,axes,rows){
 const max=niceRadarMax(rows.flatMap(r=>r.v),100),close=axes.length>=3,topic=id==='topicRadar';
 const tick=topic?axes.map((_,i)=>String(i+1)):axes.map(shortTopic);document.getElementById(id+'-key')?.remove();
 const wrap=v=>close?[...v,v[0]]:v;
 const traces=rows.map(r=>({type:'scatterpolar',mode:axes.length===1?'markers':'lines+markers',name:r.name,r:wrap(r.v),theta:wrap(tick),customdata:wrap(axes),line:{color:r.color,width:2.5},marker:{color:r.color,size:6},fill:close&&r.v.every(Number.isFinite)?'toself':'none',fillcolor:r.color+'0D',connectgaps:false,hovertemplate:'%{customdata}: %{r:.2f}%<extra>%{fullData.name}</extra>'}));
 const extra=topic?numberedRadarLayout(axes,max):{height:460,dragmode:'zoom',margin:{l:80,r:80,t:35,b:85},polar:{bgcolor:'#fffefa',radialaxis:{range:[0,max],ticksuffix:'%',tickformat:'~g',gridcolor:'#d9e0d9'},angularaxis:{type:'category',categoryorder:'array',categoryarray:tick,rotation:90,direction:'clockwise',tickfont:{size:12}}},legend:{orientation:'h',x:.5,xanchor:'center',y:-.12}};
 if(topic)extra.showlegend=false;
 plot(id,traces,extra);
 topic?renderFixedLegend(id,rows):clearFixedLegend(id);
 if(axes.length<3)$(id+'-note').textContent+=' · '+tr('One or two axes: markers only or a line; no filled polygon.');
}
function drawAtlas(id,s,gs,time,dims){
 const years=bins(s.start,s.end,true),rows=dims.map(i=>T[i]);
 // Pooled selection: add speech counts, never average country percentages.
 const count=(year,t)=>gs.reduce((n,g)=>n+(time.get(year+'|'+g+'|'+t)?.n||0),0);
 const value=(i,j)=>{const n=count(years[j],-1);return n>=min?100*count(years[j],dims[i])/n:null;};
 const vals=rows.map((_,i)=>years.map((_,j)=>value(i,j)));
 $(id).innerHTML='<div class="table-wrap"><table class="matrix"><thead><tr><th>'+esc(tr('Policy theme'))+'</th>'+years.map(y=>`<th>${y}</th>`).join('')+'</tr></thead><tbody>'+rows.map((r,i)=>{const max=Math.max(0,...vals[i].filter(Number.isFinite));return `<tr><th scope="row">${esc(tr(r))}</th>`+vals[i].map((v,j)=>{const q=v===null||!max?0:v/max,bg=v===null?'#eee':`rgb(${[234,243,239].map((x,k)=>Math.round(x+([0,89,82][k]-x)*q)).join(',')})`;return `<td><span class="atlas-value" style="${amCellStyle(bg,q>.59?'white':'#172e34',v===null?'#303c42':amDarkRamp(q,[0,104,96]),v===null?'#aab9bd':'#eef4f3')}" title="${esc(num(count(years[j],dims[i]))+' / '+num(count(years[j],-1)))}">${v===null?'—':fmt(v,1)+' %'}</span></td>`}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
 $(id+'-note').textContent+=' · '+(s.atlasGroup==='all'?explorerText('Combined view: pooled speech counts; ','Vue combinée : effectifs cumulés ; '):'')+explorerText('Colours compare years within a row.','Couleurs comparables entre années sur une même ligne.');
}
window.explorerState=()=>Object.fromEntries(Object.entries(explorerStates).map(([id,{sync,...s}])=>[id,s]));
window.openEmotionTrend=(g,t,e)=>{const s=explorerStates.emotionTrend;Object.assign(s,{level:'country',gs:g==='Global'?[...D.countries]:[g],start:WEB_COMMON[0],end:WEB_COMMON[1],t,dims:[e]});s.sync();explorerDraw('emotionTrend');location.hash='emotionTrend-panel';};
for(const [id,spec] of Object.entries(explorerSpecs))explorerInit(id,spec);
