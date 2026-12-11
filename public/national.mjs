// Fictional civilian policy simulation, not historical policy prescriptions.
import {governmentState,governmentProfile} from './government.mjs';
import {effectiveProfile} from './politics.mjs';
import {decisions} from './scenarios.mjs';
import {treatyTypes} from './diplomacy.mjs';
const definitions={
 USA:['Общественная инфраструктура','services',120,12],GBR:['Гражданские торговые услуги','services',100,10],FRA:['Сеть общественных библиотек','education',90,8],CAN:['Региональные общественные услуги','services',100,9],AUS:['Сельскохозяйственные исследования','agriculture',90,8],NZL:['Общественное здравоохранение','health',90,8],FIN:['Сельское образование','education',90,8],NLD:['Гражданское водное хозяйство','services',100,10],IRL:['Сельское развитие','agriculture',90,8],BEL:['Гражданское промышленное развитие','industry',120,12],JPN:['Гражданские учебные учреждения','education',90,8],SWE:['Общественное жильё','health',100,10]
};
const generic=['Общественные услуги','services',90,8];
const round=x=>Math.round(x*10000)/10000;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export function nationalPlan(id,n){const [name,effect,days,base]=Object.hasOwn(definitions,id)?definitions[id]:generic;return {name,effect,days,cost:Math.max(4,Math.round(base*Math.sqrt(n.economy.scale))),individual:Object.hasOwn(definitions,id)}}
export function migrateNational(s){s.national??={revision:0};for(const n of Object.values(s.nations))n.national??={active:null,completed:false,history:[],reports:[]};return s}
function record(s,n,title){n.national.history.unshift({day:s.day,title});n.national.history=n.national.history.slice(0,20);s.national.revision++}
export function nationalAction(s,id,a,note){const n=s.nations[id],x=n.national,p=nationalPlan(id,n);if(a.type!=='nationalStart'||x.active||x.completed||n.budget<p.cost)throw Error('Национальная программа недоступна');n.budget=round(n.budget-p.cost);x.active={start:s.day,end:s.day+p.days};record(s,n,'Начата программа: '+p.name);note('начата национальная программа: '+p.name)}
export function advanceNational(s,countries){for(const [id,n] of Object.entries(s.nations)){const x=n.national,e=n.economy;if(!x||!e)continue;if(x.active&&s.day>=x.active.end){const p=nationalPlan(id,n);if(p.effect==='education')n.content.education=clamp(n.content.education+5,0,100);else if(p.effect==='health')e.welfare=clamp(e.welfare+4,0,100);else e.capacity[p.effect]=round(Math.min(1000*e.scale,e.capacity[p.effect]+2*e.scale));x.active=null;x.completed=true;record(s,n,'Завершена программа: '+p.name)}
 if(s.day%30!==0)continue;const c=countries[id];if(!c)continue;const p=effectiveProfile(c,n),g=governmentState(n,p);if(p.mode==='restricted'||g.caretaker)continue;const reports=[];
 for(const [office,priority] of Object.entries(g.cabinet||{})){if(priority==='continuity')continue;if(office==='finance'&&priority==='review'){const amount=round(Math.min(e.debt,Math.max(0,n.budget-15*e.scale),e.scale));if(amount>0){n.budget=round(n.budget-amount);e.debt=round(e.debt-amount);reports.push('Финансы: погашено '+amount+' долга')}}else if(office==='education'&&priority==='services'){n.content.education=round(clamp(n.content.education+.4,0,100));reports.push('Образование: +0,4 индекса')}else if(office==='health'&&priority==='services'){e.welfare=round(clamp(e.welfare+.3,0,100));reports.push('Здравоохранение: +0,3 благосостояния')}else if(office==='infrastructure'&&priority==='services'){e.capacity.services=round(Math.min(1000*e.scale,e.capacity.services+.1*e.scale));reports.push('Инфраструктура: рост гражданских услуг')}else if(priority==='review')reports.push(office+': обзор завершён (без числового эффекта)');}
 if(reports.length){x.reports.unshift({day:s.day,items:reports});x.reports=x.reports.slice(0,12);s.national.revision++}
}return s}
export function nationalAlerts(s,id){const n=s.nations[id];if(!n)return [];const out=[];const add=(key,title,detail,tab,urgent=false)=>out.push({key,title,detail,tab,urgent});for(const [k,d] of Object.entries(n.scenario?.decisions||{}))if(d.status==='pending')add('decision:'+k,decisions[k]?.name||'Новое решение','Осталось '+Math.max(0,d.expires-s.day)+' дн.','scenarios',true);
 for(const p of s.diplomacy?.proposals||[])if(p.to===id&&p.status==='pending')add('proposal:'+p.id,'Дипломатическое предложение',p.from+' · '+treatyTypes[p.kind],'diplomacy',true);
 for(const g of s.diplomacy?.international?.groups||[])if(g.status==='forming'&&g.invited.includes(id))add('initiative:'+g.id,'Международное приглашение','До окончания переговоров '+Math.max(0,g.deadline-s.day)+' дн.','league',true);for(const m of s.diplomacy?.international?.mediation||[])if(m.status==='pending'&&[m.to,m.mediator].includes(id)&&!m.consents.includes(id))add('mediation:'+m.id,'Запрос гражданского посредничества','Требуется ответ','league',true);if(n.government?.caretaker)add('cabinet','Временное правительство','Требуется парламентское большинство.','politics',true);
 if(n.economy.shortage>=25)add('shortage','Дефицит гражданских товаров',n.economy.shortage.toFixed(1)+'%','trade',true);
 if(n.economy.debt>n.economy.scale*100)add('debt','Бюджетный кризис','Проверьте государственные финансы.','economy',true);
 if(n.politics&&n.politics.next-s.day<=30)add('election','Приближаются выборы','Через '+Math.max(0,n.politics.next-s.day)+' дн.','elections');
 if(n.national?.active)add('plan','Национальная программа','Осталось '+Math.max(0,n.national.active.end-s.day)+' дн.','overview');
 if(!n.national?.active&&!n.national?.completed)add('plan-start','Национальная программа доступна',nationalPlan(id,n).name,'overview');
 return out}
