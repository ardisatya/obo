import {readFileSync} from 'node:fs';
import {afterEach, beforeEach, expect, it, vi} from 'vitest';
import {createGrammarExplanations} from '../electron/grammar-explanations';
import {LearnStore} from '../electron/learn-store';
import {Store} from '../electron/store';
import type {GrammarExplanationContent, LearnCourse} from '../src/learn-shared';

const course: LearnCourse = JSON.parse(readFileSync('resources/learn/n5.json', 'utf8'));
const id = {courseId: 'jlpt-n5', objectiveId: 'G001'} as const;
const savedResponse: GrammarExplanationContent = {
  usage: 'Gunakan pola ini saat memperkenalkan peran dengan sopan.',
  examples: [
    {ja: '医者[いしゃ]です。', translation: 'Saya dokter.', note: 'Predikatnya adalah profesi.'},
    {ja: '兄[あに]は店員[てんいん]です。', translation: 'Kakak laki-laki saya pegawai toko.', note: 'Pola yang sama juga berlaku untuk orang lain.'},
  ],
  correction: {kind: 'form', before: '医者[いしゃ]ます。', after: '医者[いしゃ]です。', reason: 'Profesi dinyatakan dengan nomina.'},
};
const providerResponse = (content: unknown) => new Response(JSON.stringify({choices:[{finish_reason:'stop', message:{content:JSON.stringify(content)}}]}));

let store: Store;
beforeEach(() => { store = new Store(':memory:'); });
afterEach(() => { vi.unstubAllGlobals(); store.db.close(); });

function setup() {
  const learn = new LearnStore(store.db, course);
  const getLesson = vi.fn(() => learn.previewLesson(id.objectiveId));
  const credentials = vi.fn(async () => ({key:'test-key', model:'test/model'}));
  const controllers = new Map<string, AbortController>();
  const service = createGrammarExplanations({store, getLesson, credentials, controllers});
  return {learn, getLesson, credentials, controllers, service};
}

it('reads cached explanations without credentials and scopes them by lesson, course and language', async () => {
  const {service, credentials, learn, getLesson} = setup();
  const fetcher = vi.fn(async (_url: string, _init: RequestInit) => providerResponse(savedResponse));
  vi.stubGlobal('fetch', fetcher);
  const progress = learn.progress();
  expect(service.read(id)).toBeNull();
  expect(credentials).not.toHaveBeenCalled();
  await expect(service.generate({...id, requestId:'first'})).resolves.toMatchObject({content:savedResponse, model:'test/model', stale:false});
  const prompt = JSON.parse(String(fetcher.mock.calls[0][1].body));
  expect(prompt.max_tokens).toBe(5000);
  const context = JSON.parse(prompt.messages[1].content);
  expect(context).toMatchObject({level:'N5', pattern:learn.previewLesson(id.objectiveId).pattern});
  expect(prompt.messages[1].content).not.toMatch(/questionCount|correctOptionId|production|sample/);
  expect(service.read(id)?.content).toEqual(savedResponse);
  expect(service.read({...id, objectiveId:'G002'})).toBeNull();
  expect(service.read({...id, courseId:'jlpt-n4'})).toBeNull();
  getLesson.mockReturnValueOnce({...learn.previewLesson(id.objectiveId), explanation:'Edited curriculum'});
  expect(service.read(id)).toMatchObject({stale:true, content:savedResponse});
  store.savePreferences({language:'en'});
  expect(service.read(id)).toBeNull();
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(credentials).toHaveBeenCalledTimes(1);
  expect(learn.progress()).toEqual(progress);
});

