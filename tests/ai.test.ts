import { it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { explanationCacheKey, generateExplanation } from '../electron/ai';

it('separates English explanations from the original Indonesian cache',()=>{
  const identity={book:'local-book',range:{start:{chapter:'chapter',block:'b1',offset:0,quote:''},end:{chapter:'chapter',block:'b1',offset:1,quote:''},text:'猫'},text:'猫',before:'',after:'',model:'m',kind:'word' as const};
  const original=createHash('sha256').update(JSON.stringify({version:1,...identity})).digest('hex');
  expect(explanationCacheKey(identity,'id')).toBe(original);
  expect(explanationCacheKey(identity,'en')).not.toBe(original);
  expect(explanationCacheKey(identity,'en')).toBe(explanationCacheKey(identity,'en'));
});
it('uses English for explanations and lexical equivalents when English is selected', async () => {
  const prompts:string[]=[];
  const fetcher:typeof fetch=async(_url,init)=>{
    prompts.push(JSON.parse(init!.body as string).messages[0].content);
    return new Response(JSON.stringify({choices:[{message:{content:'cat'},finish_reason:'stop'}]}));
  };
  for(const kind of ['sentence','meaning'] as const){
    await generateExplanation({key:'test',model:'m',text:'猫',before:'',after:'',kind,language:'en'},new AbortController().signal,fetcher);
  }
  expect(prompts[0]).toContain('Answer in English');
  expect(prompts[1]).toContain('English equivalents');
});
it('requests Indonesian explanations with the chosen model and no tools', async () => {
  let body: any;
  const content = await generateExplanation({key:'test-only',model:'deepseek/deepseek-v4.1-flash',text:'雨がやんだ。',before:'前。',after:'次。',kind:'sentence'}, new AbortController().signal, async (_url, init) => {
    body = JSON.parse(init!.body as string);
    return new Response(JSON.stringify({choices:[{message:{content:'## Terjemahan\nHujan sudah reda.'},finish_reason:'stop'}]}));
  });
  expect(content).toContain('Hujan');
  expect(body.model).toBe('deepseek/deepseek-v4.1-flash');
  expect(body.messages[0].content).toContain('Indonesia');
  expect(body.tools).toBeUndefined();
  expect(JSON.parse(body.messages[1].content)).toEqual({contextBefore:'前。',selectedText:'雨がやんだ。',contextAfter:'次。'});
});

it('omits absent reading and ignores context for meaning while reader word explanations keep context',async()=>{
  const bodies:any[]=[];
  const fetcher:typeof fetch=async(_url,init)=>{bodies.push(JSON.parse(init!.body as string));return new Response(JSON.stringify({choices:[{message:{content:'kucing'},finish_reason:'stop'}]}));};
  await generateExplanation({key:'test',model:'m',text:'猫',before:'秘密の文。',after:'次の文。',kind:'meaning'},new AbortController().signal,fetcher);
  expect(JSON.parse(bodies[0].messages[1].content)).toEqual({word:'猫'});
  await generateExplanation({key:'test',model:'m',text:'猫',before:'前の文。',after:'次の文。',kind:'word'},new AbortController().signal,fetcher);
  expect(JSON.parse(bodies[1].messages[1].content)).toEqual({selectedText:'猫',contextBefore:'前の文。',contextAfter:'次の文。'});
  expect(bodies[1].messages[0].content).toContain('konjugasi');
});
it('surfaces rate limits without leaking the API response or key', async () => {
  await expect(generateExplanation({key:'SECRET',model:'m',text:'雨',before:'',after:'',kind:'word'},new AbortController().signal,async()=>new Response('SECRET',{status:429}))).rejects.toThrow(/batas|limit/i);
});
it.each([
  {reason:'length', content:'partial', message:/batas token/i},
  {reason:'length', content:null, message:/batas token/i},
  {reason:'stop', content:'  ', message:/mengembalikan jawaban kosong/i},
  {reason:'content_filter', content:null, message:/filter penyedia/i},
  {reason:'error', content:'partial', message:/berhenti sebelum penjelasan selesai/i},
])('reports why output was unusable when finish_reason is $reason',async({reason,content,message})=>{
  const fetcher:typeof fetch=async()=>Response.json({choices:[{message:{content},finish_reason:reason}]});
  await expect(generateExplanation({key:'test',model:'m',text:'雨',before:'',after:'',kind:'word'},new AbortController().signal,fetcher)).rejects.toThrow(message);
});
it('distinguishes provider errors with a successful HTTP status from an empty answer in English',async()=>{
  const input={key:'test',model:'m',text:'雨',before:'',after:'',kind:'word',language:'en'} as const;
  const signal=new AbortController().signal;
  const error=generateExplanation(input,signal,async()=>Response.json({error:{message:'upstream internal details'}}));
  await expect(error).rejects.toThrow('The AI provider stopped before the explanation was complete.');
  await expect(error).rejects.not.toThrow('upstream internal details');
  await expect(generateExplanation(input,signal,async()=>Response.json({choices:[{finish_reason:'length'}]}))).rejects.toThrow('The explanation reached the token limit.');
});
it('requests only Indonesian lexical equivalents and never sends book context for a flashcard', async () => {
  let body: any;
  await generateExplanation({key:'test',model:'m',text:'懐かしい',reading:'なつかしい',before:'古い写真を見て、とても懐かしかった。',after:'別の文章。',kind:'meaning'},new AbortController().signal,async(_url,init)=>{
    body=JSON.parse(init!.body as string);
    return new Response(JSON.stringify({choices:[{message:{content:'rindu'},finish_reason:'stop'}]}));
  });
  expect(body.messages[0].content).toContain('teks biasa');
  expect(body.messages[0].content).toContain('padanan kata');
  expect(body.messages[0].content).toContain('Jangan menerjemahkan kalimat');
  expect(body.messages[0].content).not.toContain('1–2 kalimat');
  expect(body.messages[0].content).not.toContain('menggunakan Markdown');
  expect(JSON.parse(body.messages[1].content)).toEqual({word:'懐かしい',reading:'なつかしい'});
  expect(JSON.stringify(body)).not.toContain('古い写真');expect(JSON.stringify(body)).not.toContain('別の文章');
  expect(body.max_tokens).toBe(500);
});
