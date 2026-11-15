import { strFromU8 } from 'fflate';
import { readArchive } from './epub';
import type { DictionaryEntry } from '../src/shared';

type Candidate = { term: string; pos?: string };
const rules: [string,string,string][] = [];
const add = (base:string,pos:string,forms:string[]) => forms.forEach(form=>rules.push([form,base,pos]));
add('る','v1',['ました','ます','ません','ませんでした','なかった','ない','た','て','ている','ていた','ていました','ていない','れば','よう','られる','させる','ろ']);
const godan: [string,string,string,string,string,string][] = [['く','き','か','け','いて','いた'],['ぐ','ぎ','が','げ','いで','いだ'],['す','し','さ','せ','して','した'],['つ','ち','た','て','って','った'],['ぬ','に','な','ね','んで','んだ'],['ぶ','び','ば','べ','んで','んだ'],['む','み','ま','め','んで','んだ'],['る','り','ら','れ','って','った'],['う','い','わ','え','って','った']];
for(const [base,i,a,e,te,ta] of godan) {
  add(base,'v5',[i+'ます',i+'ました',i+'ません',i+'ませんでした',a+'ない',a+'なかった',e+'る',a+'れる',te,ta,...['いる','いた','います','いました','いない'].map(s=>te+s)]);
}
for(const stem of ['行','い'])add(stem+'く','v5k-s',[stem+'った',...['','いる','いた','います','いました','いない'].map(s=>stem+'って'+s)]);
add('する','vs',['した','して','します','しました','しない','しなかった','している','していた','していました','できる','させる']);
add('くる','vk',['きた','きて','きます','きました','こない','こなかった','きている','きていた']);
add('来る','vk',['来た','来て','来ます','来ました','来ない','来なかった','来ている','来ていた']);
add('い','adj-i',['かった','くない','くなかった','くて','ければ']);
export function deinflect(text:string): Candidate[] {
  const result:Candidate[]=[{term:text.normalize('NFKC')}];
  const seen=new Set<string>([text]);
  for(let i=0;i<result.length && i<100;i++) {
    const current=result[i];
    for(const [suffix,base,pos] of rules) {
      if(current.term.length<suffix.length || !current.term.endsWith(suffix)) continue;
      const next=current.term.slice(0,-suffix.length)+base;
      const key=next+'|'+pos;
      if(!seen.has(key) && result.length<120) {seen.add(key);result.push({term:next,pos});}
    }
  }
  return result;
}
function spans(text:string, offset?:number): string[] {
  if(offset==null) return [text.trim()];
  const out:string[]=[];
  const left=Math.max(0,offset-24),right=Math.min(text.length,offset+25);
  for(let start=left;start<=offset;start++) for(let end=offset+1;end<=right && end-start<=32;end++) {
    const span=text.slice(start,end);
    if(!/[\s。、！？「」『』（）\n]/.test(span))out.push(span);
  }
  return [...new Set(out)].sort((a,b)=>b.length-a.length);
}
export function lookupTerms(text:string,offset?:number): string[] {
  return [...new Set(spans(text,offset).flatMap(s=>deinflect(s).map(c=>c.term)))];
}
export function findMatches(text:string,offset:number|undefined,entries:DictionaryEntry[]):DictionaryEntry[] {
  const results:DictionaryEntry[]=[];
  const seen=new Set<string>();
  for(const span of spans(text,offset)) {
    for(const candidate of deinflect(span)) {
      for(const entry of entries) {
        if(entry.term!==candidate.term && entry.reading!==candidate.term)continue;
        const tags=entry.rules || entry.pos;
        if(candidate.pos && !tags.split(/[\s,;]+/).some(t=>t.startsWith(candidate.pos!)))continue;
        const id=entry.dictionary+'|'+entry.term+'|'+entry.reading+'|'+entry.gloss.join();
        if(seen.has(id))continue;
        seen.add(id);results.push({...entry,matched:span});
      }
    }
    if(results.length>=12)break;
  }
  return results.slice(0,20);
}
function plain(value:unknown,depth=0):string {
  if(depth>30)return '';
  if(typeof value==='string')return value;
  if(Array.isArray(value))return value.map(x=>plain(x,depth+1)).filter(Boolean).join(' ');
  if(value && typeof value==='object') {
    const v=value as any;
    if(v.type==='image' || v.tag==='img')return '';
    return plain(v.content ?? v.text ?? '',depth+1);
  }
  return '';
}
export function parseDictionary(bytes:Uint8Array):{name:string;revision:string;entries:DictionaryEntry[];warnings:string[]} {
  const files=readArchive(bytes);
  let index:any;
  try{index=JSON.parse(strFromU8(files['index.json']));}catch{throw new Error('ZIP kamus tidak memiliki index.json yang valid.');}
  if(index.format!==3 || typeof index.title!=='string')throw new Error('Gunakan kamus kosakata Yomitan format versi 3.');
  const entries:DictionaryEntry[]=[];
  for(const [name,data] of Object.entries(files)) {
    if(!/^term_bank_\d+\.json$/.test(name))continue;
    const bank=JSON.parse(strFromU8(data));
    if(!Array.isArray(bank))throw new Error('Term bank kamus tidak valid.');
    for(const row of bank) {
      if(!Array.isArray(row) || typeof row[0]!=='string' || typeof row[1]!=='string' || !Array.isArray(row[5]))throw new Error('Entri kamus tidak valid. Impor dibatalkan.');
      const gloss=row[5].map((g:unknown)=>plain(g)).filter(Boolean);
      entries.push({term:row[0],reading:row[1],pos:String(row[2]??''),rules:String(row[3]??''),score:Number(row[4])||0,gloss,dictionary:index.title});
      if(entries.length>2000000)throw new Error('Jumlah entri kamus terlalu besar.');
    }
  }
  if(!entries.length)throw new Error('ZIP tidak berisi entri kosakata term_bank versi 3.');
  return {name:index.title,revision:String(index.revision??''),entries,warnings:['Definisi ditampilkan sebagai teks. Media, pitch accent, dan frequency bank tidak diimpor.']};
}
