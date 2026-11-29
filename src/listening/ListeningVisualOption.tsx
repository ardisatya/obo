import type {ReactElement} from 'react';

/**
 * Precision offline SVG visual choices for JLPT Mondai 1 (課題理解) & clock questions.
 * Uses Airy Focus CSS custom properties so every illustration adapts seamlessly to Light & Dark mode.
 */
function ClockFace({hours,minutes}:{hours:number;minutes:number}){
 const minAngle=(minutes/60)*360;
 const hrAngle=((hours%12)/12)*360+(minutes/60)*30;
 const toXY=(deg:number,len:number)=>{
  const rad=((deg-90)*Math.PI)/180;
  return {x:90+Math.cos(rad)*len,y:54+Math.sin(rad)*len};
 };
 const hr=toXY(hrAngle,21);
 const mn=toXY(minAngle,31);
 return <>
  <circle cx="90" cy="54" r="40" fill="var(--surface)" stroke="currentColor" strokeWidth="2.2"/>
  <circle cx="90" cy="54" r="35" fill="var(--surface-subtle)" stroke="none"/>
  {[0,30,60,90,120,150,180,210,240,270,300,330].map(deg=>{
   const inner=toXY(deg,deg%90===0?33:35);
   const outer=toXY(deg,38);
   return <line key={deg} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="currentColor" strokeWidth={deg%90===0?2:1.2}/>;
  })}
  <text x="90" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">12</text>
  <text x="116" y="57.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">3</text>
  <text x="90" y="84" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">6</text>
  <text x="64" y="57.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">9</text>
  <line x1="90" y1="54" x2={hr.x} y2={hr.y} stroke="currentColor" strokeWidth="3.2" strokeLinecap="round"/>
  <line x1="90" y1="54" x2={mn.x} y2={mn.y} stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round"/>
  <circle cx="90" cy="54" r="3.2" fill="currentColor"/>
 </>;
}

