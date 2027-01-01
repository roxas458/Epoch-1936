import {goods} from './economy.mjs';

const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
const round=v=>Math.round(v*10000)/10000;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const number=(v,fallback=0)=>Number.isFinite(v)?v:fallback;

export const worldCycleLabels=Object.freeze({
  expansion:'Расширение',
  stable:'Равновесие',
  strained:'Напряжение',
  contraction:'Спад'
});
export const worldRankingLabels=Object.freeze({
  output:'Экономический выпуск',
  welfare:'Благосостояние',
  stability:'Государственная стабильность',
  employment:'Занятость',
  trade:'Внешняя торговля'
});

function countryRows(s){
  return Object.entries(s.nations).map(([country,n])=>{
    const e=n.economy||{},trade=n.globalTrade?.daily||{};
    return {
      country,
      output:Math.max(0,number(e.output)),
      welfare:clamp(number(e.welfare),0,100),
      stability:clamp(number(n.stability),0,100),
      employment:clamp(100-number(e.unemployment,100),0,100),
      population:Number.isFinite(e.population)&&e.population>=0?e.population:null,
      scale:Math.max(.01,number(e.scale,.01)),
      shortage:clamp(number(e.shortage),0,100),
      unemployment:clamp(number(e.unemployment,100),0,100),
      debt:Math.max(0,number(e.debt)),
      imports:Math.max(0,number(trade.imports)),
      exports:Math.max(0,number(trade.exports))
    };
  });
}
function aggregate(s){
  const rows=countryRows(s);
  let weight=0,population=0,populationCoverage=0,averageWelfare=0,averageUnemployment=0,averageShortage=0,averageStability=0;
  let output=0,publicDebt=0,imports=0,exports=0;
  for(const r of rows){
    weight+=r.scale;
    output+=r.output;
    publicDebt+=r.debt;
    imports+=r.imports;
    exports+=r.exports;
    averageWelfare+=r.welfare*r.scale;
    averageUnemployment+=r.unemployment*r.scale;
    averageShortage+=r.shortage*r.scale;
    averageStability+=r.stability*r.scale;
    if(r.population!==null){population+=r.population;populationCoverage++}
  }
  const divisor=Math.max(.01,weight);
  averageWelfare/=divisor;
  averageUnemployment/=divisor;
  averageShortage/=divisor;
  averageStability/=divisor;
  const tradeVolume=imports+exports;
  const marketKeys=Object.keys(goods);
  const priceIndex=marketKeys.reduce((sum,key)=>sum+number(s.market?.[key],goods[key].base)/goods[key].base*100,0)/marketKeys.length;
  const pressure=clamp(averageShortage*.7+averageUnemployment*.22+Math.max(0,priceIndex-100)*.35,0,100);
  return {
    output:round(output),population:round(population),populationCoverage,
    averageWelfare:round(averageWelfare),averageUnemployment:round(averageUnemployment),
    averageShortage:round(averageShortage),averageStability:round(averageStability),
    publicDebt:round(publicDebt),imports:round(imports),exports:round(exports),
    tradeBalance:round(exports-imports),tradeVolume:round(tradeVolume),
    tradeOpenness:round(tradeVolume/Math.max(1,output)*100),
    priceIndex:round(priceIndex),pressure:round(pressure),rows
  };
}
function rankings(s,rows=countryRows(s)){
  const make=key=>rows.map(r=>({country:r.country,value:round(r[key])}))
    .sort((a,b)=>b.value-a.value||(a.country<b.country?-1:a.country>b.country?1:0));
  return {
    output:make('output'),
    welfare:make('welfare'),
    stability:make('stability'),
    employment:make('employment'),
    trade:make('imports').map((r,i)=>({country:r.country,value:round((rows.find(x=>x.country===r.country)?.imports||0)+(rows.find(x=>x.country===r.country)?.exports||0))})).sort((a,b)=>b.value-a.value||(a.country<b.country?-1:a.country>b.country?1:0))
  };
}
function report(s,w){
  const data=aggregate(s);
  const baseline=Math.max(.0001,number(w.baselineOutput,data.output||1));
  const previous=w.history?.at(-1);
  const reference=previous?.output>0?previous.output:baseline;
  const monthlyGrowth=clamp((data.output/reference-1)*100,-100,1000);
  const cycle=data.pressure>=35||monthlyGrowth<=-1?'contraction':
    monthlyGrowth>=.5&&data.pressure<18?'expansion':
    data.pressure>=22?'strained':'stable';
  const metrics={
    output:data.output,population:data.population,populationCoverage:data.populationCoverage,
    averageWelfare:data.averageWelfare,averageUnemployment:data.averageUnemployment,
    averageShortage:data.averageShortage,averageStability:data.averageStability,
    publicDebt:data.publicDebt,imports:data.imports,exports:data.exports,
    tradeBalance:data.tradeBalance,tradeVolume:data.tradeVolume,
    tradeOpenness:data.tradeOpenness,priceIndex:data.priceIndex,pressure:data.pressure,
    outputIndex:round(data.output/baseline*100),monthlyGrowth:round(monthlyGrowth),cycle
  };
  return {metrics,rankings:rankings(s,data.rows)};
}
function historyRow(day,m){
  return {
    day,output:m.output,outputIndex:m.outputIndex,monthlyGrowth:m.monthlyGrowth,
    averageWelfare:m.averageWelfare,averageUnemployment:m.averageUnemployment,
    averageShortage:m.averageShortage,tradeVolume:m.tradeVolume,
    tradeBalance:m.tradeBalance,priceIndex:m.priceIndex,pressure:m.pressure,cycle:m.cycle
  };
}
export function migrateWorldIntelligence(s){
  if(s.worldIntelligence===undefined){
    const baseline=Math.max(.0001,aggregate(s).output);
    const fresh={schema:1,baselineOutput:baseline,revision:0,updated:s.day,history:[]};
    const initial=report(s,fresh);
    fresh.metrics=initial.metrics;
    fresh.rankings=initial.rankings;
    s.worldIntelligence=fresh;
    return s;
  }
  const w=s.worldIntelligence;
  if(!object(w))return s;
  if(w.schema===undefined)w.schema=1;
  if(w.baselineOutput===undefined)w.baselineOutput=Math.max(.0001,aggregate(s).output);
  if(w.revision===undefined)w.revision=0;
  if(w.updated===undefined)w.updated=s.day;
  if(w.history===undefined)w.history=[];
  const initial=report(s,w);
  if(w.metrics===undefined)w.metrics=initial.metrics;
  if(w.rankings===undefined)w.rankings=initial.rankings;
  return s;
}
export function advanceWorldIntelligence(s){
  const w=s.worldIntelligence;
  if(!object(w))throw Error('Отсутствует глобальная аналитика мира');
  const current=report(s,w);
  w.metrics=current.metrics;
  w.rankings=current.rankings;
  w.updated=s.day;
  if(s.day>0&&s.day%30===0&&w.history.at(-1)?.day!==s.day){
    w.history.push(historyRow(s.day,w.metrics));
    if(w.history.length>120)w.history.splice(0,w.history.length-120);
    w.revision++;
  }
  return s;
}
export function validWorldIntelligence(w,day,nations){
  if(!object(w)||w.schema!==1||!Number.isFinite(w.baselineOutput)||w.baselineOutput<=0||w.baselineOutput>1e15||
    !Number.isSafeInteger(w.revision)||w.revision<0||w.revision>1e9||w.updated!==day||
    !Array.isArray(w.history)||w.history.length>120||!object(w.metrics)||!object(w.rankings))return false;
  const m=w.metrics;
  const finite=(v,min=0,max=1e15)=>Number.isFinite(v)&&v>=min&&v<=max;
  if(!finite(m.output)||!finite(m.population,0,2e11)||!Number.isSafeInteger(m.populationCoverage)||m.populationCoverage<0||m.populationCoverage>Object.keys(nations).length||
    !finite(m.averageWelfare,0,100)||!finite(m.averageUnemployment,0,100)||!finite(m.averageShortage,0,100)||
    !finite(m.averageStability,0,100)||!finite(m.publicDebt)||!finite(m.imports)||!finite(m.exports)||
    !finite(m.tradeBalance,-1e15,1e15)||!finite(m.tradeVolume)||!finite(m.tradeOpenness,0,1e9)||
    !finite(m.priceIndex,1,1e4)||!finite(m.pressure,0,100)||!finite(m.outputIndex,0,1e9)||
    !finite(m.monthlyGrowth,-100,1000)||!Object.hasOwn(worldCycleLabels,m.cycle))return false;
  const ids=Object.keys(nations);
  for(const key of Object.keys(worldRankingLabels)){
    const list=w.rankings[key];
    if(!Array.isArray(list)||list.length!==ids.length)return false;
    const seen=new Set();
    for(const row of list){
      if(!object(row)||!Object.hasOwn(nations,row.country)||seen.has(row.country)||!finite(row.value,0,1e15))return false;
      seen.add(row.country);
    }
    if(seen.size!==ids.length)return false;
  }
  let previous=0;
  for(const row of w.history){
    if(!object(row)||!Number.isSafeInteger(row.day)||row.day<=previous||row.day>day||row.day%30!==0||
      !finite(row.output)||!finite(row.outputIndex,0,1e9)||!finite(row.monthlyGrowth,-100,1000)||
      !finite(row.averageWelfare,0,100)||!finite(row.averageUnemployment,0,100)||
      !finite(row.averageShortage,0,100)||!finite(row.tradeVolume)||!finite(row.tradeBalance,-1e15,1e15)||
      !finite(row.priceIndex,1,1e4)||!finite(row.pressure,0,100)||!Object.hasOwn(worldCycleLabels,row.cycle))return false;
    previous=row.day;
  }
  return true;
}
