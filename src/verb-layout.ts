import type {CSSProperties} from 'react';

/** Keep short sequences side by side; longer transformations read vertically. */
export const verbColumns=(count:number,max=3)=>({'--verb-columns':Math.max(1,Math.min(count,max))} as CSSProperties);
export const verbSequence=(count:number)=>({style:verbColumns(count),'data-flow':count>3?'stacked':undefined});
