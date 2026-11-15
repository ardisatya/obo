import { readFile } from 'node:fs/promises';
import { compileCourse } from './learn-content.mjs';
import {loadAuthoredLessons} from './learn-sources.mjs';
const inventory=JSON.parse(await readFile('content/learn/n5/inventory.json','utf8'));
const lessons=await loadAuthoredLessons();
const course=compileCourse(inventory,lessons,{method:'validation only',nativeHumanReviewed:false});
console.log(JSON.stringify({units:course.units.length,lessons:course.objectives.length,examples:course.objectives.flatMap(o=>o.examples).length,questions:course.objectives.flatMap(o=>o.questions).length,reviews:course.reviews.map(r=>r.questionIds.length)}));
