export function localizeAbilityPlans(profile,languageIndex){
 if(!profile)return undefined;
 const prose=pair=>pair[languageIndex];
 const {meaningHeading,path,meaningNote,formation,cases,usageClue,comparison,summaryHeading,writingHeading,summaryCheck}=profile;
 return {
  meaningHeading:prose(meaningHeading),path:path.map(([label,text])=>({label:prose(label),text:prose(text)})),meaningNote:prose(meaningNote),
  formation:{lead:prose(formation.lead),question:prose(formation.question),labels:formation.labels.map(prose),note:prose(formation.note)},
  cases:cases.map(([ja,label,translation])=>({ja,label:prose(label),translation:prose(translation)})),usageClue:prose(usageClue),
  comparison:{heading:prose(comparison.heading),lead:prose(comparison.lead),labels:comparison.labels.map(prose)},
  summaryHeading:prose(summaryHeading),writingHeading:prose(writingHeading),summaryCheck:prose(summaryCheck),
 };
}
