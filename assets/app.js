'use strict';
const D=window.AGORA_DATA,$=id=>document.getElementById(id),num=n=>Number(n).toLocaleString(AM_LANG==='fr'?'fr-FR':'en-US'),esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),fmt=(n,d=3)=>n==null?'—':Number(n).toFixed(d).replace('.',AM_LANG==='fr'?',':'.'),colors=['#176c68','#9b6038','#526ca0','#945674','#667a43'],names={assemblee:'National Assembly',senat:'Senate',italia:'Italy · Parliament',us_congress:'US Congress',uk_commons:'House of Commons'},label=g=>names[g]||g, country=g=>({assemblee:'France',senat:'France',italia:'Italy',us_congress:'United States',uk_commons:'United Kingdom'}[g]||g);
if(!D){$('status').textContent=tr('The data could not be loaded.');throw Error('Missing AGORA data')}
// Shared monthly comparison period. D.common records the scientific reference period.
const WEB_COMMON=Object.freeze(['2007-07','2019-12']);
const E=D.emotions,T=D.topics,all=D.groups, real=D.status==='real', min=D.minN, empty=()=>({n:0,s:Array(8).fill(0),none:0}), add=(a,r)=>{a.n+=r[3];r.slice(4,12).forEach((v,i)=>a.s[i]+=v);a.none+=r[12]||0;return a},avg=(a,e)=>FREQUENCY_READY&&a&&a.n>=min?100*a.s[e]/a.n:null;
$('status').textContent=real?(FREQUENCY_READY?'':tr('Emotion frequency data are unavailable.')):tr('DEMONSTRATION ONLY — synthetic examples for interface demonstration. Views may use different simulated samples. Not research findings.');$('status').classList.toggle('real',real);$('status').hidden=real&&FREQUENCY_READY;

