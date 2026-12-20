'use strict';
const FREQUENCY_READY=(()=>{
  const d=window.AGORA_DATA,f=window.AGORA_FREQUENCIES;
  if(!f||!d||f.version!==3||f.run!==d.run||f.threshold!==.65||f.aggregation!=='segment_max'||f.valid!==d.valid||f.dated!==d.dated)return false;
  const key=(r,n)=>r.slice(0,n).join('|');
  const map=new Map(f.month.map(r=>[key(r,3),r]));
  const validCounts=(r,n,start,end)=>r.slice(start,end).every(v=>Number.isInteger(v)&&v>=0&&v<=n);
  if(map.size!==d.month.length||!d.month.every(r=>{const a=map.get(key(r,3));return a?.length===13&&a[3]===r[3]&&validCounts(a,a[3],4,13)}))return false;
  const p=new Map(f.eventRows.map(r=>[key(r,4),r])),w=new Map(f.weeks.map(r=>[key(r,4),r]));
  if(!d.eventRows.every(r=>p.get(key(r,4))?.slice(0,8).every((v,i)=>v===r[i]))||!d.weeks.every(r=>w.get(key(r,4))?.[4]===r[4]))return false;
  d.month=d.month.map(r=>map.get(key(r,3)));d.eventRows=f.eventRows;d.weeks=f.weeks;return true;
})();
// Missing compatible frequency data: preserve counts and agendas, suppress every emotional estimate.
if(!FREQUENCY_READY){const d=window.AGORA_DATA;d.month=d.month.map(r=>[...r.slice(0,4),...Array(9).fill(null)]);d.eventRows=d.eventRows.map(r=>[...r.slice(0,8),...Array(8).fill(null)]);d.weeks=d.weeks.map(r=>[...r.slice(0,5),...Array(8).fill(null)]);}