it('replaces the single saved result only after validation, keeping it on error or cancellation', async () => {
  const {service, controllers} = setup();
  const fetcher = vi.fn<typeof fetch>();
  vi.stubGlobal('fetch', fetcher);
  fetcher.mockResolvedValueOnce(providerResponse(savedResponse));
  const initial = await service.generate({...id, requestId:'first'});
  fetcher.mockResolvedValueOnce(providerResponse({...savedResponse, examples:[]}));
  await expect(service.generate({...id, requestId:'invalid'})).rejects.toThrow(/format/i);
  fetcher.mockResolvedValueOnce(providerResponse({...savedResponse, examples:[savedResponse.examples[0], {...savedResponse.examples[0], ja:'医者[いしゃ]です'}]}));
  await expect(service.generate({...id, requestId:'repeated'})).rejects.toThrow(/format/i);
  fetcher.mockResolvedValueOnce(providerResponse({...savedResponse, correction:{...savedResponse.correction, after:'医者[doctor]です。'}}));
  await expect(service.generate({...id, requestId:'invalid-reading'})).rejects.toThrow(/format/i);
  fetcher.mockResolvedValueOnce(new Response('', {status:429}));
  await expect(service.generate({...id, requestId:'limited'})).rejects.toThrow(/rate limit/);
  fetcher.mockResolvedValueOnce(Response.json({choices:[{finish_reason:'length',message:{content:null}}]}));
  await expect(service.generate({...id,requestId:'truncated'})).rejects.toThrow(/batas token/i);
  expect(service.read(id)).toEqual(initial);
  const canceled = service.generate({...id, requestId:'canceled'});
  controllers.get('canceled')?.abort();
  await expect(canceled).rejects.toThrow(/dibatalkan/);
  expect(fetcher).toHaveBeenCalledTimes(6);
  expect(service.read(id)).toEqual(initial);
  const next = {...savedResponse, usage:'Pertimbangkan tingkat kesopanan lawan bicara.'};
  fetcher.mockResolvedValueOnce(providerResponse(next));
  await expect(service.generate({...id, requestId:'replace'})).resolves.toMatchObject({content:next});
  expect(store.db.prepare('SELECT count(*) AS count FROM learn_grammar_explanations').get()).toEqual({count:1});
});

it('grounds v2 reviews in the authored decisions and notices when they change', async () => {
  const {learn, getLesson, service}=setup();
  const lesson=learn.previewLesson(id.objectiveId);
  const teaching={
    ...lesson.teaching,
    version:2 as const,
    concept:{heading:'Judul',definition:'Pola identitas',indonesianContrast:'Catatan',visual:{kind:'frame' as const,caption:'Pola',items:[]}},
    decisions:{steps:['Pakai ini untuk memperkenalkan peran.'],borderline:{situation:'Percakapan resmi',choice:'Pilih bentuk sopan.',reason:'Lawan bicara baru.'}},
    comparison:{title:'Bandingkan',leftLabel:'Bentuk satu',rightLabel:'Bentuk dua',rows:[]},
    production:{...lesson.teaching.production,given:[],rubric:[]},
  };
  getLesson.mockReturnValue({...lesson,teaching});
  const fetcher=vi.fn<typeof fetch>().mockResolvedValue(providerResponse(savedResponse));
  vi.stubGlobal('fetch',fetcher);
  await expect(service.generate({...id,requestId:'v2'})).resolves.toMatchObject({stale:false});
  expect(String(fetcher.mock.calls[0][1]?.body)).toContain('Pakai ini untuk memperkenalkan peran.');
  teaching.decisions.steps[0]='Catatan baru untuk memperkenalkan peran.';
  expect(service.read(id)?.stale).toBe(true);
});

