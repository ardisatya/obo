import {test, expect, _electron as electron, type ElectronApplication, type Page} from '@playwright/test';
import {mkdtemp, rm} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type {GrammarExplanationContent} from '../../src/learn-shared';

const review:GrammarExplanationContent = {
  usage:'Pakai bentuk sopan saat memperkenalkan profesi kepada orang yang baru dikenal.',
  examples:[
    {ja:'医者[いしゃ]です。', translation:'Saya dokter.', note:'Konteks perkenalan memperjelas siapa yang dimaksud.'},
    {ja:'兄[あに]は店員[てんいん]です。', translation:'Kakak laki-laki saya pegawai toko.', note:'Topik yang eksplisit membuat rujukannya jelas.'},
  ],
  correction:{kind:'form', before:'医者[いしゃ]ます。', after:'医者[いしゃ]です。', reason:'医者 adalah nomina.'},
};

test('Grammar AI opens locally, generates explicitly, and keeps the saved review after restart', async () => {
  const profile=await mkdtemp(path.join(os.tmpdir(),'obo-grammar-ai-'));
  let app:ElectronApplication|undefined;
  async function launch(mode:'success'|'offline'|'truncated') {
    const launched=await electron.launch({
      executablePath:process.env.OBO_EXECUTABLE,
      args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${profile}`]:['.'],
      env:{...process.env,OBO_DATA_DIR:profile,OPENROUTER_API_KEY:'test-only-no-network'},
    });
    app=launched;
    const page=await launched.firstWindow();
    await page.waitForLoadState('domcontentloaded');
    await launched.evaluate((_electron,{mode,review})=>{
      const state={calls:0,mode,review,aborted:0,release:undefined as undefined|(()=>void)};
      Object.assign(globalThis,{grammarTest:state});
      globalThis.fetch=async(_url,options)=>{
        state.calls++;
        if(state.mode==='offline')throw new TypeError('Offline');
        if(state.mode==='truncated')return Response.json({choices:[{finish_reason:'length',message:{content:null}}]});
        options?.signal?.addEventListener('abort',()=>state.aborted++,{once:true});
        await new Promise<void>(resolve=>{state.release=resolve;});
        return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(state.review)}}]});
      };
    },{mode,review});
    return {app:launched,page};
  }
  async function openLesson(page:Page) {
    await page.evaluate(()=>window.obo.learn.lesson('jlpt-n5','G001'));
    await page.getByRole('button',{name:'Learn',exact:true}).click();
    await page.getByRole('button',{name:/^Lihat \d+ materi$/}).click();
    await page.getByRole('button',{name:'Buka materi',exact:true}).click();
    return page.getByRole('button',{name:'Penjelasan AI',exact:true});
  }
  const calls=()=>app!.evaluate(()=> (globalThis as any).grammarTest.calls as number);
  try {
    const first=await launch('success');
    const wide=await first.app.browserWindow(first.page);
    await wide.evaluate(win=>win.setContentSize(1460,980));
    const trigger=await openLesson(first.page);
    await expect(trigger).toBeVisible();
    const progress=await first.page.evaluate(()=>window.obo.learn.progress('jlpt-n5'));
    expect(await calls()).toBe(0);
    await trigger.click();
    const side=first.page.getByRole('complementary',{name:'Penjelasan AI'});
    const create=side.getByRole('button',{name:'Buat penjelasan',exact:true});
    await expect(create).toBeVisible();
    await first.page.locator('.learn-breadcrumb button').focus();
    await first.page.keyboard.press('Escape');
    await expect(side).toHaveCount(0);
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(create).toBeVisible();
    expect(await calls()).toBe(0);
    await create.evaluate(button=>{(button as HTMLButtonElement).click();(button as HTMLButtonElement).click();});
    await expect.poll(calls).toBe(1);
    await first.app.evaluate(()=> (globalThis as any).grammarTest.release());
    await expect(side.getByText(review.usage)).toBeVisible();
    expect(await first.page.evaluate(()=>window.obo.learn.progress('jlpt-n5'))).toEqual(progress);
    await side.getByRole('button',{name:'Buat ulang',exact:true}).click();
    await expect.poll(calls).toBe(2);
    await expect(side.getByRole('button',{name:'Batalkan',exact:true})).toBeVisible();
    await first.page.locator('[data-lesson-step="5"]').click();
    await expect(trigger).toHaveCount(0);
    await expect(side).toHaveCount(0);
    await expect.poll(()=>first.app.evaluate(()=>(globalThis as any).grammarTest.aborted)).toBe(1);
    await first.app.evaluate(()=>{
      const state=(globalThis as any).grammarTest;
      state.review.usage='Respons yang datang terlambat.';
      state.release();
    });
    expect((await first.page.evaluate(()=>window.obo.learn.grammarExplanation({courseId:'jlpt-n5',objectiveId:'G001'})))?.content.usage).toBe(review.usage);
    await first.app.close();
    app=undefined;

    const second=await launch('offline');
    const compact=await second.app.browserWindow(second.page);
    await compact.evaluate(win=>win.setContentSize(760,620));
    await second.page.evaluate(()=>window.obo.saveSettings({theme:'dark',learnScript:'furigana'}));
    await second.page.reload();
    const savedTrigger=await openLesson(second.page);
    await savedTrigger.focus();
    await second.page.keyboard.press('Enter');
    const drawer=second.page.getByRole('dialog',{name:'Penjelasan AI'});
    await expect(drawer.getByText(review.usage)).toBeVisible();
    await expect(drawer.locator('rt').first()).toHaveText('いしゃ');
    expect(await calls()).toBe(0);
    await drawer.getByRole('button',{name:'Buat ulang',exact:true}).click();
    await expect(drawer.getByRole('alert')).toContainText('Tidak dapat terhubung');
    await expect(drawer.getByText(review.usage)).toBeVisible();
    expect(await calls()).toBe(1);
    await second.app.evaluate(()=>{(globalThis as any).grammarTest.mode='truncated';});
    await drawer.getByRole('button',{name:'Coba lagi',exact:true}).click();
    await expect(drawer.getByRole('alert')).toContainText('mencapai batas token');
    await expect(drawer.getByText(review.usage)).toBeVisible();
    expect(await calls()).toBe(2);
    await second.page.keyboard.press('Escape');
    await expect(drawer).toHaveCount(0);
    await expect(savedTrigger).toBeFocused();

    await second.app.evaluate(()=>{(globalThis as any).grammarTest.mode='success';});
    await savedTrigger.click();
    await drawer.getByRole('button',{name:'Buat ulang',exact:true}).click();
    await expect.poll(calls).toBe(3);
    await second.page.reload();
    await expect.poll(()=>second.app.evaluate(()=>(globalThis as any).grammarTest.aborted)).toBe(1);
    await second.app.evaluate(()=>{
      const state=(globalThis as any).grammarTest;
      state.review.usage='Respons dari halaman sebelum dimuat ulang.';
      state.release();
    });
    expect((await second.page.evaluate(()=>window.obo.learn.grammarExplanation({courseId:'jlpt-n5',objectiveId:'G001'})))?.content.usage).toBe(review.usage);
  } finally {
    await app?.close();
    await rm(profile,{recursive:true,force:true});
  }
});
