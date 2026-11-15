// Offline extraction only. Source SVGs and their attribution/license ship unchanged.
import fs from 'node:fs';
import crypto from 'node:crypto';
const source=JSON.parse(fs.readFileSync('resources/kanjivg/source.json','utf8'));
const inventory=JSON.parse(fs.readFileSync('resources/learn/n5.json','utf8'));
const characters={};
for(const item of inventory.kanji){
 const file=`kanji/${item.character.codePointAt(0).toString(16).padStart(5,'0')}.svg`;
 const svg=fs.readFileSync(`resources/kanjivg/${file}`,'utf8');
 if(crypto.createHash('sha256').update(svg).digest('hex')!==source.sha256[file])throw Error('KanjiVG source checksum mismatch: '+file);
 const matches=[...svg.matchAll(/<path\b[^>]*\bid="kvg:[^"]+-s(\d+)"[^>]*\bd="([^"]+)"/g)];
 if(!matches.length||matches.some((match,index)=>Number(match[1])!==index+1))throw Error('Invalid KanjiVG stroke order: '+file);
 characters[item.character]=matches.map(match=>match[2]);
}
fs.mkdirSync('src/data',{recursive:true});
fs.writeFileSync('src/data/kanji-strokes.json',JSON.stringify({source:{project:source.project,copyright:source.copyright,license:source.license,licenseUrl:source.licenseUrl,url:source.url,commit:source.commit},characters},null,2)+'\n');
console.log(`Bundled ordered strokes for ${Object.keys(characters).length} kanji (offline).`);
