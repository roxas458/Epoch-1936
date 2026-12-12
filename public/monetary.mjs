// RC5.2: model exchange rates, monetary stocks and external settlement.
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const round=v=>Math.round(v*1000000)/1000000||0;
export const fxSource='https://apps.bea.gov/scb/issues/1936/scb-1936-march.pdf#page=35';
// January 1936 monthly quotations, USD per quoted unit (not January 1 spot).
export const historicalFX=Object.freeze({ARG:.331,BEL:.169,BRA:.084,CAN:.999,CHL:.051,GBR:4.96,FRA:.066,DEU:.404,IND:.375,ITA:.083,JPN:.290,NLD:.682,ESP:.137,SWE:.256,URY:.799});
export const regimes=Object.freeze({floating:'Плавающий курс',managed:'Управляемый курс',gold:'Золотой паритет (модель)'});
export function createMonetary(n,id){const scale=n.economy.scale;return {regime:['FRA','NLD','CHE'].includes(id)?'gold':id==='USA'?'managed':'floating',parity:100,index:100,reserves:round(scale*100),gold:round(scale*50),notes:round(scale*30),lastPolicy:null,lastIssue:null,history:[]}}
export function migrateMonetary(s){for(const [id,n] of Object.entries(s.nations))n.monetary??=createMonetary(n,id);return s}
export function moneySupply(n){return round(n.monetary.notes+n.macro.deposits)}
export function monetaryBase(n){return round(n.monetary.notes+n.macro.bankReserves)}
export function usdQuote(n,id){const ref=id==='USA'?1:historicalFX[id];return Number.isFinite(ref)?round(id==='USA'?1:ref*n.monetary.index/100):null}
export function crossQuote(s,from,to){if(!Object.hasOwn(s.nations,from)||!Object.hasOwn(s.nations,to))return null;if(from===to)return 1;const a=usdQuote(s.nations[from],from),b=usdQuote(s.nations[to],to);return a&&b?a/b:null}
export function monetaryPressure(n){const m=n.monetary;return m?clamp((m.notes/(n.economy.scale*30)-1)*.00008,-.00015,.0005):0}
export function settlement(n,net){const m=n.monetary;if(!m)return;m.reserves=round(clamp(m.reserves+net,0,n.economy.scale*1000))}
export function monetaryDay(n,id,day,anchor){const m=n.monetary,e=n.economy;if(!m)return;const target=clamp(100*anchor/e.prices*(1+(n.finance.creditRate-5)*.02)*(1+clamp(m.reserves/(e.scale*100)-1,-1,2)*.08)/(1+Math.max(0,m.notes/(e.scale*30)-1)*.12),10,1000);
if(id==='USA'){m.index=100}else if(m.regime==='floating'){m.index=round(clamp(m.index+(target-m.index)*.025,10,1000))}else{const desired=m.parity;const gap=desired-target;const cost=Math.abs(gap)*e.scale*.001;const available=m.reserves+(m.regime==='gold'?m.gold:0);if(cost<=available){if(gap>0){const paid=Math.min(cost,m.reserves);m.reserves=round(m.reserves-paid);if(m.regime==='gold')m.gold=round(Math.max(0,m.gold-(cost-paid)))}m.index=round(clamp(m.index+(desired-m.index)*.2,10,1000))}else m.index=round(clamp(m.index+(target-m.index)*.025,10,1000))}
if(day%30===0){m.history.push({day,index:m.index,reserves:m.reserves,gold:m.gold,money:moneySupply(n),base:monetaryBase(n)});m.history=m.history.slice(-36)}}
export function monetaryAction(s,id,a,note=()=>{}){const n=s.nations[id],m=n.monetary,day=s.day,scale=n.economy.scale;
if(a.type==='moneyPolicy'){if(m.lastIssue!==null&&day-m.lastIssue<30||![-10,10].includes(a.percent))throw Error('Эмиссия: ±10%, раз в 30 дней');const next=round(m.notes*(1+a.percent/100));if(next<scale*3||next>scale*300)throw Error('Предел денежной массы');m.notes=next;m.lastIssue=day;note('изменена модельная денежная база');return s}
if(id==='USA'||m.lastPolicy!==null&&day-m.lastPolicy<30)throw Error('Валютная политика недоступна; пересмотр через 30 дней');
if(a.type==='currencyRegime'){if(!Object.hasOwn(regimes,a.regime)||a.regime===m.regime)throw Error('Недопустимый валютный режим');m.regime=a.regime;m.parity=m.index}
else if(a.type==='currencyParity'){if(m.regime==='floating'||![-10,10].includes(a.percent))throw Error('Паритет: ±10% при фиксируемом курсе');const next=round(m.parity*(1+a.percent/100));if(next<10||next>1000)throw Error('Предел паритета');m.parity=next}
else throw Error('Неизвестная валютная политика');m.lastPolicy=day;note('изменена валютная политика');return s}
export function monetaryAI(s,id){const n=s.nations[id],m=n.monetary;if(!m||id==='USA'||m.regime==='floating'||m.lastPolicy!==null&&s.day-m.lastPolicy<30)return;if(m.reserves<n.economy.scale*5&&(m.regime!=='gold'||m.gold<n.economy.scale*5))monetaryAction(s,id,{type:'currencyRegime',regime:'floating'})}
export function validMonetary(m,day){const bounded=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b;const date=v=>v===null||Number.isSafeInteger(v)&&v>=0&&v<=day;return !!m&&Object.hasOwn(regimes,m.regime)&&bounded(m.parity,10,1000)&&bounded(m.index,10,1000)&&['reserves','gold','notes'].every(k=>bounded(m[k],0,1e8))&&m.notes>0&&date(m.lastPolicy)&&date(m.lastIssue)&&Array.isArray(m.history)&&m.history.length<=36&&m.history.every((r,i)=>Number.isSafeInteger(r.day)&&r.day>0&&r.day<=day&&r.day%30===0&&(!i||r.day>m.history[i-1].day)&&bounded(r.index,10,1000)&&['reserves','gold','money','base'].every(k=>bounded(r[k],0,1e9)))}
