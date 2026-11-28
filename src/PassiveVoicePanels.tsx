import {ArrowRight,UserRound} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {LearnTeachingBase,PassiveVoiceForm,PassiveVoiceGuide} from './learn-shared';
import {StrandCorrections,StrandExamples,StrandFormTable,StrandNote,StrandWriting,splitContrastLabels} from './StrandLessonPanels';
import {Quote} from './TutorPanels';
import './passive-voice.css';

type Props={guide?:PassiveVoiceGuide;teaching:LearnTeachingBase;id:string};
type Example={label:string;context:string;ja:string;translation:string};

const verbFocus:Record<string,string[]>={
 G007:['待[ま]とう','行[い]きましょう'],
 G014:['入力[にゅうりょく]できます','使[つか]えます','見[み]られます','見[み]られました'],
 G033:['出[で]ろ','待[ま]て','待[ま]ってください'],
 G113:['見[み]られました','書[か]かれた','作[つく]られました','読[よ]まれます','読[よ]めます'],
 G115:['取[と]られました','破[やぶ]られた','踏[ふ]まれた','取[と]りました'],
 G116:['によって','描[か]かれました','設計[せっけい]された','作[つく]られた','描[か]かれた','褒[ほ]められた'],
 G118:['選[えら]ばれませんでした','選[えら]ばれなかった','選[えら]ばれた','運[はこ]ばれない','運[はこ]ばれる'],
 G119:['直[なお]してもらいました','手伝[てつだ]ってもらった','確認[かくにん]された','呼[よ]ばれました','説明[せつめい]してもらいました'],
 G120:['書[か]かせました','選[えら]ばせる','選[えら]ばせた','描[か]きました','描[か]かせました'],
 G121:['使[つか]わせました','遊[あそ]ばせよう','選[えら]ばせた','見[み]させました','掃除[そうじ]させました'],
 G122:['片[かた]づけさせました','着[つ]けさせる','書[か]かせました','選[えら]ばせました'],
 G126:['書[か]かせられました','運[はこ]ばされた','食[た]べさせられた','待[ま]たせました','待[ま]たせられました'],
};

function markEnding(text:string,pattern:RegExp,tone:'sky'|'mint'){
 return text.split(pattern).map((part,index)=>part&&(index%2
  ?<mark key={index} data-tone={tone}><Japanese text={part}/></mark>
  :<Japanese key={index} text={part}/>));
}
const passiveJapanese=(text:string)=>markEnding(text,/(ら?れま(?:した|す))/gu,'mint');
const activeJapanese=(text:string)=>markEnding(text,/(ました)/gu,'sky');

function verbJapanese(id:string,teaching:LearnTeachingBase){
 const forms=[...(verbFocus[id]??[]),...teaching.formation.rows.map(({formed})=>formed)];
 const alternatives=forms.sort((left,right)=>right.length-left.length)
  .map(form=>form.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
 const pattern=new RegExp(`(${alternatives})`,'u');
 return (text:string)=>markEnding(text,pattern,'mint');
}

// Keep a kanji and its reading together when identifying the changed substring.
function changedForm(base:string,formed:string){
 const units=(text:string)=>text.match(/[\p{Script=Han}々〆ヵヶ]+\[[^\]]+\]|[\s\S]/gu)??[];
 const before=units(base),after=units(formed);
 let start=0,end=0;
 while(start<Math.min(before.length,after.length)&&before[start]===after[start])start++;
 while(end<Math.min(before.length,after.length)-start&&before.at(-1-end)===after.at(-1-end))end++;
 const changed=after.slice(start,after.length-end).join('');
 if(!changed)return <Japanese text={formed}/>;
 return <><Japanese text={after.slice(0,start).join('')}/><mark><Japanese text={changed}/></mark>{end>0&&<Japanese text={after.slice(-end).join('')}/>}</>;
}

function ChangeFlow({base,formed}:{base:string;formed:string}){
 const {t}=useLanguage();
 return <ol className="passive-form-flow" data-two-forms>
  <li><strong>{t('Bentuk awal','Starting form')}</strong><p><Japanese text={base}/></p><ArrowRight className="passive-form-arrow" size={15} aria-hidden="true"/></li>
  <li><strong>{t('Bentuk hasil','Resulting form')}</strong><p>{changedForm(base,formed)}</p></li>
 </ol>;
}

