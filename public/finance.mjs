import {migrateHealthcare,healthcareAction,healthcareCosts} from './healthcare.mjs';
import {educationLiteracyBonus} from './education-culture.mjs';
import {agricultureCost} from './agriculture.mjs';
import {resourceCost} from './resource-economy.mjs';
import {migrateLabor,laborAction,laborPopulation} from './labor.mjs';
import {migrateCorporations,corporationAction,corporateTax} from './corporations.mjs';
import {migrateBanking,bankingAction,bondPrincipal,bondCoupon} from './banking.mjs';
import {migrateMonetary,monetaryAction} from './monetary.mjs';
import {migrateMacro,reserveAction} from './macro-economy.mjs';
import {additionalCurrencies,historicalCurrencySource} from './historical-economy.mjs';
// Fictional macroeconomic model. Currency labels are historical reference only.
export const taxTypes=Object.freeze({income:'Подоходный налог',business:'Налог на предприятия',consumption:'Налог на потребление'});
export const pensionLevels=Object.freeze({0:'Без дополнительной программы',1:'Базовая поддержка',2:'Расширенная поддержка',3:'Широкая поддержка'});
export const treasuryCurrencies=Object.freeze({"BOL":"Боливиано","BGR":"Болгарский лев","CRI":"Костариканский колон","DOM":"Доллар США (основное средство обращения)","ECU":"Сукре","EGY":"Египетский фунт","EST":"Эстонская крона","GTM":"Кетсаль","HTI":"Гурд","HND":"Лемпира","LVA":"Лат","LTU":"Лит","NIC":"Кордоба","PAN":"Бальбоа","PRY":"Парагвайское песо","IRN":"Иранский риал","PER":"Перуанский соль","PHL":"Филиппинское песо","SLV":"Сальвадорский колон","THA":"Бат (тикаль)","TUR":"Турецкая лира (100 пиастров)","SUN":"Советский рубль и червонец","VEN":"Боливар"});
const currencies={...treasuryCurrencies,...additionalCurrencies,USA:'Доллар США',CAN:'Канадский доллар',GBR:'Фунт стерлингов',FRA:'Французский франк',NLD:'Гульден',CHE:'Швейцарский франк',SWE:'Шведская крона',NOR:'Норвежская крона',DNK:'Датская крона',JPN:'Иена',AUS:'Австралийский фунт',NZL:'Новозеландский фунт',ITA:'Итальянская лира',HKG:'Гонконгский доллар'};
export const currencySource='https://fraser.stlouisfed.org/title/rand-mcnally-bankers-directory-105/first-1936-edition-598424/content/fulltext/rmbd_1936first_01_introductorymaterial';
export function currencyReference(id){return Object.hasOwn(treasuryCurrencies,id)?"https://fraser.stlouisfed.org/files/docs/publications/rmbd/rmbd_1936first_01_introductorymaterial.pdf#page=61":Object.hasOwn(additionalCurrencies,id)?historicalCurrencySource:currencySource}
export function currencyName(id){return Object.hasOwn(currencies,id)?currencies[id]:'Историческая валюта не уточнена'}
const round=x=>Math.round(x*10000)/10000;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const effectiveTax=t=>Math.round(t.income*.5+t.business*.3+t.consumption*.2);
export function createFinance(n){return {taxes:{income:n.tax,business:n.tax,consumption:n.tax},publicShare:20,pension:0,creditRate:5,literacy:45,monthlyInflation:0,lastPrice:n.economy.prices,revenues:{income:0,business:0,consumption:0},expenses:{administration:0,education:0,health:0,infrastructure:0,operations:0,interest:0,pensions:0},history:[],lastOwnership:null,lastBorrow:null,lastRate:null}}
export function migrateFinance(s){for(const n of Object.values(s.nations))n.finance??=createFinance(n);migrateMacro(s);migrateMonetary(s);migrateBanking(s);migrateCorporations(s);migrateLabor(s);migrateHealthcare(s);return s}
export function legacyTax(n,value){n.tax=value;if(n.finance)n.finance.taxes={income:value,business:value,consumption:value}}
export function fiscalBreakdown(n){const e=n.economy,f=n.finance,a=e.allocations,t=f.taxes;const base=e.output*.001,h=healthcareCosts(n);const revenues={income:round(base*.5*t.income),business:round(corporateTax(n)===null?base*.3*t.business:base*.3*t.business*.75+corporateTax(n)),consumption:round(base*.2*t.consumption)};const expenses={administration:round(e.scale*(.2+a.administration*.006)),education:round(a.education*e.scale*.006),health:round(a.health*e.scale*.006+h.insurance),infrastructure:round(a.infrastructure*e.scale*.006),operations:round(e.output*.006+(n.industry?.dailyCost||0)+resourceCost(n)+(n.logistics?.marketCost??0)+agricultureCost(n)),interest:round(Math.max(0,e.debt-bondPrincipal(n))*.0001*f.creditRate/5+round(bondCoupon(n))),pensions:round(h.pension+h.unemployment+h.family)};return {revenues,expenses,revenue:round(Object.values(revenues).reduce((a,b)=>a+b,0)),expense:round(Object.values(expenses).reduce((a,b)=>a+b,0))}}
export function creditAvailable(n){return round(Math.max(0,Math.min(999999-n.budget,n.economy.scale*100-n.economy.debt)))}
export function outputSplit(n){const publicOutput=round(n.economy.output*n.finance.publicShare/100);return {publicOutput,privateOutput:round(n.economy.output-publicOutput)}}
export function societyStats(n){const e=n.economy,f=n.finance;return {...laborPopulation(n),literacy:f.literacy,monthlyInflation:f.monthlyInflation}}
export function economicRanking(s){return Object.entries(s.nations).map(([id,n])=>({id,output:n.economy.output})).sort((a,b)=>b.output-a.output||a.id.localeCompare(b.id))}
export function financeAction(s,id,a,note=()=>{}){const n=s.nations[id],e=n.economy,f=n.finance;switch(a.type){
case 'healthFacility':case 'healthProgram':case 'socialPolicy':return healthcareAction(s,id,a,note);
case 'laborPolicy':case 'unionPolicy':return laborAction(s,id,a,note);
case 'corporationPolicy':case 'corporationTransfer':return corporationAction(s,id,a,note);
case 'bankRegulation':case 'bankRefinance':case 'bondIssue':return bankingAction(s,id,a,note);
case 'currencyRegime':case 'currencyParity':case 'moneyPolicy':return monetaryAction(s,id,a,note);
case 'reservePolicy':return reserveAction(s,id,a,note);
case 'taxPolicy':{const t=a.taxes;if(!t||typeof t!=='object'||Array.isArray(t)||Object.keys(t).length!==3||Object.keys(taxTypes).some(k=>!Object.hasOwn(t,k)||!Number.isInteger(t[k])||t[k]<10||t[k]>40))throw Error('Каждая ставка — целое число от 10 до 40');f.taxes=Object.fromEntries(Object.keys(taxTypes).map(k=>[k,t[k]]));n.tax=effectiveTax(f.taxes);note('изменена структура налогов');break}
case 'pensionPolicy':if(!Number.isInteger(a.level)||a.level<0||a.level>3)throw Error('Неизвестный уровень пенсий');f.pension=a.level;note('изменена гражданская пенсионная программа');break;
case 'creditPolicy':if(![3,5,7].includes(a.rate)||f.lastRate!==null&&s.day-f.lastRate<30)throw Error('Ставка недоступна; пересмотр через 30 дней');f.creditRate=a.rate;f.lastRate=s.day;note('изменена условная ставка обслуживания долга');break;
case 'publicOwnership':{if(![-5,5].includes(a.delta)||f.publicShare+a.delta<0||f.publicShare+a.delta>100||f.lastOwnership!==null&&s.day-f.lastOwnership<30)throw Error('Изменение доли недоступно');const cost=Math.max(2,round(e.scale*3));if(n.budget<cost)throw Error('Недостаточно бюджета');n.budget=round(n.budget-cost);f.publicShare+=a.delta;f.lastOwnership=s.day;note('перераспределены гражданские производственные мощности');break}
case 'publicBorrow':{const amount=a.amount;if(!Number.isSafeInteger(amount)||amount<1||amount>creditAvailable(n)||f.lastBorrow!==null&&s.day-f.lastBorrow<30)throw Error('Заём недоступен или превышает кредитный лимит');n.budget=round(n.budget+amount);e.debt=round(e.debt+amount);f.lastBorrow=s.day;note('привлечён условный государственный заём');break}
default:throw Error('Неизвестное финансовое действие')}return s}
export function updateFinanceDay(n,day){const f=n.finance,e=n.economy;if(day%30!==0)return;f.monthlyInflation=round((e.prices/f.lastPrice-1)*100);f.lastPrice=e.prices;f.literacy=round(clamp(f.literacy+(n.content?.education??40)*.003+educationLiteracyBonus(n),0,100));f.history.push({day,revenue:e.revenue,expenses:e.expenses,net:e.net,debt:e.debt,inflation:f.monthlyInflation,literacy:f.literacy});f.history=f.history.slice(-36)}
