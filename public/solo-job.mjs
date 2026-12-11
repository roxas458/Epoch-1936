import {advanceDays,apply,countries} from './world.mjs';
export const copyState=s=>typeof structuredClone==='function'?structuredClone(s):JSON.parse(JSON.stringify(s));
export function executeSoloJob(state,job){if(!job||!Object.hasOwn(countries,job.country))throw Error('Страна недоступна');const samples=[];if(job.type==='advance')advanceDays(state,job.days,[job.country],undefined,job.profile?(id,ms)=>samples.push([id,ms]):undefined);else if(job.type==='action')apply(state,job.country,job.action,[job.country]);else throw Error('Неизвестная задача симуляции');return {state,samples}}