function StepFlow({steps}:{steps:LearnTeachingBase['formation']['steps']}){
 const {t}=useLanguage();
 if(steps.length<2)return <ChangeFlow base={steps[0].from} formed={steps[0].to}/>;
 const first=steps[0],last=steps.at(-1)!;
 const stages=[
  {label:t('Bentuk awal','Starting form'),ja:first.from,note:undefined},
  {label:t('Langkah perubahan','Intermediate change'),ja:first.to,note:first.note},
  {label:t('Pola lengkap','Complete pattern'),ja:last.to,note:last.note},
 ];
 return <ol className="passive-form-flow">{stages.map(({label,ja,note},index)=><li key={label}>
  <strong>{label}</strong><p>{index===0?<Japanese text={ja}/>:changedForm(index===1?first.from:first.to,ja)}</p>
  {note&&<small><LessonText text={note}/></small>}
  {index<stages.length-1&&<ArrowRight className="passive-form-arrow" size={15} aria-hidden="true"/>}
 </li>)}</ol>;
}

function FormFlow({form,nonpast=false}:{form:PassiveVoiceForm;nonpast?:boolean}){
 const {t}=useLanguage();
 const stages=[
  {label:t('Bentuk kamus','Dictionary form'),ja:form.base},
  {label:t('Bentuk pasif biasa','Plain passive'),ja:form.plain},
  {label:nonpast?t('Pasif nonlampau sopan','Polite nonpast passive'):t('Pasif lampau sopan','Polite past passive'),ja:nonpast?form.polite:form.past},
 ];
 return <ol className="passive-form-flow">{stages.map(({label,ja},index)=><li key={label}>
  <strong>{label}</strong><p><Japanese text={ja}/></p>
  {index<stages.length-1&&<ArrowRight className="passive-form-arrow" size={15} aria-hidden="true"/>}
 </li>)}</ol>;
}

function ContextRows({examples,comparison=false,renderJapanese}:{examples:Example[];comparison?:boolean;renderJapanese?:(text:string)=>ReturnType<typeof markEnding>}){
 return <div className="passive-context-rows">{examples.map(({label,context,ja,translation},index)=><article key={label}>
  <header><h3><LessonText text={label}/></h3><p><LessonText text={context}/></p></header>
  <Quote ja={ja} translation={translation} className="strand-quote passive-context-quote" renderJapanese={renderJapanese??(comparison&&index===0?activeJapanese:passiveJapanese)}/>
 </article>)}</div>;
}

export function PassiveVoiceMeaning({teaching,guide}:Props){
 const {t}=useLanguage();
 const [leftLabel,rightLabel]=splitContrastLabels(teaching.contrast.title,[t('Sudut pandang pertama','First perspective'),t('Sudut pandang kedua','Second perspective')]);
 const views=guide?[
  {title:t('Mulai dari guru','Start with the teacher'),role:t('Pelaku · kalimat aktif','Person who acts · active voice'),quote:teaching.contrast.left},
  {title:t('Mulai dari Mika','Start with Mika'),role:t('Yang dikenai tindakan · kalimat pasif','Person affected · passive voice'),quote:teaching.contrast.right},
 ]:[
  {title:leftLabel,role:null,quote:teaching.contrast.left},
  {title:rightLabel,role:null,quote:teaching.contrast.right},
 ];
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation+(guide?' '+t('Lihat siapa yang dijadikan pusat cerita.','Notice whose perspective each sentence takes.'):'')}/></p>
  <div className="passive-perspectives">{views.map(({title,role,quote})=><article key={title}>
   <header><UserRound size={18} aria-hidden="true"/><div><h3><LessonText text={title}/></h3>{role&&<p>{role}</p>}</div></header>
   <Quote {...quote} className="strand-quote"/>
   <p className="passive-perspective-note"><LessonText text={quote.note}/></p>
  </article>)}</div>
  <StrandNote title={guide?t('Fokus kalimat pasif','The focus of the passive sentence'):t('Fokus bentuk','What this form expresses')}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function PassiveVoiceFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 if(!guide){
  return <>
   <StepFlow steps={teaching.formation.steps}/>
   <StrandFormTable rows={teaching.formation.rows} className="passive-forms strand-form-table" renderForm={changedForm}/>
   <StrandNote title={t('Catatan bentuk','Formation note')}><LessonText text={teaching.formation.note}/></StrandNote>
  </>;
 }
 return <>
  <p className="strand-lead">{t('Bentuk pasif mengikuti kelompok kata kerja. Ubah bentuk pasifnya untuk menandai kejadian lampau.','The passive form depends on the verb group. Then put the passive verb in the past tense.')}</p>
  <FormFlow form={guide.forms[0]}/>
  <table className="passive-forms">
   <thead><tr>
    <th scope="col">{t('Kelompok kata kerja','Verb group')}</th><th scope="col">{t('Bentuk kamus','Dictionary form')}</th>
    <th scope="col">{t('Bentuk pasif biasa','Plain passive')}</th><th scope="col">{t('Pasif lampau sopan','Polite past passive')}</th>
    <th scope="col">{t('Arti bentuk kamus','Meaning')}</th>
   </tr></thead>
   <tbody>{guide.forms.map(({group,base,plain,past,meaning})=><tr key={base}>
    <td>{group}</td><th scope="row"><Japanese text={base}/></th><td><Japanese text={plain}/></td><td><Japanese text={past}/></td><td>{meaning}</td>
   </tr>)}</tbody>
  </table>
  <StrandNote title={t('Mulai dari bentuk pasif biasa','Start with the plain passive')}><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
}

