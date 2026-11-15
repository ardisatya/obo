/** Explicit authored source list also binds guide content to its editorial approval. */
export const lessonRanges=['u01-u07','u08-u14','u15-u20'];
export const authoredFiles=[...lessonRanges.flatMap(range=>[`content/learn/n5/${range}.mjs`,`content/learn/n5/${range}-guides.mjs`]),'content/learn/authoring.mjs','scripts/learn-sources.mjs'];
export async function loadAuthoredLessons(){
 const blocks=await Promise.all(lessonRanges.map(async range=>{
  const lessons=(await import(`../content/learn/n5/${range}.mjs`)).default;
  const guides=(await import(`../content/learn/n5/${range}-guides.mjs`)).default;
  if(!guides||Array.isArray(guides)||Object.keys(guides).length!==lessons.length||Object.keys(guides).some(id=>!lessons.some(lesson=>lesson.id===id)))throw Error(`Invalid guide coverage ${range}`);
  return lessons.map(lesson=>{
   const guide=guides[lesson.id];
   if(!guide?.teaching||guide.questionFeedback?.length!==3||guide.questionFeedback.some(row=>!Array.isArray(row)||row.length!==4))throw Error(`Incomplete teaching guide ${lesson.id}`);
   return {...lesson,teaching:guide.teaching,questions:lesson.questions.map((question,index)=>({...question,skill:['form','meaning','application'][index],optionFeedback:Object.fromEntries(question.options.map((option,i)=>[option.id,guide.questionFeedback[index][i]]))}))};
  });
 }));
 return blocks.flat();
}
