// Annual output, never a geological reserve estimate. Sources retain their own units and coverage.
export const resourceSources=Object.freeze({
oil:'https://hansard.parliament.uk/Commons/1940-04-10/debates/ca3e2bd8-8630-4ebf-bf93-30f895d89132/CrudePetroleum(WorldProduction)',
coal:'https://hansard.parliament.uk/commons/1937-07-05/debates/9c4e0e4a-ece8-4124-9aa1-6b3583f8b92c/Coal(ProductionEuropeAndAmerica)',
texas:'https://www.tshaonline.org/handbook/entries/oil-and-gas-industry',
iron:'https://www.dnr.state.mn.us/lands_minerals/mineland_reclamation/historical.html',
wood:'https://research.fs.usda.gov/treesearch/25659',
appalachia:'https://fraser.stlouisfed.org/title/commercial-financial-chronicle-1339/april-11-1936-552898/fulltext',
});
const oil={USA:148.3,VEN:22.6,SUN:27,IRN:8.2,ROU:8.6,MEX:6.1,IRQ:4,COL:2.6,ARG:2.2,PER:2.3};
const coal={USA:443.5,GBR:223.1,DEU:158.4,FRA:45.2,CZE:12.4,BEL:27.9,NLD:12.8,POL:29.7,SUN:123.7,CAN:10.3};
export function resourceArchive(id){const rows=[];if(Object.hasOwn(oil,id))rows.push({key:'oil',value:oil[id],unit:'млн британских длинных тонн',note:id==='SUN'?'Включая Сахалин по источнику':'Годовая добыча',source:resourceSources.oil});if(Object.hasOwn(coal,id))rows.push({key:'coal',value:coal[id],unit:'млн метрических тонн',note:'Предварительная оценка'+(id==='GBR'?'; включая Ирландию по источнику':id==='SUN'?'; включая бурый уголь и азиатские районы':id==='DEU'?'; включая Саар':''),source:resourceSources.coal});return rows}
export const regionalResources=Object.freeze([
{country:'USA',region:'USA-TX',key:'oil',source:'texas'},
{country:'USA',region:'USA-PA',key:'coal',source:'appalachia'},
{country:'USA',region:'USA-WV',key:'coal',source:'appalachia'},
{country:'USA',region:'USA-MN',key:'iron',source:'iron'},
{country:'USA',region:'USA-OR',key:'wood',source:'wood'},
{country:'USA',region:'USA-WA',key:'wood',source:'wood'}]);
