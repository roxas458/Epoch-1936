// Starter registry: dates/statuses require further historical audit. Economic values are game balance, not archival statistics.
const rows=`USA|США|Вашингтон|pres|Франклин Рузвельт
GBR|Великобритания|Лондон|parl|Стэнли Болдуин
FRA|Франция|Париж|parl|Пьер Лаваль
DEU|Нацистская Германия|Берлин|nazi|Адольф Гитлер
SUN|СССР|Москва|auth|Иосиф Сталин
ITA|Италия|Рим|auth|Бенито Муссолини
JPN|Япония|Токио|auth|Окада Кэйсукэ
CHN|Китайская Республика|Нанкин|auth|
POL|Польша|Варшава|auth|
ESP|Испания|Мадрид|parl|
PRT|Португалия|Лиссабон|auth|
AUT|Австрия|Вена|auth|
CZE|Чехословакия|Прага|parl|
HUN|Венгрия|Будапешт|auth|
ROU|Румыния|Бухарест|parl|
BGR|Болгария|София|auth|
YUG|Югославия|Белград|auth|
GRC|Греция|Афины|parl|
TUR|Турция|Анкара|auth|
ALB|Албания|Тирана|auth|
NOR|Норвегия|Осло|parl|
SWE|Швеция|Стокгольм|parl|
FIN|Финляндия|Хельсинки|parl|
DNK|Дания|Копенгаген|parl|
ISL|Исландия|Рейкьявик|parl|
EST|Эстония|Таллин|auth|
LVA|Латвия|Рига|auth|
LTU|Литва|Каунас|auth|
NLD|Нидерланды|Гаага|parl|
BEL|Бельгия|Брюссель|parl|
LUX|Люксембург|Люксембург|parl|
CHE|Швейцария|Берн|parl|
IRL|Ирландское Свободное государство|Дублин|parl|
AND|Андорра|Андорра-ла-Велья|other|
MCO|Монако|Монако|other|
LIE|Лихтенштейн|Вадуц|other|
SMR|Сан-Марино|Сан-Марино|auth|
VAT|Ватикан|Ватикан|other|
CAN|Канада|Оттава|parl|
AUS|Австралия|Канберра|parl|
NZL|Новая Зеландия|Веллингтон|parl|
ZAF|Южно-Африканский Союз|Претория|parl|
MEX|Мексика|Мехико|pres|
GTM|Гватемала|Гватемала|auth|
SLV|Сальвадор|Сан-Сальвадор|auth|
HND|Гондурас|Тегусигальпа|auth|
NIC|Никарагуа|Манагуа|pres|
CRI|Коста-Рика|Сан-Хосе|pres|
PAN|Панама|Панама|pres|
CUB|Куба|Гавана|pres|
HTI|Гаити|Порт-о-Пренс|pres|
DOM|Доминиканская Республика|Санто-Доминго|auth|
COL|Колумбия|Богота|pres|
VEN|Венесуэла|Каракас|auth|
ECU|Эквадор|Кито|auth|
PER|Перу|Лима|auth|
BOL|Боливия|Сукре|pres|
PRY|Парагвай|Асунсьон|pres|
URY|Уругвай|Монтевидео|auth|
ARG|Аргентина|Буэнос-Айрес|pres|
BRA|Бразилия|Рио-де-Жанейро|pres|
CHL|Чили|Сантьяго|pres|
EGY|Египет|Каир|parl|
ETH|Эфиопия|Аддис-Абеба|other|
LBR|Либерия|Монровия|pres|
IRN|Иран|Тегеран|auth|
IRQ|Ирак|Багдад|parl|
SAU|Саудовская Аравия|Эр-Рияд|other|
YEM|Йемен|Сана|other|
OMN|Маскат и Оман|Маскат|other|
AFG|Афганистан|Кабул|other|
NPL|Непал|Катманду|other|
BTN|Бутан|Пунакха|other|
THA|Сиам|Бангкок|auth|
MNG|Монголия|Улан-Батор|auth|
TUV|Тувинская Народная Республика|Кызыл|auth|
TIB|Тибет (де-факто)|Лхаса|other|
MAN|Маньчжоу-го (зависимое государство)|Синьцзин|auth|
PHL|Содружество Филиппин|Манила|pres|
IND|Британская Индия|Нью-Дели|dep|
DAN|Вольный город Данциг|Данциг|auth|
LKA|Цейлон|Коломбо|dep|
HKG|Гонконг|Виктория|dep|
CYP|Кипр|Никосия|dep|
MLT|Мальта|Валлетта|dep|
JAM|Ямайка|Кингстон|dep|
GHA|Золотой Берег|Аккра|dep|
NGA|Нигерия|Лагос|dep|
KEN|Кения|Найроби|dep|
GMB|Гамбия|Батерст|dep|`;
export const countries=Object.fromEntries(rows.split('\n').map(line=>{const [id,name,capital,system,leader]=line.split('|');return [id,{id,name,capital,system,leader}]}));
export const systems={nazi:'Нацистская однопартийная диктатура',pres:'Президентская республика (модель)',parl:'Парламентская система (модель)',auth:'Авторитарная система (модель)',other:'Особая система (не моделируется)',dep:'Зависимая территория'};
export const parties=['Социал-демократы','Либералы','Консерваторы','Прочие'];
export const laws={education:{name:'Расширение образования',cost:18,stability:4,votes:[1,1,0,1]},health:{name:'Доступное здравоохранение',cost:24,stability:5,votes:[1,1,0,0]},infrastructure:{name:'Общественная инфраструктура',cost:20,stability:3,votes:[1,1,1,0]}};
