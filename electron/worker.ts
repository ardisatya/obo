import { parentPort, workerData } from 'node:worker_threads';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { createHash } from 'node:crypto';
import { parseEpub } from './epub';
import { parseDictionary, findMatches, lookupTerms } from './dictionary';
import type { DictionaryEntry } from '../src/shared';

const db=new Database(path.join(workerData.dataPath,'dictionaries.sqlite'));
db.pragma('journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS dictionaries(id TEXT PRIMARY KEY,name TEXT,revision TEXT,count INTEGER,enabled INTEGER,builtin INTEGER);
CREATE TABLE IF NOT EXISTS entries(dictId TEXT,term TEXT,reading TEXT,pos TEXT,gloss TEXT,score INTEGER);
CREATE INDEX IF NOT EXISTS term_lookup ON entries(term);
CREATE INDEX IF NOT EXISTS reading_lookup ON entries(reading);`);
const insert=db.prepare('INSERT INTO entries VALUES(?,?,?,?,?,?)');
function initialize() {
  const source=JSON.parse(fs.readFileSync(path.join(workerData.resourcePath,'dictionary-source.json'),'utf8'));
  const existing=db.prepare("SELECT revision FROM dictionaries WHERE id='jmdict'").get() as any;
  if(existing?.revision===source.version)return;
  const data=JSON.parse(fs.readFileSync(path.join(workerData.resourcePath,'jmdict.json'),'utf8'));
  db.transaction(()=>{
    db.prepare("DELETE FROM entries WHERE dictId='jmdict'").run();
    let count=0;
    const applies=(restrictions:string[],text:string)=>!restrictions?.length || restrictions.includes('*') || restrictions.includes(text);
    for(const word of data.words) {
      const kanji=word.kanji.length?word.kanji.map((k:any)=>k.text):[''];
      for(const written of kanji) for(const kana of word.kana) {
        if(written && !applies(kana.appliesToKanji,written))continue;
        const senses=word.sense.filter((s:any)=>applies(s.appliesToKanji,written) && applies(s.appliesToKana,kana.text));
        const gloss=senses.flatMap((s:any)=>s.gloss.filter((g:any)=>g.lang==='eng').map((g:any)=>g.text));
        if(!gloss.length)continue;
        const pos=[...new Set(senses.flatMap((s:any)=>s.partOfSpeech))].join(' ');
        insert.run('jmdict',written||kana.text,kana.text,pos,JSON.stringify(gloss),kana.common?10:0);count++;
      }
    }
    db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,1,1)').run('jmdict','JMdict · Jepang–Inggris',source.version,count);
  })();
}
parentPort!.on('message',({id,operation,payload})=>{
  try {
    let result:unknown;
    if(operation==='init'){initialize();result=true;}
    else if(operation==='parse')result=parseEpub(fs.readFileSync(payload));
    else if(operation==='dictionaries')result=(db.prepare('SELECT * FROM dictionaries ORDER BY builtin DESC,name').all() as any[]).map(d=>({...d,enabled:!!d.enabled,builtin:!!d.builtin}));
    else if(operation==='toggle'){db.prepare('UPDATE dictionaries SET enabled=? WHERE id=?').run(payload.enabled?1:0,payload.id);}
    else if(operation==='import'){
      const parsed=parseDictionary(fs.readFileSync(payload));
      const dictId=createHash('sha256').update(parsed.name).digest('hex');
      db.transaction(()=>{db.prepare('DELETE FROM entries WHERE dictId=?').run(dictId);for(const e of parsed.entries)insert.run(dictId,e.term,e.reading,e.rules||e.pos,JSON.stringify(e.gloss),e.score??0);db.prepare('INSERT OR REPLACE INTO dictionaries VALUES(?,?,?,?,1,0)').run(dictId,parsed.name,parsed.revision,parsed.entries.length);})();
      result={name:parsed.name,count:parsed.entries.length,warnings:parsed.warnings};
    }
    else if(operation==='lookup'){
      const terms=lookupTerms(payload.text,payload.offset);
      const entries:DictionaryEntry[]=[];
      for(let i=0;i<terms.length;i+=400){const chunk=terms.slice(i,i+400);const placeholders=chunk.map(()=>'?').join(',');const rows=db.prepare(`SELECT e.*,d.name AS dictionary FROM entries e JOIN dictionaries d ON e.dictId=d.id WHERE d.enabled=1 AND (term IN (${placeholders}) OR reading IN (${placeholders})) ORDER BY e.score DESC LIMIT 500`).all(...chunk,...chunk) as any[];entries.push(...rows.map(r=>({...r,gloss:JSON.parse(r.gloss)})));}
      result=findMatches(payload.text,payload.offset,entries);
    }
    else throw new Error('Operasi tidak didukung.');
    parentPort!.postMessage({id,result});
  }catch(error){parentPort!.postMessage({id,error:error instanceof Error?error.message:'Pemrosesan gagal.'});}
});
