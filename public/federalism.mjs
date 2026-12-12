// Historical reference, separate from optional fictional local budget decisions.
export const federalProfiles=Object.freeze({
  "USA": {
    "type": "Федерация",
    "count": "48 штатов, федеральный округ и территории",
    "federal": "Общенациональные финансы и межштатная торговля; конституционно перечисленные полномочия.",
    "local": "Штаты имеют собственные конституции, губернаторов и законодательные органы.",
    "source": "https://www.archives.gov/founding-docs/constitution-q-and-a",
    "localType": [
      "Штат"
    ],
    "council": "Законодательное собрание штата"
  },
  "CAN": {
    "type": "Федеративный доминион",
    "count": "9 провинций, Юкон и Северо-Западные территории; Ньюфаундленд ещё вне Канады.",
    "federal": "Федеральные компетенции по акту 1867 года; территории управляются по федеральному законодательству.",
    "local": "Провинции имеют законодательные собрания; местные вопросы, собственность, образование с конституционными оговорками.",
    "source": "https://laws.justice.gc.ca/eng/const/FullText.html",
    "localType": [
      "Провинция"
    ],
    "council": "Провинциальное законодательное собрание"
  },
  "AUS": {
    "type": "Федерация",
    "count": "6 штатов и федеральные территории.",
    "federal": "Перечисленные полномочия федерального парламента по Конституции 1901 года.",
    "local": "Штаты сохраняют собственные парламенты и исполнительные органы.",
    "source": "https://peo.gov.au/understand-our-parliament/how-parliament-works/the-australian-constitution/the-australian-constitution-online/overview",
    "localType": [
      "Штат"
    ],
    "council": "Парламент штата"
  },
  "CHE": {
    "type": "Федерация",
    "count": "22 кантона по историческому конституционному счёту; 25 единиц, включая 6 полукантонов. Юра входит в Берн.",
    "federal": "Федеральные полномочия ограничивают суверенитет кантонов в предусмотренных конституцией сферах.",
    "local": "Кантональные органы, собственные конституции и бюджеты; формы представительства различаются.",
    "source": "https://academic.oup.com/publius/article/49/1/138/4259427",
    "localType": [
      "Кантон",
      "Полукантон"
    ],
    "council": "Кантональный орган"
  },
  "SUN": {
    "type": "Формально федерация, централизованное однопартийное управление",
    "count": "7 союзных республик на 1 января 1936; автономии внутри республик.",
    "federal": "Союзный бюджет и общие принципы хозяйственного управления по Конституции 1924 года.",
    "local": "Съезды Советов, ЦИК и СНК республик в рамках однопартийной системы; свободные региональные выборы не моделируются.",
    "source": "https://en.wikisource.org/wiki/Constitution_of_the_Soviet_Union_(1924)",
    "localType": [],
    "council": ""
  },
  "FRA": {
    "type": "Унитарная республика",
    "count": "Департаменты и коммуны; современные административные регионы не переносятся в 1936 год.",
    "federal": "Центральная власть и назначаемые префекты.",
    "local": "Генеральные советы департаментов и местные администрации, не парламенты субъектов федерации.",
    "source": "https://www.senat.fr/connaitre-le-senat/lhistoire-du-senat/dossiers-dhistoire/la-loi-municipale-de-1884/1871-les-loi-fondatrices.html",
    "localType": [],
    "council": ""
  }
});
export const sovietAutonomies=Object.freeze({date:'1936-01-01',parent:'РСФСР',names:['Башкирская АССР','Бурят-Монгольская АССР','Дагестанская АССР','Карельская АССР','Крымская АССР','Татарская АССР','Чувашская АССР','Мордовская АССР','Удмуртская АССР','Якутская АССР','Казакская АССР','Киргизская АССР','АССР немцев Поволжья'],source:'https://www.worldstatesmen.org/Russian_SFSR_rep.html',note:'Выборочный перечень автономных республик; не новые экономические единицы. Казакская и Киргизская АССР стали союзными республиками в декабре 1936 года.'});
export const regionalPlans=Object.freeze({balanced:{name:'Сбалансированный бюджет',rate:.70},services:{name:'Общественные услуги',rate:.85},reserve:{name:'Накопление резерва',rate:.55}});
export function regionalAuthority(r){const p=federalProfiles[r.country];return p?.localType.includes(r.type)?p:null}
export function adoptRegionalBudget(s,r,u,plan){if(!regionalAuthority(r)||!Object.hasOwn(regionalPlans,plan)||u.council?.adopted!==null&&s.day-u.council.adopted<30)throw Error('Региональный бюджет недоступен или ещё действует предыдущий план');u.council={plan,adopted:s.day};}
export function regionalSpendingRate(u){return u.council?.adopted!==null&&Object.hasOwn(regionalPlans,u.council?.plan)?regionalPlans[u.council.plan].rate:u.policy==='services'?.85:u.policy==='growth'?.55:.70}
