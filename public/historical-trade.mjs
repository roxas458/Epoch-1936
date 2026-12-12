// League of Nations, Review of World Trade 1936 (1937), pp. 10, 24.
export const tradeSource='https://deriv.nls.uk/dcn23/1903/2273/190322736.23.pdf';
export const worldTrade1936=Object.freeze({imports:13085,exports:12536,total:25621,volumeIndex:85.5,priceIndex:43.5});
// Million old-parity US gold dollars; annual merchandise values, source definitions apply.
// Italy, Spain and bracketed estimates omitted.
const rows={GBR:[2318,1296],USA:[1430,1427],DEU:[1005,1136],FRA:[902,549],CAN:[377,608],JPN:[464,452],BEL:[423,395],IND:[272,401],NLD:[384,281],ZAF:[259,324],AUS:[256,302],ARG:[201,298],SWE:[245,230],CHE:[219,155],CZE:[184,188],DNK:[183,174],BRA:[146,190],SUN:[159,160],AUT:[139,106],NZL:[103,133],NOR:[135,100],POL:[112,115],MEX:[76,127],EGY:[92,103],FIN:[82,95]};
export function historicalTrade(id){return Object.hasOwn(rows,id)?{imports:rows[id][0],exports:rows[id][1]}:null}
