import { unzipSync, strFromU8 } from 'fflate';
import { XMLParser } from 'fast-xml-parser';
import * as parse5 from 'parse5';
import type { Chapter, ParsedBook, TocItem } from '../shared';

const xml = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  removeNSPrefix: true,
  processEntities: false,
});

const list = <T>(x: T | T[] | null | undefined): T[] =>
  x == null ? [] : Array.isArray(x) ? x : [x];

const value = (x: unknown): string =>
  typeof x === 'object' && x !== null && '#text' in x
    ? String((x as Record<string, unknown>)['#text'] ?? '')
    : String(x ?? '');

function posixNormalize(parts: string[]): string {
  const out: string[] = [];
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') {
      if (out.length === 0) return '..';
      out.pop();
    } else {
      out.push(part);
    }
  }
  return out.join('/');
}

function resolvePath(base: string, href: string): string {
  if (/^[a-z][a-z\d+.-]*:|^\/\//i.test(href)) return '';
  try {
    const decoded = decodeURIComponent(href.split('#')[0].split('?')[0]);
    if (decoded.includes('\\') || decoded.includes('\0')) return '';
    const baseDir = base.includes('/') ? base.slice(0, base.lastIndexOf('/')) : '';
    const joined = baseDir ? `${baseDir}/${decoded}` : decoded;
    const normalized = posixNormalize(joined.split('/'));
    return normalized === '..' || normalized.startsWith('../') || normalized.startsWith('/') ? '' : normalized;
  } catch {
    return '';
  }
}

function linkFragment(href: string): string {
  const hash = href.indexOf('#');
  if (hash < 0) return '';
  const encoded = href.slice(hash + 1);
  try {
    return decodeURIComponent(encoded);
  } catch {
    return encoded;
  }
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function parseXml(content: string): any {
  if (/<!ENTITY|<!DOCTYPE[^>]*\[/i.test(content)) {
    throw new Error('Deklarasi entitas XML tidak didukung.');
  }
  return xml.parse(content.replace(/<!DOCTYPE[^>]*>/gi, ''));
}

function baseText(node: any): string {
  if (node.nodeName === 'rt' || node.nodeName === 'rp') return '';
  if (node.nodeName === '#text') return node.value ?? '';
  if (node.nodeName === 'br') return '\n';
  return (node.childNodes ?? []).map(baseText).join('');
}

const ALLOWED_TAGS = new Set([
  'p', 'div', 'section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'span', 'ruby', 'rb', 'rt', 'rp', 'em', 'strong', 'i', 'b', 'u', 's',
  'small', 'sup', 'sub', 'br', 'hr', 'blockquote', 'pre', 'code',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'a', 'img', 'figure', 'figcaption',
  'table', 'thead', 'tbody', 'tr', 'th', 'td',
]);

const DROP_SUBTREE_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'svg', 'math']);

const BLOCK_NAMES = new Set([
  'p', 'div', 'section', 'article', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'li', 'dt', 'dd', 'blockquote', 'pre', 'figcaption', 'td', 'th',
]);

function sanitizeNodes(
  nodes: any[],
  chapterPath: string,
  resolveImage: (name: string) => string,
): any[] {
  const out: any[] = [];
  for (const node of nodes ?? []) {
    if (node.nodeName === '#text') {
      out.push(node);
      continue;
    }
    if (node.nodeName === '#comment' || DROP_SUBTREE_TAGS.has(node.nodeName)) {
      continue;
    }
    const cleanChildren = sanitizeNodes(node.childNodes ?? [], chapterPath, resolveImage);
    if (!ALLOWED_TAGS.has(node.nodeName)) {
      out.push(...cleanChildren);
      continue;
    }
    const rawAttrs: { name: string; value: string }[] = node.attrs ?? [];
    const attrMap = new Map(rawAttrs.map(a => [a.name.toLowerCase(), a.value]));
    const nextAttrs: { name: string; value: string }[] = [];

    const id = attrMap.get('id');
    if (id) nextAttrs.push({ name: 'id', value: id });
    const lang = attrMap.get('lang');
    if (lang) nextAttrs.push({ name: 'lang', value: lang });

    if (node.nodeName === 'img') {
      const src = resolveImage(resolvePath(chapterPath, attrMap.get('src') ?? ''));
      if (!src) continue;
      nextAttrs.push({ name: 'src', value: src });
      nextAttrs.push({ name: 'alt', value: attrMap.get('alt') ?? '' });
    } else if (node.nodeName === 'a') {
      const href = attrMap.get('href') ?? '';
      const target = href.startsWith('#') ? chapterPath : resolvePath(chapterPath, href);
      nextAttrs.push({ name: 'data-target', value: target });
      nextAttrs.push({ name: 'data-fragment', value: linkFragment(href) });
    } else if (node.nodeName === 'td' || node.nodeName === 'th') {
      const colspan = attrMap.get('colspan');
      const rowspan = attrMap.get('rowspan');
      if (colspan) nextAttrs.push({ name: 'colspan', value: colspan });
      if (rowspan) nextAttrs.push({ name: 'rowspan', value: rowspan });
    }

    node.attrs = nextAttrs;
    node.childNodes = cleanChildren;
    for (const child of cleanChildren) child.parentNode = node;
    out.push(node);
  }
  return out;
}

export function parseEpubBrowser(bytes: Uint8Array): ParsedBook {
  let files: Record<string, Uint8Array>;
  try {
    files = unzipSync(bytes);
  } catch {
    throw new Error('Arsip EPUB rusak atau tidak valid.');
  }

  const read = (name: string) => (files[name] ? strFromU8(files[name]) : '');
  if (!files['META-INF/container.xml']) {
    throw new Error('File ini bukan EPUB yang valid.');
  }

  const root = list(parseXml(read('META-INF/container.xml')).container?.rootfiles?.rootfile)[0]?.['full-path'];
  if (!root || !files[root]) {
    throw new Error('Manifest EPUB tidak ditemukan.');
  }

  const pkg = parseXml(read(root)).package;
  const metadata = pkg?.metadata ?? {};
  const items = list<any>(pkg?.manifest?.item);
  const manifest = new Map<string, any>(items.map(i => [resolvePath(root, i.href ?? ''), i]));

  const resolveImage = (name: string): string => {
    const type = manifest.get(name)?.['media-type'];
    if (!/^image\/(png|jpeg|gif|webp|avif)$/.test(type ?? '') || !files[name]) return '';
    return `data:${type};base64,${bytesToBase64(files[name])}`;
  };

  const chapterItems = list<any>(pkg?.spine?.itemref)
    .filter(i => i.linear !== 'no')
    .map(i => items.find(item => item.id === i.idref))
    .filter(Boolean);

  const chapters: Chapter[] = [];
  for (const item of chapterItems) {
    if (!/xhtml|html/.test(item['media-type'] ?? '')) continue;
    const name = resolvePath(root, item.href ?? '');
    if (!files[name]) continue;

    const raw = read(name);
    const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    const fragment: any = parse5.parseFragment(bodyMatch?.[1] ?? raw);
    fragment.childNodes = sanitizeNodes(fragment.childNodes ?? [], name, resolveImage);

    let index = 0;
    const hasBlock = (node: any): boolean =>
      (node.childNodes ?? []).some((c: any) => BLOCK_NAMES.has(c.nodeName) || hasBlock(c));

    function anchor(node: any) {
      if (!hasBlock(node)) {
        if (BLOCK_NAMES.has(node.nodeName)) {
          node.attrs.push({ name: 'data-block', value: `b${index++}` });
        }
        return;
      }
      const children: any[] = [];
      const group: any[] = [];
      const flush = () => {
        if (!group.length) return;
        if (group.some(c => baseText(c).trim())) {
          const wrapper: any = (parse5.parseFragment('<div></div>') as any).childNodes[0];
          wrapper.attrs.push({ name: 'data-block', value: `b${index++}` });
          wrapper.childNodes = group.splice(0);
          wrapper.parentNode = node;
          wrapper.childNodes.forEach((c: any) => (c.parentNode = wrapper));
          children.push(wrapper);
        } else {
          children.push(...group.splice(0));
        }
      };
      for (const child of node.childNodes ?? []) {
        if (BLOCK_NAMES.has(child.nodeName) || hasBlock(child)) {
          flush();
          anchor(child);
          children.push(child);
        } else {
          group.push(child);
        }
      }
      flush();
      node.childNodes = children;
    }

    anchor(fragment);
    let clean = parse5.serialize(fragment);
    if (!index) clean = `<div data-block="b0">${clean}</div>`;

    const titleNode = (fragment.childNodes ?? []).find((n: any) => /^h[1-6]$/.test(n.nodeName));
    const text = (fragment.childNodes ?? [])
      .map((n: any) => baseText(n).trim())
      .filter(Boolean)
      .join('\n');

    chapters.push({
      id: item.id,
      path: name,
      title: titleNode ? baseText(titleNode).trim() : `Bab ${chapters.length + 1}`,
      html: clean,
      text,
    });
  }

  if (!chapters.length) {
    throw new Error('Tidak ada bab teks yang dapat dibaca dalam EPUB ini.');
  }

  const toc: TocItem[] = chapters.map(c => ({ title: c.title, chapter: c.path }));
  const coverItem =
    items.find(i => String(i.properties ?? '').includes('cover-image')) ??
    items.find(i => i.id === list<any>(metadata.meta).find(m => m.name === 'cover')?.content);

  return {
    title: value(list(metadata.title)[0]) || 'Buku tanpa judul',
    author: list(metadata.creator).map(value).join(', ') || 'Penulis tidak diketahui',
    chapters,
    toc,
    cover: coverItem ? resolveImage(resolvePath(root, coverItem.href ?? '')) : undefined,
  };
}
