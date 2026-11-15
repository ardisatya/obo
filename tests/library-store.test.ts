import { afterEach, expect, it } from 'vitest';
import { Store } from '../electron/store';
const stores: Store[]=[];
afterEach(()=>stores.splice(0).forEach(store=>store.db.close()));
function library(){const store=new Store(':memory:');stores.push(store);store.addBook('book',{title:'Japanese book',author:'Author',toc:[],chapters:[0,1,2].map(i=>({id:`c${i}`,path:`text/chapter-${i}.xhtml`,title:`Chapter ${i}`,html:'<p>text</p>',text:'text'}))});return store;}
it('derives a one-based chapter from the saved spine path without changing the locator',()=>{
  const store=library(),locator={chapter:'text/chapter-1.xhtml',block:'p1',offset:3,quote:'text'};
  store.progress('book',locator);
  expect(store.books()[0]).toMatchObject({chapterCount:3,currentChapter:2,progress:locator});
  expect(store.book('book').chapters[1].path).toBe(locator.chapter);
});
it('does not invent a chapter for unread books or unavailable saved paths',()=>{
  const store=library();expect(store.books()[0].currentChapter).toBeUndefined();
  store.progress('book',{chapter:'missing.xhtml',block:'p1',offset:0,quote:'text'});
  expect(store.books()[0].currentChapter).toBeUndefined();
});
