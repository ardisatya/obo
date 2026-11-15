import { zipSync, strToU8 } from 'fflate';
export function epub(html = '<h1>帰り道</h1><p>雨がやんだので、彼女は<ruby>歩<rt>ある</rt></ruby>き始めた。</p><img src="../images/pic.png"/>', extras: Record<string,string> = {}) {
  return zipSync(Object.fromEntries(Object.entries({
    mimetype: 'application/epub+zip',
    'META-INF/container.xml': '<container><rootfiles><rootfile full-path="OPS/book.opf"/></rootfiles></container>',
    'OPS/book.opf': '<package><metadata><dc:title>森の帰り道</dc:title><dc:creator>Obo</dc:creator></metadata><manifest><item id="c1" href="text/ch1.xhtml" media-type="application/xhtml+xml"/><item id="pic" href="images/pic.png" media-type="image/png"/></manifest><spine><itemref idref="c1"/></spine></package>',
    'OPS/text/ch1.xhtml': `<html><body>${html}</body></html>`,
    'OPS/images/pic.png': 'fake-image', ...extras,
  }).map(([key,value]) => [key,strToU8(value)])));
}
