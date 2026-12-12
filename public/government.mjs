import {judicialHold} from './judiciary.mjs';
import {legislativeHold,recordLegislativeStage} from './legislature.mjs';
import {historicalCabinets} from './historical-cabinets.mjs';
import {historicalProfiles} from './historical-profiles.mjs';
import {billAgenda,partyAgenda} from './parliament-model.mjs';
import {partyData} from './party-data.mjs';

const seats=(name,groups,verified=false)=>({name,groups,verified});
const profiles={
 USA:{form:'Федеративная президентская республика',constitution:'Конституция США 1787 года с действовавшими поправками',head:'Франклин Д. Рузвельт',premier:'Франклин Д. Рузвельт (президент)',cabinet:[['Вице-президент','Джон Нэнс Гарнер'],['Государственный секретарь','Корделл Халл'],['Министр финансов','Генри Моргентау-младший'],['Министр труда','Фрэнсис Перкинс'],['Министр внутренних дел','Гарольд Икес']],mode:'presidential',parties:['Демократическая партия','Республиканская партия','Прогрессивная партия','Фермерско-рабочая партия'],coalition:[0],lower:seats('Палата представителей',[322,103,7,3],true),upper:seats('Сенат',[70,23,1,2],true),seatNote:'Палата: результаты выборов 74-го Конгресса. Сенат: состав на открытие сессии 3 января 1936 года (близкий к старту).',source:'https://history.house.gov/Congressional-Overview/Profiles/74th/',upperSource:'https://www.senate.gov/about/parties-leadership/party-division.shtml'},
 GBR:{form:'Парламентская конституционная монархия',constitution:'Конституционные законы и конвенции; единого кодифицированного текста нет',head:'Георг V',premier:'Стэнли Болдуин',cabinet:[['Канцлер казначейства','Невилл Чемберлен'],['Министр иностранных дел','Энтони Иден'],['Министр внутренних дел','Джон Саймон']],mode:'parliamentary',parties:['Национальное правительство (сводная группа)','Лейбористы','Либералы','Прочие'],coalition:[0],lower:seats('Палата общин',[429,154,21,11],true),upper:seats('Палата лордов (условные голоса)',[55,20,15,10]),seatNote:'Нижняя палата — укрупнённые группы по итогам выборов 1935 года; верхняя — условная модель, не численность пэров.',source:'https://researchbriefings.files.parliament.uk/documents/CBP-7529/CBP-7529.pdf'},
 FRA:{form:'Парламентская республика (Третья республика)',constitution:'Конституционные законы 1875 года',head:'Альбер Лебрен',premier:'Пьер Лаваль',cabinet:[['Министр иностранных дел','Пьер Лаваль']],mode:'parliamentary',parties:['Радикалы','Социалисты (СФИО)','Республиканские правые','Прочие'],coalition:[0,2],lower:seats('Палата депутатов (условные голоса)',[30,26,32,12]),upper:seats('Сенат (условные голоса)',[38,16,30,16]),seatNote:'Исторические названия институтов и отдельные должности; распределение голосов и коалиция — модель, не архивные данные.',source:'https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/juniors/histoire/1918-1945-de-l-entre-deux-guerres-a-l-effondrement-de-la-iiie-republique'},
 ESP:{form:'Парламентская республика (Вторая республика)',constitution:'Конституция 1931 года',head:'Нисето Алькала-Самора',premier:'Мануэль Портела Вальядарес',cabinet:[],mode:'parliamentary',parties:['Республиканские группы','Социалисты','Консервативные группы','Прочие'],coalition:[0,2],lower:seats('Кортесы (условные голоса)',[28,22,38,12]),upper:null,seatNote:'Группы и распределение условные; исторические институты и должности на начало 1936 года.',source:'https://www.congreso.es/en/web/guest/cem/iirepesp'},
 SWE:{form:'Парламентская конституционная монархия',constitution:'Акты о форме правления и Риксдаге',head:null,premier:null,cabinet:[],mode:'parliamentary',parties:['Социал-демократы','Консерваторы','Крестьянский союз','Либералы и прочие'],coalition:[0,2],lower:seats('Вторая палата Риксдага (условные голоса)',[45,25,16,14]),upper:seats('Первая палата (условные голоса)',[40,28,16,16]),seatNote:'Исторические партии и институты; доли условные.',source:'https://valhistorik.se/en/val/riksdag/1932'},
 BEL:{form:'Парламентская конституционная монархия',constitution:'Конституция 1831 года',head:null,premier:null,cabinet:[],mode:'parliamentary',parties:['Католическая партия','Бельгийская рабочая партия','Либеральная партия','Прочие'],coalition:[0,1,2],lower:seats('Палата представителей (условные голоса)',[42,39,13,6]),upper:seats('Сенат (условные голоса)',[42,39,13,6]),seatNote:'Исторические названия партий, условный состав.',source:'https://www.belgiumwwii.be/belgique-en-guerre/articles/tournant-des-elections-de-1936.html'},
 NOR:{form:'Парламентская конституционная монархия',constitution:'Конституция 1814 года',head:null,premier:null,cabinet:[],mode:'parliamentary',parties:['Рабочая партия','Консерваторы','Либеральная партия','Аграрная партия и прочие'],coalition:[0,3],lower:seats('Стортинг (условные голоса)',[46,20,16,18]),upper:null,seatNote:'Исторические группы, условный состав; внутреннее деление Стортинга упрощено.',source:'https://electionstracker.com/norway/1936-parliamentary'},
 CAN:{form:'Доминион, федеративная парламентская монархия',constitution:'Акт о Британской Северной Америке 1867 года и Вестминстерский статут',head:'Георг V',premier:'Уильям Лайон Макензи Кинг',cabinet:[],mode:'parliamentary',parties:['Кооперативная федерация','Либеральная партия','Консервативные группы','Прочие'],coalition:[1],lower:seats('Палата общин (условные голоса)',[5,71,16,8]),upper:seats('Сенат (условные голоса)',[10,40,40,10]),seatNote:'Исторический премьер и институты, состав палат и доли — условные.',source:'https://www.ourcommons.ca/procedure/procedure-and-practice-4/app06-e.html'},
 AUS:{form:'Доминион, федеративная парламентская монархия',constitution:'Конституция Австралийского Союза 1901 года',head:'Георг V',premier:'Джозеф Лайонс',cabinet:[],mode:'parliamentary',parties:['Лейбористские группы','Либерально-центристские группы','Объединённая австралийская партия и Аграрная партия','Прочие'],coalition:[2],lower:seats('Палата представителей (условные голоса)',[37,3,58,2]),upper:seats('Сенат (условные голоса)',[10,2,85,3]),seatNote:'Историческая коалиция Лайонса, доли условные.',source:'https://primeministers.moadoph.gov.au/prime-ministers/joseph-lyons'},
 NZL:{form:'Доминион, парламентская монархия',constitution:'Конституционный акт Новой Зеландии 1852 года и последующие изменения',head:'Георг V',premier:'Майкл Джозеф Сэвидж',cabinet:[],mode:'parliamentary',parties:['Лейбористская партия','Либерально-центристские группы','Объединённые консервативные группы','Прочие'],coalition:[0],lower:seats('Палата представителей (условные голоса)',[66,5,23,6]),upper:seats('Законодательный совет (условные голоса)',[25,20,45,10]),seatNote:'Исторический премьер и парламент, доли условные.',source:'https://nzhistory.govt.nz/people/michael-joseph-savage-biography'},
 DEU:{form:'Нацистская однопартийная диктатура',constitution:'Веймарская конституция формально сохранялась; институты были подчинены диктатуре',head:'Адольф Гитлер',premier:'Адольф Гитлер',cabinet:[],mode:'restricted',parties:['НСДАП (единственная легальная партия)'],coalition:[],lower:null,upper:null,seatNote:'Свободное парламентское соперничество отсутствовало. Режим преследовал людей и лишал их прав. Игровые механики репрессий не предусмотрены.',source:null}
};
profiles.SUN={form:'Федеративное советское государство, однопартийная система',constitution:'Конституция СССР 1924 года',head:'Михаил Калинин (председатель ЦИК от РСФСР)',premier:'Вячеслав Молотов (председатель СНК)',cabinet:[],mode:'restricted',parties:[],coalition:[],lower:null,upper:null,seatNote:'Всесоюзный съезд Советов и ЦИК СССР. Исторический состав делегатов показан в архиве; свободная партийная конкуренция отсутствовала.',source:'https://en.wikipedia.org/wiki/1924_Constitution_of_the_Soviet_Union'};
profiles.DNK={form:'Парламентская конституционная монархия',constitution:'Конституция 1915 года с изменениями 1920 года',head:'Кристиан X',premier:'Торвальд Стаунинг',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:seats('Ландстинг (условные голоса)',[45,25,20,10]),seatNote:'Исторические институты; верхняя палата условная.'};
profiles.NLD={form:'Парламентская конституционная монархия',constitution:'Конституция Нидерландов 1815 года с изменениями',head:'Вильгельмина',premier:'Хендрик Колейн',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:null,seatNote:''};
profiles.FIN={form:'Парламентская республика с президентом',constitution:'Конституционный акт 1919 года',head:'Пер Эвинд Свинхувуд',premier:'Тойво Микаэль Кивимяки',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:null,seatNote:''};
profiles.IRL={form:'Ирландское Свободное государство',constitution:'Конституция 1922 года с изменениями',head:'Георг V',premier:'Имон де Валера',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:null,seatNote:''};
profiles.BEL.head='Леопольд III';profiles.BEL.premier='Поль ван Зеланд';
profiles.CZE={form:'Парламентская республика',constitution:'Конституционная хартия 1920 года',head:'Эдвард Бенеш',premier:'Милан Годжа',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:null,seatNote:''};
profiles.ISL={form:'Королевство в личной унии с Данией',constitution:'Конституция 1920 года',head:'Кристиан X',premier:'Херманн Йоунассон',cabinet:[],mode:'parliamentary',parties:[],coalition:[],lower:null,upper:null,seatNote:''};
for(const [id,d] of Object.entries(partyData)){const p=profiles[id];p.parties=[...d.parties];p.coalition=[...d.coalition];p.lower=seats(d.name,[...d.seats],true);if(p.upper)p.upper={...p.upper,groups:p.parties.map((_,i)=>p.upper.groups[i]||0),verified:false};p.source=d.source;p.seatNote='Нижняя палата: результаты последних выборов '+d.date+'. '+d.note+' Верхняя палата, если есть, — условная модель.';p.partyVersion=d.colors?3:2}
// Civilian cabinet snapshot, 1 January 1936. Sources refer to the dated historical cabinets.
const cabinetRecords={
  "SUN": {
    "cabinet": [
      [
        "Руководитель ВКП(б), фактический руководитель государства",
        "Иосиф Сталин"
      ],
      [
        "Председатель СНК",
        "Вячеслав Молотов"
      ],
      [
        "Заместитель председателя СНК",
        "Николай Антипов"
      ],
      [
        "Заместитель председателя СНК",
        "Валерий Межлаук"
      ],
      [
        "Заместитель председателя СНК",
        "Ян Рудзутак"
      ],
      [
        "Заместитель председателя СНК",
        "Влас Чубарь"
      ],
      [
        "Нарком иностранных дел",
        "Максим Литвинов"
      ],
      [
        "Нарком финансов",
        "Григорий Гринько"
      ],
      [
        "Нарком земледелия",
        "Михаил Чернов"
      ],
      [
        "Нарком пищевой промышленности",
        "Анастас Микоян"
      ],
      [
        "Нарком внешней торговли",
        "Аркадий Розенгольц"
      ],
      [
        "Нарком внутренней торговли",
        "Израиль Вейцер"
      ],
      [
        "Нарком путей сообщения",
        "Лазарь Каганович"
      ],
      [
        "Нарком связи",
        "Алексей Рыков"
      ],
      [
        "Нарком лёгкой промышленности",
        "Исидор Любимов"
      ],
      [
        "Нарком тяжёлой промышленности",
        "Серго Орджоникидзе"
      ]
    ],
    "source": "https://en.wikipedia.org/wiki/Molotov%27s_Third_Government"
  },
  "FRA": {
    "cabinet": [
      [
        "Председатель Совета министров, иностранные дела",
        "Пьер Лаваль"
      ],
      [
        "Внутренние дела",
        "Жозеф Паганон"
      ],
      [
        "Финансы",
        "Марсель Ренье"
      ],
      [
        "Труд",
        "Людовик-Оскар Фроссар"
      ],
      [
        "Юстиция",
        "Леон Берар"
      ],
      [
        "Национальное образование",
        "Марио Рустан"
      ],
      [
        "Сельское хозяйство",
        "Пьер Катала"
      ],
      [
        "Общественные работы",
        "Лоран Эйнак"
      ],
      [
        "Здравоохранение",
        "Эрнест Лафон"
      ],
      [
        "Почта, телеграф и телефон",
        "Жорж Мандель"
      ],
      [
        "Торговля и промышленность",
        "Жорж Бонне"
      ],
      [
        "Торговый флот",
        "Вильям Бертран"
      ]
    ],
    "source": "https://fr.wikipedia.org/wiki/Gouvernement_Laval_IV"
  },
  "JPN": {
    "cabinet": [
      [
        "Министр иностранных дел",
        "Хирота Коки"
      ],
      [
        "Министр внутренних дел",
        "Гото Фумио"
      ],
      [
        "Министр финансов",
        "Такахаси Корэкиё"
      ],
      [
        "Министр юстиции",
        "Охара Наоси"
      ],
      [
        "Министр образования",
        "Мацуда Гэндзи"
      ],
      [
        "Министр сельского хозяйства, лесного хозяйства и рыболовства",
        "Ямадзаки Тацунсукэ"
      ],
      [
        "Министр торговли и промышленности",
        "Матида Тюдзи"
      ],
      [
        "Министр связи",
        "Мотидзуки Кэйсукэ"
      ],
      [
        "Министр железных дорог",
        "Утида Нобуя"
      ],
      [
        "Министр колоний",
        "Кодама Хидэо"
      ]
    ],
    "source": "https://en.wikipedia.org/wiki/Okada_cabinet"
  },
  "CHE": {
    "cabinet": [
      [
        "Член Федерального совета",
        "Джузеппе Мотта"
      ],
      [
        "Член Федерального совета",
        "Марсель Пиле-Гола"
      ],
      [
        "Член Федерального совета",
        "Рудольф Мингер"
      ],
      [
        "Член Федерального совета, президент",
        "Альберт Мейер"
      ],
      [
        "Член Федерального совета",
        "Йоханнес Бауман"
      ],
      [
        "Член Федерального совета",
        "Филипп Эттер"
      ],
      [
        "Член Федерального совета",
        "Герман Обрехт"
      ]
    ],
    "source": "https://en.wikipedia.org/wiki/List_of_members_of_the_Swiss_Federal_Council"
  }
};
Object.assign(profiles.SUN,{head:'ЦИК СССР (коллективный глава государства; Михаил Калинин — один из председателей)',parties:['ВКП(б)']});
Object.assign(profiles.SWE,{head:'Густав V',premier:'Пер Альбин Ханссон'});
profiles.JPN={form:'Императорская конституционная монархия',constitution:'Конституция Японской империи 1889 года',head:'Император Хирохито',premier:'Окада Кэйсукэ',mode:'restricted',parties:[],coalition:[],lower:null,upper:null,seatNote:'Исторический состав нижней палаты доступен в архиве. Особенности Имперского парламента не моделируются.',source:'https://en.wikipedia.org/wiki/1932_Japanese_general_election'};
profiles.CHE={...governmentProfile({id:'CHE',system:'parl'}),form:'Федеративная республика с коллегиальным Федеральным советом',constitution:'Федеральная конституция 1874 года',head:'Федеральный совет (президент на 1936 год — Альберт Мейер)',premier:'Федеральный совет',seatNote:'Исторический состав палат доступен в архиве. Свободный парламентский режим игры остаётся условным и не воспроизводит коллегиальную систему Швейцарии.'};
for(const [id,r] of Object.entries(cabinetRecords)){profiles[id].cabinet=r.cabinet;profiles[id].cabinetSource=r.source}
for(const [id,r] of Object.entries(historicalCabinets)){const p=profiles[id];if(!p)continue;p.cabinet=r.offices;p.cabinetSource=r.source;if(r.head)p.head=r.head;if(r.premier)p.premier=r.premier;}
profiles.ISL.upper=seats('Верхняя палата Альтинга',[6,6,3,1,0],true);
profiles.ISL.upperSource=partyData.ISL.source;
profiles.ISL.seatNote='Обе палаты: результаты выборов 24 июня 1934 года. Последующие переходы не учтены.';
export const detailedCountries=[...new Set([...Object.keys(profiles),...Object.keys(historicalProfiles)])];
export function governmentProfile(country){if(Object.hasOwn(profiles,country.id))return profiles[country.id];const democratic=['pres','parl'].includes(country.system);const history=historicalProfiles[country.id],cabinet=historicalCabinets[country.id];return {form:history?.form||'Предварительная классификация '+country.system,constitution:history?.constitution||null,head:history?.head||country.leader||null,premier:history?.premier||null,cabinet:cabinet?.offices||[],cabinetSource:cabinet?.source||null,mode:democratic?(country.system==='pres'?'presidential':'parliamentary'):'restricted',parties:democratic?['Модельная группа A','Модельная группа B','Модельная группа C','Модельная группа D']:[],coalition:democratic?[0,1]:[],lower:democratic?seats('Законодательное собрание (условные голоса)',[30,26,32,12]):null,upper:null,seatNote:'Исторические партии не проверены для игровой модели. Здесь условные группы, а не реальные партии.',source:history?.source||null}}
export function governmentState(n,p){return n.government||{coalition:[...p.coalition],cabinet:{},crises:0,caretaker:false,confidence:0,bills:{},reformed:false}}
export const portfolios={'finance':'Финансы','education':'Образование','health':'Здравоохранение','infrastructure':'Инфраструктура'};
export const priorities={'continuity':'Текущая работа','review':'Аудит расходов','services':'Гражданские услуги'};
export const bills={education:{name:'Расширение образования',cost:18,stability:4},health:{name:'Доступное здравоохранение',cost:24,stability:5},infrastructure:{name:'Общественная инфраструктура',cost:20,stability:3},transparency:{name:'Публичный отчёт о бюджете',cost:8,stability:2},libraries:{name:'Общественные библиотеки',cost:10,stability:2},publicResearch:{name:'Гражданские научные учреждения',cost:14,stability:2},housingStandards:{name:'Стандарты общественного жилья',cost:12,stability:2}};
const sum=a=>a.reduce((x,y)=>x+y,0);
export function coalitionSeats(p,g){return p.lower?g.coalition.reduce((s,i)=>s+p.lower.groups[i],0):0}
export function majority(ch){return Math.floor(sum(ch.groups)/2)+1}
export function vote(p,g,ch,key,id=null,debated=false){const rates={education:[.9,.6,.65,.8],health:[.9,.35,.75,.75],infrastructure:[.95,.75,.6,.6],transparency:[.8,.8,.8,.8],libraries:[.85,.8,.65,.75],publicResearch:[.8,.8,.75,.7],housingStandards:[.85,.65,.6,.8]}[key];if(!rates||!ch)throw Error('Голосование недоступно');const yes=ch.groups.reduce((s,v,i)=>s+Math.floor(v*Math.min(1,(id?(.65+(partyAgenda(id,i)===billAgenda[key]?.2:0)):(rates[i]??.5))+(g.coalition.includes(i)?.1:0)+(debated?.05:0))),0);return {yes,no:sum(ch.groups)-yes,required:majority(ch),passed:yes>=majority(ch)}}
export function govern(n,c,action,note,day,profile){const p=profile||governmentProfile(c);if(p.mode==='restricted'||!p.lower)throw Error('Механика свободного парламента недоступна');const g=governmentState(n,p);const a=action,oldStage=g.bills?.[a.key]?.stage;switch(a.type){
case 'coalition':{if(p.mode!=='parliamentary'||!Array.isArray(a.parties)||!a.parties.length||a.parties.length>p.parties.length||new Set(a.parties).size!==a.parties.length||a.parties.some(i=>!Number.isInteger(i)||i<0||i>=p.parties.length))throw Error('Недопустимая коалиция');g.coalition=[...a.parties].sort((x,y)=>x-y);g.caretaker=coalitionSeats(p,g)<majority(p.lower);g.reformed=true;appointCabinet(g,p,day);recordCabinet(g,day,'Коалиция сформирована',g.coalition);note('сформирована коалиция (игровой сценарий)');break}
case 'confidence':{if(p.mode!=='parliamentary')throw Error('В президентской системе нет парламентского вотума доверия кабинету');if(g.lastConfidence!==undefined&&day-g.lastConfidence<7)throw Error('Повторный вотум через 7 игровых дней');g.lastConfidence=day;g.confidence++;if(coalitionSeats(p,g)<majority(p.lower)){g.caretaker=true;g.crises++;g.reformed=true;appointCabinet(g,p,day);n.stability=Math.max(0,n.stability-2);recordCabinet(g,day,'Кабинет потерял доверие',g.coalition);note('кабинет потерял доверие; временное правительство')}else{g.caretaker=false;note('парламент подтвердил доверие кабинету')}break}
case 'portfolio':{if(!Object.hasOwn(portfolios,a.portfolio)||!Object.hasOwn(priorities,a.priority)||g.caretaker)throw Error('Недопустимый мандат');g.cabinet[a.portfolio]=a.priority;note('мандат ведомства: '+portfolios[a.portfolio]);break}
case 'billIntroduce':{if(!Object.hasOwn(bills,a.key)||n.laws.includes(a.key)||g.bills[a.key]||g.caretaker)throw Error('Законопроект недоступен');g.bills[a.key]={stage:'lower',votes:[]};note('внесён законопроект: '+bills[a.key].name);break}
case 'billVote':{if(!Object.hasOwn(bills,a.key))throw Error('Неизвестный закон');const b=g.bills[a.key];if(!b||!['lower','upper'].includes(b.stage)||g.caretaker)throw Error('Нет голосования');if(legislativeHold(n,a.key,b.stage,day))throw Error('Чтение или слушание ещё продолжается');const committee=n.partyInstitutions?.committees?.[a.key];if(b.stage==='lower'&&committee?.status==='review'&&day<committee.due)throw Error('Комитет продолжает рассмотрение');const debate=b.debates?.[b.stage];if(debate&&day<debate.ready)throw Error('Дебаты продолжаются');const ch=b.stage==='lower'?p.lower:p.upper;const v=vote(p,g,ch,a.key,c.id,!!debate);b.votes.push({...v,chamber:ch.name});b.stage=!v.passed?'rejected':b.stage==='lower'&&p.upper?'upper':'assent';note(ch.name+': '+v.yes+' за, '+v.no+' против');break}
case 'billVeto':{if(judicialHold(n,a.key,'assent')||legislativeHold(n,a.key,'assent',day))throw Error('Процедура согласования продолжается');const b=Object.hasOwn(bills,a.key)?g.bills[a.key]:null,rule=constitutionalSystem(c.id);if(!rule?.review||!b||b.stage!=='assent'||b.review||g.caretaker)throw Error('Повторное рассмотрение недоступно');b.review={kind:rule.review,day};b.stage='reviewLower';note(rule.review==='veto'?'Президент вернул закон с возражениями':'Запрошено новое обсуждение обеими палатами');break}
case 'billReviewVote':{const b=Object.hasOwn(bills,a.key)?g.bills[a.key]:null,rule=constitutionalSystem(c.id);if(!rule?.review||!b||b.review?.kind!==rule.review||!['reviewLower','reviewUpper'].includes(b.stage)||g.caretaker)throw Error('Повторное голосование недоступно');const ch=b.stage==='reviewLower'?p.lower:p.upper;if(!ch)throw Error('Палата отсутствует');const v=vote(p,g,ch,a.key,c.id,true),required=rule.review==='veto'?Math.ceil(sum(ch.groups)*2/3):majority(ch);const passed=v.yes>=required;b.votes.push({...v,required,passed,chamber:ch.name,review:true});b.stage=!passed?'rejected':b.stage==='reviewLower'&&p.upper?'reviewUpper':rule.review==='veto'?'overridePassed':'assent';note(ch.name+': повторное голосование '+v.yes+' / '+required);break}
case 'billImplement':{if(judicialHold(n,a.key,'overridePassed')||legislativeHold(n,a.key,'overridePassed',day))throw Error('Процедурная проверка продолжается');const b=Object.hasOwn(bills,a.key)?g.bills[a.key]:null,law=bills[a.key];if(constitutionalSystem(c.id)?.review!=='veto'||!b||b.stage!=='overridePassed'||b.review?.kind!=='veto'||n.laws.includes(a.key)||n.budget<law.cost)throw Error('Исполнение закона недоступно');n.budget-=law.cost;n.stability=Math.min(100,n.stability+law.stability);n.laws.push(a.key);b.stage='enacted';note('Закон после преодоления вето вступил в действие: '+law.name);break}
case 'billAssent':{if(judicialHold(n,a.key,'assent')||legislativeHold(n,a.key,'assent',day))throw Error('Процедура согласования продолжается');if(!Object.hasOwn(bills,a.key))throw Error('Неизвестный закон');const b=g.bills[a.key],law=bills[a.key];if(!b||b.stage!=='assent'||n.laws.includes(a.key)||n.budget<law.cost||g.caretaker)throw Error('Закон не готов к утверждению или не хватает бюджета');n.budget-=law.cost;n.stability=Math.min(100,n.stability+law.stability);n.laws.push(a.key);b.stage='enacted';note('закон вступил в силу: '+law.name);break}
default:throw Error('Неизвестное действие правительства')}
n.government=g;const stage=g.bills?.[a.key]?.stage;if(stage&&stage!==oldStage)recordLegislativeStage(n,a.key,stage,day);return n}

