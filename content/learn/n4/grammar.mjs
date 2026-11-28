import {readdir} from 'node:fs/promises';
import {localizeTimeAspect} from './time-aspect.mjs';
import {localizeAbilityPlans} from './ability-plans.mjs';

const optionIds = ['a', 'b', 'c', 'd'];
const exampleKinds = ['sentence', 'dialogue', 'reading'];

function localizeComparisonQuantity({scales,formationRows,uses,...guide},prose){
 return {
  ...guide,
  scales:Object.fromEntries(Object.entries(scales).map(([id,{title,unit,max,rows}])=>[id,{
   title:prose(title),unit:prose(unit),max,rows:rows.map(row=>({...row,label:prose(row.label)})),
  }])),
  formationRows:formationRows.map(row=>({...row,context:prose(row.context),translation:prose(row.translation)})),
  uses:uses.map(use=>({...use,heading:prose(use.heading),translation:prose(use.translation)})),
 };
}

function localizeClausePairs(guide,prose){
 const roles=({left,right})=>({left:prose(left),right:prose(right)});
 const pair=({left,right,translation,label,roles:labels})=>({left,right,translation:prose(translation),
  ...(label?{label:prose(label)}:{}),...(labels?{roles:roles(labels)}:{}),
 });
 return {
  headings:Object.fromEntries(Object.entries(guide.headings).map(([key,value])=>[key,prose(value)])),
  roles:roles(guide.roles),meaning:pair(guide.meaning),
  forms:guide.forms.map(({label,base,past,result})=>({label:prose(label),base,past,result})),
  examples:guide.examples.map(pair),examplesNote:prose(guide.examplesNote),uses:guide.uses.map(pair),
  comparison:guide.comparison.map(pair),writingHeading:prose(guide.writingHeading),
 };
}

function localizeWordChange(guide,prose){
 const quote=({ja,translation})=>({ja,translation:prose(translation)});
 return {
  headings:Object.fromEntries(Object.entries(guide.headings).map(([key,value])=>[key,prose(value)])),
  meaning:quote(guide.meaning),contextNote:prose(guide.contextNote),highlights:guide.highlights,
  forms:guide.forms.map(({label,gloss,...form})=>({...form,label:prose(label),gloss:prose(gloss)})),
  withObject:quote(guide.withObject),withoutObject:quote(guide.withoutObject),
  ...(guide.usageLabels?{usageLabels:guide.usageLabels.map(prose)}:{}),
  ...(guide.comparisonLabels?{comparisonLabels:guide.comparisonLabels.map(prose)}:{}),
  checklist:guide.checklist.map(({label,note})=>({label:prose(label),note:prose(note)})),
  summaryForm:guide.summaryForm,
 };
}

function localizeSourceTrace({headings,formLabels,uses,...guide},prose){
 return {
  ...guide,
  headings:Object.fromEntries(Object.entries(headings).map(([key,value])=>[key,prose(value)])),
  formLabels:formLabels.map(prose),
  uses:uses.map(({label,translation,...use})=>({...use,label:prose(label),translation:prose(translation)})),
 };
}

function localizePoliteness({headings,tones,examples,practiceCases},prose){
 const quote=({label,context,translation,...example})=>({...example,label:prose(label),context:prose(context),translation:prose(translation)});
 return {
  headings:Object.fromEntries(Object.entries(headings).map(([key,value])=>[key,prose(value)])),
  tones:tones.map(({note,...tone})=>({...quote(tone),note:prose(note)})),
  examples:examples.map(quote),
  practiceCases:Object.fromEntries(Object.entries(practiceCases).map(([id,{relationship,goal}])=>[id,{relationship:prose(relationship),goal:prose(goal)}])),
 };
}

function localizePassiveVoice({headings,forms,uses,summaryForm},prose){
 return {
  headings:Object.fromEntries(Object.entries(headings).map(([key,value])=>[key,prose(value)])),
  forms:forms.map(({group,meaning,...form})=>({...form,group:prose(group),meaning:prose(meaning)})),
  uses:uses.map(({label,context,translation,ja})=>({ja,label:prose(label),context:prose(context),translation:prose(translation)})),
  summaryForm,
 };
}

