// RC6.8: civilian institution development. All capacity and access values are scenario indices.
const round=v=>Math.round(v*10000)/10000||0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const institutions=Object.freeze({
schools:{name:'Общеобразовательные школы',days:45,cost:8},
vocational:{name:'Профессиональные училища',days:60,cost:9},
universities:{name:'Университеты и академии',days:75,cost:12},
research:{name:'Гражданские научные институты',days:75,cost:12},
libraries:{name:'Библиотеки',days:30,cost:5},
museums:{name:'Музеи',days:45,cost:7},
theaters:{name:'Театры и культурные учреждения',days:45,cost:7}
});
export const culturalPrograms=Object.freeze({
literacy:{name:'Программа грамотности',days:30,cost:4,requires:'schools'},
vocational:{name:'Подготовка гражданских специалистов',days:45,cost:6,requires:'vocational'},
catalog:{name:'Каталогизация библиотечных фондов',days:30,cost:4,requires:'libraries'},
preservation:{name:'Сохранение музейных коллекций',days:45,cost:6,requires:'museums'},
arts:{name:'Доступность культурных мероприятий',days:30,cost:5,requires:'theaters'}
});
const keys=Object.keys(institutions),programKeys=Object.keys(culturalPrograms),ready=(v,day,d)=>v===null||day-v>=d;
export function createEducationCulture(){return {levels:Object.fromEntries(keys.map(k=>[k,1])),educationAccess:40,researchCapacity:25,cultureAccess:30,project:null,lastProgram:null,lastDay:null,completed:Object.fromEntries(programKeys.map(k=>[k,0])),reports:[],history:[]}}
export function migrateEducationCulture(s){for(const n of Object.values(s.nations))n.educationCulture??=createEducationCulture();return s}
export function educationProjectCost(n,kind,key){const def=(kind==='institution'?institutions:culturalPrograms)[key];if(!def)throw Error('Неизвестный проект');return Math.max(3,Math.round(def.cost*Math.sqrt(n.economy.scale)))}
export function educationLiteracyBonus(n){const l=n.educationCulture?.levels;if(!l)return 0;return (l.schools-1)*.025+(l.libraries-1)*.015}
export function educationSkillBonus(n){const l=n.educationCulture?.levels;return l?(l.vocational-1)*2+(l.universities-1)*.75:0}
export function civilianResearchDays(n,days){const l=n.educationCulture?.levels;if(!l)return days;return Math.ceil(days*(1-Math.min(.25,((l.universities-1)+(l.research-1))*.025)))}
export function educationAction(s,id,a,note=()=>{}){const n=s.nations[id],x=n.educationCulture,kind=a.type==='institutionDevelop'?'institution':a.type==='cultureProgram'?'program':null,defs=kind==='institution'?institutions:culturalPrograms;
if(!kind||!Object.hasOwn(defs,a.key)||!x||x.project)throw Error('Проект недоступен');
if(kind==='institution'&&x.levels[a.key]>=5||kind==='program'&&(x.levels[defs[a.key].requires]<2||!ready(x.lastProgram,s.day,30)))throw Error('Требования проекта не выполнены');
const cost=educationProjectCost(n,kind,a.key);if(n.budget<cost)throw Error('Недостаточно средств');n.budget=round(n.budget-cost);x.project={kind,key:a.key,opened:s.day,due:s.day+defs[a.key].days,cost};if(kind==='program')x.lastProgram=s.day;s.content.revision++;note('начат гражданский проект: '+defs[a.key].name);return s}
export function cooperationSummary(s,id){const n=s.nations[id],groups=s.diplomacy?.international?.groups??[];return {exchanges:Object.keys(n.content?.exchanges??{}).length,active:groups.filter(g=>g.status==='active'&&g.members.includes(id)&&['education','statistics'].includes(g.kind)).length,completed:n.international?.completed??0}}
function complete(s,n){const x=n.educationCulture,r=x.project,l=x.levels;if(r.kind==='institution')l[r.key]++;else{const c=n.content,e=n.economy;x.completed[r.key]++;switch(r.key){case 'literacy':n.finance.literacy=round(clamp(n.finance.literacy+1,0,100));break;case 'vocational':c.education=round(clamp(c.education+1,0,100));break;case 'catalog':c.science=round(clamp(c.science+.75,0,100));break;case 'preservation':case 'arts':e.welfare=round(clamp(e.welfare+.5,0,100));break}}x.reports.unshift({...r,closed:s.day});x.reports=x.reports.slice(0,30);x.project=null;s.content.revision++}
export function educationDay(s,id,n){const x=n.educationCulture;if(!x||x.lastDay===s.day)return;if(x.project&&s.day>=x.project.due)complete(s,n);const l=x.levels,c=n.content;
const targets={educationAccess:clamp(c.education+(l.schools-1)*6+(l.vocational-1)*3+(l.universities-1)*2,0,100),researchCapacity:clamp(c.science+(l.universities-1)*5+(l.research-1)*7,0,100),cultureAccess:clamp(30+(l.libraries-1)*6+(l.museums-1)*5+(l.theaters-1)*5+(n.media?.access??30)*.15-4.5,0,100)};
for(const k of Object.keys(targets))x[k]=round(clamp(x[k]+(targets[k]-x[k])*.02,0,100));x.lastDay=s.day;
if(s.day>0&&s.day%30===0){const bonus=(l.schools-1)*.035+(l.vocational-1)*.025+(l.universities-1)*.02;c.education=round(clamp(c.education+bonus,0,100));c.science=round(clamp(c.science+(l.research-1)*.04+(l.universities-1)*.025,0,100));const co=cooperationSummary(s,id);x.history.push({day:s.day,educationAccess:x.educationAccess,researchCapacity:x.researchCapacity,cultureAccess:x.cultureAccess,literacy:n.finance.literacy,skill:n.labor?.skill??45,exchanges:co.exchanges,cooperation:co.active,projects:Object.values(x.completed).reduce((a,b)=>a+b,0)});x.history=x.history.slice(-36);s.content.revision++}}
export function educationAI(s,id){const n=s.nations[id],x=n.educationCulture;if(!x||x.project||s.day<60)return;const reserve=Math.max(25,30*n.economy.scale),order=['schools','vocational','universities','research','libraries','museums','theaters'];const key=order.find(k=>x.levels[k]===Math.min(...Object.values(x.levels))&&x.levels[k]<5);if(key&&n.budget>=reserve+educationProjectCost(n,'institution',key))educationAction(s,id,{type:'institutionDevelop',key})}
export function validEducationCulture(n,day){const x=n.educationCulture,num=(v,a=0,b=100)=>Number.isFinite(v)&&v>=a&&v<=b,int=v=>Number.isSafeInteger(v)&&v>=0,date=v=>int(v)&&v<=day,opt=v=>v===null||date(v),map=(m,ks,fn)=>m&&typeof m==='object'&&!Array.isArray(m)&&Object.keys(m).length===ks.length&&ks.every(k=>Object.hasOwn(m,k)&&fn(m[k]));
const row=r=>{if(!r||!['institution','program'].includes(r.kind))return false;const defs=r.kind==='institution'?institutions:culturalPrograms;return Object.hasOwn(defs,r.key)&&date(r.opened)&&r.due===r.opened+defs[r.key].days&&int(r.cost)&&r.cost>=3};
if(!x||!map(x.levels,keys,v=>Number.isInteger(v)&&num(v,1,5))||!map(x.completed,programKeys,int)||!['educationAccess','researchCapacity','cultureAccess'].every(k=>num(x[k]))||!opt(x.lastProgram)||!opt(x.lastDay)||!(x.project===null||row(x.project)&&x.project.due>day))return false;
return Array.isArray(x.reports)&&x.reports.length<=30&&x.reports.every((r,i)=>row(r)&&date(r.closed)&&r.closed>=r.due&&(!i||r.closed<=x.reports[i-1].closed))&&Array.isArray(x.history)&&x.history.length<=36&&x.history.every((r,i)=>r&&date(r.day)&&r.day>0&&r.day%30===0&&(!i||r.day>x.history[i-1].day)&&['educationAccess','researchCapacity','cultureAccess','literacy','skill'].every(k=>num(r[k]))&&['exchanges','cooperation','projects'].every(k=>int(r[k])))}
