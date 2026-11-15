import { describe, expect, it } from 'vitest';
import { parseEpub, readArchive } from '../electron/epub';
import { epub } from './fixture';
describe('EPUB normalization', () => {
  it('preserves ruby and image but excludes furigana from base text', () => {
    const book = parseEpub(epub());
    expect(book.title).toBe('森の帰り道');
    expect(book.chapters[0].html).toContain('<ruby>');
    expect(book.chapters[0].html).toContain('<rt>ある</rt>');
    expect(book.chapters[0].html).toContain('data:image/png;base64,');
    expect(book.chapters[0].text).toContain('歩き始めた');
    expect(book.chapters[0].text).not.toContain('ある');
    expect(book.toc[0].chapter).toBe('OPS/text/ch1.xhtml');
  });
  it('strips scripts, event handlers, CSS and remote images before render', () => {
    const book = parseEpub(epub('<script>alert(1)</script><p onclick="evil()" style="background:url(https://bad)">安全</p><img src="https://bad/x"/><iframe src="file:///x"></iframe>'));
    expect(book.chapters[0].html).not.toMatch(/script|onclick|style=|https:|file:|iframe/);
    expect(book.chapters[0].text).toContain('安全');
  });
  it('rejects broken and oversized archives', () => {
    expect(() => parseEpub(new Uint8Array([1,2,3]))).toThrow();
    expect(() => readArchive(epub(), 20)).toThrow(/besar/i);
  });
  it('creates deterministic block anchors and preserves scene breaks', () => {
    const a = parseEpub(epub('<p>一つ</p><hr/><p>二つ</p>'));
    expect(a.chapters[0].html).toContain('data-block="b0"');
    expect(a.chapters[0].html).toContain('<hr');
    expect(a.chapters[0].html).toBe(parseEpub(epub('<p>一つ</p><hr/><p>二つ</p>')).chapters[0].html);
  });
  it('accepts ordinary EPUB2 NCX external DOCTYPE without loading a DTD',()=>{
    const book=parseEpub(epub('<h1>章</h1><p>本文</p>',{
      'OPS/book.opf':'<package><metadata><dc:title>EPUB2</dc:title></metadata><manifest><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/></manifest><spine toc="ncx"><itemref idref="c1"/></spine></package>',
      'OPS/toc.ncx':'<?xml version="1.0"?><!DOCTYPE ncx PUBLIC "-//NISO//DTD ncx 2005-1//EN" "http://www.daisy.org/z3986/2005/ncx-2005-1.dtd"><ncx><navMap><navPoint><navLabel><text>第一章</text></navLabel><content src="text/ch1.xhtml"/></navPoint></navMap></ncx>',
    }));
    expect(book.toc[0].title).toBe('第一章');
  });
  it('anchors mixed inline content outside nested paragraph blocks',()=>{
    const book=parseEpub(epub('<div>intro<p>middle</p>tail</div>'));
    expect(book.chapters[0].text).toBe('intro\nmiddle\ntail');
  });
  it('decodes Japanese fragment identifiers consistently in chapter and TOC links',()=>{
    const book=parseEpub(epub('<p><a href="#%E7%9B%AE%E7%9A%84">進む</a></p><h2 id="目的">到着</h2>',{
      'OPS/book.opf':'<package><manifest><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/></manifest><spine><itemref idref="c1"/></spine></package>',
      'OPS/nav.xhtml':'<html><body><nav epub:type="toc"><a href="text/ch1.xhtml#%E7%9B%AE%E7%9A%84">目的</a></nav></body></html>',
    }));
    expect(book.chapters[0].html).toContain('data-fragment="目的"');
    expect(book.toc[0].fragment).toBe('目的');
  });
  it('reads unencrypted text when only a declared font uses EPUB font obfuscation',()=>{
    const book=parseEpub(epub('<p>読める本文。</p>',{
      'OPS/book.opf':'<package><manifest><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="font" href="fonts/book.otf" media-type="font/otf"/></manifest><spine><itemref idref="c1"/></spine></package>',
      'OPS/fonts/book.otf':'obfuscated-font',
      'META-INF/encryption.xml':'<encryption xmlns:enc="http://www.w3.org/2001/04/xmlenc#"><enc:EncryptedData><enc:EncryptionMethod Algorithm="http://www.idpf.org/2008/embedding"/><enc:CipherData><enc:CipherReference URI="OPS/fonts/book.otf"/></enc:CipherData></enc:EncryptedData></encryption>',
    }));
    expect(book.chapters[0].text).toBe('読める本文。');
  });
  it.each([
    ['http://www.w3.org/2001/04/xmlenc#aes256-cbc','OPS/text/ch1.xhtml'],
    ['http://www.idpf.org/2008/embedding','OPS/text/ch1.xhtml'],
  ])('rejects encrypted reading content with algorithm %s', (algorithm,target)=>{
    expect(()=>parseEpub(epub('<p>本文</p>',{
      'META-INF/encryption.xml':`<encryption><EncryptedData><EncryptionMethod Algorithm="${algorithm}"/><CipherData><CipherReference URI="${target}"/></CipherData></EncryptedData></encryption>`,
    }))).toThrow(/DRM/);
  });
});