it('keeps OpenRouter idle without a key and refuses overlapping generation', async () => {
  const {service, credentials, controllers} = setup();
  const fetcher = vi.fn<typeof fetch>();
  vi.stubGlobal('fetch', fetcher);
  credentials.mockResolvedValueOnce({key:'',model:'test/model'});
  await expect(service.generate({...id,requestId:'missing-key'})).rejects.toThrow(/API key belum tersedia/);
  expect(fetcher).not.toHaveBeenCalled();
  store.savePreferences({language:'en'});
  let endRequest:((response:Response)=>void)|undefined;
  fetcher.mockImplementationOnce(()=>new Promise(resolve=>{endRequest=resolve;}));
  const first=service.generate({...id,requestId:'pending'});
  await expect(service.generate({...id,requestId:'overlap'})).rejects.toThrow(/current AI request/);
  expect(fetcher).toHaveBeenCalledOnce();
  const body=JSON.parse(String(fetcher.mock.calls[0][1]?.body));
  expect(body.messages[0].content).toContain('translations in English');
  controllers.get('pending')?.abort();
  endRequest?.(providerResponse(savedResponse));
  await expect(first).rejects.toThrow(/canceled/);
  expect(service.read(id)).toBeNull();
});

it('checks learner writing explicitly with strict schema validation and without mutating progress', async () => {
  const {service, learn, controllers} = setup();
  const progress = learn.progress();
  const fetcher = vi.fn<typeof fetch>();
  vi.stubGlobal('fetch', fetcher);
  const reply = {verdict:'natural' as const, naturalJa:'わたしは学生[がくせい]です。', feedback:'Sudah tepat dan sopan.'};
  fetcher.mockResolvedValueOnce(providerResponse(reply));
  const res = await service.checkWriting({...id, sentence:'わたしは学生です。', requestId:'cw-1'});
  expect(res).toEqual({...reply, model:'test/model'});
  expect(learn.progress()).toEqual(progress);

  fetcher.mockResolvedValueOnce(providerResponse({verdict:'invalid', naturalJa:'学生[がくせい]です。', feedback:'ok'}));
  await expect(service.checkWriting({...id, sentence:'学生です', requestId:'cw-2'})).rejects.toThrow(/format/i);

  const canceled = service.checkWriting({...id, sentence:'学生です', requestId:'cw-3'});
  controllers.get('cw-3')?.abort();
  await expect(canceled).rejects.toThrow(/dibatalkan/);
});

it('evaluates unit mini-scenario replies explicitly with strict schema validation', async () => {
  const learn = new LearnStore(store.db, {
    ...course,
    scenarios: {
      U01: {
        unitId: 'U01',
        title: 'Perkenalan Kelas',
        format: 'chat',
        partner: 'Guru',
        register: 'Sopan',
        incoming: { speaker: 'Sensei', ja: 'こんにちは。', translation: 'Halo.' },
        missions: ['Sebut nama', 'Sebut status'],
        modelReply: { ja: 'わたしは学生[がくせい]です。', translation: 'Saya mahasiswa.', patternsUsed: ['G001'] },
        rubric: ['Pakai です'],
      },
    },
  });
  const controllers = new Map<string, AbortController>();
  const service = createGrammarExplanations({
    store,
    getLesson: () => learn.previewLesson('G001'),
    getUnit: (_c, uid) => learn.unit(uid),
    credentials: async () => ({key:'test-key', model:'test/model'}),
    controllers,
  });
  const fetcher = vi.fn<typeof fetch>();
  vi.stubGlobal('fetch', fetcher);
  const evalBody = {
    missions: [{mission:'Sebut nama', met:true}, {mission:'Sebut status', met:true}],
    registerNote: 'Nada sopan dengan です sudah pas untuk guru.',
    patternsUsed: ['G001 · Nです'],
    naturalReplyJa: 'はじめまして。リナです。学生[がくせい]です。',
    feedback: 'Perkenalan sudah jelas dan sopan.',
  };
  fetcher.mockResolvedValueOnce(providerResponse(evalBody));
  const res = await service.evaluateScenario({courseId:'jlpt-n5', unitId:'U01', reply:'はじめまして。リナです。学生です。', requestId:'sc-1'});
  expect(res).toEqual({...evalBody, model:'test/model'});
  await expect(service.evaluateScenario({courseId:'jlpt-n5', unitId:'U02', reply:'テスト', requestId:'sc-missing'})).rejects.toThrow(/tidak ditemukan/i);
});
