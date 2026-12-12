// All scenario parameters and program outcomes are fictional game mechanics.
import {dayLabel} from './politics.mjs';
export const scenarios=Object.freeze({
 classic:{name:'1936 — Исторический старт',description:'Исходные игровые бюджеты и показатели. Исторический календарь и альтернативные решения.',factor:1,welfare:50,debt:0},
 recovery:{name:'1936 — Экономическое восстановление',description:'Альтернативный старт с меньшей казной, большим долгом и сниженным благосостоянием.',factor:.75,welfare:42,debt:12},
 cooperation:{name:'1936 — Международное сотрудничество',description:'Альтернативный старт с увеличенной казной и благосостоянием.',factor:1.15,welfare:55,debt:0}
});
export const programs=Object.freeze({
 education:{name:'Образование и общественные услуги',days:90,cost:8,description:'После завершения: +4 благосостояния, +1 стабильности.'},
 infrastructure:{name:'Гражданская инфраструктура',days:120,cost:10,description:'После завершения: рост гражданских услуг и +2 благосостояния.'},
 agriculture:{name:'Сельское хозяйство и продовольствие',days:90,cost:8,description:'После завершения: рост сельскохозяйственных мощностей.'}
});
const round=x=>Math.round(x*10000)/10000;
const cap=(x,a,b)=>Math.min(b,Math.max(a,x));
const plans=()=>({active:null,completed:[],decisions:{},history:[]});
export function migrateScenario(s){s.scenario??={id:'classic',revision:0};for(const n of Object.values(s.nations))n.scenario??=plans();return s}
export function configureScenario(s,id){if(!Object.hasOwn(scenarios,id))throw Error('Неизвестный сценарий');migrateScenario(s);if(s.day!==0||s.scenario.configured)throw Error('Сценарий выбирается только при создании партии');const p=scenarios[id];s.scenario.id=id;s.scenario.configured=true;for(const n of Object.values(s.nations)){n.budget=round(n.budget*p.factor);n.economy.welfare=p.welfare;n.economy.debt=round(p.debt*n.economy.scale);if(n.macro)n.macro.realIncome=round(n.economy.welfare/n.economy.prices)}return s}
const hash=id=>[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0);
function note(s,id,c,text){const n=s.nations[id].scenario;n.history.unshift({day:s.day,text});n.history=n.history.slice(0,24);s.scenario.revision++;s.log.unshift(dayLabel(s.day)+' · '+(c?.name||id)+': '+text);s.log=s.log.slice(0,35)}
export function programCost(n,key){return Math.max(4,Math.round(programs[key].cost*Math.sqrt(n.economy.scale)))}
export const decisions=Object.freeze({
 review:{name:'Обзор гражданского развития',body:'Региональные администрации представили предложения. Можно выделить средства на развитие или сохранить резерв.',options:{invest:{name:'Финансировать общественные услуги',cost:5,description:'+2 благосостояния, открывает оценку результатов через 60 дней.'},reserve:{name:'Сохранить бюджетный резерв',cost:0,description:'Открывает повторный финансовый обзор через 60 дней.'}}},
 followup:{name:'Итоги первого обзора',body:'Настало время оценить последствия предыдущего решения.',options:{extend:{name:'Продолжить гражданскую программу',cost:6,description:'+2 благосостояния и небольшой рост сферы услуг.'},close:{name:'Завершить обзор',cost:0,description:'Дополнительных расходов нет.'}}},
 shortage:{name:'Обеспечение гражданских нужд',body:'В условной экономике отмечается продолжительный дефицит. Доступно дополнительное финансирование потребительских нужд.',options:{support:{name:'Пополнить гражданские запасы',cost:5,description:'Дополнительный запас продовольствия и потребительских товаров.'},monitor:{name:'Продолжить наблюдение',cost:0,description:'Без дополнительных расходов.'}}}
});
function offer(s,id,c,key){const n=s.nations[id].scenario;if(n.decisions[key])return;n.decisions[key]={status:'pending',offered:s.day,expires:s.day+30};note(s,id,c,'Новое событие: '+decisions[key].name)}
function resolve(s,id,c,key,option){const n=s.nations[id],d=n.scenario.decisions[key];if(!Object.hasOwn(decisions,key)||!d||d.status!=='pending'||s.day>=d.expires||!Object.hasOwn(decisions[key].options,option))throw Error('Решение недоступно');const o=decisions[key].options[option];if(n.budget<o.cost)throw Error('Недостаточно средств');n.budget=round(n.budget-o.cost);const e=n.economy;if(option==='invest'||option==='extend')e.welfare=cap(e.welfare+2,0,100);if(option==='extend')e.capacity.services=round(Math.min(1000*e.scale,e.capacity.services+e.scale));if(option==='support'){e.stock.food=round(Math.min(1000*e.scale,e.stock.food+5*e.scale));e.stock.consumer=round(Math.min(1000*e.scale,e.stock.consumer+3*e.scale))}d.status='resolved';d.choice=option;d.resolved=s.day;note(s,id,c,decisions[key].name+': '+o.name)}
export function scenarioAction(s,id,c,a){migrateScenario(s);const n=s.nations[id],p=n.scenario;if(a.type==='programStart'){if(!Object.hasOwn(programs,a.key)||p.active||p.completed.includes(a.key))throw Error('Программа недоступна');const cost=programCost(n,a.key);if(n.budget<cost)throw Error('Недостаточно средств');n.budget=round(n.budget-cost);p.active={key:a.key,start:s.day,end:s.day+programs[a.key].days};note(s,id,c,'Начата программа: '+programs[a.key].name)}else if(a.type==='scenarioDecision')resolve(s,id,c,a.key,a.option);else throw Error('Неизвестное действие сценария');return s}
export function nationalGoals(s,id){const n=s.nations[id],e=n.economy,p=n.scenario;return [{name:'Завершить две программы развития',value:p.completed.length,target:2},{name:'Благосостояние не ниже 55',value:e.welfare,target:55},{name:'Стабильность не ниже 65',value:n.stability,target:65},{name:'Два действующих международных договора',value:(s.diplomacy?.treaties||[]).filter(t=>t.status==='active'&&[t.from,t.to].includes(id)).length,target:2}]}
export function advanceScenario(s,countries,controlled=[]){const human=new Set(controlled);for(const [id,n] of Object.entries(s.nations)){const p=n.scenario,c=countries[id],e=n.economy;if(!p||!c||!e)continue;if(p.active&&s.day>=p.active.end){const key=p.active.key;if(key==='education'){e.welfare=cap(e.welfare+4,0,100);n.stability=cap(n.stability+1,0,100)}if(key==='infrastructure'){e.capacity.services=round(Math.min(1000*e.scale,e.capacity.services+2*e.scale));e.welfare=cap(e.welfare+2,0,100)}if(key==='agriculture')e.capacity.agriculture=round(Math.min(1000*e.scale,e.capacity.agriculture+3*e.scale));p.completed.push(key);p.active=null;note(s,id,c,'Завершена программа: '+programs[key].name)}
 if(s.day>=90+hash(id)%30)offer(s,id,c,'review');
 const r=p.decisions.review;if(r?.status==='resolved'&&s.day>=r.resolved+60)offer(s,id,c,'followup');
 if(s.day>=180&&s.day%30===hash(id)%30&&e.shortage>=25)offer(s,id,c,'shortage');
 for(const [key,d] of Object.entries(p.decisions)){if(d.status!=='pending')continue;if(s.day>=d.expires){d.status='expired';note(s,id,c,'Срок решения истёк: '+decisions[key].name)}else if(!human.has(id)&&s.living?.aiEnabled!==false&&s.day>=d.offered+3){const opts=Object.entries(decisions[key].options);const preferred=n.budget>=20?opts[0]:opts.at(-1);resolve(s,id,c,key,preferred[0])}}
}return s}
