// RC5.1 reconciled national-account estimates in model units; not independently measured national accounts.
// JSON does not preserve signed zero; canonicalize rounded account values.
const round=x=>Math.round(x*10000)/10000+0;
const positive=x=>Number.isFinite(x)?Math.max(0,x):0;
export const accountSectors=Object.freeze({agriculture:'Сельское хозяйство',industry:'Гражданская промышленность',services:'Услуги'});
export function nationalAccounts(n){
 const e=n.economy,f=n.finance,m=n.macro,price=e.prices,realGDP=m.realGDP,nominalGDP=m.nominalGDP;
 const exports=round((m.exports+m.bilateralExports)*365),imports=round((m.imports+m.bilateralImports)*365),netExports=round(exports-imports);
 // Exclude transfers, interest and enterprise running costs; capital and current purchases remain separate.
 const government=round(365*(positive(f.expenses.administration)+positive(f.expenses.education)+positive(f.expenses.health)));
 const publicInvestment=round(365*positive(f.expenses.infrastructure));
 const privateInvestment=round(Math.min(nominalGDP*.25,m.loans*365*.02*(1-f.publicShare/100)));
 const investment=round(publicInvestment+privateInvestment);
 // Household consumption is an explicitly imputed residual, not an independent household survey.
 const consumption=round(Math.max(0,nominalGDP-government-investment-netExports));
 const discrepancy=round(nominalGDP-consumption-investment-government-netExports);
 const nominal={consumption,privateInvestment,publicInvestment,investment,government,exports,imports,netExports,discrepancy};
 const real=Object.fromEntries(Object.entries(nominal).map(([k,v])=>[k,round(v/price)]));
 // Absorb rounding only into the explicit reconciliation field.
 real.discrepancy=round(realGDP-real.consumption-real.investment-real.government-real.netExports);
 const total=Object.values(e.capacity).reduce((a,b)=>a+positive(b),0);
 const sectorReal={};let remaining=realGDP;const keys=Object.keys(accountSectors);
 for(const key of keys.slice(0,-1)){sectorReal[key]=total?round(realGDP*positive(e.capacity[key])/total):0;remaining-=sectorReal[key]}
 sectorReal.services=round(remaining);
 const sectorNominal={agriculture:round(sectorReal.agriculture*price),industry:round(sectorReal.industry*price)};sectorNominal.services=round(nominalGDP-sectorNominal.agriculture-sectorNominal.industry);
 const pop=Number.isFinite(e.population)&&e.population>0?e.population:null;
 return {realGDP,nominalGDP,price,population:pop,realPerCapita:pop?realGDP/pop:null,nominalPerCapita:pop?nominalGDP/pop:null,nominal,real,sectorReal,sectorNominal};
}
export function archiveNationalAccounts(s){if(s.day<=0||s.day%30!==0)return;for(const n of Object.values(s.nations)){const row=n.macro?.history.at(-1);if(!row||row.day!==s.day)continue;const a=nationalAccounts(n);row.accounts=a;}}
export function validAccounts(a){if(!a||![a.realGDP,a.nominalGDP,a.price].every(Number.isFinite)||a.realGDP<0||a.nominalGDP<0||a.price<=0)return false;const keys=['consumption','privateInvestment','publicInvestment','investment','government','exports','imports','netExports','discrepancy'];const near=(x,y)=>Math.abs(x-y)<=.002;
 for(const [key,gdp] of [['nominal',a.nominalGDP],['real',a.realGDP]]){const x=a[key];if(!x||!keys.every(k=>Number.isFinite(x[k]))||!keys.slice(0,7).every(k=>x[k]>=0)||!near(x.investment,x.privateInvestment+x.publicInvestment)||!near(x.netExports,x.exports-x.imports)||!near(gdp,x.consumption+x.investment+x.government+x.netExports+x.discrepancy))return false}
 for(const [key,gdp] of [['sectorReal',a.realGDP],['sectorNominal',a.nominalGDP]]){const x=a[key];if(!x||!Object.keys(accountSectors).every(k=>Number.isFinite(x[k])&&x[k]>=-.0002)||!near(gdp,Object.keys(accountSectors).reduce((s,k)=>s+x[k],0)))return false}
 if(a.population===null)return a.realPerCapita===null&&a.nominalPerCapita===null;
 return Number.isFinite(a.population)&&a.population>0&&Number.isFinite(a.realPerCapita)&&Number.isFinite(a.nominalPerCapita)&&near(a.realPerCapita,a.realGDP/a.population)&&near(a.nominalPerCapita,a.nominalGDP/a.population);
}
export function accountHistory(m){return m.history.filter(r=>r.accounts).map(r=>{const a=r.accounts;return {day:r.day,realGDP:a.realGDP,nominalGDP:a.nominalGDP,consumption:a.nominal.consumption,investment:a.nominal.investment,government:a.nominal.government,netExports:a.nominal.netExports,realPerCapita:a.realPerCapita,agriculture:a.sectorReal.agriculture,industry:a.sectorReal.industry,services:a.sectorReal.services}})}
