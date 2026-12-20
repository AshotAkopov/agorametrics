'use strict';
// Fixed script order, independent of data and URL parameters. No dynamic code evaluation.
(async function bootAgoraMetrics() {
    const scripts = [
        'assets/plotly.min.js', 'assets/validation.js', 'assets/i18n.js',
        'assets/frequencies.js', 'assets/app.js', 'assets/extended.js',
        'assets/pro.js', 'assets/relations.js', 'assets/explorers.js', 'assets/navigation.js'
    ];
    const integer = n => Number.isSafeInteger(n) && n >= 0;
    const object = x => x !== null && typeof x === 'object' && !Array.isArray(x);
    const text = x => typeof x === 'string' && x.length > 0 && x.length <= 200 && !/[<>\u0000-\u001f\u007f]/u.test(x);
    const month = x => typeof x === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(x);
    const date = x => typeof x === 'string' && /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString().slice(0,10) === x;
    const unique = (rows, key) => new Set(rows.map(key)).size === rows.length;
    const list = (v, size) => Array.isArray(v) && v.length === size && v.every(text) && unique(v,x=>x);
    const rows = (v, width, check, key) => Array.isArray(v) && v.length > 0 && v.every(r=>Array.isArray(r)&&r.length===width&&check(r))&&unique(v,key);
    const key = n => r => r.slice(0,n).join('|');
    const topic = (v,d) => Number.isInteger(v)&&v>=-1&&v<d.topics.length;
    const group = (v,d) => d.countries.includes(v)||['assemblee','senat'].includes(v);
    const phasePrefix = (r,d) => integer(r[0])&&r[0]<d.events.length&&integer(r[1])&&r[1]<4&&group(r[2],d)&&topic(r[3],d)&&r.slice(4,7).every(integer)&&r[4]<=r[5]&&typeof r[7]==='boolean';
    const weekPrefix = (r,d) => integer(r[0])&&r[0]<d.events.length&&group(r[1],d)&&Number.isInteger(r[2])&&topic(r[3],d)&&integer(r[4]);
    function validBase(d) {
        if (!object(d) || d.status !== 'real' || !text(d.run) || !integer(d.valid) || !integer(d.dated) || !d.dated || d.dated > d.valid || !integer(d.minN) || !d.minN || !integer(d.minWeekN) || !d.minWeekN || d.threshold !== .60) return false;
        if (!list(d.countries,4) || d.countries.join('|')!=='France|Italy|United States|United Kingdom' || !list(d.groups,5) || d.groups.join('|')!=='assemblee|senat|italia|us_congress|uk_commons' || !list(d.emotions,8) || d.emotions.join('|')!=='Anger|Fear|Disgust|Sadness|Joy|Enthusiasm|Pride|Hope' || !list(d.topics,23) || d.topics.join('|')!=='Education|Technology|Health|Environment|Housing|Labor|Defense|Government Operations|Social Welfare|Other|Macroeconomics|Domestic Commerce|Civil Rights|International Affairs|Transportation|Immigration|Law and Crime|Agriculture|Foreign Trade|Culture|Public Lands|Energy|Mix' || !list(d.phases,4) || d.phases.join('|')!=='Before|Initial|Intermediate|Late' || !Array.isArray(d.common) || d.common.length!==2 || !d.common.every(month) || d.common[0]>d.common[1]) return false;
        if (!rows(d.coverage,3,r=>d.groups.includes(r[0])&&date(r[1])&&date(r[2])&&r[1]<=r[2],key(1)) || !Array.isArray(d.events) || !d.events.length || !d.events.every(r=>Array.isArray(r)&&r.length===3&&text(r[0])&&date(r[1])&&['France','international'].includes(r[2]))) return false;
        return rows(d.month,4,r=>month(r[0])&&d.groups.includes(r[1])&&integer(r[2])&&r[2]<d.topics.length&&integer(r[3])&&r[3]>0,key(3)) && d.month.reduce((s,r)=>s+r[3],0)===d.dated && rows(d.eventRows,8,r=>phasePrefix(r,d),key(4)) && rows(d.weeks,5,r=>weekPrefix(r,d),key(4));
    }
    function validFrequency(f,d) {
        if (!object(f)||f.version!==3||f.run!==d.run||f.threshold!==.65||f.aggregation!=='segment_max'||f.valid!==d.valid||f.dated!==d.dated) return false;
        const rates = r => r.slice(8).every(v=>v===null||(Number.isFinite(v)&&v>=0&&v<=100));
        return rows(f.month,13,r=>month(r[0])&&d.groups.includes(r[1])&&integer(r[2])&&r[2]<d.topics.length&&integer(r[3])&&r[3]>0&&r.slice(4).every(v=>integer(v)&&v<=r[3]),key(3)) && rows(f.eventRows,16,r=>phasePrefix(r,d)&&rates(r),key(4)) && rows(f.weeks,13,r=>weekPrefix(r,d)&&r.slice(5).every(v=>integer(v)&&v<=r[4]),key(4));
    }
    function validRelations(r,d) {
        return object(r)&&r.run===d.run&&Array.isArray(r.period)&&r.period.join('|')===d.common.join('|')&&object(r.counts)&&Object.keys(r.counts).length===d.countries.length&&d.countries.every(g=>integer(r.counts[g]))&&d.countries.reduce((n,g)=>n+r.counts[g],0)===d.valid;
    }
    async function read(name) {
        const response = await fetch('data/'+name+'.json', {credentials:'same-origin', redirect:'error'});
        if (!response.ok) throw Error('HTTP '+response.status+' for '+name);
        const raw = await response.text();
        if (raw.length > 20_000_000) throw Error('Data file too large');
        return JSON.parse(raw);
    }
    async function optional(name) {
        try { return await read(name); } catch { return null; }
    }
    function load(src) {
        return new Promise((resolve,reject)=>{
            const el=document.createElement('script'); el.src=src;
            if(src==='assets/plotly.min.js') el.integrity='sha384-SsOMajmLeeY81sOzGCn88NjTdDwa+nz3Lb1ZNouSdXAz5TBsvD+Pwgf1Iqtxns6c';
            el.onload=resolve; el.onerror=()=>reject(Error('Script unavailable: '+src));
            document.head.append(el);
        });
    }
    try {
        const [d,f,r] = await Promise.all([read('agora'),optional('frequencies'),optional('relations')]);
        if (!validBase(d)) throw Error('Invalid base data');
        window.AGORA_DATA=d;
        window.AGORA_FREQUENCIES=validFrequency(f,d)?f:null;
        window.AGORA_RELATIONS=validRelations(r,d)?r:null;
        let runtimeError=null;
        const onError=event=>{ if(event.error) runtimeError=event.error; };
        window.addEventListener('error',onError);
        try {
            for (const src of scripts) {
                await load(src);
                if(runtimeError) throw runtimeError;
            }
        } finally { window.removeEventListener('error',onError); }
        window.AGORA_BOOT='ready';
    } catch (error) {
        window.AGORA_BOOT='failed';
        const status=document.getElementById('status');
        status.hidden=false; status.setAttribute('role','alert');
        status.textContent='Impossible de charger les données ou les scripts. / Unable to load data or scripts.';
        for(const section of document.querySelectorAll('main > section')) section.hidden=true;
        console.error('AgoraMetrics initialization failed:',error);
    }
})();
