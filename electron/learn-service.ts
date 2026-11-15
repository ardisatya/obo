import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import type { Store } from './store';
import type { LearnCourse } from '../src/learn-shared';
import { LearnStore } from './learn-store';

/** Fixed resource path, trusted bundled course, and main-process answer keys. */
export function registerLearn(register:(name:string,handler:(...args:any[])=>unknown)=>void,store:Store,resourcePath:string){
  let learn:LearnStore|undefined;
  const get=()=>{
    if(!learn){const course=JSON.parse(fs.readFileSync(path.join(resourcePath,'learn','n5.json'),'utf8')) as LearnCourse;
      if(course.courseId!=='jlpt-n5'||course.units?.length!==20||course.objectives?.length!==132||course.reviews?.length!==4)throw new Error('Materi Learn tidak lengkap. Instal ulang aplikasi.');
      learn=new LearnStore(store.db,course);
    }return learn;
  };
  const course=(value:unknown)=>z.literal('jlpt-n5').parse(value);
  const objective=z.string().regex(/^G\d{3}$/),unit=z.string().regex(/^U\d{2}$/),context=z.string().regex(/^(G\d{3}|R\d{2})$/);
  register('learn:catalog',()=>get().catalog());
  register('learn:unit',(id,key)=>{course(id);return get().unit(unit.parse(key));});
  register('learn:previewUnit',(id,key)=>{course(id);return get().previewUnit(unit.parse(key));});
  register('learn:lesson',(id,key)=>{course(id);return get().lesson(objective.parse(key));});
  register('learn:previewLesson',(id,key)=>{course(id);return get().previewLesson(objective.parse(key));});
  register('learn:progress',id=>{course(id);return get().progress();});
  register('learn:markRead',(id,key)=>{course(id);return get().markRead(objective.parse(key));});
  register('learn:startPractice',(id,key,fresh)=>{course(id);return get().startPractice(context.parse(key),z.boolean().optional().parse(fresh));});
  register('learn:answer',input=>get().answer(z.object({sessionId:z.uuid(),questionId:z.string().regex(/^G\d{3}-Q[1-9]\d*$/),optionId:z.enum(['a','b','c','d']),submissionId:z.uuid()}).strict().parse(input)));
}
