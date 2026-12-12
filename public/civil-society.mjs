// RC6.5: fictional civilian service associations and public information procedures.
// No real opinion surveys, organization membership data, electoral targeting or influence on party support.
const round=v=>Math.round(v*10000)/10000||0,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const civilAssociations=Object.freeze({libraries:{name:'Объединение читателей и библиотек',topic:'education'},care:{name:'Общество взаимопомощи',topic:'health'},neighborhood:{name:'Объединение жителей',topic:'infrastructure'},consumers:{name:'Общество потребителей',topic:'consumer'}});
export const civilTopics=Object.freeze({education:'Доступность образования',health:'Общественные услуги',infrastructure:'Гражданская инфраструктура',consumer:'Обеспечение товарами',finance:'Бюджетная отчётность'});
const keys=Object.keys(civilAssociations),topics=Object.keys(civilTopics),ready=(v,day,d)=>v===null||day-v>=d;
export function createCivilSociety(){return {groups:Object.fromEntries(keys.map(k=>[k,{activity:40,projects:0,last:null}])),experience:Object.fromEntries(topics.map(k=>[k,50])),trust:50,transparency:0,hearing:null,initiative:null,lastHearing:null,lastInitiative:null,lastPublication:null,lastDay:null,documents:[],history:[]}}
export function migrateCivilSociety(s){for(const n of Object.values(s.nations)){if(n.politics)n.civilSociety??=createCivilSociety();else n.civilSociety=null}return s}
export function publicAccess(n){const a=n.politics?.amendments??[];return {budget:n.laws.includes('transparency')||a.includes('audit'),sessions:a.includes('sessions'),petitions:a.includes('petition')}}
export function civilObservation(n,k){const e=n.economy;switch(k){case 'education':return clamp(n.content?.education??40,0,100);case 'health':return clamp(e.welfare,0,100);case 'infrastructure':return clamp((n.logistics?.regionalIndex??50)*.5+e.allocations.infrastructure*.5,0,100);case 'consumer':return clamp(100-e.shortage,0,100);case 'finance':return clamp(100-e.debt/Math.max(.01,e.scale),0,100);default:throw Error('Неизвестный показатель')}}
function publish(x,day,kind,topic,source,value){x.documents.unshift({day,kind,topic,source,value:round(value)});x.documents=x.documents.slice(0,48)}
export function civilSocietyAction(s,c,a,p,note=()=>{}){const n=s.nations[c.id],x=n.civilSociety,day=s.day;if(!x||!p.lower||p.mode==='restricted')throw Error('Общественная процедура недоступна');const access=publicAccess(n);
if(a.type==='civilHearing'){if(!access.sessions||x.hearing||!Object.hasOwn(civilTopics,a.topic)||!ready(x.lastHearing,day,30))throw Error('Открытое слушание недоступно');x.hearing={topic:a.topic,opened:day,due:day+7};x.lastHearing=day}
else if(a.type==='civilInitiative'){if(!access.petitions||x.initiative||!Object.hasOwn(civilAssociations,a.group)||!ready(x.lastInitiative,day,30))throw Error('Общественная инициатива недоступна');x.initiative={group:a.group,opened:day,due:day+14};x.lastInitiative=day}
else if(a.type==='civilPublication'){if(!access.budget||!ready(x.lastPublication,day,30))throw Error('Публичный бюджетный отчёт недоступен');const total=Object.values(n.finance?.expenses??{}).reduce((a,b)=>a+b,0);publish(x,day,'budget','finance','institution',total);x.lastPublication=day}
else throw Error('Неизвестная общественная процедура');
s.politicalRevision++;note('зарегистрирована гражданская общественная процедура');return s}
export function civilSocietyDay(s,n,day){const x=n.civilSociety;if(!x||x.lastDay===day)return;const access=publicAccess(n);
for(const k of topics)x.experience[k]=round(clamp(x.experience[k]+(civilObservation(n,k)-x.experience[k])*.02,0,100));
for(const [k,g] of Object.entries(x.groups)){const target=clamp(35+(n.content?.education??40)*.25+(100-x.experience[civilAssociations[k].topic])*.2,0,100);g.activity=round(clamp(g.activity+(target-g.activity)*.01,0,100))}
if(x.hearing&&day>=x.hearing.due){publish(x,day,'hearing',x.hearing.topic,'institution',civilObservation(n,x.hearing.topic));x.hearing=null;s.politicalRevision++}
if(x.initiative&&day>=x.initiative.due){const k=x.initiative.group;publish(x,day,'response',civilAssociations[k].topic,k,civilObservation(n,civilAssociations[k].topic));x.initiative=null;s.politicalRevision++}
if(day%30===0){const k=keys[(Math.floor(day/30)-1)%keys.length],g=x.groups[k];g.projects++;g.last=day;publish(x,day,'association',civilAssociations[k].topic,k,civilObservation(n,civilAssociations[k].topic));s.politicalRevision++}
const publicDocs=x.documents.filter(r=>r.day>day-90&&['budget','hearing','response'].includes(r.kind)).length;
const targetTransparency=clamp((Number(access.budget)+Number(access.sessions)+Number(access.petitions))*25+Math.min(25,publicDocs*5),0,100);
x.transparency=round(clamp(x.transparency+(targetTransparency-x.transparency)*.015,0,100));
const targetTrust=clamp((n.civic?.confidence??50)*.7+Object.values(x.experience).reduce((a,b)=>a+b,0)/topics.length*.3,0,100);
x.trust=round(clamp(x.trust+(targetTrust-x.trust)*.02,0,100));x.lastDay=day;
if(day%30===0){x.history.push({day,trust:x.trust,transparency:x.transparency,activity:round(keys.reduce((a,k)=>a+x.groups[k].activity,0)/keys.length),projects:keys.reduce((a,k)=>a+x.groups[k].projects,0),...x.experience});x.history=x.history.slice(-36)}
}
export function validCivilSociety(n,day){const x=n.civilSociety;if(!n.politics)return x===null;const num=(v,a=0,b=100)=>Number.isFinite(v)&&v>=a&&v<=b,int=v=>Number.isSafeInteger(v)&&v>=0,date=v=>int(v)&&v<=day,opt=v=>v===null||date(v),map=(m,ks,fn)=>m&&typeof m==='object'&&!Array.isArray(m)&&Object.keys(m).length===ks.length&&ks.every(k=>Object.hasOwn(m,k)&&fn(m[k])),task=(r,k,allowed,days)=>r===null||r&&Object.hasOwn(allowed,r[k])&&date(r.opened)&&r.due===r.opened+days&&r.due>day;
if(!x||!map(x.groups,keys,g=>g&&num(g.activity)&&int(g.projects)&&opt(g.last))||!map(x.experience,topics,v=>num(v))||!num(x.trust)||!num(x.transparency)||!['lastHearing','lastInitiative','lastPublication','lastDay'].every(k=>opt(x[k]))||!task(x.hearing,'topic',civilTopics,7)||!task(x.initiative,'group',civilAssociations,14))return false;
if(!Array.isArray(x.documents)||x.documents.length>48||!x.documents.every(r=>r&&date(r.day)&&Object.hasOwn(civilTopics,r.topic)&&['budget','hearing','response','association'].includes(r.kind)&&num(r.value,0,r.kind==='budget'?1e9:100)&&(r.kind==='budget'?r.source==='institution'&&r.topic==='finance':r.kind==='hearing'?r.source==='institution':Object.hasOwn(civilAssociations,r.source)&&civilAssociations[r.source].topic===r.topic)))return false;
return Array.isArray(x.history)&&x.history.length<=36&&x.history.every((r,i)=>r&&date(r.day)&&r.day>0&&r.day%30===0&&(!i||r.day>x.history[i-1].day)&&['trust','transparency','activity',...topics].every(k=>num(r[k]))&&int(r.projects))}
