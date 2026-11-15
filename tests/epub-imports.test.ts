import { afterEach, expect, it, vi } from 'vitest';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { Store } from '../electron/store';
import { EpubImports } from '../electron/epub-imports';
import { displayName, suggestedBookName } from '../src/book-name';

const cleanups:(()=>Promise<void>)[]=[];
afterEach(async()=>{for(const clean of cleanups.splice(0))await clean();});
async function setup(){
 const root=await mkdtemp(path.join(os.tmpdir(),'obo-import-')),folder=path.join(root,'books'),filename=path.join(root,'source.epub');
 const {mkdir}=await import('node:fs/promises');await mkdir(folder);await writeFile(filename,'original epub bytes');
 const store=new Store(':memory:');cleanups.push(async()=>{store.db.close();await rm(root,{recursive:true,force:true});});
 const imports=new EpubImports(store,folder,async()=>({title:'元の題名',author:'Author',toc:[],chapters:[{id:'c',path:'c.xhtml',title:'Chapter',html:'<p>猫</p>',text:'猫'}]}));
 return {imports,store,folder,filename};
}
it('validates Unicode display names without breaking astral characters',()=>{
 expect(displayName('  私の本 📚  ')).toBe('私の本 📚');expect(displayName('📚'.repeat(200))).toHaveLength(400);
 for(const invalid of ['', '  ', 'x\ny','a'.repeat(201),'\u0000'])expect(()=>displayName(invalid)).toThrow();
 expect(suggestedBookName('📚'.repeat(201),'file.epub')).toBe('📚'.repeat(200));
 expect(suggestedBookName(' \n ','my-book.epub')).toBe('my-book');
});
it('prepares and cancels without creating a library entry or retaining a file',async()=>{
 const {imports,store,filename,folder}=await setup();const preview=await imports.prepare(filename);
 expect(preview).toMatchObject({duplicate:false,title:'元の題名',filename:'source.epub'});expect(store.books()).toHaveLength(0);
 if(preview.duplicate)throw Error('unexpected');await imports.cancel(preview.token);
 expect(await readdir(folder)).toEqual([]);await expect(imports.confirm(preview.token,'Name')).rejects.toThrow();
});
it('commits a selected name, preserves bytes and duplicate identity, and keeps existing progress/name',async()=>{
 const {imports,store,filename,folder}=await setup();const preview=await imports.prepare(filename);if(preview.duplicate)throw Error('unexpected');
 const result=await imports.confirm(preview.token,'  Bacaan pertamaku 📚  ');
 expect(store.book(result.id).title).toBe('Bacaan pertamaku 📚');expect(await readFile(path.join(folder,result.id+'.epub'),'utf8')).toBe('original epub bytes');
 const locator={chapter:'c.xhtml',block:'b0',offset:0,quote:'猫'};store.progress(result.id,locator);
 expect(await imports.prepare(filename)).toEqual({duplicate:true,id:result.id});expect(store.book(result.id)).toMatchObject({title:'Bacaan pertamaku 📚',progress:locator});
});
it('retains preview after invalid confirmation and rejects overlapping import requests',async()=>{
 const {imports,filename}=await setup();const preview=await imports.prepare(filename);if(preview.duplicate)throw Error('unexpected');
 await expect(imports.prepare(filename)).rejects.toThrow();await expect(imports.confirm(preview.token,'   ')).rejects.toThrow();
 expect(await imports.confirm(preview.token,'Valid')).toMatchObject({duplicate:false});
});
it('cleans failed persistence and allows the same pending import to be retried',async()=>{
 const {imports,store,filename,folder}=await setup();const preview=await imports.prepare(filename);if(preview.duplicate)throw Error('unexpected');
 vi.spyOn(store,'addBook').mockImplementationOnce(()=>{throw Error('Disk failure');});
 await expect(imports.confirm(preview.token,'Buku')).rejects.toThrow('Disk failure');expect(await readdir(folder)).toEqual([]);expect(store.books()).toHaveLength(0);
 expect(await imports.confirm(preview.token,'Buku')).toMatchObject({duplicate:false});
});
it('cleans parsing failures and rejects concurrent prepares before a pending preview exists',async()=>{
 const {store,filename,folder}=await setup();let reject!:(error:Error)=>void;
 const imports=new EpubImports(store,folder,()=>new Promise((_,no)=>{reject=no;}));
 const first=imports.prepare(filename);const rejected=expect(first).rejects.toThrow('Invalid EPUB');
 await expect(imports.prepare(filename)).rejects.toThrow('Selesaikan');
 await vi.waitFor(()=>expect(reject).toBeTypeOf('function'));reject(Error('Invalid EPUB'));await rejected;
 expect(await readdir(folder)).toEqual([]);expect(store.books()).toHaveLength(0);
 await expect(imports.prepare(filename+'.txt')).rejects.toThrow('.epub');
});
it('invalidates pending previews and late parse results when the owning renderer reloads',async()=>{
 const {imports,store,filename,folder}=await setup();const preview=await imports.prepare(filename);if(preview.duplicate)throw Error('unexpected');
 imports.invalidate();await expect(imports.confirm(preview.token,'Old')).rejects.toThrow('sudah ditutup');
 let resolve!:(book:any)=>void;const delayed=new EpubImports(store,folder,()=>new Promise(yes=>{resolve=yes;}));
 const job=delayed.prepare(filename);const rejected=expect(job).rejects.toThrow('dimuat ulang');
 await vi.waitFor(()=>expect(resolve).toBeTypeOf('function'));delayed.invalidate();resolve({title:'Late',author:'',chapters:[],toc:[]});await rejected;
 expect(await readdir(folder)).toEqual([]);expect(store.books()).toHaveLength(0);
 expect(await imports.prepare(filename)).toMatchObject({duplicate:false});
});
