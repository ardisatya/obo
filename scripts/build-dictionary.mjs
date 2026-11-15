import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';
const dir=path.resolve('resources');
await fs.mkdir(dir,{recursive:true});
const lockPath=path.join(dir,'dictionary-source.json');
let source;
try { source=JSON.parse(await fs.readFile(lockPath,'utf8')); } catch {
  const response=await fetch('https://api.github.com/repos/scriptin/jmdict-simplified/releases/latest');
  if(!response.ok)throw new Error('Cannot discover dictionary release: '+response.status);
  const release=await response.json();
  const asset=release.assets.find(a=>/^jmdict-eng-.*\.json\.tgz$/.test(a.name)) ?? release.assets.find(a=>/^jmdict-eng-.*\.json\.gz$/.test(a.name));
  if(!asset)throw new Error('English JMdict release asset not found.');
  source={version:release.tag_name,url:asset.browser_download_url,source:'https://github.com/scriptin/jmdict-simplified',license:'CC-BY-SA-4.0'};
}
console.log('Downloading JMdict',source.version);
const response=await fetch(source.url);
if(!response.ok)throw new Error('Dictionary download failed: '+response.status);
const archive=Buffer.from(await response.arrayBuffer());
const hash=createHash('sha256').update(archive).digest('hex');
if(source.sha256 && source.sha256!==hash)throw new Error('Dictionary checksum mismatch.');
source.sha256=hash;
const raw=gunzipSync(archive);
// The .tgz asset is a gzip-compressed tar. Read its regular JSON entry.
let json;
if(raw[0]===123)json=raw.toString('utf8');
else for(let offset=0;offset+512<raw.length;) {
  const name=raw.subarray(offset,offset+100).toString().replace(/\0.*$/s,'');
  const size=parseInt(raw.subarray(offset+124,offset+136).toString().replace(/\0/g,'').trim(),8)||0;
  if(name.endsWith('.json')) {json=raw.subarray(offset+512,offset+512+size).toString('utf8');break;}
  offset+=512+Math.ceil(size/512)*512;
}
if(!json)throw new Error('JSON dictionary missing.');
const data=JSON.parse(json);
await fs.writeFile(path.join(dir,'jmdict.json'),JSON.stringify(data));
await fs.writeFile(lockPath,JSON.stringify(source,null,2));
console.log('Dictionary ready:',data.words.length,'entries');
