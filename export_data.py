"""Build browser data from one completed notebook 20 run. No raw speeches needed.
Usage: python export_data.py /path/to/run --output data/agora.js
"""
import argparse,json,math
from pathlib import Path
import pandas as pd
P=argparse.ArgumentParser();P.add_argument('run',type=Path);P.add_argument('--output',type=Path,default=Path(__file__).resolve().parent/'data/agora.js');a=P.parse_args();root=a.run;tab=root/'tables';m=json.loads((root/'analysis_metadata.json').read_text())
if m['data_status']!='real_model_outputs' or m['partial_allowed']:raise ValueError('A complete real notebook 20 run is required')
E=['Anger','Fear','Disgust','Sadness','Joy','Enthusiasm','Pride','Hope']; ec=['emo_'+e.lower() for e in E]; T=['Education','Technology','Health','Environment','Housing','Labor','Defense','Government Operations','Social Welfare','Other','Macroeconomics','Domestic Commerce','Civil Rights','International Affairs','Transportation','Immigration','Law and Crime','Agriculture','Foreign Trade','Culture','Public Lands','Energy','Mix']; C=['France','Italy','United States','United Kingdom']; G=['assemblee','senat','italia','us_congress','uk_commons']; ph=['Avant','Initiale','Intermédiaire','Tardive']; events={'Crise financière':'Global financial crisis','Brexit':'Brexit referendum','Gilets jaunes':'Yellow Vests movement','Premier confinement':'First COVID-19 lockdown','Réforme des retraites – 49.3':'Pension reform – Article 49.3','Dissolution':'Dissolution of the National Assembly','Présidentielle 2007 T2':'2007 presidential election – runoff','Présidentielle 2012 T2':'2012 presidential election – runoff','Présidentielle 2017 T2':'2017 presidential election – runoff','Présidentielle 2022 T2':'2022 presidential election – runoff','Législatives 2024 T2':'2024 legislative election – runoff'}; tr={'Italie':'Italy','États-Unis':'United States','Royaume-Uni':'United Kingdom','après − avant':'After − before','Colère':'Anger','Peur':'Fear','Dégoût':'Disgust','Tristesse':'Sadness','Joie':'Joy','Enthousiasme':'Enthusiasm','Fierté':'Pride','Espoir':'Hope','Assemblée nationale':'National Assembly','Sénat':'Senate','assemblee':'National Assembly','senat':'Senate','italia':'Italy · Parliament','uk_commons':'House of Commons','us_congress':'US Congress','période commune':'shared period','Éducation':'Education','Technologie':'Technology','Santé':'Health','Environnement':'Environment','Logement':'Housing','Emploi':'Labor','Défense':'Defense','Fonctionnement de l’État':'Government Operations','Protection sociale':'Social Welfare','Autres':'Other','Macroéconomie':'Macroeconomics','Commerce intérieur':'Domestic Commerce','Droits civiques':'Civil Rights','Relations internationales':'International Affairs','Transports':'Transportation','Justice et criminalité':'Law and Crime','Agriculture':'Agriculture','Commerce extérieur':'Foreign Trade','Terres publiques':'Public Lands','Énergie':'Energy','Mix — incertain':'Mix (uncertain)',**events};
def english(s):
 s=str(s)
 for k,v in sorted(tr.items(),key=lambda x:-len(x[0])):s=s.replace(k,v)
 return s
def read(n):return pd.read_csv(tab/(n+'.csv'))
def f(x):return round(float(x),7) if pd.notna(x) and math.isfinite(float(x)) else None
index={(x[0],x[2]):i for i,x in enumerate(m['events'])}; ev=[[events[x[0]],x[1],x[2]] for x in m['events']]; group=lambda x:{'Italie':'Italy','États-Unis':'United States','Royaume-Uni':'United Kingdom'}.get(x,x)
month=[]
for _,r in read('07_monthly_source_topic').iterrows():month.append([str(r.month)[:7],r.source,T.index(r.topic),int(r.n),*[f(r[k+'_sum']) for k in ec]])
assert sum(r[3] for r in month)==m['n_valid_dates'],'Monthly counts do not reconcile'
assert all(r[1] in G and all(x is not None for x in r[4:]) for r in month)
rows=[]
for name,topic in [('08_event_emotions',False),('08_event_themes_emotions',True)]:
 for _,r in read(name).iterrows():
  if r.level!=('source' if r.scope=='France' else 'country'):continue
  rows.append([index[(r.event,r.scope)],ph.index(r.phase),group(r.group),T.index(r.topic) if topic else -1,int(r.topic_n if topic else r.n),int(r.n),int(r.n_days),str(r.coverage_ok).lower()=='true',*[f(r[k]) for k in ec]])
weeks=[]
for _,r in read('08_event_weekly').iterrows():
 if r.level!=('source' if r.scope=='France' else 'country'):continue
 weeks.append([index[(r.event,r.scope)],group(r.group),int(r.week),-1 if r.topic=='All' else T.index(r.topic),int(r.n),*[f(r[k+'_sum']) for k in ec]])
ins=[]
# Use the statistical table, not the French prose summary; retain the same five rows per family.
s=read('09_tests_statistiques')
for _,g in s.groupby('family'):
 for _,r in g.sort_values(['candidate','q_bh','abs_effect'],ascending=[False,True,False]).head(5).iterrows():
  context=[]
  if pd.notna(r.get('event')):context.append(english(r.event)+' ('+str(r.get('scope',''))+')')
  else:context.append('Shared period '+m['common_start'][:10]+' to '+m['common_end'][:10])
  if pd.notna(r.get('topic')):context.append(english(r.topic))
  metric=next((e for e,k in zip(E,ec) if k==r.variable),english(r.variable));unit={'score/an':'score/year','pp/an':'pp/year'}.get(r.unit,r.unit)
  ins.append(dict(metric=metric,a=english(r.group_a),b=english(r.group_b),context=' · '.join(context),effect=f(r.effect),unit=unit,low=f(r.ci_low),high=f(r.ci_high),q=f(r.q_bh),n=int(r.n_time),candidate=str(r.candidate).lower()=='true'))
cov=[[r.source,str(r.start)[:10],str(r.end)[:10]] for _,r in read('01_couverture_sources').iterrows()]
d=dict(status='real',run=m['run_id'],common=[m['common_start'][:7],m['common_end'][:7]],minN=m['min_n'],minWeekN=m['min_week_n'],threshold=m['threshold'],countries=C,emotions=E,topics=T,groups=G,coverage=cov,valid=m['n_valid'],dated=m['n_valid_dates'],month=month,events=ev,phases=['Before','Initial','Intermediate','Late'],eventRows=rows,weeks=weeks,insights=ins)
a.output.parent.mkdir(parents=True,exist_ok=True);a.output.write_text('window.AGORA_DATA='+json.dumps(d,ensure_ascii=False,separators=(',',':'),allow_nan=False).replace('</','<\\/')+';',encoding='utf-8');print(f'{a.output}: {a.output.stat().st_size/1e6:.2f} MB; {len(month):,} monthly aggregates, {len(rows):,} phase rows, {len(weeks):,} weekly rows, {len(ins)} findings')
