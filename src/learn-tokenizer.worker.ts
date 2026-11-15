import kuromoji from 'kuromoji/build/kuromoji.js';
import type {LearnMorphTokenizer} from './learn-morphology';
let tokenizer:Promise<LearnMorphTokenizer>;
self.onmessage=async(event:MessageEvent<{id:number;text:string;dicPath:string}>)=>{
 const {id,text,dicPath}=event.data;
 try{
  if(text.length>10000)throw Error('Teks terlalu panjang untuk dipisahkan.');
  tokenizer??=new Promise((resolve,reject)=>kuromoji.builder({dicPath}).build((error,result)=>error?reject(error):resolve(result)));
  const words=(await tokenizer).tokenize(text).map(({surface_form,pos,pos_detail_1,basic_form})=>({surface_form,pos,pos_detail_1,basic_form}));
  self.postMessage({id,words});
 }catch(error){self.postMessage({id,error:error instanceof Error?error.message:'Pemisahan kata belum tersedia.'});}
};