// Keep Japanese strings and answer keys shared. Each prose pair is [Indonesian, English].
function localize(entry, languageIndex) {
  const prose = pair => pair[languageIndex];
  const { id, pattern, objectiveEn, strand, formation } = entry;
  const guide = entry.teaching;
  const timeAspect = localizeTimeAspect(entry.timeAspect, languageIndex);
  const abilityPlans = localizeAbilityPlans(entry.abilityPlans, languageIndex);
  const examples = guide.examples.map(([ja, context, translation, note], index) => ({
    kind: exampleKinds[index], context: prose(context), ja, translation: prose(translation), note: prose(note),
  }));
  const contrastSide = ([ja, translation, note]) => ({
    ja, translation: prose(translation), note: prose(note),
  });
  return {
    id, unitId:entry.unitId, title: prose(entry.title), pattern, objectiveEn, strand,
    formation: Array.isArray(formation)?prose(formation):formation,
    explanation: prose(entry.explanation), pitfalls: entry.pitfalls.map(prose),
    examples: examples.map(({ ja, translation }) => ({ ja, translation })),
    teaching: {
      ...(timeAspect ? { timeAspect } : {}),
      ...(abilityPlans ? { abilityPlans } : {}),
      ...(entry.comparisonQuantity ? { comparisonQuantity:localizeComparisonQuantity(entry.comparisonQuantity,prose) } : {}),
      ...(entry.clausePairs ? { clausePairs:localizeClausePairs(entry.clausePairs,prose) } : {}),
      ...(entry.wordChange ? { wordChange:localizeWordChange(entry.wordChange,prose) } : {}),
      ...(entry.sourceTrace ? { sourceTrace:localizeSourceTrace(entry.sourceTrace,prose) } : {}),
      ...(entry.politeness ? { politeness:localizePoliteness(entry.politeness,prose) } : {}),
      ...(entry.passiveVoice ? { passiveVoice:localizePassiveVoice(entry.passiveVoice,prose) } : {}),
      goal: prose(guide.goal),
      situation: prose(guide.situation),
      meaning: prose(guide.meaning),
      formation: {
        steps: guide.formation.steps.map(([from, to, note]) => ({ from, to, note: prose(note) })),
        rows: guide.formation.rows.map(([base, formed, note]) => ({ base, formed, note: prose(note) })),
        note: prose(guide.formation.note),
      },
      examples,
      usage: { when: prose(guide.usage.when), nuance: prose(guide.usage.nuance) },
      mistakes: guide.mistakes.map(([wrong, right, reason]) => ({ wrong, right, reason: prose(reason) })),
      contrast: {
        title: prose(guide.contrast.title),
        left: contrastSide(guide.contrast.left),
        right: contrastSide(guide.contrast.right),
        takeaway: prose(guide.contrast.takeaway),
      },
      summary: guide.summary.map(prose),
      production: {
        prompt: prose(guide.production.prompt),
        sample: guide.production.sample,
        translation: prose(guide.production.translation),
        note: prose(guide.production.note),
      },
    },
    questions: entry.questions.map(question => {
      const { number, skill, prompt, stem = '', kind = 'mcq' } = question;
      const qid = `${id}-Q${number}`;
      if (kind === 'production') {
        const prod = question.production;
        return {
          id: qid, kind, skill, prompt: prose(prompt), stem, options: [], correctOptionId: '',
          explanation: prose(question.explanation),
          productionKey: {
            mode: prod.mode,
            ...(prod.dialogue ? { dialogue: prod.dialogue } : {}),
            template: prod.template,
            cues: prod.cues.map(cue => (Array.isArray(cue) ? prose(cue) : cue)),
            ...(prod.hint ? { hint: prose(prod.hint) } : {}),
            accepted: prod.accepted,
            sample: prod.sample,
            ...(prod.traps ? { traps: prod.traps.map(trap => ({ patterns: trap.patterns, feedback: prose(trap.feedback) })) } : {}),
          },
        };
      }
      const { choices, correctOptionId } = question;
      const options = choices.map(([text], index) => ({
        id: optionIds[index], text: Array.isArray(text) ? prose(text) : text,
      }));
      const optionFeedback = Object.fromEntries(choices.map(([, feedback], index) => [
        optionIds[index], prose(feedback),
      ]));
      return {
        id: qid, ...(kind !== 'mcq' ? { kind } : {}), skill, prompt: prose(prompt), stem,
        ...(question.targetText ? { targetText: question.targetText } : {}),
        ...(question.starOrder ? { starOrder: question.starOrder } : {}),
        ...(question.correctOrder ? { correctOrder: question.correctOrder } : {}),
        ...(question.cloze ? {
          cloze: {
            blank: question.cloze.blank,
            passage: {
              id: question.cloze.passage.id,
              ...(question.cloze.passage.title ? { title: prose(question.cloze.passage.title) } : {}),
              segments: question.cloze.passage.segments,
            },
          },
        } : {}),
        options, correctOptionId,
        explanation: optionFeedback[correctOptionId], optionFeedback,
      };
    }),
  };
}

const lessonFiles = (await readdir(new URL('./grammar/', import.meta.url)))
  .filter(file => /^G\d{3}\.mjs$/u.test(file))
  .sort();
const entries = await Promise.all(lessonFiles.map(async file => {
  const {default: entry} = await import('./grammar/' + file);
  if (file !== entry.id + '.mjs') throw Error('N4 grammar filename mismatch: ' + file);
  return entry;
}));

export default {
  id: entries.map(entry => localize(entry, 0)),
  en: entries.map(entry => localize(entry, 1)),
};