$('kpis').innerHTML=[[num(D.valid),real?'Speeches':'Synthetic speeches'],[D.countries.length,'Countries'],[E.length,'Emotional signals'],[T.filter(t=>t!=='Mix').length,'Policy domains']].map(([v,l])=>`<div class="kpi"><strong>${v}</strong><span>${l}</span></div>`).join('');
const opts=(id,values)=>{const fragment=document.createDocumentFragment();for(const [value,label] of values){const option=document.createElement('option');option.value=String(value);option.textContent=tr(label);fragment.append(option);}$(id).replaceChildren(fragment);};const topics=[[-1,'All topics'],...T.map((t,i)=>[i,t==='Mix'?'Mix (uncertain)':t])];opts('eventTopic',topics);opts('eventEmotion',E.map((e,i)=>[i,e]));$('eventTopic').value='10';opts('event',D.events.map((e,i)=>[i,e[0]+' · '+e[1]]));opts('phase',D.phases.slice(1).map((p,i)=>[i+1,p+' · '+['days 0–30','days 31–90','days 91–180'][i]]));const months=D.month.map(r=>r[0]).sort();
const conf={responsive:true,displayModeBar:false,scrollZoom:false,displaylogo:false};function plot(id,traces,extra={}){const el=$(id);if(!traces.length||!traces.some(t=>(t.r|| (t.orientation==='h'?t.x:t.y))?.some(v=>typeof v==='number'&&Number.isFinite(v)))){Plotly.purge(el);const message=document.createElement('div');message.className='empty';message.textContent=tr('No eligible observations for this selection.');el.replaceChildren(message);return}if(el.querySelector('.empty'))el.replaceChildren();Plotly.react(el,traces,{height:365,margin:{l:82,r:26,t:20,b:108},font:{family:'system-ui, sans-serif',size:11,color:'#334b50'},paper_bgcolor:'#fffefa',plot_bgcolor:'#fffefa',legend:{orientation:'h',x:0,y:-.28,font:{size:10}},hovermode:'closest',xaxis:{automargin:true,gridcolor:'#e1e6e0'},yaxis:{automargin:true,gridcolor:'#e1e6e0'},...extra},conf)}
function match(r,f){return f.level==='source'?r[1]:country(r[1])}function aggregation(f){let p=new Map(),time=new Map();for(const r of D.month){const g=match(r,f);if(r[0]<f.start||r[0]>f.end||!f.gs.includes(g))continue;const k=g+'|'+r[2],b=f.year?r[0].slice(0,4):r[0];if(!p.has(k))p.set(k,empty());add(p.get(k),r);for(const t of [-1,r[2]]){const key=b+'|'+g+'|'+t;if(!time.has(key))time.set(key,empty());add(time.get(key),r)}const key=g+'|-1';if(!p.has(key))p.set(key,empty());add(p.get(key),r)}return {p,time}}function bins(start,end,year){let out=[];if(!start||!end||start>end)return out;let d=new Date(start+'-01T00:00:00Z');while(d.toISOString().slice(0,7)<=end&&out.length<1200){let k=d.toISOString().slice(0,year?4:7);if(out.at(-1)!==k)out.push(k);d.setUTCMonth(d.getUTCMonth()+1)}return out}function fillTable(host,heads,rows){const tbl=document.createElement('table'),head=tbl.createTHead().insertRow();for(const value of heads){const th=document.createElement('th');th.scope='col';th.textContent=String(value??'');head.append(th);}const body=tbl.createTBody();for(const row of rows){const tr=body.insertRow();for(const value of row)tr.insertCell().textContent=String(value??'');}host.replaceChildren(tbl);}function table(id,heads,rows){fillTable($(id),heads,rows);}function matrix(id,cols,rows,fn,click,max,precision,details){
  const values=rows.map((_,i)=>cols.map((__,j)=>fn(i,j)));
  const isEmotionMatrix=id==='ovMatrix'||id==='atlas', note=$(`${id}ScaleNote`);
  // Colour is relative to each emotion's maximum, never a transformation of the displayed score.
  const columnMax=cols.map((_,j)=>{const eligible=values.map(r=>r[j]).filter(Number.isFinite);return eligible.length?Math.max(0,...eligible):null;});
  if(isEmotionMatrix&&note)note.textContent=tr('Colour intensity is relative to the maximum observed within each emotion column. Compare colours vertically, not between emotions.');
  if(note&&!isEmotionMatrix)note.textContent=AM_LANG==='fr'?`Échelle commune : 0–${fmt(max,4)}. Quatre décimales ; tiret = effectif insuffisant. Survoler pour les effectifs.`:`Shared scale: 0–${fmt(max,4)}. Four decimals; dash = insufficient count. Hover for counts.`;
  const cell=(v,t,c,i,j)=>{
    const denominator=isEmotionMatrix?columnMax[j]:id==='yearAtlas'?Math.max(0,...values[i].filter(Number.isFinite)):max;
    const a=v==null||!denominator?0:Math.min(1,Math.max(0,v/denominator));
    const tip=[tr(t),tr(c),fmt(v,precision),details?.(i,j)].filter(Boolean).join(' · ');
    // Interpolate a perceptible sequential palette; choose text by luminance.
    const rgb=[234,243,239].map((c,k)=>Math.round(c+([0,89,82][k]-c)*a));
    const linear=c=>{const x=c/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;};
    const luminance=.2126*linear(rgb[0])+.7152*linear(rgb[1])+.0722*linear(rgb[2]);
    const bg=v==null?'#eee':(isEmotionMatrix||id==='yearAtlas')?`rgb(${rgb.join(',')})`:`rgba(23,108,104,${.07+.86*a})`;
    const fg=v==null?'#172e34':(isEmotionMatrix||id==='yearAtlas')?(luminance<.179?'white':'#101010'):(a>.59?'white':'#172e34');
    return `<td><button data-i="${i}" data-j="${j}" ${v==null?'disabled':''} style="${amCellStyle(bg,fg,v==null?'#303c42':amDarkRamp(a,[0,104,96]),v==null?'#aab9bd':'#eef4f3')}" title="${esc(tip)}" aria-label="${esc(tip)}">${fmt(v,precision)}${id==='yearAtlas'&&v!=null?' %':''}</button></td>`;
  };
  $(id).innerHTML='<table class="matrix"><thead><tr><th scope="col">'+esc(tr('Policy theme'))+'</th>'+cols.map((x,j)=>`<th scope="col">${esc(tr(x))}${isEmotionMatrix?`<small class="matrix-max">${esc(tr('Max'))} ${fmt(columnMax[j],precision)}</small>`:''}</th>`).join('')+'</tr></thead><tbody>'+rows.map((t,i)=>'<tr><th scope="row">'+esc(tr(t))+'</th>'+cols.map((c,j)=>cell(values[i][j],t,c,i,j)).join('')+'</tr>').join('')+'</tbody></table>';
  $(id).querySelectorAll('button:not(:disabled)').forEach(b=>b.onclick=()=>click(+b.dataset.i,+b.dataset.j));
}
const dateFormat = new Intl.DateTimeFormat(AM_LANG === 'fr' ? 'fr-FR' : 'en-GB',
  {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'});
const displayDate = iso => dateFormat.format(new Date(iso + 'T00:00:00Z'));
table('coverage',['Institution','First observed date','Last observed date'],
  D.coverage.map(r => [label(r[0]), displayDate(r[1]), displayDate(r[2])]));
const metadataLabels = AM_LANG === 'fr'
  ? ['Traitement des données', 'Période de référence des analyses historiques', 'Période commune du site']
  : ['Data run', 'Reference period for historical analyses', 'Shared period on the website'];
$('provenance').textContent = [D.run, D.common.join(' – '), WEB_COMMON.join(' – ')]
  .map((value, i) => metadataLabels[i] + ' · ' + value).join('\n');

function clearFixedLegend(id){document.getElementById(id+'-legend')?.remove();}
function renderFixedLegend(id,rows){
 const plotEl=$(id),anchor=plotEl?.closest('.topic-bars-scroll,.topic-radar-scroll,.event-radar-scroll');
 if(!plotEl||!anchor){clearFixedLegend(id);return;}
 const parent=anchor.parentElement,existing=document.getElementById(id+'-legend');
 if(!rows?.length){existing?.remove();return;}
 const host=existing||document.createElement('div');
 host.id=id+'-legend';host.className='plot-legend-fixed';
 host.dataset.kind=id==='topicBars'?'bar':'radar';
 host.innerHTML=rows.map(r=>`<span class="legend-item"><span class="swatch" style="--legend-color:${r.color};--country-dark:${amDarkColor(r.color)}"></span>${esc(tr(r.name))}</span>`).join('');
 if(anchor.nextElementSibling!==host)anchor.after(host);
}
window.renderFixedLegend=renderFixedLegend;window.clearFixedLegend=clearFixedLegend;
