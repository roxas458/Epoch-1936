// Dated historical references; descriptive paraphrases, not simulated platforms.
export const partyArchive=Object.freeze([
{country:'USA',match:'демократическая партия',year:1932,title:'Программа Демократической партии',summary:'В документе выступали за взаимные торговые соглашения и тарифную комиссию.',source:'https://www.presidency.ucsb.edu/documents/1932-democratic-party-platform'},
{country:'USA',match:'республиканская партия',year:1932,title:'Программа Республиканской партии',summary:'В документе поддерживался гибкий тариф с пересмотром ставок после рассмотрения комиссией.',source:'https://www.presidency.ucsb.edu/documents/republican-party-platform-1932'},
{country:'GBR',match:'лейбористская партия',year:1935,title:'Программа Лейбористской партии',summary:'Предлагались упразднение Палаты лордов и изменение процедур Палаты общин.',source:'https://academic.oup.com/tcbh/article/25/1/1/1674740'},
{country:'GBR',match:'консервативная партия',year:1935,title:'Манифест Национального правительства',summary:'Совместный документ подписан представителями консерваторов, национальных лейбористов и национальных либералов.',source:'https://paperspast.natlib.govt.nz/newspapers/AG19351028.2.32'},
{country:'CAN',match:'федерация кооперативного содружества (ccf)',year:1933,title:'Регинский манифест CCF',summary:'Документ предусматривал общественную собственность и экономическое планирование, социальное страхование и помощь сельскому хозяйству.',source:'https://www.esask.uregina.ca/entry/regina_manifesto.html'}
]);
export function historicalPartyProgram(country,name){return partyArchive.find(x=>x.country===country&&x.match===String(name).toLocaleLowerCase('ru'))??null}
