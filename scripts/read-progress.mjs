#!/usr/bin/env node
// Node 22+. The key is read from stdin (never put it in a URL or command argument).
// Usage: read-progress.mjs [encrypted-file] [--months N] [--latest-only]
// By default the sealed monthly answer files listed in history.months (last 12 months)
// are fetched too and merged with the rolling window into history.combined.
import {decryptReport} from '../sync-service/lib/github-mirror.mjs';
import {MONTH_FORMAT,KEEP_MONTHS} from '../sync-service/lib/answer-history.mjs';
import {readFile} from 'node:fs/promises';
const RAW='https://raw.githubusercontent.com/Ikarus-eth/Blitzword_app/refs/heads/progress-data/';
const args=process.argv.slice(2),flag=name=>args.includes(name);
const monthsIndex=args.indexOf('--months'),monthCount=monthsIndex>=0?Number(args[monthsIndex+1]):KEEP_MONTHS;
const path=args.find((a,i)=>!a.startsWith('--')&&i!==monthsIndex+1);
const input=[];for await(const chunk of process.stdin)input.push(chunk);
const secret=Buffer.concat(input).toString().trim();
async function fetchEnvelope(file){
 const response=await fetch(RAW+file+'?fresh='+Date.now(),{cache:'no-store'});
 if(!response.ok)throw new Error('Encrypted file fetch failed: '+response.status);
 return response.json();
}
try {
 if(!Number.isInteger(monthCount)||monthCount<0)throw new Error('--months needs a whole number');
 const report=await decryptReport(path?JSON.parse(await readFile(path,'utf8')):await fetchEnvelope('latest.enc.json'),secret);
 const h=report.history;
 if(h&&!path&&!flag('--latest-only')){
  const now=new Date(Date.now()+8*3600000),earliest=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-monthCount,1)).toISOString().slice(0,7);
  const rows=new Map(),loaded=[],missing=[];
  for(const m of (h.months||[]).filter(m=>m.file&&m.month>=earliest)){
   try{const month=await decryptReport(await fetchEnvelope(m.file),secret);if(month.format!==MONTH_FORMAT||month.month!==m.month)throw new Error('unexpected content');for(const r of month.rows)rows.set(r[0]||r[1],r);loaded.push(m.month);}
   catch(error){missing.push({month:m.month,error:error.message});}
  }
  for(const r of h.window?.rows||[])rows.set(r[0]||r[1],r);
  h.combined={columns:h.window?.columns,loadedMonths:loaded,missingMonths:missing,rows:[...rows.values()].sort((a,b)=>String(a[1]).localeCompare(String(b[1])))};
 }
 process.stdout.write(JSON.stringify(report,null,2)+'\n');
}catch(error){process.stderr.write('Progress could not be read: '+error.message+'\n');process.exitCode=1;}
