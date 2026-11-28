import {ArrowRight,BookOpen,Eye,Newspaper,Radio} from 'lucide-react';
import {Japanese,LessonText} from './LearnJapanese';
import {useLanguage} from './language';
import type {LearnTeachingBase,SourceTraceGuide} from './learn-shared';
import {StrandCorrections,StrandExamples,StrandFormTable,StrandNote,StrandWriting,splitContrastLabels} from './StrandLessonPanels';
import {Quote} from './TutorPanels';
import './source-trace.css';

type Props={guide?:SourceTraceGuide;teaching:LearnTeachingBase};
type Stage={label:string;ja?:string;text?:string;icon:typeof Newspaper;note?:string};

// The example supplies the context when the clue or speaker is implicit in Japanese.
export const informationParts:Record<string,{
 kind:'connection'|'evidence'|'report'|'opinion'|'question'|'structure'|'topic'|'source';
 content:string;marker:string;basis?:string;
}>={
 G070:{kind:'connection',basis:'発表[はっぴょう]の前[まえ]にメモをなくしてしまいました。',content:'落[お]ち着[つ]いて最後[さいご]まで話[はな]しました。',marker:'それでも'},
 G078:{kind:'evidence',basis:'空[そら]が暗[くら]くて、',content:'今[いま]にも雨[あめ]が降[ふ]りそうです。',marker:'そうです'},
 G080:{kind:'evidence',basis:'玄関[げんかん]に靴[くつ]がないので、',content:'兄[あに]はもう出[で]かけたようです。',marker:'ようです'},
 G081:{kind:'evidence',basis:'電車[でんしゃ]がなかなか動[うご]かないので、',content:'前[まえ]の駅[えき]で事故[じこ]があった',marker:'みたいです'},
 G082:{kind:'report',basis:'ニュースで聞[き]いたのですが、',content:'来年[らいねん]、駅[えき]の前[まえ]に新[あたら]しい図書館[としょかん]ができる',marker:'らしいです'},
 G083:{kind:'evidence',content:'午後[ごご]から雨[あめ]',marker:'かもしれません'},
 G084:{kind:'evidence',basis:'毎日[まいにち]遅[おそ]くまで練習[れんしゅう]したから、',content:'リナさんのスピーチはきっと成功[せいこう]すると思[おも]います。',marker:'きっと'},
 G106:{kind:'opinion',content:'今[いま]の計画[けいかく]なら、準備[じゅんび]は十分[じゅうぶん]大丈夫[だいじょうぶ]だ',marker:'と思[おも]います'},
 G107:{kind:'report',basis:'先生[せんせい]',content:'来週[らいしゅう]のテストは十時[じゅうじ]に始[はじ]まる',marker:'と言[い]いました'},
 G108:{kind:'report',basis:'先生[せんせい]',content:'来週[らいしゅう]のレポートは木曜日[もくようび]までに出[だ]してほしい',marker:'と言[い]っていました'},
 G109:{kind:'question',content:'図書館[としょかん]の自習室[じしゅうしつ]が無料[むりょう]かどうか',marker:'かどうか'},
 G110:{kind:'question',content:'次[つぎ]のフェリーが何時[なんじ]に出[で]るか',marker:'か'},
 G111:{kind:'structure',content:'「青空[あおぞら]」という店[みせ]',marker:'という'},
 G112:{kind:'structure',content:'田中[たなか]さんが来月[らいげつ]大阪[おおさか]へ引[ひ]っ越[こ]すということ',marker:'ということ'},
 G117:{kind:'report',content:'この橋[はし]は町[まち]で一番[いちばん]古[ふる]い',marker:'と言[い]われています'},
 G134:{kind:'evidence',basis:'昨日[きのう]の朝[あさ]発送[はっそう]したので、',content:'書類[しょるい]は今日[きょう]届[とど]く',marker:'はずです'},
 G135:{kind:'evidence',basis:'あと一分[いっぷん]しかないから、',content:'電車[でんしゃ]に間[ま]に合[あ]うはずがない。',marker:'はずがない'},
 G137:{kind:'topic',basis:'申込[もうしこ]みの方法[ほうほう]',content:'質問[しつもん]があります。',marker:'について'},
 G138:{kind:'source',basis:'案内[あんない]',content:'コースの申込[もうしこ]みは金曜日[きんようび]までだそうです。',marker:'によると'},
};

