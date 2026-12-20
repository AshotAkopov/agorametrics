'use strict';
const fixedColor=g=>colors[Math.max(0,[...D.countries,...all].indexOf(g))%colors.length], phaseColor=['#829994','#176c68','#9b6038','#526ca0'];
const deltaPositive='#9b6038', deltaNegative='#526ca0', deltaNeutral='#9eada7';
const shortTopic=t=>({'Government Operations':'Government','International Affairs':'International','Domestic Commerce':'Domestic trade','Social Welfare':'Welfare','Macroeconomics':'Economy','Foreign Trade':'Foreign trade','Law and Crime':'Law & crime','Civil Rights':'Civil rights','Public Lands':'Public lands','Transportation':'Transport'}[t]||t);
const radarState=new Map();
function niceRadarMax(values,limit){const peak=Math.max(0,...values.filter(v=>typeof v==='number'&&Number.isFinite(v)));if(!peak)return limit;const target=peak*1.06;const unit=10**(Math.floor(Math.log10(target))-1);return Math.min(limit,Math.ceil(target/unit)*unit);}
// Size both thematic radars from the visible panel and translated keys.
const numberedRadarIds=new Set(['topicRadar','eventAgendaRadar']);
function numberedRadarGeometry(annotations,width){
 width=Math.round(width);const font=width<820?12:13,gap=32;
 const ctx=document.createElement('canvas').getContext('2d');
 ctx.font=`600 ${font}px system-ui, sans-serif`;
 const keyWidth=Math.max(0,...annotations.map(a=>ctx.measureText(a.text.replace(/<[^>]*>/g,'')).width))+12;
 const margin={l:12,r:12,t:32,b:30,autoexpand:false};
 const w=width-margin.l-margin.r,cx=w/2;
 const r=Math.max(85,Math.min(168,Math.floor(cx-keyWidth-gap)));
 const height=2*r+margin.t+margin.b;
 const split=Math.ceil(annotations.length/2);
 const fitted=annotations.map((a,i)=>{const right=i>=split,j=right?i-split:i,count=right?annotations.length-split:split;
  return {...a,xref:'paper',yref:'paper',x:(cx+(right?1:-1)*(r+gap))/w,y:count===1?.5:1-j/(count-1),xanchor:right?'left':'right',yanchor:'middle',showarrow:false,align:right?'left':'right',font:{size:font,color:'#334b50'}};
 });
 return {width,height,margin,annotations:fitted,domain:{x:[(cx-r)/w,(cx+r)/w],y:[0,1]}};
}
function numberedRadarLayout(axes,max){
 const tick=axes.map((_,i)=>String(i+1));
 const {domain,...geometry}=numberedRadarGeometry(axes.map((name,i)=>({text:`<b>${tick[i]}</b> ${esc(tr(name))}`})),1000);
 return {...geometry,autosize:false,dragmode:'zoom',showlegend:false,shapes:[],polar:{domain,bgcolor:'#fffefa',radialaxis:{range:[0,max],ticksuffix:'%',tickformat:'.1~f',nticks:6,gridcolor:'#d9e0d9',angle:0,tickfont:{size:10}},angularaxis:{type:'category',categoryorder:'array',categoryarray:tick,rotation:90,direction:'clockwise',showticklabels:true,tickfont:{size:11},gridcolor:'#c7d0ca'}}};
}
function fitNumberedRadarLayout(el,layout){
 if(!numberedRadarIds.has(el.id)||!layout.annotations?.length)return layout;
 const {domain,...geometry}=numberedRadarGeometry(layout.annotations,el.clientWidth||1000);
 return {...layout,...geometry,polar:{...layout.polar,domain}};
}
// Change geometry only; keep rotation, traces and values.
const radarResizeObserver=new ResizeObserver(entries=>{
 for(const {target:el} of entries){
  if(!el.getClientRects().length||!el.layout?.annotations?.length||!el._fullLayout)continue;
  const width=el.clientWidth;
  if(!width||Math.abs(width-el.layout.width)<1)continue;
  const {domain,...geometry}=numberedRadarGeometry(el.layout.annotations,width);
  Plotly.relayout(el,{...geometry,annotations:amIsDark()?amThemeTree(geometry.annotations,AM_THEME_COLORS):geometry.annotations,'polar.domain':domain}).catch(error=>console.error('Plot rendering failed',el.id,error));
 }
});
for(const id of numberedRadarIds)radarResizeObserver.observe($(id));
function radarPlot(id,axes,rows,max=1,percent=false,top=false){
 const el=$(id);if(!el)return;radarState.set(id,[axes,rows,max,percent,top]);
 const originalAxes=axes,originalRows=rows;
 const thematic=id==='eventAgendaRadar';
 let indices=axes.map((_,i)=>i).filter(i=>!thematic||eventTopicVisible(axes[i]));
 if(top)indices=indices.sort((a,b)=>rows.reduce((sum,r)=>sum+(r.v[b]??0)-(r.v[a]??0),0)).slice(0,8);
 axes=indices.map(i=>originalAxes[i]);rows=originalRows.map(r=>({...r,v:indices.map(i=>r.v[i])}));
 max=niceRadarMax(rows.flatMap(r=>r.v),percent?100:1);
 const tick=thematic?axes.map((_,i)=>String(i+1)):axes.map(shortTopic),close=axes.length>=3,wrap=v=>close?[...v,v[0]]:v;
 document.getElementById(id+'-key')?.remove();
 const traces=rows.filter(row=>row.v.some(Number.isFinite)).map(row=>({type:'scatterpolar',mode:axes.length===1?'markers':'lines+markers',name:row.name,r:wrap(row.v),theta:wrap(tick),customdata:wrap(axes),line:{color:row.color,width:2.5,dash:row.dash||'solid'},marker:{size:6},fill:close&&row.v.every(Number.isFinite)?'toself':'none',fillcolor:row.color+'0D',connectgaps:false,hovertemplate:'%{customdata}<br>%{r:.2f}'+(percent?'%':'')+'<extra>%{fullData.name}</extra>'}));
 const layout=thematic?numberedRadarLayout(axes,max):{height:450,autosize:true,dragmode:'zoom',margin:{l:74,r:74,t:30,b:92,autoexpand:false},polar:{bgcolor:'#fffefa',radialaxis:{range:[0,max],gridcolor:'#d9e0d9',tickfont:{size:10},nticks:5,angle:0,tickformat:'.1~f',ticksuffix:percent?'%':''},angularaxis:{type:'category',categoryorder:'array',categoryarray:tick,direction:'clockwise',rotation:90,tickfont:{size:11},gridcolor:'#d9e0d9'}},legend:{orientation:'h',x:.5,xanchor:'center',y:-.09,yanchor:'top',font:{size:11},itemclick:'toggle',itemdoubleclick:'toggleothers'}};
 if(thematic)layout.showlegend=false;
 plot(id,traces,layout);
 thematic?renderFixedLegend(id,rows):clearFixedLegend(id);
}
function eventTopicVisible(t){return t==='Other'?$('eventOther').checked:t==='Mix'?$('eventMix').checked:true;}
function agendaRadar(id,gs,get,top=false){radarPlot(id,T,gs.map(g=>({name:label(g),color:fixedColor(g),v:T.map((_,i)=>get(g,i))})),100,true,top)}
const overviewFilter={gs:D.countries,start:WEB_COMMON[0],end:WEB_COMMON[1],level:'country',year:true,t:-1,e:0};const ov=aggregation(overviewFilter).p;function periodGet(p,g,t){return p.get(g+'|'+t)}function periodShare(p,g,t){let den=periodGet(p,g,-1);return den&&den.n>=min?100*(periodGet(p,g,t)?.n||0)/den.n:null}function periodRadar(id,p,gs,t){radarPlot(id,E,gs.map(g=>({name:label(g),color:fixedColor(g),v:E.map((_,e)=>avg(periodGet(p,g,t),e))})),100,true)}
// Use exact day-window aggregates only after validating
// the existing 90-day phase and complete duration/group/topic keys.
const isEventComparisonRoute=()=>['event-comparison','france','crisis-comparison'].includes(location.hash.slice(1));
const BASELINE_OPTIONS=[30,60,90,180,365];
const baselineMap=new Map();
const BASELINE_READY=(()=>{
 const f=window.AGORA_FREQUENCIES;
 if(!FREQUENCY_READY||!Array.isArray(f?.baselineRows)||f.baselineDays?.join('|')!==BASELINE_OPTIONS.join('|'))return false;
 const rows=new Map();
 for(const r of f.baselineRows){
  if(!Array.isArray(r)||r.length!==16)return false;
  const [ev,n,g,t,count,total,days,ok,...rates]=r,key=r.slice(0,4).join('|');
  if(!D.events[ev]||!BASELINE_OPTIONS.includes(n)||!Number.isInteger(t)||t< -1||t>=T.length||!['assemblee','senat',...D.countries].includes(g)||rows.has(key)||![count,total,days].every(v=>Number.isSafeInteger(v)&&v>=0)||count>total||days>n||days>total||typeof ok!=='boolean'||(ok&&(total<min||days<5))||!rates.every(v=>ok&&count>=min?Number.isFinite(v)&&v>=0&&v<=100:v===null))return false;
  rows.set(key,r);
 }
 for(const r of D.eventRows.filter(r=>r[1]===0)){
  const old=rows.get([r[0],90,r[2],r[3]].join('|'));
  if(!old||!r.every((v,i)=>i===1||v===old[i]))return false;
  let previous=-1;
  for(const n of BASELINE_OPTIONS){const a=rows.get([r[0],n,r[2],r[3]].join('|'));if(!a||a[4]<previous)return false;previous=a[4];}
 }
 for(const [k,r] of rows)baselineMap.set(k,r);
 return true;
})();
for(const o of $('eventBaseline').options)o.disabled=Number(o.value)!==90&&!BASELINE_READY;
const baselineDays=()=>BASELINE_READY?Number($('eventBaseline').value)||90:90;
function updateBaselineDisplay(){
 const n=baselineDays(),fr=AM_LANG==='fr';
 const bands=[...document.querySelectorAll('#eventDetails .event-window span')],band=bands[0];
 const phase=Number($('phase').value);bands.forEach((b,i)=>b.classList.toggle('window-selected',i===phase));
 const meta=D.events[Number($('event').value)];const ranges=[[-n,-1],[0,30],[31,90],[91,180]];
 if(meta&&!isEventComparisonRoute()){const date=d=>{const x=new Date(meta[1]+'T00:00:00Z');x.setUTCDate(x.getUTCDate()+d);return x.toISOString().slice(0,10)};bands.forEach((b,i)=>b.title=ranges[i].map(date).join(' – '));}else bands.forEach(b=>b.removeAttribute('title'));
 const label=fr?`Période de référence · J−${n} à J−1`:`Reference period · J−${n} to J−1`;
 band.textContent=label;band.setAttribute('aria-label',label);
 const f=window.AGORA_FREQUENCIES;const why=!FREQUENCY_READY?'Emotion frequency data are missing or incompatible.':(!Array.isArray(f?.baselineRows)||!Array.isArray(f?.baselineDays))?'Only the original 90-day reference is installed.':'The additional reference windows failed consistency checks.'; $('eventBaselineNotice').textContent=BASELINE_READY?'':tr(why)+' '+tr('Install the verified event-window aggregate file to enable 30, 60, 180 and 365 days. See the installation guide.');
}
const phaseMap=new Map(D.eventRows.map(r=>[r.slice(0,4).join('|'),r])),weekMap=new Map(D.weeks.map(r=>[r.slice(0,4).join('|'),r])), eventGroups=ev=>[...new Set(D.eventRows.filter(r=>r[0]===ev).map(r=>r[2]))].filter(g=>D.events[ev]?.[2]!=='France'||($('frGroupMode').value==='chambers'?g!=='France':g===$('frGroupMode').value)), phaseRow=(ev,p,g,t)=>p===0&&baselineDays()!==90?baselineMap.get([ev,baselineDays(),g,t].join('|')):phaseMap.get([ev,p,g,t].join('|')), weekRow=(ev,g,w,t)=>weekMap.get([ev,g,w,t].join('|')), score=(ev,p,g,t,e)=>{const r=phaseRow(ev,p,g,t);return r?.[7]&&r[4]>=min?r[8+e]??null:null}, share=(ev,p,g,t)=>{const r=phaseRow(ev,p,g,t);return r?.[7]&&r[5]>0?100*r[4]/r[5]:null}, diff=(a,b)=>a==null||b==null?null:a-b, periodNames=['Reference period','Initial','Intermediate','Late'];
const eShapes=[{type:'line',x0:0,x1:0,y0:0,y1:1,yref:'paper',line:{dash:'dot',color:'#829994',width:2}}];function seriesTrace(g,x,y){return {type:'scatter',mode:'lines+markers',name:label(g),x,y,connectgaps:false,line:{color:fixedColor(g),width:2},marker:{size:5}}}
// A reference is a single aggregate, not a series of pre-event observations.
// Weekly bins are floor(relative_day/7); the final bin ends at J+180.
const POST_WEEKS=Array.from({length:26},(_,i)=>i);
// Display-only preference, independent for each trajectory. No observations are added.
const extendedReferenceCharts=new Set();
const trajectoryChartIds=new Set(['eventTrend','eventTopicTrend','eventVolume']);
function toggleTrajectoryReference(el,button){
 const refs=(el.data||[]).map((t,i)=>({t,i})).filter(({t})=>t.meta==='reference_aggregate');
 if(!refs.some(({t})=>Number.isFinite(t.y?.[0]))){notify('No eligible observations in this view.');return;}
 const next=!extendedReferenceCharts.has(el.id);
 button.disabled=true;
 // Only x endpoints change; y, hover window, visibility and legend groups remain untouched.
 Plotly.restyle(el,{x:refs.map(({t})=>[t.x[0],next?180:0])},refs.map(({i})=>i)).then(()=>{
  if(next)extendedReferenceCharts.add(el.id);else extendedReferenceCharts.delete(el.id);
  button.setAttribute('aria-pressed',String(next));
 }).catch(()=>notify('Chart rendering failed. Reload the page or check the browser console.')).finally(()=>{button.disabled=false;});
}
function trajectoryReference(ev,g,t,e,kind,mode){
 if(kind==='volume'){const r=phaseRow(ev,0,g,-1);return r?.[7]&&r[5]>0?7*r[5]/baselineDays():null;}
 if(kind==='share')return share(ev,0,g,t);
 const ref=FREQUENCY_READY?score(ev,0,g,t,e):null;
 return Number.isFinite(ref)?(mode==='raw'?ref:0):null;
}
function trajectoryWeek(ev,g,w,t,e,kind,mode){
 const r=weekRow(ev,g,w,t),den=weekRow(ev,g,w,-1);
 if(kind==='volume')return den?.[4]??null;
 if(kind==='share')return den&&den[4]>=D.minWeekN?100*(r?.[4]||0)/den[4]:null;
 if(!FREQUENCY_READY||!r||r[4]<D.minWeekN)return null;
 const v=100*r[5+e]/r[4];return mode==='raw'?v:diff(v,score(ev,0,g,t,e));
}
function weekChart(id,ev,gs,t,e,kind,mode='delta'){
 const n=baselineDays(),days=POST_WEEKS.map(w=>7*w),unit=kind==='volume'?'':kind==='share'||mode==='raw'?'%':' '+tr('pp');
 const rangeLabel=w=>`J+${7*w} – J+${Math.min(7*w+6,180)}`;
 const referenceLabel=`${tr('Reference period')} · J−${n} – J−1`;
 const traces=gs.flatMap(g=>{
  const ref=trajectoryReference(ev,g,t,e,kind,mode),name=label(g),color=fixedColor(g);
  const post={...seriesTrace(g,days,POST_WEEKS.map(w=>trajectoryWeek(ev,g,w,t,e,kind,mode))),legendgroup:g,meta:'weekly_observation',customdata:POST_WEEKS.map(rangeLabel),hovertemplate:'%{customdata}<br>%{y:.2f}'+unit+'<extra>%{fullData.name}</extra>'};
  const baseline={type:'scatter',mode:'lines',name:name+' · '+tr('Reference period'),x:[-n,extendedReferenceCharts.has(id)?180:0],y:[ref,ref],legendgroup:g,showlegend:false,meta:'reference_aggregate',customdata:[referenceLabel,referenceLabel],line:{color,width:2.5,dash:'dash'},hovertemplate:'%{customdata}<br>%{y:.2f}'+unit+'<extra>'+esc(tr(name))+'</extra>'};
  return [post,baseline];
 });
 const ticks=[-n,0,30,60,90,120,150,180];
 plot(id,traces,{height:400,margin:{l:88,r:30,t:22,b:98},legend:{orientation:'h',x:0,y:-.24,groupclick:'togglegroup'},shapes:[{type:'rect',xref:'x',yref:'paper',x0:-n,x1:0,y0:0,y1:1,fillcolor:'#829994',opacity:.09,line:{width:0},layer:'below'},...eShapes],xaxis:{title:'Days relative to event',range:[-n,180],tickmode:'array',tickvals:ticks,ticktext:ticks.map(v=>v===0?'J0':v<0?'J−'+(-v):'J+'+v),automargin:true},yaxis:{title:kind==='volume'?'Observed speeches per week':kind==='share'?'Share (%)':mode==='raw'?'Detection frequency (%)':'Change from baseline (percentage points)',rangemode:kind==='emotion'&&mode!=='raw'?undefined:'tozero',zeroline:true}});
}
function eventDelta(id,ev,p,t,gs){plot(id,gs.map(g=>({type:'bar',name:label(g),x:E,y:E.map((_,e)=>diff(score(ev,p,g,t,e),score(ev,0,g,t,e))),marker:{color:fixedColor(g)}})).filter(r=>r.y.some(Number.isFinite)),{barmode:'group',yaxis:{title:'Change (percentage points)',zeroline:true},xaxis:{tickangle:-35,automargin:true}})}
function signedMatrix(id,ev,p,g){const themes=T.slice(0,22).map((name,t)=>({name,t})).filter(({name})=>eventTopicVisible(name)),vals=themes.map(({t})=>E.map((_,e)=>diff(score(ev,p,g,t,e),score(ev,0,g,t,e)))),max=Math.max(.025,...vals.flat().filter(v=>v!=null).map(v=>Math.abs(v)));$(id).innerHTML='<table class="matrix signed"><thead><tr><th>Policy theme</th>'+E.map(e=>`<th>${esc(e)}</th>`).join('')+'</tr></thead><tbody>'+themes.map(({name,t},i)=>`<tr><th scope="row">${esc(name)}</th>${vals[i].map((v,j)=>{if(v==null)return `<td><button data-t="${t}" data-e="${j}" disabled style="${amCellStyle('#eee','#667a73','#303c42','#aab9bd')}">—</button></td>`;let a=Math.abs(v)/max,up=v>0,bg=v===0?'#f0f3ef':up?`rgba(155,96,56,${.12+.76*a})`:`rgba(82,108,160,${.12+.76*a})`,fg=a>.58?'white':'#172e34',prefix=v===0?'':up?'▲ ':'▼ ';return `<td><button data-t="${t}" data-e="${j}" style="${amCellStyle(bg,fg,v===0?'#26343a':amDarkRamp(a,up?[145,81,39]:[54,92,155]))}">${prefix}${v>0?'+':''}${v.toFixed(1)} pts</button></td>`}).join('')}</tr>`).join('')+'</tbody></table>';$(id).querySelectorAll('button:not(:disabled)').forEach(b=>b.onclick=()=>{$('eventTopic').value=b.dataset.t;$('eventEmotion').value=b.dataset.e;eventRenderExtended();location.hash='event-trajectories'})}
function dumbbell(ev,p,g){const rows=T.map((t,i)=>({t,a:share(ev,0,g,i),b:share(ev,p,g,i)})).filter(r=>eventTopicVisible(r.t)&&r.a!=null&&r.b!=null).sort((a,b)=>Math.abs(b.b-b.a)-Math.abs(a.b-a.a)),traces=[];rows.forEach(r=>{const up=r.b>r.a,equal=r.b===r.a,color=equal?deltaNeutral:up?deltaPositive:deltaNegative,symbol=equal?'diamond':up?'triangle-right':'triangle-left';traces.push({type:'scatter',mode:'lines',x:[r.a,r.b],y:[r.t,r.t],line:{color,width:3},showlegend:false,hoverinfo:'skip'});traces.push({type:'scatter',mode:'markers',x:[r.a],y:[r.t],name:'Reference period',showlegend:false,marker:{size:7,symbol:'circle',color:'#fffefa',line:{color:'#829994',width:1.8}},cliponaxis:false,hovertemplate:'%{y}<br>'+tr('Reference period')+': %{x:.2f}%<extra></extra>'});traces.push({type:'scatter',mode:'markers',x:[r.b],y:[r.t],name:equal?'No change':up?'Increase':'Decrease',showlegend:false,marker:{size:12,symbol,color,line:{color,width:1}},cliponaxis:false,hovertemplate:'%{y}<br>'+tr('Selected phase')+': %{x:.2f}%<br>Δ '+(r.b-r.a>=0?'+':'')+(r.b-r.a).toFixed(2)+' pts<extra></extra>'});});plot('eventDumbbell',traces,{height:Math.max(280,rows.length*28+70),margin:{l:230,r:26,t:16,b:52},showlegend:false,xaxis:{title:'Share of speeches (%)',rangemode:'tozero',automargin:true},yaxis:{autorange:'reversed',automargin:true}})}
// The connected-dot chart has a categorical y axis, so use x for validation.
const basePlot=plot;plot=function(id,traces,extra={}){if(id==='eventDumbbell'){const valid=traces.some(t=>t.x?.some(v=>typeof v==='number'&&Number.isFinite(v)));if(!valid)return basePlot(id,[],extra);const el=$(id);if(el.querySelector('.empty'))el.replaceChildren();return Plotly.react(el,traces,{height:700,font:{family:'system-ui',size:11,color:'#334b50'},paper_bgcolor:'#fffefa',plot_bgcolor:'#fffefa',showlegend:false,...extra},conf)}return basePlot(id,traces,extra)};
function crises(p,t,e,mode){
 const evs=comparedEvents(),gs=[...new Set(evs.flatMap(([,i])=>eventGroups(i)))];
 const fr=$('eventScope').value==='France',emotionId=fr?'frElection':'eventCompareEmotion',topicId=fr?'frCompareTopic':'eventCompareTopic';
 if(evs.length<2){plot(emotionId,[]);plot(topicId,[]);return;}
 const compare=(id,fn)=>plot(id,gs.map(g=>({type:'bar',name:label(g),x:evs.map(([m])=>m[0]),y:evs.map(([,i])=>diff(fn(i,p,g),fn(i,0,g))),marker:{color:fixedColor(g)}})),{barmode:'group',yaxis:{title:'Change (percentage points)',zeroline:true},xaxis:{automargin:true}});
 compare(emotionId,(i,j,g)=>score(i,j,g,t,e));compare(topicId,(i,j,g)=>share(i,j,g,t));
}
const intlEvents=D.events.map((m,i)=>[m,i]).filter(([m])=>m[2]==='international'&&!/Yellow Vests/i.test(m[0]));
const nationalEvents=D.events.map((m,i)=>[m,i]).filter(([m])=>m[2]==='France');
function scopedEvents(){return $('eventScope').value==='France'?[...nationalEvents].sort((a,b)=>a[0][1].localeCompare(b[0][1])):intlEvents;}
function configureCompareEvents(preferredA,preferredB){const evs=scopedEvents();const list=evs.map(([m,i])=>[i,m[0]+' · '+m[1]]);opts('compareEventA',list);opts('compareEventB',list);const first=list[0]?.[0],second=(list[1]?.[0]??first);$('compareEventA').value=list.some(([v])=>String(v)===String(preferredA))?String(preferredA):String(first??'');let wantedB=list.some(([v])=>String(v)===String(preferredB))?String(preferredB):String(second??'');if(wantedB===$('compareEventA').value&&list.length>1)wantedB=String((list.find(([v])=>String(v)!==$('compareEventA').value)||list[0])[0]);$('compareEventB').value=wantedB;}
function normalizeCompareSelection(){if($('compareEventA').value===$('compareEventB').value){const next=[...$('compareEventB').options].find(o=>o.value!==$('compareEventA').value);if(next)$('compareEventB').value=next.value;}}
function comparedEvents(){const ids=[$('compareEventA').value,$('compareEventB').value];return [...new Set(ids)].map(v=>scopedEvents().find(([,i])=>String(i)===v)).filter(Boolean);}
function configureEventScope(preferred){const evs=scopedEvents();opts('event',evs.map(([m,i])=>[i,m[0]+' · '+m[1]]));$('event').value=evs.some(([,i])=>String(i)===String(preferred))?String(preferred):String(evs[0]?.[1]??'');configureCompareEvents($('compareEventA')?.value,$('compareEventB')?.value);const fr=$('eventScope').value==='France';document.querySelectorAll('[data-event-scope]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.eventScope===$('eventScope').value)));$('frGroupLabel').hidden=!fr;$('frGroupMode').querySelector('[value=France]').disabled=!FREQUENCY_READY;$('eventScopeNote').textContent=tr(fr?'National events: the selected institutional scope is shared by the compared events.':'International comparison across the four countries. France combines both chambers.');}
function pickEligiblePhase(){const ev=+$('event').value,gs=eventGroups(ev);const current=+$('phase').value;const ok=p=>gs.some(g=>{const r=phaseRow(ev,p,g,-1);return r?.[7]&&r[4]>=min});if(!ok(current)){const next=[1,2,3].find(ok);if(next!=null){$('phase').value=String(next);return true;}}return false;}
let phaseAdjusted=false,autoFocus=false,focusAdjusted=false;
function onEventChanged(){ $('eventTopic').value='-1';phaseAdjusted=pickEligiblePhase();autoFocus=true;eventRenderExtended(); }
function setEventScope(scope,preferred){const previous=$('event').value;$('eventScope').value=scope;configureEventScope(preferred??(scopedEvents().some(([,i])=>String(i)===previous)?previous:0));if(isEventComparisonRoute()){eventRenderExtended();if(location.hash==='#event-comparison'){if(typeof routeView==='function')routeView();}else location.hash=scope==='France'?'france':'crisis-comparison';}else{onEventChanged();if(typeof updateEventLayout==='function')updateEventLayout(activePane?.id||'event-fingerprint');}}
function eligibilityReasonParts(r,ev,p,g){
 const reasons=[];
 const anchor=Date.parse(D.events[ev]?.[1]),windows=[[-baselineDays(),-1],[0,30],[31,90],[91,180]],window=windows[p];
 const sources=D.coverage.filter(([s])=>s===g||country(s)===g);
 if(window&&Number.isFinite(anchor)&&sources.some(([,a,b])=>Date.parse(a)>anchor+window[0]*86400000||Date.parse(b)<anchor+window[1]*86400000))reasons.push(tr('incomplete date coverage'));
 if(!r)return [...reasons,tr('No aggregate available for this window.')];
 if(r[6]<5)reasons.push(tr('fewer than five observed days'));
 if(r[4]<min)reasons.push(tr('fewer than 50 speeches for the selected estimate'));
 if(!r[7]&&!reasons.length)reasons.push(tr('Window eligibility check not satisfied.'));
 return [...new Set(reasons)];
}
function issueHtml(items,total,unitKey){
 if(!items.length) return '';
 const head=tr(unitKey).replace('{n}',items.length).replace('{total}',total);
 return `<div class="coverage-warning" role="status"><strong>${esc(head)}</strong><ul>${items.map(item=>`<li><strong>${esc(item.label)}</strong> — ${esc(item.reasons.join('; '))}</li>`).join('')}</ul></div>`;
}
// The single-emotion curve covers all four periods, not only the selected phase.
function allPhaseView(){return location.hash==='#event-before';}
function allPhaseCoverage(){
 const ev=+$('event').value,t=+$('eventTopic').value,e=+$('eventEmotion').value,gs=eventGroups(ev);
 const issues=gs.map(g=>{const reasons=[0,1,2,3].flatMap(j=>{if(Number.isFinite(score(ev,j,g,t,e)))return [];const r=phaseRow(ev,j,g,t);const why=eligibilityReasonParts(r,ev,j,g);if(!why.length)why.push(tr('Emotion frequency unavailable.'));return [tr(periodNames[j])+': '+why.join('; ')];});return reasons.length?{label:label(g),reasons}:null;}).filter(Boolean);
 $('eventAvailability').innerHTML=issueHtml(issues,gs.length,'{n}/{total} groups have at least one unavailable phase.');
 renderAnalysisCoverage(ev,+$('phase').value,t,gs,[0,1,2,3]);
}
function trajectoryCoverage(){
 const ev=+$('event').value,t=+$('eventTopic').value,e=+$('eventEmotion').value,mode=$('eventMode').value,gs=eventGroups(ev);
 const kinds=['emotion','volume',...(t===-1?[]:['share'])],titles={emotion:'Weekly emotional trajectory',volume:'Weekly parliamentary activity',share:'Weekly topic trajectory'};
 const issues=gs.map(g=>{const reasons=[];for(const kind of kinds){
  const topic=kind==='volume'?-1:t;
  if(!Number.isFinite(trajectoryReference(ev,g,t,e,kind,mode))){const why=eligibilityReasonParts(phaseRow(ev,0,g,topic),ev,0,g);reasons.push(tr(titles[kind])+' · '+tr('reference period')+': '+(why.join('; ')||tr('Reference indicator unavailable.')));}
  if(!POST_WEEKS.some(w=>Number.isFinite(trajectoryWeek(ev,g,w,t,e,kind,mode))))reasons.push(tr(titles[kind])+': '+tr('No eligible post-event weekly value (missing data, insufficient counts or unavailable reference).'));
 }return reasons.length?{label:label(g),reasons}:null;}).filter(Boolean);
 $('eventAvailability').innerHTML=issueHtml(issues,gs.length,'{n}/{total} groups have at least one unavailable trajectory or reference.');
 renderAnalysisCoverage(ev,+$('phase').value,t,gs,[0,1,2,3]);
}
function availabilityNote(ev,p,t,gs){
 const valid=r=>r?.[7]&&r[4]>=min;
 const issues=gs.map(g=>{
  const before=phaseRow(ev,0,g,t), after=phaseRow(ev,p,g,t), reasons=[];
  if(!valid(before)) reasons.push(tr('reference period')+': '+eligibilityReasonParts(before,ev,0,g).join('; '));
  if(!valid(after)) reasons.push(tr('selected phase')+': '+eligibilityReasonParts(after,ev,p,g).join('; '));
  return reasons.length?{label:label(g),reasons}:null;
 }).filter(Boolean);
 $('eventAvailability').innerHTML=`${issueHtml(issues,gs.length,'{n}/{total} groups unavailable for this configuration.')}${phaseAdjusted?`<p role="status">${esc(tr('An available phase was selected automatically when changing event.'))}</p>`:''}${focusAdjusted?`<p role="status">${esc(tr('The focus group was changed to an eligible group.'))}</p>`:''}`;
 phaseAdjusted=false;focusAdjusted=false;
}
function renderEventSummary(ev,p,t,gs){
 const rows=gs.map(g=>{const es=E.map((e,i)=>[e,diff(score(ev,p,g,t,i),score(ev,0,g,t,i))]).filter(x=>Number.isFinite(x[1])).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));const ts=T.map((k,i)=>[k,diff(share(ev,p,g,i),share(ev,0,g,i))]).filter(x=>Number.isFinite(x[1])).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));const fmtChange=a=>a.length?tr(a[0][0])+' · '+(a[0][1]>0?'+':'')+fmt(a[0][1],1)+' pts':'—';return [tr(label(g)),fmtChange(es),fmtChange(ts)];});
 table('eventSummary',['Group','Largest emotional change','Largest topic change'].map(tr),rows);
}
function eventRenderExtended(){const ev=+$('event').value,p=+$('phase').value,t=+$('eventTopic').value,e=+$('eventEmotion').value,mode=$('eventMode').value,meta=D.events[ev],gs=eventGroups(ev);if(!meta)return;updateBaselineDisplay();const prior=$('eventGroup').value;opts('eventGroup',gs.map(g=>[g,label(g)]));if(gs.includes(prior))$('eventGroup').value=prior;if(autoFocus){const now=$('eventGroup').value;const eligible=k=>{const r=phaseRow(ev,p,k,t);return r?.[7]&&r[4]>=min};const complete=k=>{const r=phaseRow(ev,0,k,t);return eligible(k)&&r?.[7]&&r[4]>=min};const best=gs.find(complete)||gs.find(eligible);if(best&&((!eligible(now))||(complete(best)&&!complete(now)))){$('eventGroup').value=best;focusAdjusted=true;}autoFocus=false;}const g=$('eventGroup').value;availabilityNote(ev,p,t,gs);renderEventSummary(ev,p,t,gs);$('eventNote').textContent=tr(meta[0])+' · '+meta[1]+' · '+(meta[2]==='France'?$('frGroupMode').selectedOptions[0].textContent:tr('International comparison'))+' · '+tr(D.phases[p])+' · '+(AM_LANG==='fr'?'Période de référence : ':'Reference period: ')+baselineDays()+(AM_LANG==='fr'?' jours':' days');document.querySelectorAll('.event-page [data-topic-required]').forEach(el=>el.hidden=t===-1);document.querySelectorAll('.event-page [data-topic-prompt]').forEach(el=>el.hidden=t!==-1);agendaRadar('eventAgendaRadar',gs,(g,t)=>share(ev,p,g,t),$('eventAxes').value==='top');eventDelta('eventDelta',ev,p,t,gs);dumbbell(ev,p,g);signedMatrix('eventHeat',ev,p,g);$('eventPortraits').querySelectorAll('.plot').forEach(el=>Plotly.purge(el));$('eventPortraits').innerHTML=gs.map((g,i)=>`<div class="panel"><h4>${esc(label(g))}</h4><div class="plot" id="portrait${i}"></div></div>`).join('');gs.forEach((g,i)=>radarPlot('portrait'+i,E,[0,p].map((j,k)=>({name:periodNames[j],color:k?fixedColor(g):'#829994',dash:k?'solid':'dash',v:E.map((_,h)=>score(ev,j,g,t,h))})).filter((r,_,rs)=>rs.every(a=>a.v.every(v=>v!=null))),100,true));plot('eventShare',[0,p].map((j,i)=>({type:'bar',name:periodNames[j],x:gs.map(label),y:gs.map(g=>share(ev,j,g,t)),marker:{color:phaseColor[i]}})),{barmode:'group',yaxis:{title:'Share (%)'}});plot('eventActivity',gs.map(g=>({type:'bar',name:label(g),x:periodNames,y:periodNames.map((_,j)=>phaseRow(ev,j,g,-1)?.[5]??null),marker:{color:fixedColor(g)}})),{barmode:'group',yaxis:{title:'Speeches'}});plot('eventPhaseShare',gs.map(g=>seriesTrace(g,periodNames,periodNames.map((_,j)=>share(ev,j,g,t)))),{yaxis:{title:'Share (%)'}});plot('eventPhaseEmotion',gs.map(g=>seriesTrace(g,periodNames,periodNames.map((_,j)=>score(ev,j,g,t,e)))),{yaxis:{title:'Detection frequency (%)',rangemode:'tozero'}});weekChart('eventTrend',ev,gs,t,e,'emotion',mode);weekChart('eventTopicTrend',ev,gs,t,e,'share');weekChart('eventVolume',ev,gs,t,e,'volume');renderAnalysisCoverage(ev,p,t,gs);crises(p,t,e,mode);if(isEventComparisonRoute())comparisonCoverage();else if(location.hash==='#event-relations')matrixCoverage();else if(allPhaseView())allPhaseCoverage();else if(location.hash==='#event-trajectories')trajectoryCoverage()}
function renderAnalysisCoverage(ev,p,t,gs,phases=[0,p]){
 const heads=['Group','Phase',...(t===-1?[]:['Topic speeches']),'All speeches','Observed days','Coverage'];
 const rows=gs.flatMap(g=>phases.map(j=>{const r=phaseRow(ev,j,g,t);return [label(g),periodNames[j],...(t===-1?[]:[num(r?.[4]||0)]),num(r?.[5]||0),r?.[6]||0,r?.[7]&&r[4]>=min?'Eligible':'Unavailable / insufficient'];}));
 table('eventCoverage',heads.map(tr),rows);
}
function matrixCoverage(){renderAnalysisCoverage(+$('event').value,+$('phase').value,-1,[$('eventGroup').value]);}
function comparisonCoverage(){
 const p=+$('phase').value,t=+$('eventTopic').value,evs=comparedEvents();
 const heads=['Event','Group',...(t===-1?[]:['Topic speeches in reference','Topic speeches in selected phase']),'Reference period speeches','Selected phase speeches','Observed days in reference','Observed days in selected phase','Coverage'];
 const issues=[];
 const rows=evs.flatMap(([m,i])=>eventGroups(i).map(g=>{const a=phaseRow(i,0,g,t),b=phaseRow(i,p,g,t),ok=a?.[7]&&b?.[7]&&a[4]>=min&&b[4]>=min; if(!ok){const reasons=[]; if(!(a?.[7]&&a?.[4]>=min)) reasons.push(tr('reference period')+': '+eligibilityReasonParts(a,i,0,g).join('; ')); if(!(b?.[7]&&b?.[4]>=min)) reasons.push(tr('selected phase')+': '+eligibilityReasonParts(b,i,p,g).join('; ')); issues.push({label:tr(m[0])+' · '+tr(label(g)),reasons});} return [tr(m[0]),tr(label(g)),...(t===-1?[]:[num(a?.[4]||0),num(b?.[4]||0)]),num(a?.[5]||0),num(b?.[5]||0),a?.[6]||0,b?.[6]||0,tr(ok?'Comparable':'Not comparable')]}));
 table('eventCoverage',heads.map(tr),rows);
 $('eventAvailability').innerHTML=issueHtml(issues,rows.length,'{n}/{total} event–group pairs unavailable for this configuration.');
}
['eventBaseline','phase','eventTopic','eventEmotion','eventGroup','eventMode','eventAxes','eventOther','eventMix'].forEach(id=>$(id).onchange=eventRenderExtended);$('event').onchange=onEventChanged;$('compareEventA').onchange=()=>{if($('compareEventA').value===$('compareEventB').value){const alt=[...$('compareEventB').options].find(o=>o.value!==$('compareEventA').value);if(alt)$('compareEventB').value=alt.value;}eventRenderExtended();};$('compareEventB').onchange=()=>{if($('compareEventB').value===$('compareEventA').value){const alt=[...$('compareEventA').options].find(o=>o.value!==$('compareEventB').value);if(alt)$('compareEventA').value=alt.value;}eventRenderExtended();};$('frGroupMode').onchange=()=>{if(isEventComparisonRoute())eventRenderExtended();else onEventChanged();};document.querySelectorAll('[data-event-scope]').forEach(b=>b.onclick=()=>setEventScope(b.dataset.eventScope));if(location.hash==='#france')$('eventScope').value='France';configureEventScope(0);$('eventTopic').value=-1;eventRenderExtended();

let lastMobile=window.innerWidth<=850;window.addEventListener('resize',()=>{const mobile=window.innerWidth<=850;if(mobile===lastMobile)return;lastMobile=mobile;for(const [id,args] of radarState)if(!numberedRadarIds.has(id)&&$(id)?.classList.contains('js-plotly-plot'))radarPlot(id,...args)});
