import { unzipSync, strFromU8 } from 'fflate';
import { XMLParser } from 'fast-xml-parser';
import * as parse5 from 'parse5';
import sanitizeHtml from 'sanitize-html';
import path from 'node:path';
import type { ParsedBook, Chapter, TocItem } from '../src/shared';

const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '', removeNSPrefix: true, processEntities: false });
const list = (x: any): any[] => x == null ? [] : Array.isArray(x) ? x : [x];
const value = (x: any): string => typeof x === 'object' ? String(x?.['#text'] ?? '') : String(x ?? '');
export function readArchive(bytes: Uint8Array, maxSize = 300 * 1024 * 1024) {
  if (bytes.byteLength > 128 * 1024 * 1024) throw new Error('File terlalu besar (maksimal 128 MB).');
  let total = 0, count = 0;
  try {
    return unzipSync(bytes, { filter(file) {
      const name = file.name.replaceAll('\\', '/');
      if (name.startsWith('/') || /^[a-z]:/i.test(name) || name.split('/').includes('..') || name.includes('\0')) throw new Error('Path arsip tidak aman.');
      total += file.originalSize;
      if (++count > 30000 || total > maxSize || file.originalSize > 40 * 1024 * 1024) throw new Error('Isi arsip terlalu besar.');
      return true;
    } });
  } catch (error) { throw new Error(error instanceof Error && /besar|aman/.test(error.message) ? error.message : 'Arsip EPUB/ZIP rusak atau tidak valid.'); }
}
function resolve(base: string, href: string): string {
  if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(href)) return '';
  try {
    const decoded = decodeURIComponent(href.split('#')[0].split('?')[0]);
    if (decoded.includes('\\') || decoded.includes('\0')) return '';
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(base), decoded));
    return resolved.startsWith('../') || resolved.startsWith('/') ? '' : resolved;
  } catch { return ''; }
}
function linkFragment(href: string): string {
  const hash=href.indexOf('#');
  if(hash<0)return '';
  const encoded=href.slice(hash+1);
  try{return decodeURIComponent(encoded);}catch{return encoded;}
}
function parseXml(content: string) {
  if (/<!ENTITY|<!DOCTYPE[^>]*\[/i.test(content)) throw new Error('Deklarasi entitas XML tidak didukung.');
  // EPUB2 NCX commonly declares an external DTD. Discard it; never load it.
  return xml.parse(content.replace(/<!DOCTYPE[^>]*>/gi,''));
}
export function baseText(node: any): string {
  if (node.nodeName === 'rt' || node.nodeName === 'rp') return '';
  if (node.nodeName === '#text') return node.value;
  if (node.nodeName === 'br') return '\n';
  return (node.childNodes ?? []).map(baseText).join('');
}
export function getBlocks(html: string): {id: string; text: string}[] {
  const blocks: {id: string; text: string}[] = [];
  function walk(node: any) {
    const id = node.attrs?.find((a: any) => a.name === 'data-block')?.value;
    if (id) blocks.push({id, text:baseText(node)});
    else (node.childNodes ?? []).forEach(walk);
  }
  walk(parse5.parseFragment(html));
  return blocks;
}
export function parseEpub(bytes: Uint8Array): ParsedBook {
  const files = readArchive(bytes);
  const read = (name: string) => files[name] ? strFromU8(files[name]) : '';
  if (!files['META-INF/container.xml']) throw new Error('File ini bukan EPUB yang valid.');
  const root = list(parseXml(read('META-INF/container.xml')).container?.rootfiles?.rootfile)[0]?.['full-path'];
  if (!root || !files[root]) throw new Error('Manifest EPUB tidak ditemukan.');
  const pkg = parseXml(read(root)).package;
  const metadata = pkg?.metadata ?? {};
  if (JSON.stringify(metadata).includes('pre-paginated')) throw new Error('EPUB fixed-layout belum didukung. Gunakan EPUB reflowable.');
  const items = list(pkg?.manifest?.item);
  const manifest = new Map<string, any>(items.map(i => [resolve(root, i.href ?? ''), i]));
  const encryption=read('META-INF/encryption.xml');
  if(encryption){
    for(const entry of list(parseXml(encryption).encryption?.EncryptedData)){
      const target=resolve('container',String(entry.CipherData?.CipherReference?.URI ?? ''));
      const type=manifest.get(target)?.['media-type'] ?? '';
      // Normalized reading uses the application font, so embedded font obfuscation is unused.
      const font=/^(font\/(otf|ttf|woff2?|sfnt)|application\/(vnd\.ms-opentype|x-font-(opentype|ttf)|font-sfnt|font-woff))$/.test(type);
      if(entry.EncryptionMethod?.Algorithm!=='http://www.idpf.org/2008/embedding' || !font || !files[target])throw new Error('EPUB terenkripsi/DRM belum didukung. Gunakan EPUB tanpa DRM.');
    }
  }
  const image = (name: string): string => {
    const type = manifest.get(name)?.['media-type'];
    if (!/^image\/(png|jpeg|gif|webp|avif)$/.test(type ?? '') || !files[name]) return '';
    return `data:${type};base64,${Buffer.from(files[name]).toString('base64')}`;
  };
  const chapterItems = list(pkg?.spine?.itemref).filter(i => i.linear !== 'no').map(i=>items.find(item=>item.id===i.idref)).filter(Boolean);
  const chapters: Chapter[] = [];
  for (const item of chapterItems) {
    if (!/xhtml|html/.test(item['media-type'] ?? '')) continue;
    const name = resolve(root, item.href);
    if (!files[name]) throw new Error('Salah satu bab EPUB hilang dari arsip.');
    const raw = read(name);
    const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    let clean = sanitizeHtml(bodyMatch?.[1] ?? raw, {
      allowedTags: ['p','div','section','article','h1','h2','h3','h4','h5','h6','span','ruby','rb','rt','rp','em','strong','i','b','u','s','small','sup','sub','br','hr','blockquote','pre','code','ul','ol','li','dl','dt','dd','a','img','figure','figcaption','table','thead','tbody','tr','th','td'],
      allowedAttributes: {'*':['id','lang'], a:['data-target','data-fragment'], img:['src','alt'], td:['colspan','rowspan'], th:['colspan','rowspan']},
      allowedSchemes: ['data'], allowedSchemesAppliedToAttributes:['src'],
      transformTags: {
        img: (_tag, attrs) => ({tagName:'img', attribs:{src:image(resolve(name,attrs.src ?? '')),alt:attrs.alt ?? ''}}),
        a: (_tag, attrs) => ({tagName:'a',attribs:{'data-target': attrs.href?.startsWith('#') ? name : resolve(name,attrs.href ?? ''),'data-fragment':linkFragment(attrs.href ?? ''),...(attrs.id ? {id:attrs.id} : {})}}),
      },
      exclusiveFilter: frame => frame.tag === 'img' && !frame.attribs.src,
    });
    const fragment: any = parse5.parseFragment(clean);
    let index = 0;
    const blockNames = new Set(['p','div','section','article','h1','h2','h3','h4','h5','h6','li','dt','dd','blockquote','pre','figcaption','td','th']);
    const hasBlock = (node: any): boolean => (node.childNodes ?? []).some((c: any)=>blockNames.has(c.nodeName) || hasBlock(c));
    function anchor(node: any) {
      if(!hasBlock(node)) {
        if(blockNames.has(node.nodeName))node.attrs.push({name:'data-block',value:`b${index++}`});
        return;
      }
      const children:any[]=[],group:any[]=[];
      const flush=()=>{
        if(!group.length)return;
        if(group.some(c=>baseText(c).trim())){
          const wrapper:any=(parse5.parseFragment('<div></div>') as any).childNodes[0];
          wrapper.attrs.push({name:'data-block',value:`b${index++}`});wrapper.childNodes=group.splice(0);wrapper.parentNode=node;wrapper.childNodes.forEach((c:any)=>c.parentNode=wrapper);children.push(wrapper);
        }else children.push(...group.splice(0));
      };
      for(const child of node.childNodes??[]){if(blockNames.has(child.nodeName)||hasBlock(child)){flush();anchor(child);children.push(child);}else group.push(child);}
      flush();node.childNodes=children;
    }
    anchor(fragment);
    clean = parse5.serialize(fragment);
    if (!index) clean = `<div data-block="b0">${clean}</div>`;
    const titleNode = fragment.childNodes.find((n:any)=>/^h[1-6]$/.test(n.nodeName));
    const text = getBlocks(clean).map(b=>b.text).join('\n');
    chapters.push({id:item.id,path:name,title:titleNode ? baseText(titleNode) : `Bab ${chapters.length+1}`,html:clean,text});
  }
  if (!chapters.length) throw new Error('Tidak ada bab teks yang dapat dibaca dalam EPUB ini.');
  const toc: TocItem[] = [];
  const navItem = items.find(i => String(i.properties ?? '').split(' ').includes('nav'));
  if (navItem) {
    const navPath = resolve(root,navItem.href);
    const document: any = parse5.parse(read(navPath));
    let tocNav: any;
    const walk = (n:any, action:(n:any)=>void) => {action(n);(n.childNodes??[]).forEach((c:any)=>walk(c,action));};
    walk(document,n=>{if(n.nodeName==='nav' && n.attrs?.some((a:any)=>(a.name==='epub:type' || a.name==='type') && a.value.includes('toc'))) tocNav=n;});
    if (tocNav) walk(tocNav,n=>{if(n.nodeName==='a') {const href=n.attrs.find((a:any)=>a.name==='href')?.value??''; const target=resolve(navPath,href); if(chapters.some(c=>c.path===target)) toc.push({title:baseText(n).trim(),chapter:target,fragment:linkFragment(href)});}});
  }
  if (!toc.length) {
    const ncx = items.find(i=>i['media-type']==='application/x-dtbncx+xml');
    if(ncx) {
      const ncxPath=resolve(root,ncx.href);
      const walk=(points:any)=>list(points).forEach(p=>{const href=p.content?.src??'';const target=resolve(ncxPath,href);if(chapters.some(c=>c.path===target))toc.push({title:value(p.navLabel?.text),chapter:target,fragment:linkFragment(href)});walk(p.navPoint);});
      walk(parseXml(read(ncxPath)).ncx?.navMap?.navPoint);
    }
  }
  const coverItem = items.find(i=>String(i.properties??'').includes('cover-image')) ?? items.find(i=>i.id===list(metadata.meta).find(m=>m.name==='cover')?.content);
  return {title:value(list(metadata.title)[0])||'Buku tanpa judul',author:list(metadata.creator).map(value).join(', ')||'Penulis tidak diketahui',chapters,toc:toc.length?toc:chapters.map(c=>({title:c.title,chapter:c.path})),cover:coverItem?image(resolve(root,coverItem.href)):undefined};
}
