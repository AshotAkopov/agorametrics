'use strict';
// Aggregate-only supplement, generated from the historical CSVs. Do not mix runs.
const REL=window.AGORA_RELATIONS;
const relationValid=!!(real&&REL&&REL.run===D.run&&REL.period?.join('|')===D.common.join('|')&&Object.values(REL.counts||{}).reduce((a,b)=>a+b,0)===D.valid);
const bi=(en,fr)=>AM_LANG==='fr'?fr:en;
const relationMean=(groups,t,e)=>{const a=groups.map(g=>avg(periodGet(ov,g,t),e));return a.length&&a.every(Number.isFinite)?a.reduce((x,y)=>x+y,0)/a.length:null};
const relationKey=(t,e)=>'topic_'+t.toLowerCase().replace(/[^a-z0-9]+/g,'_')+'|emo_'+e.toLowerCase();
function relationColor(v,amount,signed){
  if(v==null||!Number.isFinite(v))return {bg:'#eaece9',fg:'#536461'};
  const end=signed&&amount<0?[34,88,160]:signed?[182,84,28]:[0,102,94];
  const q=Math.min(1,Math.sqrt(Math.abs(amount))),rgb=[242,245,243].map((x,i)=>Math.round(x+(end[i]-x)*q));
  const lin=x=>(x/=255)<=.04045?x/12.92:((x+.055)/1.055)**2.4;
  const l=.2126*lin(rgb[0])+.7152*lin(rgb[1])+.0722*lin(rgb[2]);
  return {bg:`rgb(${rgb.join(',')})`,fg:l<.179?'white':'#132d31'};
}
function renderRelations(){
 const g=$('relationCountry').value,gs=g==='Global'?D.countries:[g];$('relationPeriod').textContent=WEB_COMMON.join(' – ');
 const means=T.map((_,i)=>E.map((_,j)=>relationMean(gs,i,j))),refs=E.map((_,j)=>relationMean(gs,-1,j));
 const ratios=means.map(row=>row.map((v,j)=>v!=null&&refs[j]>0&&gs.every(k=>(periodGet(ov,k,-1)?.s[j]||0)>=10)?v/refs[j]:null));
 const note=bi(`Minimum ${min} speeches per theme in each selected country. Global: equal-country averages. Hover for counts.`,`Minimum de ${min} discours par thème et par pays sélectionné. Global : moyennes nationales à poids égal. Survolez pour les effectifs.`);
 $('relationNote-relative').textContent=FREQUENCY_READY?note+' '+bi('Reference includes Other and Mix; at least 10 reference detections per country.','Référence : tous les discours, y compris Autres et Mix ; au moins 10 détections de référence par pays.'):bi('Emotion frequency data are unavailable.','Les données de fréquences émotionnelles sont indisponibles.');
 for(const [kind,values] of [['scores',means],['relative',ratios]]){
  const host=$('relationTable-'+kind);host.innerHTML='<table class="matrix relation-matrix"><thead><tr><th scope="col">'+esc(tr('Policy theme'))+'</th>'+E.map((e,j)=>`<th scope="col">${esc(tr(e))}<small class="matrix-max">${bi('Ref.','Réf.')} ${refs[j]==null?'—':fmt(refs[j],2)+' %'}</small></th>`).join('')+'</tr></thead><tbody>'+T.map((t,i)=>({t,i})).filter(({t})=>t==='Other'?$('relationOther').checked:t==='Mix'?$('relationMix').checked:true).map(({t,i})=>`<tr><th scope="row">${esc(tr(t))}</th>${E.map((e,j)=>{
   const v=values[i][j],amount=v==null?0:kind==='scores'?v/100:v===0?-1:Math.log2(v),{bg,fg}=relationColor(v,amount,kind==='relative');const txt=v==null?'—':fmt(v,2)+(kind==='relative'?'×':' %');
   const counts=gs.map(k=>{const a=periodGet(ov,k,i),b=periodGet(ov,k,-1);return tr(k)+': '+(FREQUENCY_READY?(a?.s[j]||0):'—')+'/'+num(a?.n||0)+'; '+bi('ref.','réf.')+' '+(FREQUENCY_READY?(b?.s[j]||0):'—')+'/'+num(b?.n||0)}).join(' · ');
   const tip=`${tr(t)} · ${tr(e)} · ${txt} · ${counts} · ${bi('Frequency','Fréquence')} ${fmt(means[i][j],2)} % · ${bi('Reference','Référence')} ${fmt(refs[j],2)} %`;
   return `<td><span class="relation-value" style="${amCellStyle(bg,fg,v==null?'#303c42':amDarkRamp(Math.min(1,Math.sqrt(Math.abs(amount))),kind==='relative'?(amount<0?[42,82,147]:[155,76,34]):[0,104,96]),v==null?'#aab9bd':'#eef4f3')}" title="${esc(tip)}">${txt}</span></td>`;
  }).join('')}</tr>`).join('')+'</tbody></table>';
 }
}
opts('relationCountry',[['Global','All four countries'],...D.countries.map(g=>[g,g])]);const savedRelation=AM_PARAMS.get('relationCountry');if(['Global',...D.countries].includes(savedRelation))$('relationCountry').value=savedRelation;else if(savedRelation!==null)AM_LINK_INVALID=true;$('relationCountry').onchange=renderRelations;for(const id of ['relationOther','relationMix']){$(id).checked=AM_PARAMS.get(id)==='true';$(id).onchange=renderRelations;}renderRelations();
// Home: count cards from verified aggregates; dates from the monthly data.
const homeDated=new Map(D.countries.map(g=>[g,0])), observed=new Map(D.countries.map(g=>[g,new Set()]));
for(const r of D.month){const g=country(r[1]);homeDated.set(g,(homeDated.get(g)||0)+r[3]);if(r[3]>0)observed.get(g)?.add(r[0]);}
const institutionText={'France':bi('National Assembly & Senate','Assemblée nationale et Sénat'),'Italy':bi('Italian Parliament','Parlement italien'),'United States':bi('US Congress','Congrès américain'),'United Kingdom':bi('House of Commons','Chambre des communes')};
$('homeCounts').innerHTML=D.countries.map(g=>{const total=relationValid?REL.counts[g]:homeDated.get(g),shared=periodGet(ov,g,-1)?.n||0;return `<article class="home-country" style="--country-color:${amColor(g)};--country-dark:${amDarkColor(amColor(g))}"><h3>${esc(tr(g))}</h3><span>${esc(institutionText[g]||g)}</span><div class="count-pair"><div><small>${relationValid?bi('Full corpus','Corpus complet'):bi('Dated speeches','Discours datés')}</small><strong>${num(total).replace(/\s/g,'\u202f')}</strong></div><div><small>${bi('Shared period','Période commune')}</small><strong>${num(shared).replace(/\s/g,'\u202f')}</strong></div></div></article>`}).join('');
function fillLabels(id,values){$(id).replaceChildren(...values.map(value=>{const span=document.createElement('span');span.textContent=tr(value);return span;}));}fillLabels('homeEmotions',E);fillLabels('homeTopics',T.filter(t=>t!=='Mix'));
const homeMonths=bins(D.month.reduce((m,r)=>r[0]<m?r[0]:m,D.month[0][0]),D.month.reduce((m,r)=>r[0]>m?r[0]:m,D.month[0][0]),false);
const commonStart=homeMonths.indexOf(WEB_COMMON[0]),commonEnd=homeMonths.indexOf(WEB_COMMON[1]);
const timelineWidth=homeMonths.length, pct=x=>100*x/timelineWidth;
const band=`<i class="common-band" style="left:${pct(commonStart)}%;width:${pct(commonEnd-commonStart+1)}%"></i>`;
const ticks=homeMonths.map((m,i)=>[m,i]).filter(([m])=>m.endsWith('-01')&&Number(m.slice(0,4))%5===0);
$('homeTimeline').innerHTML=`<div class="coverage-timeline"><div class="timeline-axis"><span></span><div>${ticks.map(([m,i])=>`<span style="left:${pct(i)}%">${m.slice(0,4)}</span>`).join('')}</div></div>${D.countries.map(g=>{const set=observed.get(g),indices=homeMonths.map((m,i)=>set.has(m)?i:-1).filter(i=>i>=0);const spans=[];for(const i of indices){const prev=spans.at(-1);if(prev&&prev[1]===i-1)prev[1]=i;else spans.push([i,i]);}return `<div class="coverage-row"><div><strong>${esc(tr(g))}</strong><small>${homeMonths[indices[0]]} – ${homeMonths[indices.at(-1)]}</small></div><div class="coverage-track">${band}${spans.map(([i,j])=>`<i class="coverage-bar" title="${esc(homeMonths[i]+' – '+homeMonths[j])}" style="left:${pct(i)}%;width:${pct(j-i+1)}%;background:${amColor(g)};--country-dark:${amDarkColor(amColor(g))}"></i>`).join('')}</div></div>`}).join('')}<div class="timeline-key"><i></i>${bi('Shared period','Période commune')} : ${WEB_COMMON.join(' – ')}</div></div>`;
$('homeCoverageNote').textContent=bi(`${num(D.dated)} dated speeches; ${num(D.valid-D.dated)} speeches without a usable date. The shared interval does not guarantee every institution is observed every month.`,`${num(D.dated)} discours datés ; ${num(D.valid-D.dated)} discours sans date exploitable. La période commune ne garantit pas la présence de chaque institution chaque mois.`);
