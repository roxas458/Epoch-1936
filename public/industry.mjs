import {civilianResearchDays} from './education-culture.mjs';
import {migrateAgriculture,agricultureAction} from './agriculture.mjs';
import {migrateLogistics,logisticsAction} from './logistics.mjs';
import {migrateResources,resourceAction} from './resource-economy.mjs';
// Abstract civilian economy. All coefficients are game units, not engineering recipes.
export const resources=Object.freeze({power:'Электроэнергия',fabric:'Текстильное сырьё'});
export const factories=Object.freeze({
 utility:{name:'Гражданская электростанция',days:60,cost:8,input:null,output:'power'},
 textile:{name:'Текстильное предприятие',days:60,cost:7,input:'power',output:'fabric'},
 clothing:{name:'Швейная фабрика',days:45,cost:6,input:'fabric',output:'consumer'},
 food:{name:'Пищевое предприятие',days:45,cost:6,input:'food',output:'consumer'},
 building:{name:'Предприятие стройматериалов',days:75,cost:9,input:'power',output:'materials'}
});
export const infrastructure=Object.freeze({
 grid:{name:'Гражданская электросеть',days:90,cost:10},
 rail:{name:'Пассажирские железные дороги',days:120,cost:12},
 port:{name:'Гражданские торговые порты',days:120,cost:12},
 aviation:{name:'Гражданские авиаслужбы',days:100,cost:11}
});
export const technologies=Object.freeze({
 standards:{name:'Стандартизация гражданского производства',days:60,cost:5,requires:[],description:'Открывает исследования организации производства.'},
 organization:{name:'Организация производства',days:90,cost:7,requires:['standards'],description:'Повышает производительность предприятий на 10%.'},
 electrical:{name:'Управление гражданской электросетью',days:90,cost:7,requires:['standards'],description:'Повышает выпуск электроэнергии на 15%.'},
 storage:{name:'Хранение продовольствия',days:75,cost:6,requires:['standards'],description:'Повышает выпуск пищевых предприятий на 10%.'},
 logistics:{name:'Гражданская логистика',days:120,cost:9,requires:['organization','electrical'],description:'Повышает производительность предприятий на 5%.'}
});
const coastal=new Set('USA GBR FRA CAN AUS NZL JPN SWE NOR DNK FIN NLD BEL IRL ESP PRT ITA GRC POL DEU SUN CHN IND BRA ARG MEX EGY ZAF CHL PER COL URY VEN TUR HKG LKA CYP MLT JAM GHA NGA KEN GMB PHL'.split(' '));
const round=v=>Math.round(v*10000)/10000, floor=v=>Math.floor(Math.max(0,v)*10000+1e-8)/10000, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hash=id=>[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,0);
export function createIndustry(){return {nextId:1,plants:[],stock:{power:0,fabric:0},infrastructure:{grid:0,rail:0,port:0,aviation:0},construction:null,research:null,tech:[],dailyCost:0,production:{power:0,fabric:0,consumer:0,materials:0},history:[],reports:[]}}
export function migrateIndustry(s){s.industrial??={revision:0};for(const n of Object.values(s.nations))n.industry??=createIndustry();migrateResources(s);migrateLogistics(s);migrateAgriculture(s);return s}
export function industryCost(n,item){return Math.max(3,Math.round(item.cost*Math.sqrt(n.economy.scale)))}
export function infrastructureAllowed(id,key){return Object.hasOwn(infrastructure,key)&&(key!=='port'||coastal.has(id))}
export function canResearch(n,key){return Object.hasOwn(technologies,key)&&!n.industry.research&&!n.industry.tech.includes(key)&&technologies[key].requires.every(v=>n.industry.tech.includes(v))}
function record(s,n,title){n.industry.history.unshift({day:s.day,title});n.industry.history=n.industry.history.slice(0,20);s.industrial.revision++}
function charge(n,cost){if(n.budget<cost)throw Error('Недостаточно бюджета');n.budget=round(n.budget-cost)}
export function industryAction(s,id,a){const n=s.nations[id],x=n.industry;switch(a.type){
case 'farmSubsidy':case 'landReform':case 'farmTechnology':return agricultureAction(s,id,a);
case 'logisticsDevelop':return logisticsAction(s,id,a);
case 'resourceDevelop':case 'chainDevelop':return resourceAction(s,id,a);
case 'factoryBuild':{if(!Object.hasOwn(factories,a.key)||x.construction||x.plants.length>=12)throw Error('Строительство недоступно');const p=factories[a.key];charge(n,industryCost(n,p));x.construction={type:'factory',key:a.key,start:s.day,end:s.day+p.days};record(s,n,'Строительство: '+p.name);break}
case 'infrastructureBuild':{if(!infrastructureAllowed(id,a.key)||x.construction||x.infrastructure[a.key]>=5)throw Error('Инфраструктурный проект недоступен');const p=infrastructure[a.key];charge(n,industryCost(n,p));x.construction={type:'infrastructure',key:a.key,start:s.day,end:s.day+p.days};record(s,n,'Инфраструктура: '+p.name);break}
case 'factoryUpgrade':{const p=x.plants.find(v=>v.id===a.id);if(!p||p.level>=3||x.construction)throw Error('Модернизация недоступна');charge(n,industryCost(n,{cost:6*p.level}));x.construction={type:'upgrade',id:p.id,start:s.day,end:s.day+45};record(s,n,'Модернизация: '+factories[p.kind].name+' №'+p.id);break}
case 'factoryToggle':{const p=x.plants.find(v=>v.id===a.id);if(!p||typeof a.enabled!=='boolean'||p.enabled===a.enabled)throw Error('Предприятие недоступно');p.enabled=a.enabled;record(s,n,(p.enabled?'Возобновлено: ':'Приостановлено: ')+factories[p.kind].name+' №'+p.id);break}
case 'technologyStart':{if(!canResearch(n,a.key))throw Error('Технология недоступна');const p=technologies[a.key];charge(n,industryCost(n,p));x.research={key:a.key,start:s.day,end:s.day+civilianResearchDays(n,p.days)};record(s,n,'Исследование: '+p.name);break}
default:throw Error('Неизвестное промышленное действие')}return s}
// Intermediate stocks are consumed once; final goods enter the existing macro supply once.
const factoryOrder=Object.keys(factories);
export function industryProduction(n,available=n.budget){const x=n.industry,e=n.economy,produced={power:0,fabric:0,consumer:0,materials:0},extra={food:0,consumer:0,materials:0};let cash=available,cost=0;const limit=100*e.scale;const base=Math.max(.1,e.scale*.45);const ordered=[...x.plants].sort((a,b)=>factoryOrder.indexOf(a.kind)-factoryOrder.indexOf(b.kind)||a.id-b.id);
for(const p of ordered){p.lastOutput=0;p.status=p.enabled?'idle':'paused';if(!p.enabled)continue;const def=factories[p.kind];const store=def.input&&Object.hasOwn(resources,def.input)?x.stock:e.stock;const buffer=Object.hasOwn(resources,def.output);const efficiency=1+(x.tech.includes('organization')?.1:0)+(x.tech.includes('logistics')?.05:0)+(p.kind==='utility'&&x.tech.includes('electrical')?.15:0)+(p.kind==='food'&&x.tech.includes('storage')?.1:0)+(p.kind==='utility'?x.infrastructure.grid*.02:0);const quantity=floor(Math.min(base*p.level*efficiency,def.input?store[def.input]:Infinity,buffer?Math.max(0,limit-x.stock[def.output]):Infinity,Math.max(0,cash)/.04));const expense=round(quantity*.04);if(quantity<=0||expense>cash){p.status='waiting';continue}if(def.input)store[def.input]=round(Math.max(0,store[def.input]-quantity));if(buffer)x.stock[def.output]=round(x.stock[def.output]+quantity);else extra[def.output]=round(extra[def.output]+quantity);produced[def.output]=round(produced[def.output]+quantity);cash=round(cash-expense);cost=round(cost+expense);p.lastOutput=quantity;p.status='running'}
x.production=produced;x.dailyCost=cost;return extra}
export function advanceIndustryProjects(s,controlled=[]){const humans=new Set(controlled);for(const [id,n] of Object.entries(s.nations)){const x=n.industry,e=n.economy;if(x.construction&&s.day>=x.construction.end){const p=x.construction;if(p.type==='factory'){x.plants.push({id:x.nextId++,kind:p.key,level:1,enabled:true,lastOutput:0,status:'idle'});record(s,n,'Открыто предприятие: '+factories[p.key].name)}else if(p.type==='upgrade'){const plant=x.plants.find(v=>v.id===p.id);if(plant)plant.level++;record(s,n,'Модернизация завершена')}else{x.infrastructure[p.key]++;e.capacity.services=round(Math.min(1000*e.scale,e.capacity.services+.25*e.scale));record(s,n,'Инфраструктура завершена: '+infrastructure[p.key].name)}x.construction=null}if(x.research&&s.day>=x.research.end){x.tech.push(x.research.key);record(s,n,'Открыта технология: '+technologies[x.research.key].name);x.research=null}if(s.day%30===0){x.reports.push({day:s.day,plants:x.plants.length,production:round(x.production.consumer+x.production.materials),cost:x.dailyCost});x.reports=x.reports.slice(-24)}
if(humans.has(id)||s.living?.aiEnabled===false||s.day<60||s.day%60!==hash(id)%60)continue;const reserve=Math.max(25,20*e.scale);if(!x.construction&&x.plants.length<3){const key=['utility','textile','clothing'].find(k=>!x.plants.some(p=>p.kind===k));if(key&&n.budget>=reserve+industryCost(n,factories[key]))industryAction(s,id,{type:'factoryBuild',key})}if(!x.research){const key=Object.keys(technologies).find(k=>canResearch(n,k));if(key&&n.budget>=reserve+industryCost(n,technologies[key]))industryAction(s,id,{type:'technologyStart',key})}}return s}
export function validateIndustry(n){const x=n.industry,finite=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b,integer=(v,a,b)=>Number.isInteger(v)&&finite(v,a,b);return !!x&&Number.isSafeInteger(x.nextId)&&x.nextId>=1&&Array.isArray(x.plants)&&x.plants.length<=12&&new Set(x.plants.map(p=>p.id)).size===x.plants.length&&x.plants.every(p=>Number.isSafeInteger(p.id)&&p.id>0&&p.id<x.nextId&&Object.hasOwn(factories,p.kind)&&integer(p.level,1,3)&&typeof p.enabled==='boolean'&&finite(p.lastOutput,0,1000))&&Object.keys(resources).every(k=>finite(x.stock?.[k],0,100*n.economy.scale+.0001))&&Object.keys(infrastructure).every(k=>integer(x.infrastructure?.[k],0,5))&&Array.isArray(x.tech)&&new Set(x.tech).size===x.tech.length&&x.tech.every(k=>Object.hasOwn(technologies,k)&&technologies[k].requires.every(q=>x.tech.includes(q)))&&finite(x.dailyCost,0,10000)&&Array.isArray(x.history)&&x.history.length<=20&&Array.isArray(x.reports)&&x.reports.length<=24&&(!x.research||Object.hasOwn(technologies,x.research.key)&&!x.tech.includes(x.research.key)&&technologies[x.research.key].requires.every(k=>x.tech.includes(k))&&Number.isSafeInteger(x.research.end))&&(!x.construction||Number.isSafeInteger(x.construction.end)&&((x.construction.type==='factory'&&Object.hasOwn(factories,x.construction.key)&&x.plants.length<12)||(x.construction.type==='infrastructure'&&Object.hasOwn(infrastructure,x.construction.key)&&x.infrastructure[x.construction.key]<5)||(x.construction.type==='upgrade'&&x.plants.some(p=>p.id===x.construction.id&&p.level<3))))}
