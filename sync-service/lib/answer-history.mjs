// Dated answer history for the encrypted GitHub mirror (accepted 1 December 2026).
// latest.enc.json carries a rolling window; closed Bali-time months are sealed once
// as history/answers-YYYY-MM.enc.json so the frequently rewritten file stays small.
export const VERSION=1, WINDOW_DAYS=40, GRACE_DAYS=7, KEEP_MONTHS=12;
export const COLUMNS=['id','at','task','target','firstResponse','correct','supported','responseMs','timingValid','practiceKind','challengeMode','retentionCheck','sessionId'];
export const MONTH_FORMAT='blitzword-answer-history-month-v1';
const DAY=86400000, BALI=8*3600000;
const iso=ms=>new Date(ms).toISOString();
export const slim=r=>COLUMNS.map(k=>r?.[k]===undefined?null:r[k]);
export const monthOf=at=>iso(Date.parse(at)+BALI).slice(0,7);
export function monthRange(month){const [y,m]=month.split('-').map(Number);return [Date.UTC(y,m-1,1)-BALI,Date.UTC(y,m,1)-BALI];}
const nextMonth=month=>monthOf(iso(monthRange(month)[1]));
export const monthFile=month=>'history/answers-'+month+'.enc.json';

// Answer events uploaded by the iPad; keys are JSON ["answer",id,at]. The prefix range
// stays on the primary key, so other event kinds are not read.
const PREFIX_FROM='["answer",', PREFIX_TO='["answer"-';
export async function answersFromDB(DB,id,from,to){
 const rows=(await DB.prepare("SELECT record_key,part,parts,data FROM progress_events WHERE device_id=? AND record_key>=? AND record_key<? AND json_extract(record_key,'$[2]')>=? AND json_extract(record_key,'$[2]')<? ORDER BY record_key,part").bind(id,PREFIX_FROM,PREFIX_TO,iso(from),iso(to)).all()).results;
 const out=[];let parts=[];
 const flush=()=>{if(!parts.length)return;const complete=parts.length===parts[0].parts&&parts.every((p,i)=>p.part===i);if(complete){try{const e=JSON.parse(parts.map(p=>p.data).join(''));if(e?.data)out.push(e.data);}catch{}}parts=[];};
 for(const r of rows){if(parts.length&&parts[0].record_key!==r.record_key)flush();parts.push(r);}
 flush();return out;
}
async function firstAnswerAt(DB,id){
 const row=await DB.prepare("SELECT MIN(json_extract(record_key,'$[2]')) AS first FROM progress_events WHERE device_id=? AND record_key>=? AND record_key<?").bind(id,PREFIX_FROM,PREFIX_TO).first();
 return row?.first||null;
}
const keyOf=row=>row[0]||row[1];
function collect(map,records,from,to){for(const r of records||[]){const t=Date.parse(r?.at);if(!r||!Number.isFinite(t)||t<from||t>=to)continue;const row=slim(r);map.set(keyOf(row),row);}}
const sorted=map=>[...map.values()].sort((a,b)=>String(a[1]).localeCompare(String(b[1]))||String(a[0]).localeCompare(String(b[0])));

// Earliest closed month not yet sealed: at least GRACE_DAYS after month end (late offline
// uploads), within the last KEEP_MONTHS, never before the first stored answer.
export function nextSealable(history,now){
 if(!history.firstAnswerAt)return null;
 const sealed=new Set((history.months||[]).map(m=>m.month));
 let month=[monthOf(history.firstAnswerAt),monthOf(iso(now-KEEP_MONTHS*31*DAY))].sort()[1];
 for(;monthRange(month)[1]+GRACE_DAYS*DAY<=now;month=nextMonth(month))if(!sealed.has(month))return month;
 return null;
}

export async function buildHistory(env,id,now,progress,previous){
 // Start at Bali midnight so the window (and the report) changes at most once a day.
 const from=Math.floor((now-WINDOW_DAYS*DAY+BALI)/DAY)*DAY-BALI, rebuild=previous?.version!==VERSION||!(now-Date.parse(previous.rebuiltAt)<DAY);
 const rows=new Map();let rebuiltAt=previous?.rebuiltAt||null,first=previous?.firstAnswerAt||null;
 if(rebuild){collect(rows,await answersFromDB(env.DB,id,from,now+DAY),from,Infinity);rebuiltAt=iso(now);first=await firstAnswerAt(env.DB,id);}
 else for(const row of previous.window?.rows||[])if(Date.parse(row[1])>=from)rows.set(keyOf(row),row);
 // The snapshot is the freshest source for the last ~500 answers.
 collect(rows,progress?.campaign?.battleRecords,from,Infinity);
 const firstRetained=(progress?.campaign?.battleRecords||[]).map(r=>r?.at).filter(Boolean).sort()[0]||null;
 return {version:VERSION,timezone:'Asia/Makassar',window:{days:WINDOW_DAYS,from:iso(from),columns:COLUMNS,rows:sorted(rows)},months:previous?.months||[],firstAnswerAt:[first,firstRetained].filter(Boolean).sort()[0]||null,rebuiltAt,
  limitations:'Answers are recognition-game answers with UTC timestamps; months follow Bali time. The window holds the last '+WINDOW_DAYS+' days; closed months are sealed once '+GRACE_DAYS+' days after month end, so answers uploaded later stay only in the Sites database. Answers before the first uploaded event survive only as totals in progress.archive. Response time is not oral reading speed.'};
}

export async function sealMonth(env,id,month,progress,now){
 const [from,to]=monthRange(month),rows=new Map();
 collect(rows,await answersFromDB(env.DB,id,from,to),from,to);
 collect(rows,progress?.campaign?.battleRecords,from,to);
 return {format:MONTH_FORMAT,month,timezone:'Asia/Makassar',from:iso(from),to:iso(to),sealedAt:iso(now),columns:COLUMNS,rows:sorted(rows)};
}
