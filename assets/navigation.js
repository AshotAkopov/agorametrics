'use strict';
// Page-like navigation with stable URL anchors. All analytical state is kept in
// the existing controls; switching tabs never reinitializes the filters.
const AM_DEFAULT_PANES={events:'event-fingerprint',relations:'relation-relative'};
const AM_LEGACY_ROUTES={domains:'relation-relative','topicProfile-panel':'relation-relative',topicProfile:'relation-relative',countries:'emotions',explore:'emotions','explore-trend':'emotionTrend-panel','explore-emotions':'emotionBars-panel','explore-topics':'topicBars-panel',evidence:'overview','open-data':'method',main:'overview','explore-atlas':'relation-scores','atlas':'relation-scores','ovMatrix':'relation-scores','relation-correlations':'relation-relative'};
let activeSection=null,activePane=null;
function routeView(){
  const requested=location.hash.slice(1)||'overview';
  let id=Object.hasOwn(AM_LEGACY_ROUTES,requested)?AM_LEGACY_ROUTES[requested]:requested;if(id==='france'&&$('eventScope').value!=='France'||id==='crisis-comparison'&&$('eventScope').value==='France')id='event-comparison';
  let target=document.getElementById(id)||document.getElementById('overview');
  let section=target.closest('main > section')||document.getElementById('overview');
  const eventPage=section.classList.contains('event-page'),comparison=section.id==='event-comparison';
  const pane=target.closest('.view-pane')||document.getElementById(comparison?($('eventScope').value==='France'?'france':'crisis-comparison'):AM_DEFAULT_PANES[section.id]);
  if(eventPage){section.querySelector('.section-head').after($('eventControls'));section.append($('eventDetails'));}
  for(const s of document.querySelectorAll('main > section'))s.hidden=s!==section;
  for(const p of document.querySelectorAll('.view-pane'))p.hidden=p!==pane;
  
  if(target!==section&&target!==pane){for(let d=target.closest('details');d;d=d.parentElement?.closest('details'))d.open=true;}
  for(const a of document.querySelectorAll('.sidebar nav a')){
    const on=a.hash==='#'+section.id;a.setAttribute('aria-current',on?'page':'false');
  }
  for(const a of document.querySelectorAll('.view-tabs a')){
    const on=pane&&a.hash==='#'+pane.id;
    a.setAttribute('aria-current',on?'page':'false');
  }
  if(eventPage){updateEventLayout(pane?.id);updateBaselineDisplay();}
  activeSection=section;activePane=pane;
  requestAnimationFrame(()=>{
    flushVisiblePlots();
    // Resize existing charts after revealing them; do not redraw other pages.
    for(const el of section.querySelectorAll('.js-plotly-plot'))if(el.getClientRects().length)Plotly.Plots.resize(el).catch(()=>{});
    if(target!==section&&target!==pane)target.scrollIntoView({block:'start'});
    else window.scrollTo({top:0,behavior:'instant'});
  });
}
function updateEventLayout(id){
 const comparison=['france','crisis-comparison'].includes(id),matrix=id==='event-relations',fr=$('eventScope').value==='France';
 const tabs=document.querySelector('#eventControls .view-tabs');tabs.hidden=comparison;
 const visible={event:!comparison,compareEventA:comparison,compareEventB:comparison,phase:!['event-before','event-trajectories'].includes(id),eventBaseline:true,eventTopic:true,eventEmotion:comparison||id==='event-before'||id==='event-trajectories',eventGroup:!comparison&&['event-topics','event-relations'].includes(id),eventMode:!comparison&&id==='event-trajectories',eventAxes:!comparison&&id==='event-topics',frGroupMode:fr};
 for(const [key,show] of Object.entries(visible))$(key).parentElement.hidden=!show;
 $('eventCategories').hidden=id!=='event-topics';document.querySelectorAll('[data-reading-for]').forEach(el=>el.hidden=el.dataset.readingFor!==id);$('eventNote').hidden=comparison;$('eventAvailability').hidden=matrix;$('eventComparisonContext').hidden=!comparison;if(comparison){comparisonCoverage();document.querySelectorAll('#eventDetails .event-window span').forEach(el=>el.removeAttribute('title'));}else if(id==='event-before'){allPhaseCoverage();}else if(id==='event-trajectories'){trajectoryCoverage();}else if(matrix){matrixCoverage();}else if(['france','crisis-comparison','event-relations','event-before','event-trajectories'].includes(activePane?.id))eventRenderExtended();
 $('eventFilterHint').textContent=matrix?tr('Each row uses its own theme.'):'';
 $('eventFilterHint').hidden=!matrix;
 $('eventTopic').parentElement.hidden=!comparison&&id==='event-relations';
 $('eventTopicPrompt').hidden=true;
 document.querySelectorAll('.event-page [data-topic-required]').forEach(el=>el.hidden=$('eventTopic').value==='-1');document.querySelectorAll('.event-page [data-topic-prompt]').forEach(el=>el.hidden=$('eventTopic').value!=='-1');
}
window.addEventListener('hashchange',routeView);
$('eventTopic').addEventListener('change',()=>{if(activeSection?.classList.contains('event-page'))updateEventLayout(activePane?.id)});
// Reopening the current link should still go to the top.
document.querySelectorAll('.sidebar nav a,.view-tabs a').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)window.scrollTo({top:0,behavior:'smooth'});}));
document.querySelectorAll('details.reference-view').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)requestAnimationFrame(flushVisiblePlots);}));
window.addEventListener('resize',()=>requestAnimationFrame(flushVisiblePlots));
for(const button of document.querySelectorAll('#languageToggle button[data-lang]')){
 button.addEventListener('click',()=>{
  const lang=button.dataset.lang;
  if(lang===AM_LANG)return;
  const url=new URL(viewURL());url.searchParams.set('lang',lang);location.href=url.href;
 });
}
// Match the sidebar offset to the actual header height, including wrapped mobile controls.
const header=document.querySelector('.masthead');
function updateHeaderHeight(){if(header.getClientRects().length)document.documentElement.style.setProperty('--header-height',`${Math.ceil(header.getBoundingClientRect().height)}px`);}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(updateHeaderHeight).observe(header);
updateHeaderHeight();
// Local keyboard navigation: links are native and usable without pointer input.
routeView();

if(AM_LINK_INVALID) notify(AM_LANG==='fr'?'Certains paramètres du lien sont invalides : les valeurs disponibles ont été conservées.':'Some link parameters are invalid: available settings have been retained.');
