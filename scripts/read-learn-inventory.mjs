import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { unzipSync, strFromU8 } from 'fflate';
import { XMLParser } from 'fast-xml-parser';
import path from 'node:path';
const list=value=>value==null?[]:Array.isArray(value)?value:[value];
const text=value=>typeof value==='string'?value:typeof value==='number'?String(value):value?.['#text']??'';
const rich=value=>value?.t!=null?text(value.t):list(value?.r).map(run=>text(run.t)).join('');
export async function readInventory(filename){
 const bytes=await readFile(filename),files=unzipSync(bytes),parser=new XMLParser({ignoreAttributes:false,removeNSPrefix:true,parseTagValue:false,trimValues:false});
 const xml=name=>parser.parse(strFromU8(files[name]));
 const shared=files['xl/sharedStrings.xml']?list(xml('xl/sharedStrings.xml').sst.si).map(rich):[];
 const relationships=new Map(list(xml('xl/_rels/workbook.xml.rels').Relationships.Relationship).map(item=>[item['@_Id'],item['@_Target']]));
 const sheets={};
 for(const sheet of list(xml('xl/workbook.xml').workbook.sheets.sheet)){
  const target=relationships.get(sheet['@_id']);if(!target)throw Error('Missing worksheet relationship');
  const name=target.startsWith('/')?target.slice(1):path.posix.normalize('xl/'+target);
  sheets[sheet['@_name']]=list(xml(name).worksheet.sheetData.row).map(row=>Object.fromEntries(list(row.c).map(cell=>{
   const value=cell['@_t']==='s'?shared[Number(text(cell.v))]:cell['@_t']==='inlineStr'?rich(cell.is):text(cell.v);
   return [cell['@_r'].replace(/\d/g,''),value];
  })));
 }
 const grammar=sheets.Grammar.filter(row=>/^G\d{3}$/.test(row.A??'')).map(r=>({id:r.A,unitId:r.B,pattern:r.C,objectiveEn:r.D,strand:r.E,track:r.F==='Bridge / receptive'?'bridge':'core',prerequisite:r.G,textbook:r.H,workbook:r.I}));
 const vocabulary=sheets.Vocabulary.filter(r=>/^V\d{3}$/.test(r.A??'')).map(r=>({id:r.A,unitId:r.B,term:r.C,reading:r.D,meaningEn:r.E,readingPolicy:r.I,otherKanji:r.J??''}));
 const kanji=sheets.Kanji.filter(r=>/^K\d{3}$/.test(r.A??'')).map(r=>({id:r.A,unitId:r.B,character:r.C,meaningEn:r.D,on:r.E,kun:r.F,example:r.G,reading:r.H,reference:r.I,note:r.J}));
 const titles=['Perkenalan dan identitas','Benda dan kepemilikan','Angka, waktu, dan kalender','Rutinitas sehari-hari','Arah dan transportasi','Keluarga dan orang','Kesukaan dan deskripsi','Di restoran','Belanja dan jumlah','Pengalaman akhir pekan','Persiapan perjalanan','Berkegiatan bersama teman','Izin dan aturan','Rumah dan letak benda','Kegiatan yang sedang berlangsung','Keinginan dan tujuan','Keseharian di sekolah','Cuaca dan perbandingan','Kesehatan dan bantuan','Sehari di Jepang'];
 const units=sheets['Unit Map'].filter(r=>/^U\d{2}$/.test(r.A??'')).map((r,i)=>({id:r.A,titleJa:r.B,title:titles[i],scenarioEn:r.C,grammarTarget:Number(r.D),objectiveIds:grammar.filter(g=>g.unitId===r.A).map(g=>g.id),vocabularyIds:vocabulary.filter(v=>v.unitId===r.A).map(v=>v.id),kanjiIds:kanji.filter(k=>k.unitId===r.A).map(k=>k.id)}));
 if(units.length!==20||grammar.length!==132||vocabulary.length!==800||kanji.length!==100)throw Error('Inventory totals do not match approved132/800/100 across20 units');
 for(const [items,count] of [[units,20],[grammar,132],[vocabulary,800],[kanji,100]])if(new Set(items.map(item=>item.id)).size!==count)throw Error('Duplicate inventory ID');
 if(grammar.filter(g=>g.track==='bridge').length!==7)throw Error('Expected seven bridge objectives');
 for(const unit of units)if(unit.objectiveIds.length!==unit.grammarTarget||unit.vocabularyIds.length!==40||unit.kanjiIds.length!==5)throw Error('Unit coverage mismatch: '+unit.id);
 return {courseId:'jlpt-n5',version:'1.0.0',source:{file:path.basename(filename),sha256:createHash('sha256').update(bytes).digest('hex'),note:'Kurikulum editorial; bukan daftar resmi JLPT.'},units,grammar,vocabulary,kanji};
}
