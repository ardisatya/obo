/** Compact authored tuples; no text is generated from the grammar pattern. */
export function lesson(id,title,formation,explanation,pitfalls,examples,questions){
 return {id,title,formation,explanation,pitfalls,examples:examples.map(([ja,translation])=>({ja,translation})),questions:questions.map(([prompt,stem,options,answer,feedback],index)=>({id:`${id}-Q${index+1}`,prompt,stem,options:options.map((text,i)=>({id:String.fromCharCode(97+i),text})),correctOptionId:String.fromCharCode(97+answer),explanation:feedback}))};
}
