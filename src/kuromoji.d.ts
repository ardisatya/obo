declare module 'kuromoji' {
 const kuromoji:{builder:(options:{dicPath:string})=>{build:(callback:(error:Error|null,tokenizer:import('./learn-morphology').LearnMorphTokenizer)=>void)=>void}};
 export default kuromoji;
}
declare module 'kuromoji/build/kuromoji.js' {export {default} from 'kuromoji';}
