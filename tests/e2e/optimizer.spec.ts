import { test, expect, _electron as electron } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

test('real native optimizer trains, previews, rejects stale results, cancels and explicitly applies weights',async()=>{
  const dataPath=await mkdtemp(path.join(os.tmpdir(),'obo-optimizer-'));
  const app=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
  let closed=false;
  try {
    const page=await app.firstWindow();await page.waitForLoadState('domcontentloaded');
    const deck=await page.evaluate(()=>window.obo.study.createDeck('Synthetic optimizer fixture'));
    const card=(await page.evaluate(deckId=>window.obo.study.saveVocabulary({deckId,term:'fixture',reading:'',meaning:'Synthetic data used only for optimizer verification'}),deck.id)).card;
    // Synthetic longitudinal histories in the temporary database; never touch user data.
    await app.evaluate(({app},{deckId,card})=>{
      const taskRequire=process.getBuiltinModule('node:module').createRequire(app.getAppPath()+'/package.json');
      const Database=taskRequire('better-sqlite3');
      const db=new Database(taskRequire('node:path').join(app.getPath('userData'),'obo.sqlite'));
      try {
        const insertCard=db.prepare('INSERT INTO vocabulary_cards(id,deckId,term,reading,termKey,readingKey,meaning,dictionary,suspended,state,dueAt,schedule,revision,createdAt,updatedAt) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
        const insertReview=db.prepare('INSERT INTO vocabulary_reviews(id,cardId,deckId,token,reviewTime,rating,durationMs,state,priorState,beforeSchedule,beforeDueAt,introduced,log) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)');
        db.transaction(()=>{
          for(let c=0;c<400;c++) {
            const id=taskRequire('node:crypto').randomUUID();
            const term='synthetic-'+c;
            insertCard.run(id,deckId,term,'',term,'','Synthetic history fixture','',0,'new',card.dueAt,JSON.stringify(card.schedule),0,card.createdAt,card.createdAt);
            let days=0;
            for(let r=0;r<8;r++) {
              days+=r===0?0:Math.max(1,Math.round((r+1)*(1+c%13)/3));
              const at=new Date(Date.UTC(2025,0,1+c%20+days,8)).toISOString();
              const rating=r===0?3:((c+r*7)%11===0?1:(c+r)%5===0?2:(c+r)%7===0?4:3);
              insertReview.run(taskRequire('node:crypto').randomUUID(),id,deckId,taskRequire('node:crypto').randomUUID(),at,rating,1500,r===0?0:2,r===0?'new':'review',JSON.stringify(card.schedule),card.dueAt,r===0?1:0,'{}');
            }
          }
        })();
      } finally {db.close();}
    },{deckId:deck.id,card});
    const first=await page.evaluate(id=>window.obo.study.optimize(id),deck.id);
    await expect.poll(()=>page.evaluate(id=>window.obo.study.optimization(id).then(j=>j.status),first.id),{timeout:45000}).toBe('completed');
    const result=await page.evaluate(id=>window.obo.study.optimization(id),first.id);
    expect(result.weights).toHaveLength(34);expect(result.weights).not.toEqual(deck.settings.weights);
    expect((await page.evaluate(()=>window.obo.study.decks()))[0].settings.weights).toEqual(deck.settings.weights);
    await page.evaluate(d=>window.obo.study.updateDeck(d.id,{name:'Renamed fixture',settings:d.settings}),deck);
    await expect(page.evaluate(id=>window.obo.study.applyOptimization(id),first.id)).rejects.toThrow(/berubah/);
    const cancelled=await page.evaluate(id=>window.obo.study.optimize(id),deck.id);
    const stopped=await page.evaluate(id=>window.obo.study.cancelOptimization(id),cancelled.id);
    expect(stopped.status).toBe('cancelled');
    expect((await page.evaluate(()=>window.obo.study.decks()))[0].settings.weights).toEqual(deck.settings.weights);
    const final=await page.evaluate(id=>window.obo.study.optimize(id),deck.id);
    await expect.poll(()=>page.evaluate(id=>window.obo.study.optimization(id).then(j=>j.status),final.id),{timeout:45000}).toBe('completed');
    const preview=await page.evaluate(id=>window.obo.study.optimization(id),final.id);
    const applied=await page.evaluate(id=>window.obo.study.applyOptimization(id),final.id);
    expect(applied.settings.weights).toEqual(preview.weights);
    expect(applied.settings.desiredRetention).toBe(.9);
    await app.close();
    closed=true;
    const restarted=await electron.launch({executablePath:process.env.OBO_EXECUTABLE,args:process.env.OBO_EXECUTABLE?[`--user-data-dir=${dataPath}`]:['.'],env:{...process.env,OBO_DATA_DIR:dataPath}});
    try {const restoredPage=await restarted.firstWindow();await restoredPage.waitForLoadState('domcontentloaded');expect((await restoredPage.evaluate(()=>window.obo.study.decks()))[0].settings.weights).toEqual(preview.weights);}finally{await restarted.close();}
  } finally {if(!closed)await app.close();await rm(dataPath,{recursive:true,force:true});}
});
