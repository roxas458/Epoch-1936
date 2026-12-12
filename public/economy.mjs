import {prepareHealthcare,finishHealthcare,healthcareCosts,healthcareWelfareBonus,healthcareOutputFactor,healthcarePopulationBonus} from './healthcare.mjs';
import {prepareAgriculture,recordAgriculture,agricultureFactor,agricultureCost} from './agriculture.mjs';
import {beginLogistics,freightPlan,recordFreight,warehouseLimit,logisticsEfficiency} from './logistics.mjs';
import {resourceDay,resourceCost} from './resource-economy.mjs';
import {laborDay,laborDemand,laborJobEffect} from './labor.mjs';
import {corporationsDay,corporateOutputFactor} from './corporations.mjs';
import {bankingDay,repayPublicDebt} from './banking.mjs';
import {migrateTrade,beginTrade,importLimit,exportLimit,recordTrade,tradePolicy,tariff} from './global-trade.mjs';
import {settlement,monetaryDay,monetaryPressure} from './monetary.mjs';
import {creditFactor,priceChange,macroDay,migrateMacro} from './macro-economy.mjs';
import {initialPopulationReference} from './historical-economy.mjs';
import {migrateIndustry,industryProduction} from './industry.mjs';
import {migrateFinance,fiscalBreakdown,updateFinanceDay} from './finance.mjs';
// Fictional balance parameters, not archival GDP or population statistics.
export const goods=Object.freeze({food:{name:'Продовольствие',base:0.12},consumer:{name:'Потребительские товары',base:0.22},materials:{name:'Строительные материалы',base:0.18}});
export const sectors=Object.freeze({agriculture:'Сельское хозяйство',industry:'Гражданская промышленность',services:'Услуги'});
export const spending=Object.freeze({education:'Образование',health:'Здравоохранение',infrastructure:'Инфраструктура',administration:'Управление'});
const profiles={
 USA:[4.2,128,22,39,39],GBR:[1.6,47,15,40,45],FRA:[1,42,29,34,37],DEU:[2.1,67,23,44,33],SUN:[2.6,165,48,33,19],ITA:[.85,43,40,30,30],JPN:[1.1,70,42,35,23],CHN:[1.7,450,72,14,14],IND:[1.4,350,70,15,15],POL:[.56,34,58,25,17],ESP:[.48,25,47,27,26],CAN:[.65,11,35,32,33],AUS:[.43,7,37,25,38],BRA:[.65,39,62,18,20],MEX:[.4,18,59,21,20],ARG:[.43,13,45,26,29],NLD:[.38,8,25,33,42],BEL:[.4,8,18,49,33],CHE:[.24,4,22,42,36],SWE:[.29,6,28,36,36],CZE:[.43,15,30,43,27],TUR:[.37,16,65,18,17],EGY:[.23,16,62,19,19],PHL:[.2,14,65,17,18],NZL:[.14,1.6,43,22,35]
};
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
const round=v=>Math.round(v*10000)/10000;
export function profile(id){const p=Object.hasOwn(profiles,id)?profiles[id]:null,ref=initialPopulationReference(id);return p?{scale:p[0],population:ref?.value??p[1]*1e6,shares:p.slice(2),estimated:true}:{scale:.18,population:ref?.value??null,shares:[50,25,25],estimated:!!ref}}
export function newEconomy(id){const p=profile(id);return {population:p.population,scale:p.scale,capacity:Object.fromEntries(Object.keys(sectors).map((k,i)=>[k,round(p.shares[i]*p.scale)])),allocations:{education:15,health:15,infrastructure:20,administration:50},stock:{food:round(60*p.scale),consumer:round(30*p.scale),materials:round(30*p.scale)},trade:{food:0,consumer:0,materials:0},debt:0,unemployment:12,welfare:50,prices:1,output:100*p.scale,revenue:0,expenses:0,tradeBalance:0,net:0,shortage:0,history:[]}}
export function economyOf(n,id){return n.economy||newEconomy(id)}
export function initMarket(){return Object.fromEntries(Object.entries(goods).map(([k,v])=>[k,v.base]))}
export function initialBudget(id){return Math.max(30,Math.round(100*profile(id).scale))}
export function migrateEconomy(state){state.market??=initMarket();state.economyVersion=1;for(const [id,n] of Object.entries(state.nations))n.economy??=newEconomy(id);migrateTrade(state);return state}
const goodKeys=Object.keys(goods),goodEntries=Object.entries(goods);
export function dailyProduction(e,n){const a=e.capacity;return {food:a.agriculture*.12*agricultureFactor(n),consumer:a.industry*.09+a.services*.025,materials:a.industry*.07}}
export function dailyNeeds(e,n){const factor=laborDemand(n);return {food:e.scale*3.5,consumer:e.scale*2.5*factor,materials:e.scale*1.6}}
// Base civilian supply forecast excludes agreements and individual factories.
export function supplyOutlook(e,k,n){const demand=dailyNeeds(e,n)[k],production=dailyProduction(e,n)[k],stock=e.stock[k];return {demand,production,stock,net:production-demand,coverage:demand>0?stock/demand:0}}
export function suggestedOrder(e,k,budget,reserve,price,n){const v=supplyOutlook(e,k,n),limit=Math.floor(Math.max(1,e.scale*5)*10)/10,target=v.demand*12;const desired=v.demand-v.production+(target-v.stock)/30;let qty=0;if(desired>0&&budget>reserve&&price>0)qty=Math.min(desired,limit,(budget-reserve)/(price*30));else if(desired<0&&v.stock>target&&v.net>0)qty=-Math.min(-desired,limit,v.net+(v.stock-target)/30);return Math.sign(qty)*Math.floor(Math.abs(qty)*10+1e-8)/10||0}
export function advanceEconomy(state,days,prepared=false){if(!prepared){migrateEconomy(state);migrateFinance(state);migrateIndustry(state);migrateMacro(state)}
 for(let d=0;d<days;d++){
 const pressure={food:0,consumer:0,materials:0},volume={food:0,consumer:0,materials:0},unmet={food:0,consumer:0,materials:0},needs={food:0,consumer:0,materials:0};const anchor=state.nations.USA?.economy.prices||1;
 for(const [id,n] of Object.entries(state.nations)){
 prepareHealthcare(n,state.day+d+1);prepareAgriculture(n,id,state.day+d+1);const e=n.economy,prod=dailyProduction(e,n),baseFood=prod.food,need=dailyNeeds(e,n),rawExtra=resourceDay(n,state.day+d+1,Math.max(0,n.budget-agricultureCost(n))),extra=industryProduction(n,Math.max(0,n.budget-resourceCost(n)-agricultureCost(n)));for(const k of goodKeys)prod[k]+=extra[k]+rawExtra[k];let shortage=0,tradeBalance=0;const m=n.macro;beginTrade(n);beginLogistics(n);m.imports=m.exports=m.bilateralImports=m.bilateralExports=0;
 for(const k of goodKeys){const price=state.market[k],desired=e.trade[k];let supply=e.stock[k]+prod[k];const funds=Math.max(0,n.budget+tradeBalance-resourceCost(n)-n.industry.dailyCost-n.logistics.marketCost-agricultureCost(n));const sellPlan=freightPlan(n,desired<0?exportLimit(n,k,Math.min(-desired,Math.max(0,supply-need[k]))):0,funds);const sold=sellPlan.qty;recordFreight(n,sellPlan);const buyPlan=freightPlan(n,desired>0?importLimit(n,k,desired,funds,price):0,funds,price*(1+tariff(n,k)));const bought=buyPlan.qty;recordFreight(n,buyPlan);recordTrade(n,k,'export',sold,sold*price);recordTrade(n,k,'import',bought,bought*price);tradeBalance+=(sold-bought)*price;supply+=bought-sold;if(k==='food')recordAgriculture(n,baseFood,rawExtra.food+extra.food,need[k],supply);pressure[k]+=bought-sold;volume[k]+=bought+sold;m.imports+=bought*price;m.exports+=sold*price;unmet[k]+=Math.max(0,need[k]-supply);needs[k]+=need[k];shortage+=Math.max(0,need[k]-supply)/Math.max(need[k],.01);e.stock[k]=round(clamp(supply-need[k],0,warehouseLimit(n)))}
 const a=e.allocations,capacity=Object.values(e.capacity).reduce((x,y)=>x+y,0);
 e.output=round(capacity*(1-e.unemployment/100)*(1-.12*shortage)*creditFactor(n)*corporateOutputFactor(n)*logisticsEfficiency(n)*healthcareOutputFactor(n));m.imports=round(m.imports);m.exports=round(m.exports);
 e.shortage=round(shortage/3*100);corporationsDay(n,state.day+d+1);const socialCosts=healthcareCosts(n),fiscal=fiscalBreakdown(n);n.finance.revenues=fiscal.revenues;n.finance.expenses=fiscal.expenses;e.revenue=fiscal.revenue;e.expenses=fiscal.expense;
 settlement(n,tradeBalance);e.tradeBalance=round(tradeBalance);e.net=round(e.revenue-e.expenses+tradeBalance);e.shortage=round(shortage/3*100);
 let cash=n.budget+e.net;if(cash<0){e.debt=round(Math.min(1e9,e.debt-cash));cash=0}n.budget=round(clamp(cash,0,999999));
 const jobs=(a.infrastructure-20)*.002+capacity/(100*e.scale)*.012-.012-shortage*.04+laborJobEffect(n);
 e.unemployment=round(clamp(e.unemployment-jobs,2,45));e.welfare=round(clamp(e.welfare+((a.education+a.health)-30)*.003-shortage*.08+(n.laws.includes('health')?.01:0)+n.finance.pension*.003+healthcareWelfareBonus(n),0,100));e.prices=Math.round(1e6*clamp(e.prices+priceChange(n,shortage,goodKeys.reduce((s,k)=>s+(state.market[k]/goods[k].base-1),0)/3)+monetaryPressure(n),.5,5))/1e6;n.stability=round(clamp(n.stability+(20-n.tax)*.001+(e.welfare-50)*.0003-shortage*.02,0,100));
 if(e.population!==null)e.population=Math.min(2e9,e.population*(1+clamp(.00002+(e.welfare-50)*.0000002-shortage*.000005+healthcarePopulationBonus(n),-.00002,.00005)));
 finishHealthcare(n,state.day+d+1,socialCosts);updateFinanceDay(n,state.day+d+1);laborDay(n,state.day+d+1);macroDay(n,state.day+d+1,anchor);bankingDay(n,state.day+d+1);monetaryDay(n,id,state.day+d+1,anchor);if((state.day+d+1)%30===0){e.history.push({day:state.day+d+1,output:e.output,budget:n.budget,unemployment:e.unemployment,welfare:e.welfare,stability:n.stability,net:e.net,debt:e.debt,prices:e.prices});if(e.history.length>36)e.history.shift()}
 }
 for(const [k,g] of goodEntries){const p=state.market[k];state.market[k]=Math.round(1e6*clamp(p*(1+clamp(pressure[k]/Math.max(100,volume[k])*.012+unmet[k]/Math.max(1,needs[k])*.001,-.02,.02))+(g.base-p)*.002,g.base*.3,g.base*4))/1e6}
 }return state
}
export function economicAction(state,id,a,note){const n=state.nations[id],e=economyOf(n,id);
 switch(a.type){
 case 'tradePolicy':return tradePolicy(state,id,a,note);
 case 'spending':{const v=a.allocations;if(!v||typeof v!=='object'||Object.keys(v).length!==4||Object.keys(spending).some(k=>!Object.hasOwn(v,k)||!Number.isInteger(v[k])||v[k]<0||v[k]>100)||Object.keys(spending).reduce((s,k)=>s+v[k],0)!==100)throw Error('Распределение расходов должно составлять 100%');e.allocations=Object.fromEntries(Object.keys(spending).map(k=>[k,v[k]]));note('изменено распределение расходов');break}
 case 'developSector':{if(!Object.hasOwn(sectors,a.sector))throw Error('Неизвестная отрасль');const cost=Math.max(5,Math.round(e.scale*12));if(n.budget<cost||e.capacity[a.sector]>=1000*e.scale)throw Error('Недостаточно средств или достигнут предел');n.budget-=cost;e.capacity[a.sector]=round(Math.min(1000*e.scale,e.capacity[a.sector]+Math.max(.5,e.scale*2)));note('гражданские инвестиции: '+sectors[a.sector]);break}
 case 'tradeOrder':{if(!Object.hasOwn(goods,a.good)||!Number.isFinite(a.quantity)||Math.abs(a.quantity)>Math.max(1,e.scale*5)||Math.abs(Math.round(a.quantity*10)-a.quantity*10)>1e-8)throw Error('Недопустимый торговый заказ');e.trade[a.good]=a.quantity;note('торговый заказ: '+goods[a.good].name);break}
 case 'repayDebt':{if(!Number.isFinite(a.amount)||a.amount<=0||a.amount>n.budget||a.amount>e.debt)throw Error('Недопустимая сумма погашения');repayPublicDebt(n,a.amount);note('погашение государственного долга');break}
 default:throw Error('Неизвестное экономическое действие')
 }n.economy=e;return state
}
