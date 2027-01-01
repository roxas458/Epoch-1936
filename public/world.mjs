// Compatibility facade shared by the browser and authoritative room server.
import {countries} from './country-catalog.mjs';
export {countries,systems,parties,laws} from './country-catalog.mjs';
import {initialBudget,newEconomy,initMarket} from './economy.mjs';
import {configureScenario} from './scenarios.mjs';
import {validateSaveHeader,validateWorld} from './stability.mjs';
import {buildEngine} from './engine-modules.mjs';
import {advanceWorldIntelligence} from './world-intelligence.mjs';
let engine;
const core=()=>engine??=buildEngine();
export const engineManifest=()=>core().manifest;
export const engineActionOwner=type=>core().actionOwner(type);
const newNation=id=>({budget:initialBudget(id),economy:newEconomy(id),stability:60,tax:20,seats:[30,26,32,12],laws:[],elections:0,relations:{},lastElection:0,regionalInvestment:{}});
export function migrateWorld(s){core().validateMetadata(s);for(const id of Object.keys(countries))s.nations[id]??=newNation(id);return core().migrate(s,{countries})}
export function restoreWorld(s){validateSaveHeader(s);return validateWorld(migrateWorld(s),countries)}
export const initial=(scenario='classic')=>{const state=configureScenario(migrateWorld({day:0,economyVersion:1,market:initMarket(),nations:Object.fromEntries(Object.keys(countries).map(id=>[id,newNation(id)])),log:['1 января 1936 г. — начало сценария.']}),scenario);advanceWorldIntelligence(state);return state};
export const date=d=>new Date(Date.UTC(1936,0,1+d)).toISOString().slice(0,10);
export function advanceDays(state,days,controlled=[],observe,profile){if(!Number.isSafeInteger(days)||days<1||days>100)throw Error('Недопустимый период');migrateWorld(state);return core().advance(state,days,{countries,controlled},observe,profile)}
export function apply(state,id,action,controlled=[id],observe){const n=Object.hasOwn(state.nations,id)?state.nations[id]:null,c=countries[id];if(!n||!Object.hasOwn(countries,id)||!action||typeof action!=='object'||Array.isArray(action))throw Error('Неверное действие');const note=t=>{state.log.unshift(date(state.day)+' · '+c.name+': '+t);state.log=state.log.slice(0,35)};return core().dispatch(state,action,{id,n,c,countries,note,controlled,advance:advanceDays},observe)}
