'use strict';
// URL input is untrusted. Keep the existing share format; ignore duplicate keys.
let AM_LINK_INVALID = false;
const AM_PARAMS = (() => {
    const result = new URLSearchParams();
    if (location.search.length > 32768) { AM_LINK_INVALID=true; return result; }
    const input = new URLSearchParams(location.search);
    const allowed = new Set(['lang','eventScope','event','compareEventA','compareEventB','phase','eventBaseline','eventTopic','eventEmotion','eventGroup','eventMode','eventAxes','frGroupMode','relationCountry','relationOther','relationMix','eventOther','eventMix','explorers']);
    for (const key of allowed) {
        const values = input.getAll(key);
        if (values.length !== 1) { if(values.length) AM_LINK_INVALID=true; continue; }
        const value = values[0];
        if (value.length > (key==='explorers'?16384:120)) { AM_LINK_INVALID=true; continue; }
        if (key !== 'explorers' && /[<>\u0000-\u001f\u007f]/u.test(value)) { AM_LINK_INVALID=true; continue; }
        if (['relationOther','relationMix','eventOther','eventMix'].includes(key) && !['true','false'].includes(value)) { AM_LINK_INVALID=true; continue; }
        result.set(key,value);
    }
    return result;
})();
function amExplorerParams() {
    const out=Object.create(null);
    try {
        const obj=JSON.parse(AM_PARAMS.get('explorers')||'{}');
        if (!obj || typeof obj!=='object' || Array.isArray(obj)) { AM_LINK_INVALID=true; return out; }
        for (const id of ['emotionTrend','emotionBars','emotionRadar','topicBars','topicRadar','topicAtlas']) {
            if (!Object.hasOwn(obj,id)) continue;
            const source=obj[id];
            if (!source || typeof source!=='object' || Array.isArray(source)) { AM_LINK_INVALID=true; continue; }
            const dest=Object.create(null);
            for(const k of ['level','start','end','atlasGroup']) if(Object.hasOwn(source,k)&&typeof source[k]==='string'&&source[k].length<=120) dest[k]=source[k];
            if (Object.hasOwn(source,'year')&&typeof source.year==='boolean') dest.year=source.year;
            if (Object.hasOwn(source,'t')&&Number.isSafeInteger(source.t)) dest.t=source.t;
            for(const k of ['gs','dims']) if(Object.hasOwn(source,k)&&Array.isArray(source[k])&&source[k].length<=64) dest[k]=source[k].filter(v=>k==='gs'?typeof v==='string'&&v.length<=120:Number.isSafeInteger(v));
            out[id]=dest;
        }
    } catch { AM_LINK_INVALID=true; /* Invalid JSON: retain default selections. */ }
    return out;
}
function amCsvCell(value) {
    // Preserve actual numeric values, including negative values. Text is not a formula.
    let text=String(value??'');
    if (typeof value !== 'number' && (/^[\s\uFEFF]*[=+\-@＝＋－＠]/u.test(text)||/^[\t\r\n]/u.test(text))) text="'"+text;
    return '"'+text.replaceAll('"','""')+'"';
}
