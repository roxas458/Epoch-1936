// Documentary results only: these are not inputs to alternative-history elections.
export const electoralArchive=Object.freeze([
{country:'NZL',date:'1935-11-27',title:'Парламентские выборы',facts:[['Всего депутатов','80'],['Зарегистрированные избиратели','919 798'],['Официальная явка','90,8%']],note:'Голосование по маорийским округам состоялось 26 ноября; показатели по официальной сводке.',source:'https://elections.nz/democracy-in-nz/historical-events/1853-2017-general-elections'},
{country:'CAN',date:'1935-10-14',title:'Выборы Палаты общин',facts:[['Всего мандатов','245']],note:'Официальная сводка парламента Канады.',source:'https://www.ourcommons.ca/procedure-and-practice-4/app12-e.html'},
{country:'USA',date:'1936-11-03',title:'Президентские выборы — историческая справка после старта сценария',facts:[['Франклин Д. Рузвельт','523 голоса выборщиков'],['Альфред Лэндон','8 голосов выборщиков'],['Всего','531 голос выборщиков']],note:'Реальная коллегия выборщиков; не результат игровой кампании.',source:'https://www.archives.gov/electoral-college/1936'}
]);
export const archiveFor=id=>electoralArchive.filter(r=>r.country===id);
