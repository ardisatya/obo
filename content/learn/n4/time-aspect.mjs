export function localizeTimeAspect(profile,languageIndex){
 if(!profile)return undefined;
 const prose=pair=>pair[languageIndex];
 const phases=rows=>rows.map(([ja,label,note])=>({ja,label:prose(label),note:prose(note)}));
 const {heading,focus,meaningExample,comparison,comparisonFocus,change}=profile;
 return {
  heading:prose(heading),focus,phases:phases(profile.phases),comparisonFocus,
  ...(meaningExample?{meaningExample:{ja:meaningExample[0],translation:prose(meaningExample[1])}}:{}),
  comparison:comparison.map(([label,context])=>({label:prose(label),...(context?{context:prose(context)}:{})})),
  ...(change?{change:{
   worked:change.worked,meaningNote:prose(change.meaningNote),usageNote:prose(change.usageNote),usage:phases(change.usage),
   forms:change.forms.map(([base,formed,label,form,note])=>({base,formed,label:prose(label),form:prose(form),note:prose(note)})),
  }}:{}),
 };
}