export function recordCabinet(g,day,title,coalition){g.history??=[];g.history.unshift({day,title,coalition:[...coalition]});g.history=g.history.slice(0,24)}

// Alternative appointments identify offices and supporting groups, not invented people.
export function appointCabinet(g,p,day){const order=[...g.coalition].filter(i=>p.lower?.groups[i]>0).sort((a,b)=>p.lower.groups[b]-p.lower.groups[a]||a-b);const ministries={};if(!g.caretaker&&order.length){const slots=Object.keys(portfolios);for(let i=0;i<slots.length;i++)ministries[slots[i]]={party:order[i%order.length],day,replacements:0};}g.appointments={formed:day,premierParty:g.caretaker?null:order[0]??null,ministries};}
export function replaceAppointment(g,p,portfolio,day){g.appointments??={formed:day,premierParty:null,ministries:{}};const old=g.appointments.ministries[portfolio];const party=old?.party??(p.mode==='parliamentary'?g.coalition.find(i=>p.lower?.groups[i]>0)??null:null);g.appointments.ministries[portfolio]={party,day,replacements:(old?.replacements||0)+1};}

export const constitutionalSystems=Object.freeze({
  "USA": {
    "type": "Президентская федерация",
    "head": "Президент возглавляет исполнительную власть, не зависит от доверия Конгресса.",
    "legislature": "Палата представителей и Сенат; президентское вето преодолевается двумя третями каждой палаты.",
    "revision": "Статья V: две трети каждой палаты и ратификация тремя четвертями штатов (36 из 48 в 1936 году).",
    "review": "veto",
    "amendment": "states",
    "source": "https://www.archives.gov/founding-docs/constitution-transcript"
  },
  "FRA": {
    "type": "Парламентская республика",
    "head": "Президент избирается палатами совместно на семь лет; его акты требуют контрасигнатуры министра. Кабинет ответствен перед палатами.",
    "legislature": "Президент промульгирует закон и может потребовать нового рассмотрения обеими палатами.",
    "revision": "Статья 8 закона 25 февраля 1875: отдельные решения палат, затем абсолютное большинство совместного Национального собрания; республиканская форма защищена поправкой 1884 года.",
    "review": "reconsider",
    "amendment": "joint",
    "source": "https://www.elysee.fr/la-presidence/les-lois-constitutionnelles-de-1875"
  },
  "GBR": {
    "type": "Парламентская монархия",
    "head": "Монарх исполняет конституционные функции; кабинет политически зависит от Палаты общин.",
    "legislature": "Королевская санкция завершает законодательный процесс; акт 1911 ограничивает полномочия Палаты лордов.",
    "revision": "Нет единой кодифицированной конституции; конституционные изменения могут проводиться законами парламента.",
    "source": "https://www.parliament.uk/about/how/role/relations-with-other-institutions/parliament-crown/"
  },
  "CAN": {
    "type": "Федеративный парламентский доминион",
    "head": "Корона представлена генерал-губернатором; кабинет ответствен перед Палатой общин.",
    "legislature": "Федеральный парламент включает Корону, Сенат и Палату общин.",
    "revision": "В 1936 году важные изменения акта 1867 года ещё требовали участия британского парламента; современная процедура 1982 года не применяется.",
    "source": "https://www.justice.gc.ca/eng/csj-sjc/just/05.html"
  },
  "CHE": {
    "type": "Коллегиальная федерация",
    "head": "Семичленный Федеральный совет осуществляет исполнительную власть; президент избирается на год.",
    "legislature": "Национальный совет и Совет кантонов; конституция 1874 года предусматривает референдум.",
    "revision": "Конституционная ревизия требует согласия народа и кантонов. Полная референдумная механика не реализована.",
    "source": "https://www.bar.admin.ch/en/the-swiss-state-and-its-citizens-after-1848"
  },
  "SUN": {
    "type": "Советская однопартийная федерация",
    "head": "На 1 января действует Конституция 1924 года; ЦИК и СНК выполняют различные государственные функции.",
    "legislature": "Съезд Советов и ЦИК, без свободной многопартийной конкуренции.",
    "revision": "Конституция 1936 года относится к декабрю, а не к старту. Свободный парламентский процесс в игре отключён.",
    "source": "https://en.wikipedia.org/wiki/1924_Constitution_of_the_Soviet_Union"
  },
  "JPN": {
    "type": "Императорская конституционная монархия",
    "head": "По конституции Мэйдзи полномочия императора и министров отличаются от западной парламентской модели.",
    "legislature": "Имперский парламент состоял из Палаты представителей и Палаты пэров.",
    "revision": "Конституция 1889 года; послевоенная конституция не применяется. Специальные процедуры пока справочные.",
    "source": "https://www.ndl.go.jp/constitution/e/etc/c02.html"
  }
});
export function constitutionalSystem(id){return Object.hasOwn(constitutionalSystems,id)?constitutionalSystems[id]:null}
