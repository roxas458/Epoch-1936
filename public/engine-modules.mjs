import {civilSocietyAction} from './civil-society.mjs';
import {mediaAction} from './media-system.mjs';
import {civicAction} from './civic-politics.mjs';
import {migrateEvents,advanceEvents,eventAction} from './event-chains.mjs';
import {migrateWorldIntelligence,advanceWorldIntelligence} from './world-intelligence.mjs';
import {migrateWorldIntelligence,advanceWorldIntelligence} from './world-intelligence.mjs';
import {migrateNationalAI,advanceNationalAI,dynamicMilestones} from './national-ai.mjs';import {publish} from './living-world.mjs';
import {migrateIndustry,industryAction,advanceIndustryProjects} from './industry.mjs';
import {municipalAction,advanceMunicipal} from './municipal.mjs';
import {migrateInternational,internationalAction,advanceInternational} from './international.mjs';
import {migrateFinance,financeAction,legacyTax} from './finance.mjs';
import {migrateParliament} from './parliament-model.mjs';import {deepAction,advanceDeepPolitics} from './deep-politics.mjs';
import {migrateNational,advanceNational,nationalAction} from './national.mjs';
import {migrateContent,advanceContent,contentAction} from './content.mjs';
import {migrateScenario,configureScenario,scenarioAction,advanceScenario} from './scenarios.mjs';
import {migrateRegions,advanceRegions,regionalAction} from './regional-model.mjs';
import {migrateLiving,advanceLiving} from './living-world.mjs';
import {treatyFrameworkAction} from './treaty-framework.mjs';
import {diplomacyInstitutionAction} from './diplomatic-institutions.mjs';
import {migrateDiplomacy,advanceDiplomacy,diplomacyAction} from './diplomacy.mjs';
import {migratePolitics,advancePolitics,politicalAction,effectiveProfile} from './politics.mjs';
import {migrateEconomy,advanceEconomy,economicAction} from './economy.mjs';
import {govern,governmentState} from './government.mjs';
import {regions} from './regions.mjs';
import {laws} from './country-catalog.mjs';
import {createKernel} from './engine-kernel.mjs';
const route=(types,handler)=>Object.fromEntries(types.split(' ').map(type=>[type,handler]));
const direct=fn=>(s,a,{id})=>fn(s,id,a);
const noted=fn=>(s,a,{id,note})=>fn(s,id,a,note);
function legacyLaw(s,action,{id,n,c,note}){if(['USA','GBR','FRA','ESP','SWE','BEL','NOR','CAN','AUS','NZL','CZE','FIN','NLD','DNK','IRL'].includes(id))throw Error('Используйте многоэтапный законодательный процесс');if(!['parl','pres'].includes(c.system))throw Error('Для этой политической системы парламентская механика пока недоступна');const l=Object.hasOwn(laws,action.key)?laws[action.key]:null;if(!l||n.laws.includes(action.key)||n.budget<l.cost)throw Error('Закон недоступен');const yes=n.seats.reduce((s,v,i)=>s+v*l.votes[i],0);if(yes<=50){note(`закон отклонён (${yes} из 100)`);return;}n.budget-=l.cost;n.stability=Math.min(100,n.stability+l.stability);n.laws.push(action.key);note(`принят закон: ${l.name} (${yes} из 100)`);}
function legacyRegion(s,action,{id,n,note}){const r=Object.hasOwn(regions,action.region)?regions[action.region]:null;if(!r||r.country!==id)throw Error('Регион не принадлежит выбранной стране');const levels=n.regionalInvestment??={};const level=levels[r.id]||0;if(level>=5||n.budget<12)throw Error('Недостаточно бюджета или достигнут предел');n.budget-=12;levels[r.id]=level+1;n.stability=Math.min(100,n.stability+1);note('гражданские инвестиции: '+r.name);}
function legacyRelations(s,action,{id,n,countries,note}){if(!Object.hasOwn(countries,action.target)||action.target===id||n.budget<5)throw Error('Дипломатическое действие недоступно');n.budget-=5;n.relations[action.target]=Math.min(100,(n.relations[action.target]||0)+10);note(`улучшены отношения с ${countries[action.target].name}`);}
export function buildEngine(){return createKernel([
{id:'economy',version:2,migrate:s=>migrateEconomy(s),phase:0,tick:s=>advanceEconomy(s,1,true),actions:route('spending developSector tradeOrder repayDebt tradePolicy',noted(economicAction))},
{id:'calendar',version:1,requires:['economy'],phase:1,tick:s=>{s.day++},actions:{tick:(s,a,ctx)=>{if(![1,7,30].includes(a.days))throw Error('Недопустимый период');ctx.advance(s,a.days,ctx.controlled)}}},
{id:'politics',version:4,requires:['economy'],migrate:(s,ctx)=>migratePolitics(s,ctx.countries),phase:2,tick:(s,ctx)=>advancePolitics(s,ctx.countries,s.day),actions:{...route('election amendmentPropose amendmentVote amendmentRatify cabinetResign earlyElection',(s,a,{c})=>politicalAction(s,c,a)),...route('coalition confidence portfolio billIntroduce billVote billAssent billVeto billReviewVote billImplement',(s,a,{n,c,note})=>govern(n,c,a,note,s.day,effectiveProfile(c,n))),...route('civilHearing civilInitiative civilPublication',(s,a,{c,n,note})=>civilSocietyAction(s,c,a,effectiveProfile(c,n),note)),...route('civicInquiry civicPetition',(s,a,{n,c,note})=>{const p=effectiveProfile(c,n);return civicAction(s,c,a,p,governmentState(n,p),note)}),law:legacyLaw}},
{id:'diplomacy',version:3,requires:['economy'],migrate:s=>migrateDiplomacy(s),phase:3,tick:(s,ctx)=>advanceDiplomacy(s,ctx.controlled),actions:{...route('diplomaticCounter diplomaticPropose diplomaticRespond diplomaticCancel treatyTerminate leagueWithdraw conferencePropose conferenceVote',direct(diplomacyAction)),...route('missionOpen missionClose consultationOffer consultationRespond consultationWithdraw leagueReport',direct(diplomacyInstitutionAction)),...route('accordCreate accordDelegate accordRatify accordWithdraw treatyRenewOffer treatyRenewRespond treatyRenewWithdraw',direct(treatyFrameworkAction)),relations:legacyRelations}},
{id:'living',version:2,requires:['politics','diplomacy'],migrate:s=>migrateLiving(s),phase:4,tick:(s,ctx)=>advanceLiving(s,ctx.countries,ctx.controlled,true),actions:route('mediaDevelop',noted(mediaAction))},
{id:'regions',version:1,requires:['economy'],migrate:s=>migrateRegions(s),phase:5,tick:(s,ctx)=>advanceRegions(s,ctx.controlled),actions:{...route('regionGrant regionProject regionPolicy regionBudget',direct(regionalAction)),regionalInvestment:legacyRegion}},
{id:'municipal',version:1,requires:['regions'],phase:6,tick:(s,ctx)=>advanceMunicipal(s,ctx.controlled),actions:route('regionTax municipalProject',direct(municipalAction))},
{id:'scenario',version:1,requires:['economy','regions'],migrate:s=>migrateScenario(s),phase:7,tick:(s,ctx)=>advanceScenario(s,ctx.countries,ctx.controlled),actions:route('programStart scenarioDecision',(s,a,{id,c})=>scenarioAction(s,id,c,a))},
{id:'content',version:2,requires:['economy','diplomacy'],migrate:s=>migrateContent(s),phase:8,tick:(s,ctx)=>advanceContent(s,ctx.countries,ctx.controlled),actions:route('researchStart educationFund civilExchange institutionDevelop cultureProgram',noted(contentAction))},
{id:'national',version:2,requires:['content','politics'],migrate:s=>migrateNational(s),phase:9,tick:(s,ctx)=>advanceNational(s,ctx.countries),actions:route('nationalStart adminStaff adminBudget adminAudit adminProgram',noted(nationalAction))},
{id:'parliament',version:4,requires:['politics'],migrate:s=>migrateParliament(s),phase:10,tick:s=>advanceDeepPolitics(s),actions:route('coalitionDraft coalitionWithdraw coalitionRatify billDebate ministerReplace partyCongress partyInitiative committeeReview legislativeReading legislativeHearing legislativeAmendment legislativeConference legislativeReview budgetBillPropose budgetBillVote budgetBillAssent budgetBillWithdraw judicialReview judicialCivil judicialAppeal judicialReform',(s,a,{c,note})=>deepAction(s,c,a,note))},
{id:'finance',version:6,requires:['economy'],migrate:s=>migrateFinance(s),actions:{...route('taxPolicy pensionPolicy creditPolicy publicOwnership publicBorrow reservePolicy currencyRegime currencyParity moneyPolicy bankRegulation bankRefinance bondIssue corporationPolicy corporationTransfer laborPolicy unionPolicy healthFacility healthProgram socialPolicy',noted(financeAction)),tax:(s,a,{n,note})=>{if(!Number.isInteger(a.value)||a.value<10||a.value>40)throw Error('Налог: 10–40%');legacyTax(n,a.value);note('изменён налог')}}},
{id:'international',version:1,requires:['diplomacy','content'],migrate:s=>migrateInternational(s),phase:11,tick:(s,ctx)=>advanceInternational(s,ctx.controlled),actions:route('initiativeCreate initiativeInvite initiativeRespond initiativeStart initiativeLeave mediationOffer mediationRespond',direct(internationalAction))},
{id:'industry',version:4,requires:['economy','finance'],migrate:s=>migrateIndustry(s),phase:12,tick:(s,ctx)=>advanceIndustryProjects(s,ctx.controlled),actions:route('factoryBuild factoryUpgrade factoryToggle infrastructureBuild technologyStart resourceDevelop chainDevelop logisticsDevelop farmSubsidy landReform farmTechnology',direct(industryAction))},
{id:'national-ai',version:1,requires:['national','industry','international','regions','parliament','living'],migrate:s=>migrateNationalAI(s),phase:13,tick:(s,ctx)=>{advanceNationalAI(s,ctx.countries,ctx.controlled);dynamicMilestones(s,publish)}},
{id:'events',version:1,requires:['scenario','national-ai'],migrate:s=>migrateEvents(s),phase:14,tick:(s,ctx)=>advanceEvents(s,ctx.controlled),actions:route('eventDecision',direct(eventAction))},
{id:'world-intelligence',version:1,requires:['events'],migrate:s=>migrateWorldIntelligence(s),phase:15,tick:s=>advanceWorldIntelligence(s)},
{id:'world-intelligence',version:1,requires:['events'],migrate:s=>migrateWorldIntelligence(s),phase:15,tick:s=>advanceWorldIntelligence(s)}
])}