function TraceFlow({stages}:{stages:Stage[]}){
 return <ol className="source-trace-flow">{stages.map(({label,ja,text,icon:Icon,note},index)=><li key={label}>
  <strong><Icon size={15} aria-hidden="true"/>{label}</strong>
  {ja?<p><Japanese text={ja}/></p>:<p className="source-trace-context"><LessonText text={text??''}/></p>}
  {note&&<small><LessonText text={note}/></small>}
  {index<stages.length-1&&<ArrowRight className="source-trace-arrow" size={15} aria-hidden="true"/>}
 </li>)}</ol>;
}

function ReportTrace({source,clause,marker,compact=false}:{source:string;clause:string;marker:string;compact?:boolean}){
 const {t}=useLanguage();
 return <TraceFlow stages={[
  {label:t('Sumber','Source'),ja:source,icon:Newspaper},
  {label:compact?t('Isi','Content'):t('Isi kabar','Reported information'),ja:clause,icon:BookOpen},
  {label:compact?t('Penanda','Ending'):t('Penanda dalam ucapan','Reporting ending'),ja:marker,icon:Radio},
 ]}/>;
}

function ReminderQuote({guide}:{guide:SourceTraceGuide}){
 const {lead,clause,translation}=guide.uses[0];
 return <Quote ja={lead+clause+guide.marker+'。'} translation={translation} className="strand-quote source-trace-reminder"/>;
}

export function SourceTraceMeaning({guide,teaching,id}:Props&{id:string}){
 const {t}=useLanguage();
 if(!guide){
  const example=teaching.examples[0];
  const parts=informationParts[id];
  const labels={
   connection:[t('Keadaan','Situation'),t('Kelanjutan','What follows'),t('Penghubung','Connector')],
   evidence:[t('Petunjuk','Clue'),t('Dugaan','Inference'),t('Penanda','Marker')],
   report:[t('Asal informasi','Origin of the information'),t('Isi kabar','Reported information'),t('Penanda','Marker')],
   opinion:[t('Konteks','Context'),t('Pendapat','Opinion'),t('Penanda','Marker')],
   question:[t('Konteks','Context'),t('Pertanyaan dalam kalimat','Embedded question'),t('Penanda','Marker')],
   structure:[t('Konteks','Context'),t('Bagian dalam kalimat','Part of the sentence'),t('Penanda','Marker')],
   topic:[t('Topik','Topic'),t('Tujuan ucapan','Purpose of the utterance'),t('Penanda topik','Topic marker')],
   source:[t('Sumber','Source'),t('Isi kabar','Reported information'),t('Penanda sumber','Source marker')],
  }[parts?.kind??'structure'];
  return <>
   <p className="strand-lead"><LessonText text={teaching.situation}/></p>
   <TraceFlow stages={[
    {label:parts?.basis?labels[0]:t('Konteks','Context'),ja:parts?.basis,text:example.context,icon:Newspaper},
    {label:labels[1],ja:parts?.content??example.ja,icon:BookOpen},
    {label:labels[2],ja:parts?.marker??teaching.formation.rows[0].formed,icon:Radio},
   ]}/>
   <Quote {...example} className="strand-quote source-trace-reminder"/>
   <StrandNote title={t('Cara membaca kalimatnya','How to read the sentence')}><LessonText text={teaching.meaning}/></StrandNote>
  </>;
 }
 const {source,clause}=guide.uses[0];
 return <>
  <p className="strand-lead"><LessonText text={teaching.situation}/></p>
  <ReportTrace source={source} clause={clause} marker={guide.marker+'。'}/>
  <ReminderQuote guide={guide}/>
  <StrandNote title={t('Asal kabar tetap terbaca','The source stays clear')}><LessonText text={teaching.meaning}/></StrandNote>
 </>;
}

