// RC6. Civilian fictional institutions; not historical polling, party platforms, or campaign advice.
const round=v=>Math.round(v*10000)/10000||0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const civicTopics=Object.freeze({finance:'Исполнение бюджета',education:'Образование',health:'Здравоохранение',infrastructure:'Гражданская инфраструктура'});
export const crisisLabels=Object.freeze({normal:'Обычная работа',tension:'Институциональное напряжение',caretaker:'Временный кабинет'});
const topics=Object.keys(civicTopics),ready=(v,day,interval=30)=>v===null||day-v>=interval;
export function createCivic(){return {confidence:50,accountability:50,pressure:0,crisis:'normal',campaign:null,calendarHistory:[],inquiry:null,petition:null,lastInquiry:null,lastPetition:null,reports:[],history:[]}}
export function migrateCivic(s){for(const n of Object.values(s.nations)){if(n.politics){n.civic??=createCivic();if(n.civic.campaign&&n.civic.campaign.election!==n.politics.next)n.civic.campaign=null}else n.civic=null}return s}
function report(x,day,kind,topic,detail){x.reports.unshift({day,kind,topic,detail});x.reports=x.reports.slice(0,30)}
export function civicSeats(p,g){const groups=p.lower?.groups??[],coalition=g.coalition??[],total=groups.reduce((a,b)=>a+b,0),government=groups.reduce((a,v,i)=>a+(coalition.includes(i)?v:0),0);return {total,government,opposition:total-government,majority:Math.floor(total/2)+1}}
export function civicIssue(n,key){const e=n.economy;switch(key){case 'finance':return round(clamp(e.debt/Math.max(.01,e.scale),0,100));case 'education':return round(n.content?.education??40);case 'health':return round(e.welfare);case 'infrastructure':return round(e.allocations.infrastructure);default:throw Error('Неизвестный показатель')}}
export function civicAction(s,c,a,p,g,note=()=>{}){const n=s.nations[c.id],x=n.civic;if(!x||!n.politics||!p.lower||p.mode==='restricted')throw Error('Гражданская парламентская процедура недоступна');if(!Object.hasOwn(civicTopics,a.topic))throw Error('Неизвестная тема');
if(a.type==='civicInquiry'){if(civicSeats(p,g).opposition<=0||x.inquiry||!ready(x.lastInquiry,s.day))throw Error('Парламентский запрос недоступен');x.inquiry={topic:a.topic,opened:s.day,due:s.day+7};x.lastInquiry=s.day;report(x,s.day,'inquiry',a.topic,'Открыт парламентский запрос')}
else if(a.type==='civicPetition'){if(!n.politics.amendments.includes('petition')||x.petition||!ready(x.lastPetition,s.day))throw Error('Петиция недоступна');x.petition={topic:a.topic,opened:s.day,due:s.day+14};x.lastPetition=s.day;report(x,s.day,'petition',a.topic,'Петиция зарегистрирована')}
else throw Error('Неизвестная процедура');
s.politicalRevision++;note('зарегистрирована гражданская процедура: '+civicTopics[a.topic]);return s}
export function civicDay(s,c,n,p,g,day){const x=n.civic,e=n.politics;if(!x||!e||!p.lower)return;const stats=civicSeats(p,g),amend=e.amendments??[],economic=n.economy;
if(x.campaign&&x.campaign.election!==e.next){const old=x.campaign;x.calendarHistory.push({opened:old.opened,election:old.election,closed:day,status:e.last?.day===day?'completed':'rescheduled'});x.calendarHistory=x.calendarHistory.slice(-12);x.campaign=null}
if(!x.campaign&&e.next-day<=60&&e.next>day)x.campaign={opened:day,election:e.next,phase:'registration'};
if(x.campaign){const remaining=x.campaign.election-day;x.campaign.phase=remaining<=7?'final':remaining<=30?'discussion':'registration'}
for(const [field,kind] of [['inquiry','inquiry'],['petition','petition']]){const task=x[field];if(task&&day>=task.due){report(x,day,kind,task.topic,'Опубликован модельный показатель: '+civicIssue(n,task.topic));x[field]=null}}
const targetAccount=clamp(50+(amend.includes('audit')?12:0)+(amend.includes('sessions')?10:0)+(amend.includes('petition')?8:0),0,100);
x.accountability=round(clamp(x.accountability+(targetAccount-x.accountability)*.01,0,100));
const targetConfidence=clamp(economic.welfare*.45+n.stability*.35+(100-economic.unemployment)*.2-economic.shortage*.18+(x.accountability-50)*.1,0,100);
x.confidence=round(clamp(x.confidence+(targetConfidence-x.confidence)*.02,0,100));
const targetPressure=clamp((100-x.confidence)*.55+(p.mode==='parliamentary'&&stats.government<stats.majority?25:0)+(g.caretaker?25:0),0,100);
x.pressure=round(clamp(x.pressure+(targetPressure-x.pressure)*.03,0,100));const crisis=g.caretaker?'caretaker':x.pressure>=55?'tension':'normal';
if(x.crisis!==crisis){x.crisis=crisis;report(x,day,'crisis',null,crisisLabels[crisis]);s.politicalRevision++}
if(day%30===0){x.history.push({day,confidence:x.confidence,accountability:x.accountability,pressure:x.pressure,government:stats.government,opposition:stats.opposition,crisis:x.crisis});x.history=x.history.slice(-36)}
}
// Only simulated parliamentary procedure; no party support manipulation or real-world electoral optimization.
export function civicAI(s,c,n,p,g,deepAction,note){if(!n.civic||p.mode!=='parliamentary'||!p.lower||!g.caretaker)return false;const x=n.parliament,d=x?.draft;
if(d){if(s.day>=d.ready&&s.day<d.expires&&d.election===n.lastElection&&d.agenda==='balanced'&&d.parties.reduce((a,i)=>a+(p.lower.groups[i]??0),0)>=civicSeats(p,g).majority){deepAction(s,c,{type:'coalitionRatify'},note);return true}return false}
const groups=p.lower.groups,parties=[...g.coalition].filter(i=>groups[i]>0),needed=civicSeats(p,g).majority;let count=parties.reduce((a,i)=>a+groups[i],0);
for(const i of groups.map((v,i)=>i)){if(count>=needed)break;if(groups[i]>0&&!parties.includes(i)){parties.push(i);count+=groups[i]}}
if(count>=needed&&parties.length){deepAction(s,c,{type:'coalitionDraft',parties,agenda:'balanced'},note);return true}return false}
export function validCivic(n,day){const x=n.civic;if(!n.politics)return x===null;const num=(v,a=0,b=100)=>Number.isFinite(v)&&v>=a&&v<=b,date=v=>Number.isSafeInteger(v)&&v>=0&&v<=day,opt=v=>v===null||date(v),topic=v=>Object.hasOwn(civicTopics,v),task=(v,len)=>v===null||v&&topic(v.topic)&&date(v.opened)&&v.due===v.opened+len&&v.due>day;
if(!x||!['confidence','accountability','pressure'].every(k=>num(x[k]))||!Object.hasOwn(crisisLabels,x.crisis)||!opt(x.lastInquiry)||!opt(x.lastPetition)||!task(x.inquiry,7)||!task(x.petition,14))return false;
if(x.campaign!==null&&(!x.campaign||!date(x.campaign.opened)||x.campaign.election!==n.politics.next||!['registration','discussion','final'].includes(x.campaign.phase)))return false;
return Array.isArray(x.calendarHistory)&&x.calendarHistory.length<=12&&x.calendarHistory.every(r=>r&&date(r.opened)&&date(r.closed)&&r.closed>=r.opened&&Number.isSafeInteger(r.election)&&r.election>r.opened&&['completed','rescheduled'].includes(r.status))&&Array.isArray(x.reports)&&x.reports.length<=30&&x.reports.every(r=>r&&date(r.day)&&['inquiry','petition','crisis'].includes(r.kind)&&(r.kind==='crisis'?r.topic===null:topic(r.topic))&&typeof r.detail==='string'&&r.detail.length<=200)&&Array.isArray(x.history)&&x.history.length<=36&&x.history.every((r,i)=>r&&date(r.day)&&r.day>0&&r.day%30===0&&(!i||r.day>x.history[i-1].day)&&['confidence','accountability','pressure'].every(k=>num(r[k]))&&['government','opposition'].every(k=>Number.isSafeInteger(r[k])&&num(r[k],0,2000))&&Object.hasOwn(crisisLabels,r.crisis))}
