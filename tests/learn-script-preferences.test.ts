import {expect,it} from 'vitest';
import {mkdtemp,rm} from 'node:fs/promises';
import os from 'node:os';import path from 'node:path';
import {Store} from '../electron/store';
it('defaults old preferences to Kanji and retains mode and reading preferences across restart',async()=>{
 const directory=await mkdtemp(path.join(os.tmpdir(),'obo-script-preferences-')),filename=path.join(directory,'obo.sqlite');
 let store=new Store(filename);
 try{
  store.db.prepare("INSERT OR REPLACE INTO settings VALUES('preferences',?)").run(JSON.stringify({theme:'dark',fontSize:28,lineHeight:2.3,width:38}));
  expect(store.preferences()).toMatchObject({learnScript:'kanji',theme:'dark',fontSize:28,lineHeight:2.3,width:38});
  store.savePreferences({learnScript:'kana',language:'en'});store.db.close();store=new Store(filename);
  expect(store.preferences()).toMatchObject({learnScript:'furigana',language:'en',theme:'dark',fontSize:28,lineHeight:2.3,width:38});
 }finally{store.db.close();await rm(directory,{recursive:true,force:true});}
});