export function SourceTraceFormation({guide,teaching}:Props){
 const {t}=useLanguage();
 if(!guide){
  const [first,second]=teaching.formation.steps;
  const last=teaching.formation.steps.at(-1)!;
  const stages:Stage[]=second?[
   {label:t('Bentuk awal','Starting form'),ja:first.from,icon:Newspaper},
   {label:t('Bentuk antara','Intermediate form'),ja:first.to,note:first.note,icon:BookOpen},
   {label:t('Pola lengkap','Complete pattern'),ja:last.to,note:last.note,icon:Radio},
  ]:[
   {label:t('Bentuk awal','Starting form'),ja:first.from,icon:Newspaper},
   {label:t('Bentuk hasil','Resulting form'),ja:last.to,note:last.note,icon:BookOpen},
   {label:t('Dalam kalimat','In a sentence'),ja:teaching.examples[0].ja,icon:Radio},
  ];
  return <>
   <TraceFlow stages={stages}/>
   <StrandFormTable rows={teaching.formation.rows} className="source-trace-table strand-form-table"/>
   <StrandNote title={t('Catatan bentuk','Formation note')}><LessonText text={teaching.formation.note}/></StrandNote>
  </>;
 }
 const {marker}=guide;
 const [plain,reported]=teaching.formation.steps;
 return <>
  <p className="strand-lead">{t('Mulai dari informasi yang didapat. Gunakan bentuk biasa sebelum menambahkan penanda kabar.','Start with the information you received. Use the plain form before adding the reporting ending.')}</p>
  <TraceFlow stages={[
   {label:t('Isi dari sumber','Information from the source'),ja:plain.from,icon:Newspaper,note:t('Isi prakiraan','What the forecast says')},
   {label:t('Klausa bentuk biasa','Plain-form clause'),ja:plain.to,icon:BookOpen,note:plain.note},
   {label:t('Ucapan yang meneruskan kabar','Passing the information on'),ja:reported.to,icon:Radio,note:reported.note},
  ]}/>
  <table className="source-trace-table">
   <thead><tr>
    <th scope="col">{t('Jenis predikat','Predicate type')}</th>
    <th scope="col">{t('Klausa bentuk biasa','Plain-form clause')}</th>
    <th scope="col"><LessonText text={t(`Setelah ditambah ${marker}`,`With ${marker} added`)}/></th>
    <th scope="col">{t('Makna','Meaning')}</th>
   </tr></thead>
   <tbody>{teaching.formation.rows.map(({base,note},index)=><tr key={base}>
    <th scope="row"><LessonText text={guide.formLabels[index]}/></th>
    <td><Japanese text={base}/></td>
    <td><Japanese text={base}/><mark><Japanese text={marker}/></mark><Japanese text="。"/></td>
    <td><LessonText text={note}/></td>
   </tr>)}</tbody>
  </table>
  <StrandNote title={t('Pertahankan bentuk biasa','Keep the plain form')}><LessonText text={teaching.formation.note}/></StrandNote>
 </>;
}

export function SourceTraceExamples({teaching,guide}:Props){
 const {t}=useLanguage();
 return <>
  {guide&&<p className="strand-lead">{t('Telusuri bagaimana berita, percakapan, dan pengumuman masuk ke dalam sebuah kalimat.','Trace how a news report, a conversation, and an announcement become part of a sentence.')}</p>}
  <StrandExamples examples={teaching.examples} showNotes={!guide}/>
 </>;
}

export function SourceTraceUsage({guide,teaching}:Props){
 const {t}=useLanguage();
 const examples=guide?null:teaching.examples.filter(({kind})=>kind!=='dialogue');
 return <>
  <p className="strand-lead"><LessonText text={teaching.usage.when}/></p>
  <dl className="source-trace-uses">{guide?.uses.map(({label,lead,clause,translation})=><div key={lead}>
   <dt><span className="lesson-context-label">{label}</span><Japanese text={lead}/></dt>
   <dd><Japanese text={clause+guide.marker+'。'}/><p><LessonText text={translation}/></p></dd>
  </div>)??examples?.map(({kind,context,ja,translation})=><div key={kind}>
   <dt><LessonText text={context}/></dt>
   <dd><Japanese text={ja}/><p><LessonText text={translation}/></p></dd>
  </div>)}</dl>
  <StrandNote title={guide?t('Jika sumbernya sudah dipahami','When the source is already clear'):t('Petunjuk pemakaian','Usage clue')}><LessonText text={teaching.usage.nuance}/></StrandNote>
 </>;
}

