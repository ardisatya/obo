import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { displayName, suggestedBookName } from '../src/book-name';
import type { ImportPreview, ImportResult, ParsedBook } from '../src/shared';
import type { Store } from './store';

type Pending = { token:string; id:string; bytes:Buffer; book:ParsedBook };
/** One bounded, uncommitted import per window. The renderer never receives paths or parsed content. */
export class EpubImports {
  private pending?:Pending;
  private busy=false;
  private generation=0;
  constructor(private store:Store, private folder:string, private parse:(filename:string)=>Promise<ParsedBook>) {}
  async prepare(filename:string):Promise<ImportPreview> {
    if(this.busy || this.pending)throw new Error('Selesaikan atau batalkan impor EPUB yang sedang terbuka.');
    this.busy=true;
    const generation=this.generation;
    let temporary:string|undefined;
    try {
      if(path.extname(filename).toLowerCase()!=='.epub')throw new Error('Pilih file dengan ekstensi .epub.');
      const stat=await fs.stat(filename);
      if(!stat.isFile())throw new Error('Pilih file EPUB yang valid.');
      if(stat.size>128*1024*1024)throw new Error('EPUB terlalu besar (maksimal 128 MB).');
      const bytes=await fs.readFile(filename);
      if(bytes.length>128*1024*1024)throw new Error('EPUB terlalu besar (maksimal 128 MB).');
      const id=createHash('sha256').update(bytes).digest('hex');
      if(this.store.books().some(book=>book.id===id))return {duplicate:true,id};
      const token=randomUUID();temporary=path.join(this.folder,`.import-${token}.epub`);
      await fs.writeFile(temporary,bytes,{flag:'wx'});
      const book=await this.parse(temporary);
      if(generation!==this.generation)throw new Error('Impor dibatalkan karena halaman dimuat ulang. Pilih file EPUB kembali.');
      this.pending={token,id,bytes,book};
      return {duplicate:false,token,title:book.title,author:book.author,filename:path.basename(filename),suggestedName:suggestedBookName(book.title,path.basename(filename))};
    } finally {
      if(temporary)await fs.unlink(temporary).catch(()=>{});
      this.busy=false;
    }
  }
  async confirm(token:string,name:string):Promise<ImportResult> {
    if(this.busy || !this.pending || this.pending.token!==token)throw new Error('Impor ini sudah ditutup. Pilih file EPUB kembali.');
    const title=displayName(name),pending=this.pending;
    this.busy=true;
    try {
      if(this.store.books().some(book=>book.id===pending.id)){this.pending=undefined;return {id:pending.id,duplicate:true};}
      const filename=path.join(this.folder,pending.id+'.epub');
      try {await fs.writeFile(filename,pending.bytes);this.store.addBook(pending.id,{...pending.book,title});}
      catch(error){await fs.unlink(filename).catch(()=>{});throw error;}
      this.pending=undefined;return {id:pending.id,duplicate:false};
    } finally {this.busy=false;}
  }
  async cancel(token:string):Promise<void> {
    if(this.busy)throw new Error('Tunggu proses impor selesai.');
    if(this.pending?.token===token)this.pending=undefined;
  }
  /** The owning renderer lost its dialog/token; discard it and invalidate late parsing. */
  invalidate():void {this.generation++;this.pending=undefined;}
}