function Sandwich({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <polygon points="18,62 66,22 76,62" fill="var(--sand)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <polygon points="12,68 62,28 72,68" fill="var(--surface)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M22,60 Q36,46 58,42" stroke="var(--focus)" strokeWidth="3" fill="none" strokeLinecap="round"/>
  <path d="M26,64 Q42,52 62,48" stroke="#d97757" strokeWidth="2.4" fill="none" strokeLinecap="round"/>
 </g>;
}

function DrinkBottles({x=0,y=0,single=false}:{x?:number;y?:number;single?:boolean}){
 return <g transform={`translate(${x},${y})`}>
  {/* Tea PET bottle */}
  <rect x="20" y="18" width="10" height="6" rx="1.5" fill="var(--focus)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M20,24 L15,34 L15,74 Q15,78 19,78 L31,78 Q35,78 35,74 L35,34 L30,24 Z" fill="var(--mint)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <rect x="15" y="42" width="20" height="16" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>
  <text x="25" y="53" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="currentColor">茶</text>
  {!single&&<>
   {/* Juice carton */}
   <path d="M46,28 L57,18 L68,28 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
   <rect x="46" y="28" width="22" height="50" rx="2" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
   <circle cx="57" cy="52" r="7" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
   <path d="M57,45 L57,41" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
  </>}
 </g>;
}

function SnackBag({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <path d="M16,22 L52,22 L49,30 L52,70 L49,78 L19,78 L16,70 L19,30 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <line x1="18" y1="28" x2="50" y2="28" stroke="currentColor" strokeWidth="1.5"/>
  <line x1="18" y1="72" x2="50" y2="72" stroke="currentColor" strokeWidth="1.5"/>
  <circle cx="34" cy="50" r="10" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
  <path d="M30,48 Q34,44 38,48 Q34,55 30,48 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="1.4"/>
 </g>;
}

function MilkCarton({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <path d="M18,26 L32,14 L46,26 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <rect x="18" y="26" width="28" height="54" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="18" y="26" width="28" height="14" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="32" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">牛乳</text>
 </g>;
}

function EggCarton({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <rect x="8" y="42" width="56" height="36" rx="6" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  {[20,36,52].map(cx=><g key={cx}>
   <ellipse cx={cx} cy="52" rx="6" ry="8" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
   <ellipse cx={cx} cy="68" rx="6" ry="7" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
  </g>)}
 </g>;
}

function BreadLoaf({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <path d="M16,44 Q12,26 28,24 L48,24 Q64,26 60,44 L60,76 Q60,80 56,80 L20,80 Q16,80 16,76 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M22,44 Q20,32 30,30 L46,30 Q56,32 54,44 L54,73 L22,73 Z" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>
  <line x1="28" y1="44" x2="48" y2="44" stroke="var(--border)" strokeWidth="1.4"/>
  <line x1="28" y1="54" x2="48" y2="54" stroke="var(--border)" strokeWidth="1.4"/>
  <line x1="28" y1="64" x2="48" y2="64" stroke="var(--border)" strokeWidth="1.4"/>
 </g>;
}

function DictionaryBook({x=0,y=0}:{x?:number;y?:number}){
 return <g transform={`translate(${x},${y})`}>
  <rect x="14" y="20" width="44" height="60" rx="4" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <rect x="14" y="20" width="10" height="60" rx="2" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="29" y="32" width="22" height="16" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.4"/>
  <text x="40" y="43" textAnchor="middle" fontSize="9" fontWeight="700" fill="currentColor">辞書</text>
  <line x1="29" y1="58" x2="50" y2="58" stroke="currentColor" strokeWidth="1.6"/>
  <line x1="29" y1="65" x2="46" y2="65" stroke="currentColor" strokeWidth="1.6"/>
 </g>;
}

const VISUALS:Record<string,()=>ReactElement>={
 // ===== N5-L01-Q1: Library Card Form =====
 'lib-form-name-addr':()=><>
  <rect x="44" y="14" width="84" height="80" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="54" y="24" width="64" height="16" rx="3" fill="var(--mint)" stroke="var(--focus)" strokeWidth="1.5"/>
  <text x="61" y="35" fontSize="9.5" fontWeight="700" fill="currentColor">名前</text>
  <path d="M104,31 L108,35 L114,27" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round"/>
  <rect x="54" y="46" width="64" height="16" rx="3" fill="var(--mint)" stroke="var(--focus)" strokeWidth="1.5"/>
  <text x="61" y="57" fontSize="9.5" fontWeight="700" fill="currentColor">住所</text>
  <path d="M104,53 L108,57 L114,49" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round"/>
  <rect x="54" y="68" width="64" height="16" rx="3" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.4"/>
  <text x="61" y="79" fontSize="9.5" fill="var(--muted)">電話</text>
  <path d="M134,74 L148,52 L154,56 L140,78 L132,80 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
 </>,
 'lib-form-name-phone':()=><>
  <rect x="44" y="14" width="84" height="80" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="54" y="24" width="64" height="16" rx="3" fill="var(--mint)" stroke="var(--focus)" strokeWidth="1.5"/>
  <text x="61" y="35" fontSize="9.5" fontWeight="700" fill="currentColor">名前</text>
  <path d="M104,31 L108,35 L114,27" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round"/>
  <rect x="54" y="46" width="64" height="16" rx="3" fill="var(--surface-subtle)" stroke="var(--border)" strokeWidth="1.4"/>
  <text x="61" y="57" fontSize="9.5" fill="var(--muted)">住所</text>
  <rect x="54" y="68" width="64" height="16" rx="3" fill="var(--mint)" stroke="var(--focus)" strokeWidth="1.5"/>
  <text x="61" y="79" fontSize="9.5" fontWeight="700" fill="currentColor">電話</text>
  <path d="M104,75 L108,79 L114,71" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round"/>
  <path d="M134,74 L148,52 L154,56 L140,78 L132,80 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
 </>,
 'lib-photo':()=><>
  <rect x="34" y="34" width="62" height="44" rx="8" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <path d="M52,34 L57,24 L73,24 L78,34" fill="var(--sky)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <circle cx="65" cy="56" r="13" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="65" cy="56" r="6" fill="var(--mint)" stroke="currentColor" strokeWidth="1.5"/>
  <rect x="108" y="26" width="38" height="50" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="127" cy="44" r="7" fill="var(--sand)" stroke="currentColor" strokeWidth="1.6"/>
  <path d="M115,68 Q127,56 139,68" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
 </>,
 'lib-borrow-book':()=><>
  <rect x="44" y="22" width="46" height="58" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <rect x="54" y="28" width="46" height="58" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <line x1="64" y1="42" x2="90" y2="42" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="64" y1="52" x2="86" y2="52" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="64" y1="62" x2="82" y2="62" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M112,56 L140,56 M132,48 L140,56 L132,64" fill="none" stroke="var(--focus)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
 </>,

 // ===== N5-L01-Q2: Picnic Items =====
 'picnic-sandwich':()=><Sandwich x={48} y={10}/>,
 'picnic-drinks':()=><DrinkBottles x={46} y={8}/>,
 'picnic-drinks-snacks':()=><>
  <DrinkBottles x={18} y={8}/>
  <SnackBag x={94} y={8}/>
 </>,
 'picnic-sandwich-drinks':()=><>
  <Sandwich x={14} y={10}/>
  <DrinkBottles x={94} y={8}/>
 </>,

 // ===== N4-L01-Q1: Office Meeting Prep =====
 'office-copy':()=><>
  <rect x="44" y="40" width="76" height="44" rx="6" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <rect x="56" y="20" width="52" height="20" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <line x1="66" y1="27" x2="98" y2="27" stroke="var(--muted)" strokeWidth="1.6"/>
  <line x1="66" y1="33" x2="90" y2="33" stroke="var(--muted)" strokeWidth="1.6"/>
  <rect x="114" y="54" width="28" height="22" rx="2" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="58" cy="54" r="3" fill="var(--focus)"/>
 </>,
 'office-tea':()=><>
  <ellipse cx="90" cy="82" rx="56" ry="8" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <path d="M52,50 Q52,36 68,36 Q84,36 84,50 L82,74 Q82,78 68,78 Q54,78 54,74 Z" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <path d="M52,52 L42,46" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
  <path d="M84,50 Q94,50 94,60 Q94,68 83,68" fill="none" stroke="currentColor" strokeWidth="2"/>
  <rect x="104" y="56" width="18" height="20" rx="3" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="126" y="56" width="18" height="20" rx="3" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <path d="M113,48 Q116,42 113,38 M135,48 Q138,42 135,38" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round"/>
 </>,
 'office-pc-proj':()=><>
  <rect x="26" y="34" width="46" height="32" rx="3" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <path d="M18,66 L80,66 L74,76 L24,76 Z" fill="var(--surface)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <rect x="96" y="56" width="52" height="20" rx="4" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="108" cy="66" r="5" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M103,60 L78,30 L122,22 L113,60" fill="var(--mint)" fillOpacity="0.45" stroke="var(--focus)" strokeWidth="1.5" strokeDasharray="3 2"/>
  <path d="M40,48 L47,55 L60,42" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
 </>,
 'office-ask-sato':()=><>
  <circle cx="52" cy="36" r="10" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <path d="M36,78 Q36,54 52,54 Q68,54 68,78" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="128" cy="36" r="10" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <path d="M112,78 Q112,54 128,54 Q144,54 144,78" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <rect x="78" y="42" width="24" height="30" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M72,56 L108,56 M101,50 L108,56 L101,62" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
 </>,

 // ===== N4-L01-Q2: Event Registration =====
 'event-pay':()=><>
  <rect x="34" y="30" width="76" height="44" rx="5" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="72" cy="52" r="13" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="72" y="57" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">¥</text>
  <circle cx="128" cy="64" r="16" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <text x="128" y="69" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">¥</text>
 </>,
 'event-form-submit':()=><>
  <rect x="30" y="20" width="58" height="68" rx="5" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <line x1="40" y1="34" x2="78" y2="34" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="40" y1="46" x2="74" y2="46" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="40" y1="58" x2="68" y2="58" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="102" y="26" width="46" height="52" rx="5" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="102" y="26" width="46" height="14" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="125" y="64" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--focus)">金</text>
  <path d="M84,54 L99,54 M93,48 L99,54 L93,60" fill="none" stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
 </>,
 'event-reception':()=><>
  <rect x="28" y="54" width="124" height="32" rx="4" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <rect x="64" y="24" width="52" height="22" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <text x="90" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">受付</text>
  <circle cx="48" cy="36" r="8" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M36,54 Q48,44 60,54" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8"/>
 </>,
 'event-ingredients':()=><>
  <path d="M52,40 L128,40 L122,86 L58,86 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M72,40 Q72,20 90,20 Q108,20 108,40" fill="none" stroke="currentColor" strokeWidth="2"/>
  <circle cx="72" cy="36" r="10" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M96,40 L108,18 L114,22 L104,40 Z" fill="#e08d58" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="90" cy="64" r="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
 </>,

 // ===== Mock N5M1-S3-Q01: Classroom Cleanup =====
 'class-window':()=><>
  <rect x="40" y="18" width="100" height="72" rx="4" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <line x1="90" y1="18" x2="90" y2="90" stroke="currentColor" strokeWidth="2"/>
  <rect x="46" y="24" width="38" height="60" fill="var(--surface)" stroke="currentColor" strokeWidth="1.6"/>
  <path d="M98,42 Q112,36 126,42 M98,56 Q114,50 130,56 M98,70 Q112,64 124,70" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round"/>
 </>,
 'class-desks':()=><>
  {[28,74,120].map(x=><g key={x}>
   <rect x={x} y="34" width="32" height="18" rx="2" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8"/>
   <line x1={x+4} y1="52" x2={x+4} y2="70" stroke="currentColor" strokeWidth="1.8"/>
   <line x1={x+28} y1="52" x2={x+28} y2="70" stroke="currentColor" strokeWidth="1.8"/>
  </g>)}
  <path d="M26,82 L154,82 M146,76 L154,82 L146,88" fill="none" stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
 </>,
 'class-board':()=><>
  <rect x="28" y="20" width="124" height="66" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="2.2"/>
  <rect x="40" y="76" width="100" height="6" rx="2" fill="var(--sand)" stroke="currentColor" strokeWidth="1.5"/>
  <rect x="102" y="42" width="28" height="16" rx="3" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M50,48 Q68,36 86,52 Q72,62 56,58" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="4 3"/>
 </>,
 'class-trash':()=><>
  <path d="M64,38 L116,38 L108,88 L72,88 Z" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <line x1="78" y1="48" x2="80" y2="78" stroke="var(--muted)" strokeWidth="1.6"/>
  <line x1="90" y1="48" x2="90" y2="78" stroke="var(--muted)" strokeWidth="1.6"/>
  <line x1="102" y1="48" x2="100" y2="78" stroke="var(--muted)" strokeWidth="1.6"/>
  <circle cx="90" cy="24" r="8" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M54,24 Q72,10 82,20" fill="none" stroke="var(--focus)" strokeWidth="1.8" strokeDasharray="3 2"/>
 </>,

 // ===== Mock N5M1-S3-Q02: Meeting Time Clocks =====
 'clock-0900':()=><ClockFace hours={9} minutes={0}/>,
 'clock-0930':()=><ClockFace hours={9} minutes={30}/>,
 'clock-1000':()=><ClockFace hours={10} minutes={0}/>,
 'clock-1030':()=><ClockFace hours={10} minutes={30}/>,

 // ===== Mock N5F1-S3-Q01: Supermarket Shopping =====
 'shop-milk':()=><MilkCarton x={58} y={8}/>,
 'shop-eggs-milk':()=><>
  <EggCarton x={22} y={6}/>
  <MilkCarton x={98} y={8}/>
 </>,
 'shop-eggs-bread':()=><>
  <EggCarton x={18} y={6}/>
  <BreadLoaf x={94} y={6}/>
 </>,
 'shop-bread':()=><BreadLoaf x={52} y={6}/>,

 // ===== Mock N5F1-S3-Q02: Sports Day Items =====
 'sports-dict':()=><DictionaryBook x={54} y={6}/>,
 'sports-note-pen':()=><>
  <rect x="44" y="20" width="54" height="68" rx="4" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  {[30,42,54,66,78].map(y=><circle key={y} cx="44" cy={y} r="3" fill="var(--mint)" stroke="currentColor" strokeWidth="1.4"/>)}
  <line x1="56" y1="36" x2="86" y2="36" stroke="var(--border)" strokeWidth="1.8"/>
  <line x1="56" y1="48" x2="86" y2="48" stroke="var(--border)" strokeWidth="1.8"/>
  <line x1="56" y1="60" x2="80" y2="60" stroke="var(--border)" strokeWidth="1.8"/>
  <path d="M114,76 L136,28 L143,31 L121,79 L112,84 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
 </>,
 'sports-cam-dict':()=><>
  <rect x="20" y="40" width="54" height="38" rx="6" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <path d="M36,40 L40,30 L54,30 L58,40" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="47" cy="59" r="10" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <DictionaryBook x={92} y={6}/>
 </>,
 'sports-water-towel':()=><>
  {/* Sports bottle */}
  <rect x="44" y="18" width="16" height="8" rx="2" fill="var(--focus)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="38" y="26" width="28" height="60" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <path d="M38,48 Q52,44 66,48" fill="none" stroke="currentColor" strokeWidth="1.6"/>
  {/* Folded towel */}
  <rect x="86" y="42" width="58" height="40" rx="8" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <line x1="86" y1="62" x2="144" y2="62" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="94" y1="72" x2="136" y2="72" stroke="var(--focus)" strokeWidth="1.6" strokeDasharray="4 3"/>
 </>,

 // ===== Mock N4M1-S3-Q01: Business Trip Prep =====
 'trip-call-hotel':()=><>
  <rect x="34" y="20" width="54" height="68" rx="4" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  {[32,46,60].map(y=><g key={y}>
   <rect x="44" y={y} width="12" height="8" rx="1" fill="var(--surface)" stroke="currentColor" strokeWidth="1.3"/>
   <rect x="64" y={y} width="12" height="8" rx="1" fill="var(--surface)" stroke="currentColor" strokeWidth="1.3"/>
  </g>)}
  <rect x="54" y="74" width="14" height="14" fill="var(--surface)" stroke="currentColor" strokeWidth="1.4"/>
  {/* Telephone */}
  <path d="M108,34 Q102,52 118,68 Q128,76 138,70 L144,62 L134,54 L128,58 Q122,54 118,46 L124,40 L116,30 Z" fill="var(--mint)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
 </>,
 'trip-shinkansen':()=><>
  <path d="M24,62 L46,36 Q58,28 84,28 L154,28 L154,66 L24,66 Z" fill="var(--surface)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M26,56 L154,56" stroke="var(--focus)" strokeWidth="3.2"/>
  <rect x="70" y="36" width="20" height="12" rx="2" fill="var(--sky)" stroke="currentColor" strokeWidth="1.5"/>
  <rect x="98" y="36" width="20" height="12" rx="2" fill="var(--sky)" stroke="currentColor" strokeWidth="1.5"/>
  <rect x="126" y="36" width="20" height="12" rx="2" fill="var(--sky)" stroke="currentColor" strokeWidth="1.5"/>
  <line x1="20" y1="74" x2="160" y2="74" stroke="currentColor" strokeWidth="2"/>
 </>,
 'trip-email':()=><>
  <rect x="34" y="24" width="112" height="62" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <path d="M36,28 L90,62 L144,28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <circle cx="136" cy="76" r="14" fill="var(--mint)" stroke="var(--focus)" strokeWidth="1.8"/>
  <path d="M130,76 L142,76 M137,71 L142,76 L137,81" fill="none" stroke="var(--focus)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
 </>,
 'trip-print':()=><>
  <rect x="46" y="38" width="88" height="36" rx="6" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <rect x="64" y="18" width="52" height="20" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="62" y="60" width="56" height="30" rx="2" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <line x1="72" y1="70" x2="108" y2="70" stroke="var(--muted)" strokeWidth="1.6"/>
  <line x1="72" y1="78" x2="100" y2="78" stroke="var(--muted)" strokeWidth="1.6"/>
  <circle cx="120" cy="48" r="3" fill="var(--focus)"/>
 </>,

 // ===== Mock N4F1-S3-Q01: Party Supplies =====
 'party-plates-cups':()=><>
  <ellipse cx="58" cy="70" rx="30" ry="11" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <ellipse cx="58" cy="61" rx="30" ry="11" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <ellipse cx="58" cy="52" rx="30" ry="11" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <ellipse cx="58" cy="52" rx="18" ry="6" fill="var(--surface)" stroke="currentColor" strokeWidth="1.4"/>
  <path d="M108,40 L142,40 L136,80 L114,80 Z" fill="var(--surface)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <path d="M110,32 L140,32 L138,40 L112,40 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
  <line x1="112" y1="56" x2="138" y2="56" stroke="var(--focus)" strokeWidth="2"/>
 </>,
 'party-drinks':()=><DrinkBottles x={46} y={8}/>,
 'party-pizza-salad':()=><>
  {/* Pizza */}
  <circle cx="56" cy="56" r="28" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="56" cy="56" r="22" fill="var(--surface)" stroke="currentColor" strokeWidth="1.4"/>
  <line x1="34" y1="56" x2="78" y2="56" stroke="currentColor" strokeWidth="1.4"/>
  <line x1="56" y1="34" x2="56" y2="78" stroke="currentColor" strokeWidth="1.4"/>
  <circle cx="48" cy="48" r="3" fill="#d97757"/>
  <circle cx="64" cy="48" r="3" fill="#d97757"/>
  <circle cx="48" cy="64" r="3" fill="#d97757"/>
  <circle cx="64" cy="64" r="3" fill="#d97757"/>
  {/* Salad bowl */}
  <path d="M98,58 Q98,84 128,84 Q158,84 158,58 Z" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <circle cx="114" cy="54" r="10" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
  <circle cx="128" cy="48" r="11" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
  <circle cx="142" cy="54" r="10" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
 </>,
 'party-cake':()=><>
  <rect x="46" y="48" width="88" height="36" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <path d="M46,56 Q60,66 74,56 Q90,66 106,56 Q120,66 134,56" fill="none" stroke="var(--sand)" strokeWidth="4"/>
  <circle cx="70" cy="40" r="6" fill="#d97757" stroke="currentColor" strokeWidth="1.6"/>
  <circle cx="90" cy="36" r="7" fill="#d97757" stroke="currentColor" strokeWidth="1.6"/>
  <circle cx="110" cy="40" r="6" fill="#d97757" stroke="currentColor" strokeWidth="1.6"/>
  <line x1="36" y1="84" x2="144" y2="84" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
 </>,

 // ===== Mock N4F1-S3-Q02: Library Book Renewal =====
 'renew-counter':()=><>
  <rect x="26" y="64" width="128" height="24" rx="4" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <rect x="64" y="34" width="44" height="30" rx="3" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <path d="M52,24 L82,24 M75,18 L82,24 L75,30" fill="none" stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
 </>,
 'renew-web':()=><>
  <rect x="64" y="14" width="52" height="82" rx="9" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="2"/>
  <rect x="70" y="24" width="40" height="58" rx="3" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>
  <path d="M81,50 A10,10 0 1,1 98,56" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round"/>
  <path d="M98,48 L98,56 L90,56" fill="none" stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  <circle cx="90" cy="88" r="2.2" fill="currentColor"/>
 </>,
 'renew-card':()=><>
  <rect x="34" y="24" width="112" height="62" rx="7" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="44" y="34" width="28" height="36" rx="3" fill="var(--sky)" stroke="currentColor" strokeWidth="1.6"/>
  <circle cx="58" cy="46" r="5" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>
  <path d="M49,64 Q58,54 67,64" fill="var(--surface)" stroke="currentColor" strokeWidth="1.5"/>
  <text x="82" y="45" fontSize="10" fontWeight="700" fill="currentColor">学生証</text>
  <line x1="82" y1="56" x2="132" y2="56" stroke="var(--muted)" strokeWidth="1.8"/>
  <line x1="82" y1="66" x2="120" y2="66" stroke="var(--muted)" strokeWidth="1.8"/>
 </>,
 'renew-reserve':()=><>
  <rect x="46" y="20" width="66" height="68" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <path d="M92,20 L106,20 L106,46 L99,40 L92,46 Z" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
  <line x1="58" y1="42" x2="86" y2="42" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="58" y1="54" x2="96" y2="54" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="58" y1="66" x2="90" y2="66" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="128" cy="70" r="14" fill="var(--surface)" stroke="var(--focus)" strokeWidth="2"/>
  <path d="M128,63 L128,77 M121,70 L135,70" stroke="var(--focus)" strokeWidth="2.2" strokeLinecap="round"/>
 </>,

 // ===== N5-L05-Q1: Gym Room Required Items =====
 'gym-shoes-towel':()=><>
  {/* Indoor sports shoe */}
  <path d="M24,68 L28,44 L44,44 L54,56 L78,59 Q84,60 84,68 L84,74 L24,74 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <line x1="24" y1="70" x2="84" y2="70" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="46" y1="48" x2="52" y2="54" stroke="var(--surface)" strokeWidth="1.8"/>
  {/* Folded towel */}
  <rect x="102" y="40" width="54" height="34" rx="6" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <line x1="102" y1="52" x2="156" y2="52" stroke="currentColor" strokeWidth="1.6"/>
  <line x1="102" y1="62" x2="156" y2="62" stroke="currentColor" strokeWidth="1.6"/>
 </>,
 'gym-shoes-drink':()=><>
  <path d="M24,68 L28,44 L44,44 L54,56 L78,59 Q84,60 84,68 L84,74 L24,74 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <line x1="24" y1="70" x2="84" y2="70" stroke="currentColor" strokeWidth="1.8"/>
  <DrinkBottles x={98} y={6} single/>
 </>,
 'gym-towel-drink':()=><>
  <rect x="26" y="40" width="54" height="34" rx="6" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <line x1="26" y1="52" x2="80" y2="52" stroke="currentColor" strokeWidth="1.6"/>
  <line x1="26" y1="62" x2="80" y2="62" stroke="currentColor" strokeWidth="1.6"/>
  <DrinkBottles x={98} y={6} single/>
 </>,
 'gym-shoes-only':()=><>
  <path d="M56,68 L60,42 L78,42 L90,56 L118,59 Q124,60 124,68 L124,75 L56,75 Z" fill="var(--sky)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
  <line x1="56" y1="71" x2="124" y2="71" stroke="currentColor" strokeWidth="1.8"/>
  <line x1="80" y1="47" x2="86" y2="53" stroke="var(--surface)" strokeWidth="1.8"/>
 </>,

 // ===== N5-L05-Q2: Additional Clocks (with clock-0900 & clock-0930) =====
 'clock-0845':()=><ClockFace hours={8} minutes={45}/>,
 'clock-0915':()=><ClockFace hours={9} minutes={15}/>,

 // ===== N5-L05-Q3: Station Meeting Point Map =====
 'meetup-north-book':()=><>
  <rect x="64" y="46" width="52" height="22" rx="4" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="90" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">駅</text>
  <text x="90" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--focus)">北口</text>
  <rect x="120" y="14" width="44" height="24" rx="4" fill="var(--mint)" stroke="var(--focus)" strokeWidth="2"/>
  <text x="142" y="30" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">本屋</text>
  <circle cx="114" cy="26" r="5" fill="var(--focus)"/>
  <text x="90" y="96" textAnchor="middle" fontSize="9" fill="var(--muted)">南口</text>
 </>,
 'meetup-north-cafe':()=><>
  <rect x="64" y="46" width="52" height="22" rx="4" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="90" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">駅</text>
  <text x="90" y="18" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--focus)">北口</text>
  <rect x="16" y="14" width="46" height="24" rx="4" fill="var(--sand)" stroke="var(--focus)" strokeWidth="2"/>
  <text x="39" y="30" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">カフェ</text>
  <circle cx="68" cy="26" r="5" fill="var(--focus)"/>
  <text x="90" y="96" textAnchor="middle" fontSize="9" fill="var(--muted)">南口</text>
 </>,
 'meetup-south-book':()=><>
  <rect x="64" y="40" width="52" height="22" rx="4" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="90" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">駅</text>
  <text x="90" y="20" textAnchor="middle" fontSize="9" fill="var(--muted)">北口</text>
  <text x="90" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--focus)">南口</text>
  <rect x="120" y="70" width="44" height="24" rx="4" fill="var(--mint)" stroke="var(--focus)" strokeWidth="2"/>
  <text x="142" y="86" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">本屋</text>
  <circle cx="114" cy="82" r="5" fill="var(--focus)"/>
 </>,
 'meetup-south-cafe':()=><>
  <rect x="64" y="40" width="52" height="22" rx="4" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.8"/>
  <text x="90" y="55" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">駅</text>
  <text x="90" y="20" textAnchor="middle" fontSize="9" fill="var(--muted)">北口</text>
  <text x="90" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--focus)">南口</text>
  <rect x="16" y="70" width="46" height="24" rx="4" fill="var(--sand)" stroke="var(--focus)" strokeWidth="2"/>
  <text x="39" y="86" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">カフェ</text>
  <circle cx="68" cy="82" r="5" fill="var(--focus)"/>
 </>,

 // ===== N4-L05-Q1: Meeting Room Prep Sequence (① → ②) =====
 'prep-copy-proj':()=><>
  <rect x="18" y="24" width="56" height="60" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <text x="28" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">①</text>
  <text x="46" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">コピー</text>
  <path d="M80,54 L98,54 M92,48 L98,54 L92,60" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="106" y="24" width="56" height="60" rx="6" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <text x="116" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">②</text>
  <text x="134" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">投影機</text>
 </>,
 'prep-proj-copy':()=><>
  <rect x="18" y="24" width="56" height="60" rx="6" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <text x="28" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">①</text>
  <text x="46" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">投影機</text>
  <path d="M80,54 L98,54 M92,48 L98,54 L92,60" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="106" y="24" width="56" height="60" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <text x="116" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">②</text>
  <text x="134" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">コピー</text>
 </>,
 'prep-copy-water':()=><>
  <rect x="18" y="24" width="56" height="60" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <text x="28" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">①</text>
  <text x="46" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">コピー</text>
  <path d="M80,54 L98,54 M92,48 L98,54 L92,60" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="106" y="24" width="56" height="60" rx="6" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <text x="116" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">②</text>
  <text x="134" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">お茶</text>
 </>,
 'prep-water-proj':()=><>
  <rect x="18" y="24" width="56" height="60" rx="6" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <text x="28" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">①</text>
  <text x="46" y="62" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor">お茶</text>
  <path d="M80,54 L98,54 M92,48 L98,54 L92,60" fill="none" stroke="var(--focus)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
  <rect x="106" y="24" width="56" height="60" rx="6" fill="var(--mint)" stroke="currentColor" strokeWidth="2"/>
  <text x="116" y="38" fontSize="10" fontWeight="700" fill="var(--focus)">②</text>
  <text x="134" y="62" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">投影機</text>
 </>,

 // ===== N4-L05-Q2: Event Hall Desk Layout =====
 'hall-u-shape':()=><>
  <rect x="52" y="10" width="76" height="12" rx="3" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="90" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">前・スクリーン</text>
  <rect x="34" y="30" width="16" height="54" rx="3" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="130" y="30" width="16" height="54" rx="3" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="50" y="70" width="80" height="16" rx="3" fill="var(--mint)" stroke="currentColor" strokeWidth="1.8"/>
 </>,
 'hall-rows':()=><>
  <rect x="52" y="10" width="76" height="12" rx="3" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="90" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">前・スクリーン</text>
  <rect x="36" y="34" width="108" height="14" rx="3" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="36" y="62" width="108" height="14" rx="3" fill="var(--sky)" stroke="currentColor" strokeWidth="1.8"/>
 </>,
 'hall-island':()=><>
  <rect x="52" y="10" width="76" height="12" rx="3" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="90" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">前・スクリーン</text>
  <rect x="32" y="38" width="44" height="36" rx="4" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8"/>
  <rect x="104" y="38" width="44" height="36" rx="4" fill="var(--sand)" stroke="currentColor" strokeWidth="1.8"/>
 </>,
 'hall-circle':()=><>
  <rect x="52" y="10" width="76" height="12" rx="3" fill="var(--surface-subtle)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="90" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor">前・スクリーン</text>
  <circle cx="52" cy="54" r="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="72" cy="76" r="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="108" cy="76" r="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <circle cx="128" cy="54" r="9" fill="var(--surface)" stroke="currentColor" strokeWidth="1.8"/>
  <path d="M52,54 Q90,94 128,54" fill="none" stroke="var(--focus)" strokeWidth="1.8" strokeDasharray="4 3"/>
 </>,

 // ===== N4-L05-Q3: Parcel Shipping Method & Day =====
 'ship-thu-cool':()=><>
  <rect x="26" y="24" width="60" height="58" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <text x="56" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">クール</text>
  <text x="56" y="68" textAnchor="middle" fontSize="14" fill="var(--focus)">❄</text>
  <rect x="98" y="28" width="56" height="50" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="98" y="28" width="56" height="14" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="126" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">木</text>
 </>,
 'ship-thu-std':()=><>
  <rect x="26" y="24" width="60" height="58" rx="6" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <text x="56" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">普通便</text>
  <rect x="98" y="28" width="56" height="50" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="98" y="28" width="56" height="14" rx="4" fill="var(--mint)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="126" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">木</text>
 </>,
 'ship-fri-cool':()=><>
  <rect x="26" y="24" width="60" height="58" rx="6" fill="var(--sky)" stroke="currentColor" strokeWidth="2"/>
  <text x="56" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor">クール</text>
  <text x="56" y="68" textAnchor="middle" fontSize="14" fill="var(--focus)">❄</text>
  <rect x="98" y="28" width="56" height="50" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="98" y="28" width="56" height="14" rx="4" fill="var(--sky)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="126" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">金</text>
 </>,
 'ship-fri-std':()=><>
  <rect x="26" y="24" width="60" height="58" rx="6" fill="var(--sand)" stroke="currentColor" strokeWidth="2"/>
  <text x="56" y="58" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor">普通便</text>
  <rect x="98" y="28" width="56" height="50" rx="6" fill="var(--surface)" stroke="currentColor" strokeWidth="2"/>
  <rect x="98" y="28" width="56" height="14" rx="4" fill="var(--sky)" stroke="currentColor" strokeWidth="1.6"/>
  <text x="126" y="64" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">金</text>
 </>,
};

export function hasListeningVisual(visualId?:string):boolean{
 return Boolean(visualId&&VISUALS[visualId]);
}

const PURE_PICTURE_PREFIXES=['clock-','picnic-','shop-','sports-','party-'];

/**
 * Pure object/clock choices omit text captions before answering (like official JLPT picture booklets),
 * then reveal captions during post-answer review.
 */
export function isPurePictureVisual(visualId?:string):boolean{
 return Boolean(visualId&&PURE_PICTURE_PREFIXES.some(prefix=>visualId.startsWith(prefix)));
}

export default function ListeningVisualOption({visualId}:{visualId:string}){
 const render=VISUALS[visualId];
 if(!render)return null;
 return <svg
  className="listening-visual-svg"
  viewBox="0 0 180 108"
  role="img"
  aria-hidden="true"
  focusable="false"
 >
  {render()}
 </svg>;
}