export function SourceTraceComparison({teaching,guide}:Props){
 const {t}=useLanguage();
 const [leftLabel,rightLabel]=splitContrastLabels(teaching.contrast.title,[t('Ungkapan pertama','First expression'),t('Ungkapan kedua','Second expression')]);
 const cases=guide?[
  {label:t('Kabar dari sumber','Information from a source'),title:t('Membaca prakiraan','Reading a forecast'),icon:Newspaper,quote:teaching.contrast.left},
  {label:t('Kesan dari tanda yang terlihat','Impression from visible signs'),title:t('Melihat langit','Looking at the sky'),icon:Eye,quote:teaching.contrast.right},
 ]:[
  {title:leftLabel,label:null,icon:BookOpen,quote:teaching.contrast.left},
  {title:rightLabel,label:null,icon:Radio,quote:teaching.contrast.right},
 ];
 return <>
  {guide&&<p className="strand-lead">{t('Kedua ucapan membahas hujan. Cara Mika memperoleh informasinya berbeda.','Both statements are about rain. Mika gets the information in two different ways.')}</p>}
  <div className="source-trace-comparison">{cases.map(({label,title,icon:Icon,quote})=><article key={title}>
   <header><Icon size={19} aria-hidden="true"/><div>{label&&<p>{label}</p>}<h3>{title}</h3></div></header>
   <div className="source-trace-case">
    <p><LessonText text={quote.note}/></p>
    <Quote {...quote} className="strand-quote"/>
   </div>
  </article>)}</div>
  <StrandNote title={guide?t('Perubahan pada kata kerja','What changes in the verb'):t('Perbedaan pemakaian','Difference in usage')}><LessonText text={teaching.contrast.takeaway}/></StrandNote>
  {!guide&&<StrandCorrections mistakes={teaching.mistakes}/>}
 </>;
}

export function SourceTraceAnswerDetail({text,correct,questionId,guide}:{text:string;correct:boolean;questionId:string;guide?:SourceTraceGuide}){
 const {t}=useLanguage();
 const source=guide?.practiceSources[questionId];
 const ending=guide?guide.marker+'。':'';
 // Only interpret an actual submitted report. A distractor can use the same ending.
 const isReport=Boolean(correct&&source&&text.endsWith(ending));
 const sourceSeparator=source&&text.startsWith(source)?text.indexOf('、'):-1;
 return <section className="source-trace-answer">
  <h3>{isReport?t('Jejak jawaban','Trace your answer'):t('Jawaban yang dipilih','Selected answer')}</h3>
  {isReport&&source
   ?<ReportTrace source={source} clause={text.slice(sourceSeparator+1,-ending.length)} marker={ending} compact/>
   :<p className="source-trace-selected"><Japanese text={text}/></p>}
 </section>;
}

export function SourceTraceSummary({guide,teaching,id,draft,onDraft}:Props&{id:string;draft:string;onDraft:(value:string)=>void}){
 const {t}=useLanguage();
 const labels=guide?[t('Sumber','Source'),t('Isi kabar','Content'),t('Akhiran','Ending')]:[t('Makna','Meaning'),t('Bentuk','Form'),t('Pemakaian','Usage')];
 return <>
  <p className="strand-lead"><LessonText text={teaching.goal}/></p>
  <div className="strand-columns source-trace-summary">
   <article>
    <h3>{guide?t('Dari sumber ke ucapan','From source to report'):t('Periksa makna dan bentuk','Check the meaning and form')}</h3>
    <dl>{teaching.summary.map((point,index)=><div key={point}><dt>{labels[index]}</dt><dd><LessonText text={point}/></dd></div>)}</dl>
    {guide?<ReminderQuote guide={guide}/>:<Quote {...teaching.examples[0]} className="strand-quote source-trace-reminder"/>}
   </article>
   <StrandWriting id={id} title={guide?t('Teruskan satu kabar','Pass on a piece of news'):t('Tulis kalimatmu','Write your own sentence')} prompt={teaching.production.prompt} note={guide?undefined:teaching.production.note} draft={draft} onDraft={onDraft}/>
  </div>
 </>;
}
