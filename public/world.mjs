import {migrateEvents,advanceEvents,eventAction} from './event-chains.mjs';
import {migrateNationalAI,advanceNationalAI,dynamicMilestones} from './national-ai.mjs';import {publish} from './living-world.mjs';
import {migrateIndustry,industryAction,advanceIndustryProjects} from './industry.mjs';
import {municipalAction,advanceMunicipal} from './municipal.mjs';
import {migrateInternational,internationalAction,advanceInternational} from './international.mjs';
import {migrateFinance,financeAction,legacyTax} from './finance.mjs';
import {migrateParliament} from './parliament-model.mjs';import {deepAction,advanceDeepPolitics} from './deep-politics.mjs';
import {migrateNational,advanceNational,nationalAction} from './national.mjs';
import {validateSaveHeader,validateWorld} from './stability.mjs';
import {migrateContent,advanceContent,contentAction} from './content.mjs';
import {migrateScenario,configureScenario,scenarioAction,advanceScenario} from './scenarios.mjs';
import {migrateRegions,advanceRegions,regionalAction} from './regional-model.mjs';
import {migrateLiving,advanceLiving} from './living-world.mjs';
import {migrateDiplomacy,advanceDiplomacy,diplomacyAction} from './diplomacy.mjs';
import {migratePolitics,advancePolitics,politicalAction,effectiveProfile} from './politics.mjs';
import {initialBudget,newEconomy,initMarket,migrateEconomy,advanceEconomy,economicAction} from './economy.mjs';
import {govern,governmentProfile} from './government.mjs';
import {regions} from './regions.mjs';
// Starter registry: dates/statuses require further historical audit. Economic values are game balance, not archival statistics.
const rows=`USA|США|Вашингтон|pres|Франклин Рузвельт
GBR|Великобритания|Лондон|parl|Стэнли Болдуин
FRA|Франция|Париж|parl|Пьер Лаваль
DEU|Нацистская Германия|Берлин|nazi|Адольф Гитлер
SUN|СССР|Москва|auth|Иосиф Сталин
ITA|Италия|Рим|auth|Бенито Муссолини
JPN|Япония|Токио|auth|Окада Кэйсукэ
CHN|Китайская Республика|Нанкин|auth|
POL|Польша|Варшава|auth|
ESP|Испания|Мадрид|parl|
PRT|Португалия|Лиссабон|auth|
AUT|Австрия|Вена|auth|
CZE|Чехословакия|Прага|parl|
HUN|Венгрия|Будапешт|auth|
ROU|Румыния|Бухарест|parl|
BGR|Болгария|София|auth|
YUG|Югославия|Белград|auth|
GRC|Греция|Афины|parl|
TUR|Турция|Анкара|auth|
ALB|Албания|Тирана|auth|
NOR|Норвегия|Осло|parl|
SWE|Швеция|Стокгольм|parl|
FIN|Финляндия|Хельсинки|parl|
DNK|Дания|Копенгаген|parl|
ISL|Исландия|Рейкьявик|parl|
EST|Эстония|Таллин|auth|
LVA|Латвия|Рига|auth|
LTU|Литва|Каунас|auth|
NLD|Нидерланды|Гаага|parl|
BEL|Бельгия|Брюссель|parl|
LUX|Люксембург|Люксембург|parl|
CHE|Швейцария|Берн|parl|
IRL|Ирландское Свободное государство|Дублин|parl|
AND|Андорра|Андорра-ла-Велья|other|
MCO|Монако|Монако|other|
LIE|Лихтенштейн|Вадуц|other|
SMR|Сан-Марино|Сан-Марино|auth|
VAT|Ватикан|Ватикан|other|
CAN|Канада|Оттава|parl|
AUS|Австралия|Канберра|parl|
NZL|Новая Зеландия|Веллингтон|parl|
ZAF|Южно-Африканский Союз|Претория|parl|
MEX|Мексика|Мехико|pres|
GTM|Гватемала|Гватемала|auth|
SLV|Сальвадор|Сан-Сальвадор|auth|
HND|Гондурас|Тегусигальпа|auth|
NIC|Никарагуа|Манагуа|pres|
CRI|Коста-Рика|Сан-Хосе|pres|
PAN|Панама|Панама|pres|
CUB|Куба|Гавана|pres|
HTI|Гаити|Порт-о-Пренс|pres|
DOM|Доминиканская Республика|Санто-Доминго|auth|
COL|Колумбия|Богота|pres|
VEN|Венесуэла|Каракас|auth|
ECU|Эквадор|Кито|auth|
PER|Перу|Лима|auth|
BOL|Боливия|Сукре|pres|
PRY|Парагвай|Асунсьон|pres|
URY|Уругвай|Монтевидео|auth|
ARG|Аргентина|Буэнос-Айрес|pres|
BRA|Бразилия|Рио-де-Жанейро|pres|
CHL|Чили|Сантьяго|pres|
EGY|Египет|Каир|parl|
ETH|Эфиопия|Аддис-Абеба|other|
LBR|Либерия|Монровия|pres|
IRN|Иран|Тегеран|auth|
IRQ|Ирак|Багдад|parl|
SAU|Саудовская Аравия|Эр-Рияд|other|
YEM|Йемен|Сана|other|
OMN|Маскат и Оман|Маскат|other|
AFG|Афганистан|Кабул|other|
NPL|Непал|Катманду|other|
BTN|Бутан|Пунакха|other|
THA|Сиам|Бангкок|auth|
MNG|Монголия|Улан-Батор|auth|
TUV|Тувинская Народная Республика|Кызыл|auth|
TIB|Тибет (де-факто)|Лхаса|other|
MAN|Маньчжоу-го (зависимое государство)|Синьцзин|auth|
PHL|Содружество Филиппин|Манила|pres|
IND|Британская Индия|Нью-Дели|dep|
DAN|Вольный город Данциг|Данциг|auth|
LKA|Цейлон|Коломбо|dep|
HKG|Гонконг|Виктория|dep|
CYP|Кипр|Никосия|dep|
MLT|Мальта|Валлетта|dep|
JAM|Ямайка|Кингстон|dep|
GHA|Золотой Берег|Аккра|dep|
NGA|Нигерия|Лагос|dep|
KEN|Кения|Найроби|dep|
GMB|Гамбия|Батерст|dep|`;
export const countries=Object.fromEntries(rows.split('\n').map(line=>{const [id,name,capital,system,leader]=line.split('|');return [id,{id,name,capital,system,leader}]}));
export const systems={nazi:'Нацистская однопартийная диктатура',pres:'Президентская республика (модель)',parl:'Парламентская система (модель)',auth:'Авторитарная система (модель)',other:'Особая система (не моделируется)',dep:'Зависимая территория'};
export const parties=['Социал-демократы','Либералы','Консерваторы','Прочие'];
export const laws={education:{name:'Расширение образования',cost:18,stability:4,votes:[1,1,0,1]},health:{name:'Доступное здравоохранение',cost:24,stability:5,votes:[1,1,0,0]},infrastructure:{name:'Общественная инфраструктура',cost:20,stability:3,votes:[1,1,1,0]}};
const newNation=id=>({budget:initialBudget(id),economy:newEconomy(id),stability:60,tax:20,seats:[30,26,32,12],laws:[],elections:0,relations:{},lastElection:0,regionalInvestment:{}});
export function migrateWorld(s){for(const id of Object.keys(countries))s.nations[id]??=newNation(id);migrateEconomy(s);migratePolitics(s,countries);migrateDiplomacy(s);migrateLiving(s);migrateRegions(s);migrateScenario(s);migrateContent(s);migrateNational(s);migrateParliament(s);migrateFinance(s);migrateInternational(s);migrateIndustry(s);migrateNationalAI(s);migrateEvents(s);return s}
export function restoreWorld(s){validateSaveHeader(s);const next=migrateWorld(s);return validateWorld(next,countries)}
export const initial=(scenario='classic')=>configureScenario(migrateWorld({day:0,economyVersion:1,market:initMarket(),nations:Object.fromEntries(Object.keys(countries).map(id=>[id,newNation(id)])),log:['1 января 1936 г. — начало сценария.']}),scenario);
export const date=d=>new Date(Date.UTC(1936,0,1+d)).toISOString().slice(0,10);
export function advanceDays(state,days,controlled=[]){if(!Number.isSafeInteger(days)||days<1||days>100)throw Error('Недопустимый период');migrateWorld(state);for(let i=0;i<days;i++){advanceEconomy(state,1);state.day++;advancePolitics(state,countries,state.day);advanceDiplomacy(state,controlled);advanceLiving(state,countries,controlled);advanceRegions(state,controlled);advanceMunicipal(state,controlled);advanceScenario(state,countries,controlled);advanceContent(state,countries,controlled);advanceNational(state,countries);advanceDeepPolitics(state);advanceInternational(state,controlled);advanceIndustryProjects(state,controlled);advanceNationalAI(state,countries,controlled);dynamicMilestones(state,publish);advanceEvents(state,controlled)}return state}
export function apply(state,id,action,controlled=[id]){const n=Object.hasOwn(state.nations,id)?state.nations[id]:null,c=countries[id];if(!n||!Object.hasOwn(countries,id)||!action||typeof action!=='object'||Array.isArray(action))throw Error('Неверное действие'); const note=t=>{state.log.unshift(`${date(state.day)} · ${c.name}: ${t}`);state.log=state.log.slice(0,35)};switch(action.type){case 'eventDecision':eventAction(state,id,action);break;case 'factoryBuild':case 'factoryUpgrade':case 'factoryToggle':case 'infrastructureBuild':case 'technologyStart':industryAction(state,id,action);break;case 'regionTax':case 'municipalProject':municipalAction(state,id,action);break;case 'initiativeCreate':case 'initiativeInvite':case 'initiativeRespond':case 'initiativeStart':case 'initiativeLeave':case 'mediationOffer':case 'mediationRespond':internationalAction(state,id,action);break;case 'taxPolicy':case 'pensionPolicy':case 'creditPolicy':case 'publicOwnership':case 'publicBorrow':financeAction(state,id,action,note);break;case 'coalitionDraft':case 'coalitionWithdraw':case 'coalitionRatify':case 'billDebate':case 'ministerReplace':deepAction(state,c,action,note);break;case 'nationalStart':nationalAction(state,id,action,note);break;case 'researchStart':case 'educationFund':case 'civilExchange':contentAction(state,id,action,note);break;case 'programStart':case 'scenarioDecision':scenarioAction(state,id,c,action);break;case 'regionGrant':case 'regionProject':case 'regionPolicy':regionalAction(state,id,action);break;case 'diplomaticCounter':case 'diplomaticPropose':case 'diplomaticRespond':case 'diplomaticCancel':case 'treatyTerminate':case 'leagueWithdraw':case 'conferencePropose':case 'conferenceVote':diplomacyAction(state,id,action);break;case 'spending':case 'developSector':case 'tradeOrder':case 'repayDebt':economicAction(state,id,action,note);break;case 'coalition':case 'confidence':case 'portfolio':case 'billIntroduce':case 'billVote':case 'billAssent':govern(n,c,action,note,state.day,effectiveProfile(c,n));break;case 'tick':{const days=action.days;if(![1,7,30].includes(days))throw Error('Недопустимый период');advanceDays(state,days,controlled);break;}case 'tax':if(!Number.isInteger(action.value)||action.value<10||action.value>40)throw Error('Налог: 10–40%');legacyTax(n,action.value);note('изменён налог');break;case 'law':{if(['USA','GBR','FRA','ESP','SWE','BEL','NOR','CAN','AUS','NZL','CZE','FIN','NLD','DNK','IRL'].includes(id))throw Error('Используйте многоэтапный законодательный процесс');if(!['parl','pres'].includes(c.system))throw Error('Для этой политической системы парламентская механика пока недоступна');const l=Object.hasOwn(laws,action.key)?laws[action.key]:null;if(!l||n.laws.includes(action.key)||n.budget<l.cost)throw Error('Закон недоступен');const yes=n.seats.reduce((s,v,i)=>s+v*l.votes[i],0);if(yes<=50){note(`закон отклонён (${yes} из 100)`);break;}n.budget-=l.cost;n.stability=Math.min(100,n.stability+l.stability);n.laws.push(action.key);note(`принят закон: ${l.name} (${yes} из 100)`);break;}case 'election':case 'amendmentPropose':case 'amendmentVote':case 'amendmentRatify':politicalAction(state,c,action);break;case 'regionalInvestment':{const r=Object.hasOwn(regions,action.region)?regions[action.region]:null;if(!r||r.country!==id)throw Error('Регион не принадлежит выбранной стране');const levels=n.regionalInvestment??={};const level=levels[r.id]||0;if(level>=5||n.budget<12)throw Error('Недостаточно бюджета или достигнут предел');n.budget-=12;levels[r.id]=level+1;n.stability=Math.min(100,n.stability+1);note('гражданские инвестиции: '+r.name);break;}case 'relations':if(!Object.hasOwn(countries,action.target)||action.target===id||n.budget<5)throw Error('Дипломатическое действие недоступно');n.budget-=5;n.relations[action.target]=Math.min(100,(n.relations[action.target]||0)+10);note(`улучшены отношения с ${countries[action.target].name}`);break;default:throw Error('Неизвестное действие');}return state;}