export function PassiveVoiceExamples({teaching,guide,id}:Props){
 const {t}=useLanguage();
 return <>
  {guide&&<p className="strand-lead">{t('Perhatikan bentuk yang muncul ketika pengalaman sudah terjadi.','Notice which passive form describes an experience that already happened.')}</p>}
  <StrandExamples examples={teaching.examples} showNotes={!guide} renderJapanese={guide?passiveJapanese:verbJapanese(id,teaching)}/>
 </>;
}

export function PassiveVoiceUsage({guide,teaching,id}:Props){
 const {t}=useLanguage();
 const uses=guide?.uses??teaching.examples.filter(({kind})=>kind!=='dialogue').map(example=>({...example,label:example.context,context:example.note}));
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <ContextRows examples={uses} renderJapanese={guide?undefined:verbJapanese(id,teaching)}/>
  <StrandNote title={guide?t('Perhatikan akhiran bentuk sopan','Notice the polite endings'):t('Perhatikan konteksnya','Notice the context')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function PassiveVoiceComparison({teaching,guide,id}:Props){
 const {t}=useLanguage();
 const {left,right,takeaway,title}=teaching.contrast;
 const [leftLabel,rightLabel]=splitContrastLabels(title,[t('Ungkapan pertama','First expression'),t('Ungkapan kedua','Second expression')]);
 return <>
  {guide&&<p className="strand-lead">{t('Kedua kalimat membahas kejadian yang sudah terjadi. Sorotan menunjukkan perbedaan bentuk kata kerjanya.','Both sentences describe an event that already happened. The highlights show how the verb forms differ.')}</p>}
  <ContextRows comparison renderJapanese={guide?undefined:verbJapanese(id,teaching)} examples={[
   {...left,label:guide?t('Aktif lampau sopan','Polite past active'):leftLabel,context:left.note},
   {...right,label:guide?t('Pasif lampau sopan','Polite past passive'):rightLabel,context:right.note},
  ]}/>
  <StrandNote title={guide?t('Kenali bentuk pasifnya','Recognize the passive form'):t('Perbedaan bentuk dan makna','Difference in form and meaning')}><LessonText text={takeaway}/></StrandNote>
  {!guide&&<StrandCorrections mistakes={teaching.mistakes}/>}
 </>;
}

export function PassiveVoiceAnswerDetail({text,correct,guide,teaching,id}:Props&{text:string;correct:boolean}){
 const {t}=useLanguage();
 const form=correct?guide?.forms.find(({polite,past})=>text.endsWith(polite+'。')||text.endsWith(past+'。')):undefined;
 const change=correct&&!guide?teaching.formation.rows.find(({formed})=>text===formed):undefined;
 return <section className="passive-answer">
  <h3>{form||change?t('Bentuk pada jawaban','Verb form in your answer'):t('Jawaban yang dipilih','Selected answer')}</h3>
  {form?<FormFlow form={form} nonpast={text.endsWith(form.polite+'。')}/>:change?<ChangeFlow {...change}/>:<p className="passive-selected">{guide?<Japanese text={text}/>:verbJapanese(id,teaching)(text)}</p>}
 </section>;
}

export function PassiveVoiceSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const form=guide?.forms.find(({base})=>base===guide.summaryForm);
 const labels=guide?[t('Yang dikenai tindakan','Person affected'),t('Pelaku','Person who acted'),t('Bentuk kata kerja','Verb form')]:[t('Makna','Meaning'),t('Bentuk','Form'),t('Pemakaian','Usage')];
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns passive-summary">
   <article>
    <h3>{guide?t('Dari memilih ke dipilih','From choosing to being chosen'):t('Ingat perubahan bentuknya','Remember the change in form')}</h3>
    {form&&<FormFlow form={form}/>}
    {!guide&&<ChangeFlow {...teaching.formation.rows[0]}/>}
    <dl>{teaching.summary.map((point,index)=><div key={point}><dt>{labels[index]}</dt><dd><LessonText text={point}/></dd></div>)}</dl>
   </article>
   <StrandWriting id={id} title={guide?t('Tulis dari sudut pandang Ken','Write from Ken’s perspective'):t('Terapkan bentuknya','Use the form')} prompt={teaching.production.prompt} note={guide?undefined:teaching.production.note} draft={draft} onDraft={onDraft}/>
  </div>
 </>;
}
