# Epoch 1936 — 1.0.0 RC8

Браузерная историческая глобальная стратегия с ежедневной симуляцией государств, экономикой, институтами, дипломатией, исторической картой и сетевыми кампаниями. Node.js 18+; зависимости не требуются для базового запуска.

## Запуск
1. `npm start`
2. Открыть http://localhost:3000 . Для игры по сети все игроки должны открыть адрес одного запущенного сервера. Ведущий создаёт комнату, выбирает страну и нажимает «Войти». Другие игроки вводят код и выбирают свободную страну.
3. `npm test` проверяет ядро и API.

## Что реализовано
Реестр государств и ряда зависимых территорий, календарь с 1 января 1936, условный бюджет и налоги, законы и парламентские голосования в упрощённых системах, условные выборы, дипломатические отношения, сохранение одиночной игры, серверные комнаты с синхронизацией через HTTP. Сетевая сессия хранится в памяти до перезапуска; авторизация, восстановление соединения и постоянная БД отсутствуют. Публичная альфа предназначена для ограниченного тестирования.

## Геоданные
Загрузка снимка Year=1936, Type=POLITY из Aligned Cliopatria v1.2 (UC Merced GIS Center), по публичному ArcGIS API. Источник: https://github.com/ucmerced-giscenter/cliopatria ; исходный набор: https://github.com/Seshat-Global-History-Databank/cliopatria ; Bennett et al., Scientific Data 12, 247 (2025), CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Данные в архив НЕ включены: наличие снимка и ответ API не проверены. Можно импортировать проверенный GeoJSON Polygon/MultiPolygon через кнопку или положить в public/map.geojson. Проекция эквидистантная цилиндрическая. Дата, полнота колоний, границы, соответствие игровых ID требуют аудита. Импорт не подтверждает историческую точность автоматически.

## Ограничения
Исторический реестр предварительный; классификация систем упрощена. Партии, места, законы, выборы каждые 90 игровых дней, бюджет и стабильность — условные значения, не архивные данные. Нет полноценного кабинета министров, реального расписания выборов, административных провинций, ИИ, полноценной мировой экономики и исторических событий. Дизайн и название самостоятельные, материалы HOI4 не используются.

## 0.2.0 — Historical World Map
Встроен оригинальный архив PMTiles снимка 1936 (Aligned Cliopatria v1.2, 719138 байт, 699 полигональных записей) и исходные точки подписей. Геометрия не изменялась; подписи локализованы в интерфейсе. CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ ; источник https://github.com/ucmerced-giscenter/cliopatria ; научная публикация https://doi.org/10.1038/s41597-025-04516-9 . MapLibre и PMTiles загружаются из публичного сайта источника. Карта представляет снимок года, а не проверенные границы 1 января: в частности имеются территории испанских националистов. Полнота колоний и соответствие игровому реестру требуют аудита. Германия отображается как «Нацистская Германия», с отдельной классификацией диктатуры. Добавлены режим политических систем, полноэкранный обзор, столицы и интерактивные подписи. Столицы — предварительные координаты, не административные провинции. Старое описание геоданных выше относится к 0.1.0.

## 0.3.0 — Historical Provinces & Cities
119 записей административных единиц в 7 государствах (США, Канада, Австралия, СССР, Польша, Германия, Франция), 188 городских записей, включая центры регионов и 69 дополнительных городов. Это неполный каталог, возможны совпадения городских записей (например Варшава как центр двух единиц). Координаты округлены; региональные полигоны не добавлены. Исторические названия и статус предварительные; изменения после 1 января 1936 пока не симулируются. Источники переписных значений: US Census Bureau (1930) https://www.census.gov/library/publications/1931/dec/1930a-vol-01-population.html ; Statistics Canada (1931) https://www65.statcan.gc.ca/acyb02/1967/acyb02_19670184001a-eng.htm ; для Польши справка https://stat.gov.pl/en/news/89-years-ago-on-december-9-1931-the-statistics-poland-conducted-the-second-general-census%2C68%2C1.html ; отсутствующие числа не подменяются догадками. Региональные гражданские инвестиции — условная механика, не исторические экономические показатели. Данные регионов синхронизируются сервером в сетевой игре через существующую модель действий.

## 0.4.0 — Advanced Government & Parliament
Добавлены отдельные панели правительства и парламента, начальные исторические профили США, Великобритании, Франции и Германии, многоэтапное принятие гражданских законов, коалиции, вотумы доверия, временный кабинет, мандаты гражданских ведомств, серверная валидация и ленивая миграция сохранений. Исторические профили не являются полными кабинетами. США: https://history.house.gov/Congressional-Overview/Profiles/74th/ и https://www.senate.gov/about/parties-leadership/party-division.shtml ; Великобритания: https://www.gov.uk/government/history/past-prime-ministers/stanley-baldwin и https://researchbriefings.files.parliament.uk/documents/CBP-7529/CBP-7529.pdf ; Франция: https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/juniors/histoire/1918-1945-de-l-entre-deux-guerres-a-leffondrement-de-la-iiie-republique . Модель голосований условная, британская верхняя палата и обе французские палаты имеют условный состав; британская нижняя палата укрупнена по группам. Остальные страны используют обобщённую модель или информационную панель. Правила вето, роспуска, конституционных поправок, полный исторический календарь и смена должностных лиц не реализованы. Мандаты сохраняются, но пока не влияют на экономику. Переходы парламентов после выборов отложены; для подробных профилей старое действие выборов отключено, чтобы не расходился состав. Сетевые комнаты по-прежнему хранятся в памяти.

## 0.4.1 — Fullscreen UI & Real-Time Architecture
Карта занимает весь viewport; панели стран, управления и хроники сворачиваются. Полноэкранный режим всего приложения доступен по кнопке ⛶; браузеры требуют действие пользователя. Одиночная игра идёт автоматически (скорость 1 = 1 игровой день за 2 секунды); пробел/пауза, скорости 1–5. Сетевая комната стартует на паузе, ведущий управляет общим серверным временем; тик не зависит от клиентских запросов. Сетевые комнаты по-прежнему непостоянны, неактивные удаляются спустя 6 часов. Ограничена компенсация длительных пауз/сна процесса. Панели не перерисовываются на каждый тик, HUD обновляется отдельно. Модули: dom, map-ui, government-ui, regions-ui, clock, room-engine, world, government, regions. Германия: отдельный верхний слой для исторических полигонов с именами Nazi Germany и другими псевдонимами; подпись перенесена с исходной точки в Восточной Пруссии в центральную Германию; цвет более контрастный. Геометрия не подменена приблизительными контурами. Визуальная проверка браузером требуется. 

## 0.4.2 — Complete World Map Replacement
Основной источник: CShapes 2.0 (Schvitz, Rüegger, Girardin, Cederman, Weidmann, Gleditsch, 2022), https://icr.ethz.ch/data/cshapes/ , CC BY-NC-SA 4.0 https://creativecommons.org/licenses/by-nc-sa/4.0/ . Геоданные и производный снимок распространяются отдельно от исходного кода по этой лицензии, только для некоммерческого использования. Снимок на 1936-01-01 выбирается при сборке из официального GeoJSON или зеркала ArcGIS/OGC. Нормализация имён и метаданных без рисования вымышленных границ. Сборка блокируется, если не получен набор минимум 100 территорий или геометрия не проходит контроль Берлина, Кёнигсберга, Вены и столиц других государств. Это проверки выборки, не доказательство абсолютной точности всех границ. Полнота колоний зависит от источника; не все территории имеют игровые ID. Для повторной загрузки `npm run map:prepare`; удалить сгенерированный public/cshapes1936.geojson для принудительного обновления. Прежний Cliopatria сохранён как явный резервный режим. Рельеф, реки и озёра отдельными слоями пока не добавлены. Публичная версия должна оставаться некоммерческой, иначе требуется другая лицензия или согласие правообладателей.

## 0.5.0 — Global Economy & Society
Модуль economy.mjs: раздельные гражданские отрасли, налоговая база, государственные расходы, долг, динамика запасов, глобальный условный рынок трёх категорий товаров, цены, занятость, благосостояние, сценарное население для 25 стран, отчёт каждые 30 дней (до 36). Остальные страны получают общую игровую модель с неизвестным населением. Числа — параметры баланса, не архивная статистика. Торговля выполняется через условный мировой рынок (не двусторонние соглашения). Игрок может изменять бюджетные доли, налоговую ставку, развивать отрасли, задавать импорт/экспорт и погашать долг. Все расчёты общие для локальной игры и сервера; старые сохранения получают экономические поля без сброса казны. В интерфейсе три вкладки: экономика, торговля, общество. Внешний вид карты 0.4.2 сохранён. Не реализованы исторические ВВП, валюты, реальные торговые соглашения и демографическая детализация. 

## 0.6.0 — Political Evolution
Автоматический календарь выборов нижней палаты (6 дат 1936 года, плюс условные сроки для других стран), исторические группы Испании, Швеции, Бельгии, Норвегии, текущий игровой состав палат, сохранение результатов, конституционные поправки с условным порогом 2/3 в каждой палате и отдельным утверждением. Поддержка партий — абстрактная игровая модель, не исторический опрос, а результаты — пропорциональное распределение условных индексов, не воспроизведение национальных избирательных систем. Не моделируются выборы главы государства, верхних палат, реальные избирательные округа и смена персональных должностных лиц; некоторые составы условные. Поправки — сохранённые институты сценария, пока без самостоятельных экономических эффектов. Миграция старых сохранений не сбрасывает казну и законы. Источники указаны в календаре и профилях. 

## 0.7.0 — International Relations
Дипломатические предложения с согласием получателя, сроки и отзыв, четыре вида гражданских соглашений, поставки товаров по текущей условной цене с переносом денег и запасов, автоматические ответы незанятых стран, Лига Наций с предварительным составом на январь 1936, уведомление о выходе через 730 дней, условные гражданские конференции и голосования, режим карты отношений. Исторические источники: https://history.state.gov/historicaldocuments/frus1919Parisv13/ch10subch1 и https://treaties.un.org/Pages/Content.aspx?path=DB%2FLoNOnline%2FpageIntro_en.xml . Членство не обновляется по историческим событиям автоматически. Конференции — модель рекомендаций, не историческая юридическая процедура; ИИ отвечает на предложения, но самостоятельно не инициирует их. Представительства и экономическое сотрудничество — статусы договоров с небольшим эффектом отношений, не полноценные посольства или таможенные союзы. Сетевые действия проверяются сервером, страны игроков защищены от автоматического ответа. Старые сохранения мигрируют без сброса.

## 0.8.0 — Living World & Historical Simulation
Модуль living-world.mjs: детерминированные решения незанятых государств, распределение гражданских расходов, торговые заказы, инвестиции, погашение долга и ограниченная налоговая политика. Экономический обзор раз в 30 дней со сдвигом по странам; дипломатические инициативы раз в 120 дней со сдвигом. ИИ не принимает решений за игрока; в сетевой игре используются занятые страны сервера. Временные парламентские кабинеты ИИ могут восстановить большинство. Кризисы и восстановление по условным порогам долга, дефицита и безработицы; до 100 записей мировых новостей, фильтры. Пять исторических событий 1936 года с источниками, два изменения британского монарха по календарю. Исторические денежные события и телевещание информационные, не меняют игровые бюджеты. Исторический календарь неполный и не моделирует территориальные изменения или войны; решения ИИ абстрактные, а не исторические стратегии. Миграция старых сохранений не повторяет прошлые события, но восстанавливает имя британского монарха. Сетевые комнаты по-прежнему непостоянны.

## 0.9.0 — Advanced Regional Simulation
119 региональных симуляций, 208 городских записей (включая административные центры), местные бюджеты и государственные трансферты, гражданские проекты с длительностью 45–60 дней, местная политика, выпуск, модельная урбанизация и консервативная внутренняя миграция. Региональные доходы — распределение части уже учтённых национальных расходов, выпуск распределяется без двойного счёта. Родительская единица с вложенными регионами трактуется как остаточная модельная область. Население без переписи — условная оценка, исходные переписные данные не перезаписываются. Миграция внутри каталога не меняет национальную численность; национальная демография пока отдельная модель. ИИ управляет только незанятыми странами. Экономический режим карты. Скрипт prepare-regions запрашивает исторические полигоны США на 1936-01-01 из Atlas of Historical County Boundaries (Newberry Library, https://publications.newberry.org/ahcb/pages/United_States.html ; CC BY-NC-SA), проверяет 51 регион и контрольные столицы; при сбое оставляет точки. Границы других стран, историческая железнодорожная сеть и точные региональные ВВП пока не реализованы. Гражданская инфраструктура представлена условными индексами. Сохранения мигрируют без сброса национального бюджета.

## 0.10.0 — Advanced Multiplayer
Публичные комнаты в браузере, приватные комнаты по коду (не пароль), лобби, выбор и смена страны до начала, готовность, старт ведущим, до 12 игроков и 8 наблюдателей на комнату, до 40 комнат. Наблюдатели не могут изменять симуляцию. Ключи восстановления хранятся локально в браузере; место сохраняется до удаления комнаты. Чат из восьми готовых фраз, без произвольного текста, ограничение 3 секунды. Запросы состояния требуют ключ, условный опрос раз в секунду не передаёт неизменившийся снимок. Сервер сохраняет комнаты каждые 15 секунд атомарным переименованием в .room-saves/rooms.json либо ROOM_SAVE_DIR, при SIGTERM — дополнительное сохранение. Файл содержит секреты, не публикуется и не выдаётся HTTP. Восстановленные комнаты стартуют на паузе. На бесплатном Render диск эфемерный: восстановление после redeploy/перезапуска экземпляра не гарантировано; для надёжного хранения требуется постоянный диск/БД. Комнаты удаляются после 6 часов неактивности. Нет аккаунтов, паролей, WebSocket, межсерверной синхронизации и полноценного произвольного чата. Неограниченное восстановление не гарантируется. 

## 0.11.0 — Alternative History & Dynamic Scenarios
Три сценария на 01.01.1936: классический, экономическое восстановление, международное сотрудничество. Альтернативные стартовые параметры условны. Сценарий выбирается при создании одиночной партии или комнаты. Три гражданские национальные программы с затратами и завершением через 90–120 дней; цепочка обзора и повторной оценки через 60 дней, событие дефицита, сроки решений и автоматический ответ незанятых стран. Четыре динамические национальные цели, история решений. Исторический календарь дополнен коронацией Георга VI и открытием моста Золотые Ворота. Источники в событиях. Сохранения мигрируют без сброса. Программы не являются национально-специфическими историческими планами; сценарии используют одну карту и дату, не моделируют войны, изменение границ или полный исторический календарь. Международное сотрудничество пока меняет стартовые экономические параметры, а не создаёт договоры. 

## 0.12.0 — Engine & Interface Overhaul
Новое стартовое меню с выбором государства и сценария, старт на паузе, переход к сохранениям и сетевой игре. Настройки сохраняются локально: две темы, размер интерфейса, подписи карты, сокращённые анимации, опциональный синтезированный звук кнопок. Переработаны общие стили панелей и мобильное размещение. Четыре упрощённые исторические эмблемы-флага (Франция, Польша, Швеция, Дания), остальные обозначены кодом; источник исторических дат https://www.crwflags.com/FOTW/FLAGS/xf_d8-yy.html . График последних 12 месячных отчётов с переключением показателя. Кэш списка стран, проверка неизменности цвета карты, пороговое обновление маркеров, отсрочка полной перерисовки при работе с полями. Геометрия CShapes не изменена. Не заменён графический движок, нет полного набора флагов, рельефа, музыкального сопровождения, измеренных показателей FPS или полноценного браузерного тестирования.

## 0.13.0 — Global Content Expansion
9 дополнительных зависимых территорий Британской империи (не независимые государства), исторические названия и административные центры; источник https://hansard.parliament.uk/Commons/1932-04-12/debates/822b02dd-8107-4d7a-9151-83488b8501be/TradeAndCommerce . Привязка по историческим именам CShapes, геометрия не изменена; наличие отдельного полигона для каждой территории не гарантируется. 47 префектур Японии, население переписи 1935 года округлено до тысяч, точки административных центров, не полигоны. 10 дополнительных городских записей, заменены три дублирующихся записи. Источник https://www.stat.go.jp/data/nenkan/71nenkan/zenbun/jp71/book/pageindices/index77.html . Три уточнённых профиля правительств доминионов с условными составами палат. Пять гражданских исследований, образовательное финансирование, три гражданских закона с однократным эффектом, научный обмен при действующем соглашении, автоматические исследовательские решения ИИ. Национальные профили описательные. Миграция добавляет недостающие территории, регионы и поля без сброса старых бюджетов. Старые условные партийные группы доминионов могут получить новые названия; исторические составы не реконструируются. Карта границ, полная история кабинетов и технологическая экономика остаются неполными.

## 1.0.0-beta.1 — Global Stabilization
Проверка сохранений перед заменой текущего мира, ограничение производственных мощностей, исправление округления цен и заказов, уточнение базового баланса занятости, лимиты дипломатических записей и однократное выделение ID только после проверки предложения. Ведущий может ставить комнату на паузу без занятого государства. Ошибка одной комнаты останавливает её часы, не весь сервер. Периодическое обновление панелей каждые 7 игровых дней, отложенная перерисовка при редактировании или клике, проверка устаревших сетевых ответов. Статические ресурсы перепроверяются браузером. Добавлены тесты 1900 игровых дней на каждый из трёх сценариев, инварианты, восстановление сохранений, ограничения действий и изоляция сбоя комнаты. Это бета, не завершённый релиз: полноценные браузерные, визуальные, мобильные и нагрузочные тесты остаются необходимыми; постоянное хранилище бесплатного Render не гарантируется. Геоданные не заменены. 

## 1.0.0-beta.2 — Campaign & Parliament Redesign
Одна управляемая страна в одиночной игре, отдельное состояние просматриваемой страны; карта и список позволяют изучать другие страны без управления ими. ИИ сохраняет контроль над всеми незанятыми странами; сохранения хранят страну игрока. Сетевой сервер сохраняет прежнюю проверку ключа и страны. Пять основных разделов командной панели, тематические подвкладки, поиск государства при старте, полукруглые диаграммы с отдельной точкой на место и подсветкой групп. Исторические результаты нижних палат GBR, CAN, SWE, NOR, DNK по последним выборам до 1936 года; источники в party-data.mjs. Верхние палаты условные; другие профили остаются частичными, неизвестные партии маркируются модельными группами. При миграции пяти изменённых профилей старая история выборов архивируется, актуальные группы обновляются, незавершённые законопроекты закрываются; бюджет и принятые законы сохраняются. Интерфейс требует браузерной проверки; это не полный всемирный партийный каталог.

## 1.0.0-beta.3 — Political & Visual Overhaul
Four historical election profiles (Netherlands 100, Finland 200, Australia 74 according to the national election archive, New Zealand 80). Sources in party-data.mjs; parliamentary groupings and upper chambers may be simplified. Consistent party-specific UI colors, smaller seat markers, chamber metrics, separate chamber/coalition/law subviews, expandable politics workspace, cabinet history and six additional simplified flag marks. Leader tiles use initials, not verified portraits. Historical party colors are UI choices, not official branding. No full worldwide party catalogue, real electoral districts, portrait assets or browser validation. Old changed political profiles migrate using the existing history archive, with budgets and laws retained.

## 1.0.0-beta.4 — Immersive National Gameplay
National overview with live task routing, own-country alert counter, 12 country-specific fictional civilian programs and generic fallback, monthly civil ministry effects and reports. Budget audit pays debt from available cash; education, health and infrastructure mandates provide bounded effects, paused for caretaker cabinets. Ireland and Belgium historical lower chamber profiles (election results with disclosed grouping, not exact January 1936 rolls). New programs are player-started, not automatic AI decisions. Portraits and full historic minister rosters remain absent. No browser or load testing. Existing save migration adds new fields and archives replaced political profiles.

## 1.0.0-beta.5 — Historical Immersion & World Map Overhaul
Natural Earth 1:110m lakes, rivers and elevation points, independently downloaded and validated during build (public domain). Physical mode and hydrology toggle, explicit fallback on missing data, modern geography disclaimer. Historical CShapes polygon geometry and Newberry US administrative polygons unchanged. Physical mode shows points of elevation, not continuous raster relief or 3D terrain. Improved atlas labels, menu and news style, five additional simplified flag marks, historical overview on national panel. No new historical administrative boundaries or verified portrait images; party catalogue unchanged. Browser visual verification remains outstanding.

## 1.0.0-beta.6 — Deep Political Simulation
Civil parliamentary gameplay: 7-day coalition proposals, consent and majority checks, expiry, optional three-day debates, minister role replacement with 30-day cooldown, aggregate fictional support changes and bounded monthly history. Party priorities are abstract game parameters, not real platforms or ideological predictions. Existing instant coalition action retained for AI/legacy tests; normal UI uses negotiations. Debates optional. Czech Statistical Office election 1935: 300 seats in 12 published groups (not all individual parties); simplified cabinet, no historical Senate reconstruction. Source: https://csu.gov.cz/docs/107508/69384eaf-5829-ebb1-b2b1-51ed74861887/4219rr15.pdf. Other profiles unchanged. Browser validation remains outstanding.

## 1.0.0-beta.7 — Advanced Economy & Society
Three weighted tax categories replace the existing single revenue calculation, fiscal expenditure breakdown, pension costs and welfare, bounded public borrowing (cash/debt increase equally), debt-service coefficient, aggregate public/private production shares (no duplicate output), modeled workforce groups, literacy index, monthly inflation/history, output ranking and economic charts. Legacy tax changes, including AI, update all categories. 14 historical currency labels are reference only; source https://fraser.stlouisfed.org/title/rand-mcnally-bankers-directory-105/first-1936-edition-598424/content/fulltext/rmbd_1936first_01_introductorymaterial . No real exchange rate system, deposit banking, individual firms or historical social-class census. Monetary values are fictional units. Credit policy is a scenario coefficient, not real interest-rate advice. Existing saves preserve balance and add new fields. Browser testing remains necessary.

## 1.0.0-beta.8 — Advanced Diplomacy & International Relations
Civil multilateral initiatives (education, health, statistics, civilian trade), voluntary invitations and explicit activation, bounded 180-day membership, funded reports, three-party civilian mediation, counteroffers changing duration while retaining trade direction, representation directory, own-country alerts, game-only agreement completion index. Additional League conference topics and abstention counts. AI does not answer for player countries. No military alliances, coercive sanctions, real-world reputational ratings or historical organization reconstruction. Existing League membership remains preliminary. New fields migrate without removing treaties. Browser and multiplayer load testing outstanding.

## 1.0.0-beta.9 — Advanced Regional & Population Simulation
25 Swedish historical administrative records (24 counties and Stockholm city), 8 additional city records, based on SCB historical yearbook catalogue: https://www.scb.se/hitta-statistik/aldre-statistik/innehall/statistisk-arsbok-1914-2014/ . No new historical census figures or polygons; Stockholm county seat is outside its administrative territory and excluded from duplicate municipal population. Municipal projects transport/utilities/housing use regional cash; city population is a subset of modeled regional urban population, not additional residents. Local tax settings redistribute the already accounted regional funding pool. Monthly demographic adjustments use national population changes, internal migration remains conservative. Municipal allocations are part of existing regional expenditure. Model population is not historical census; incomplete region coverage remains. Existing saves preserve budgets and add new fields. No individual residents, actual transit routes or elected local governments; browser testing outstanding.

## 1.0.0-beta.10 — Advanced Industry, Infrastructure & Technology
Individual fictional civilian enterprises (electric utilities, textile, clothing, food, construction materials), internal power/fabric stocks, production inputs consumed once and final output added once to existing goods supply. Operating cost integrated into fiscal operations. Empty initial enterprise catalog preserves legacy aggregate industry. One construction queue, up to 12 plants, three upgrade levels, separate research queue and five prerequisite-dependent technologies. Four civilian infrastructure categories with five levels; ports available for a conservative coastal-country list. Infrastructure is an abstract index, not a mapped network. AI builds a small civilian chain and researches when reserve allows. New industry tab and national task links. No military production, real engineering recipes, historical factory registry, actual transit routes, or historical output data. Browser testing remains necessary.

## 1.0.0-beta.11 — Advanced National AI & Living World
Five fictional civilian priorities selected from scenario indicators, monthly staggered decisions and 90-day planning review horizon (priority can change if indicators change), reserves, national program funding, targeted regional transfers, parliamentary bill progression, bilateral civilian trade proposals and voluntary international invitations. Existing AI remains active for other systems; no automatic actions for player countries. Four one-time dynamic milestones per nation, two sourced exhibition calendar entries. Corrected solo news controlled-country label and AI log refresh. No real-world policy prediction, historical geopolitical strategy, or measured performance improvement. Browser validation outstanding.

## 1.0.0-beta.12 — Advanced Historical Events & Alternative History
Four additional sourced historical entries: USA Fair Labor Standards Act (1938-06-25), Ireland's first president (1938-06-25), New Zealand social security bill (1938-08-11), Liège exhibition (1939-05-20). Historical head name only; no automatic constitutional reconstruction. Eight country-specific fictional civilian reform profiles and generic fallback, funded/deferred choices, delayed one-time effects, a follow-up after funded reform, recurring shortage events with cooldown and deadline, AI consent only for unclaimed nations, bounded national/world chronicles and save migration. No full alternate historical reconstruction; existing historical calendar remains fixed. This is not the full interface redesign; that is the next planned version. Browser and multiplayer load testing outstanding.

## 1.0.0-beta.13 — Complete Interface & Main Menu Overhaul
Separate full-screen main menu and campaign setup screens; historical map preview from the existing validated CShapes snapshot, country search by name/code/capital, historical profile, scenario description, explicit replacement confirmation, local save summary. New campaign HUD keeps own-country indicators separate from inspected nation; all 15 gameplay tabs retained, all workspaces can expand, technical map data controls moved to disclosure menu. New shell stylesheet and responsive layout; existing domain-specific component CSS retained. Keyboard focus, modal inert background, and failed load handling improved. No simulation or map geometry changes; preview geometry simplified only for rendering. No browser screenshot or verified visual test at publication. Beta 14 planned modular architecture refactor.

## 1.0.0-beta.14 — Modular Architecture Overhaul
Trusted simulation kernel, 16 built-in descriptors with explicit dependencies, module versions, stable daily phases and unique action ownership. Country catalogue separated; world.mjs is the backwards-compatible browser/server facade. Existing module functions remain intact. Migration reads unversioned saves and rejects unsupported future/unknown module versions. Optional synchronous event observer receives frozen action/phase metadata; it is not a persistent event bus and must not throw or mutate game state. Workspace registry replaces conditional panel routing. No external scripts or mod loading, multiplayer protocol unchanged, no performance gain claimed. Tests compare previous explicit simulation order against module dispatch. Browser testing still required.

## 1.0.0-beta.15 — Engine Optimization & Performance Overhaul
Prepared economy/living phases avoid repeated initialization on each day within a validated batch. Cached immutable goods/factory keys and map color expressions, regional layer updates only when relevant keys change, one dynamic color computation per country. Optional local phase profiler (not serialized; 15 phases), worker for historical menu preview with main-thread fallback, gzip-negotiated full multiplayer GET snapshots. Benchmark compares prepared and original migration path on identical simulation with three timed runs after warmup. No simulation worker, delta protocol, or verified browser FPS/memory improvement; no measured full Beta 14-vs-Beta 15 end-to-end speedup. Run npm run benchmark for local measurements. Browser testing remains necessary.

## 1.0.0-beta.16 — Advanced Multithreading & Network Engine
Single-player daily batches and actions run in a dedicated Web Worker using committed state snapshots. One in-flight job; failed transport falls back to a fresh copy; semantic errors do not retry. Campaign changes invalidate stale results, room transitions and saves wait for in-flight daily batches. Worker results still transfer full world snapshots (not persistent shared memory). Optional version-checked JSON deltas for authorized room GET requests, two bounded serialized snapshots per live room (1 MiB per snapshot), full response fallback for old/missing base or oversized patch, legacy clients supported, gzip retained. Reconnection reuses full authorized state; no automatic reconnect beyond polling. Worker thread, patch integrity, and synthetic eight-room load tests. No production concurrent-user benchmark, browser FPS or memory reduction measurement; browser testing remains necessary.

## 1.0.0-rc.1 — Global Stabilization & Quality Assurance
Release-candidate stabilization: transactional multiplayer command commits, recovery from malformed Worker output, same-revision full snapshot recovery, own-country labeling, workspace-local error boundary, map layer guards and bounded imported map file size, region search defaults. Adds automated RC checks for served module imports, Worker fallback, immutable rejected commands, authenticated HTTP delta/full-state equivalence and ten-year deterministic save round trips in three presets. Optional real Chromium smoke test: `npm test`, `npm install --no-save --package-lock=false playwright@1.58.2`, `npx playwright install chromium`, `npm run test:browser`. Covers menu, historical map, 15 tabs, action, clock, saves, mobile menu. Browser smoke test not claimed passed unless actual result observed. No broad economy rebalance or new mechanics. Historical data coverage remains partial, persistent network saves depend on server disk.

## 1.0.0-rc.2 — Gameplay Polish & Balance
Fixes menu preview function shadowing (including SVG click handlers), unavailable browser storage fallback, live allocation-sum validation, debt repayment input validation, trade supply/coverage readouts and disabled solo clock before choosing a country. Fiscal administration now depends on spending share; all four allocations affect expense, preserving the initial bill. AI market planning uses base production minus demand, 12-day stock target, 30-day planning horizon, reserve-constrained imports and surplus-only exports. Fictional coefficients, not historical economics. Adds three balance regressions, 360-day scenario diagnostics, and more explicit browser failure reporting. Existing saves preserve state, subsequent days use RC2 rules. No proof of complete economic balance or real-player multiplayer quality. Browser success must be confirmed from CI.

## 1.0.0-rc.3 — Historical Flags & Institutions
Historical archive separate from gameplay politics, new referenced records for USSR, France, Spain, Japan, Poland, Switzerland, Turkey, Hungary, Philippines, Romania and Luxembourg. Existing verified election profiles exposed as archive, unverified model seats not displayed as historical. USSR 1924 constitution, CEC and 1935 congress; no multiparty simulation. All country IDs have explicit flag status; 50 have a local schematic flag, sourced Commons image reference or British administrative flag (not colonial ensign). Missing historical flags explicitly show country code; Nazi symbols omitted in game presentation. Remote Commons assets may fail to load. Historic coverage incomplete; simulation retains separate fictional voting model. Sources and disputed counts noted in UI. Browser tests still required.

### RC3 flag coverage extension
87 of 90 entities have a referenced image or simplified vector. Ten dependent territories use the British administrative flag, not a verified local ensign. Bhutan had no documented national flag in 1936, Andorra's exact design is unresolved, and Germany uses a neutral country code. Remote image availability is not guaranteed. The historical archive remains distinct from the alternate-history mechanics.


### 1.0.0 RC4.1 — Historical Cabinets & Political Parties

- Dated, sourced civilian cabinet snapshots for GBR, CAN, NOR, NLD, NZL and ESP (partial portfolios, separate from simulated coalitions).
- Iceland: 1934 election results for both chambers, five parliamentary groups and migration version.
- Fixed missing historical module in HTTP static allowlist; added regression checks.


### 1.0.0 RC4.2 — Historical Political Database Expansion

- Ten historical political profiles across Europe, Asia and Latin America; three partial civilian cabinet snapshots (Turkey, Romania, Philippines).
- Historical party rosters do not imply seat distributions or cabinet membership.
- Fix header stacking order: navigation no longer overlays the File menu.
- Version label updated and regression checks extended.


### 1.0.0 RC4.3 — Global Historical Portraits & Political Personalities

- 19 biographical records across 8 countries; 17 archived portrait references, with original source and date where known.
- Reusable government and archive cards, age calculation, aliases, initials fallback and source links. External photos are loaded lazily; no AI-generated substitutes.
- Historical succession events for Latvia and Egypt, including migration of older campaigns; not a full alternative-history succession engine.


### 1.0.0 RC4.4 — Dynamic Governments & Historical Succession

- Four historical succession entries and four biographical records. Historical premier changes cannot overwrite alternative cabinets.
- Alternative parliamentary appointments track formation date, supporting group, portfolio and reshuffles; no invented names. Legislative elections do not replace presidential executives.
- Older saves migrate calendar version 4. Fixed RC4.3 archive syntax and added all-module syntax checks.


### 1.0.0 RC4.5 — Advanced Electoral & Parliamentary Simulation

- Separate US presidential and Senate election schedules, transition dates and bounded result histories. National support index and proportional Senate turnover are abstractions, not state-level Electoral College or actual Senate classes.
- Optional cabinet resignation and early lower-house election in Britain and Canada, with a 45-day model campaign, cooldown and cancellation of pending bills. Other systems retain their previous rules.
- Versioned save-compatible fields, validation, election UI and regression tests.


### 1.0.0 RC4.6 — Global Constitutional & Political Systems

- Seven sourced constitutional institution profiles, with distinct US veto and French reconsideration procedures. US override requires two-thirds of modeled full membership in both chambers; no presidential signature after override; implementation spends game budget once.
- US amendment ratification uses an explicitly modeled aggregate proxy (36 of 48 states required), not individual state legislatures; France uses separate majority votes and a modeled joint assembly. Other systems retain their existing abstractions.
- UI, action routing, AI continuation and regression coverage. No new historical power or regime-change simulation beyond the listed civilian procedures.


### 1.0.0 RC4.7 — Historical Federalism & Regional Governance

- 25 Swiss administrative records (19 full cantons and 6 half-cantons, no Jura), with seat coordinates and unknown census values. Six constitutional regional profiles and a separate Soviet autonomy reference.
- Optional regional budget decisions in US states, Canadian provinces, Australian states and Swiss cantons, with a 30-day review interval and no extra revenue pool. Historical officials and legislative seat counts are not invented.
- Existing municipal and regional budgets remain intact when restoring saves. New Swiss units use the existing regional model.


### 1.0.0 RC4.8 — Historical Economy & Population Database

- 17 archival statistical observations across ten countries, including 9 population records, US federal budget, manufacturing index, urbanization and US/UK unemployment. Dated and sourced; historical and modeled values separate.
- Six countries use 1935 population observations as approximate new-game baselines; old saves remain unchanged. Other economic balance parameters remain modeled.
- 22 additional historical currency labels from December 1935 exchange reporting. No historical conversion engine.
- Corrected stale regional migration test count from RC4.7.


### 1.0.0 RC4.9 — Historical World Database Completion

- 32 additional government profiles and 10 colonial administration references; 23 currency labels based on the January 1, 1936 US Treasury table. 11 named historical legislative institutions without invented seats.
- Per-country archival coverage report for every selectable country: government, cabinet, institution, seats, flag, portrait, currency, economy and regional catalogue. Reference status is not a guarantee of verified external assets.
- Existing simulation balance and regional geometry retained. Missing individual biographies, full cabinet rosters and source-by-source image audits remain open.


### 1.0.0 RC4.10 — Map-first Strategic Interface

- Original compact metal-style HUD, player flag, live economic metrics, icon-based command bar and map-first campaign start.
- Left management overlay, right country list, bottom-right interactive minimap using the existing historical geometry, viewport indicator and map controls. No extra map rendering engine or copied commercial assets.
- Restyled borders, labels, ocean, country colors and responsive layout; retains all game commands and tabs. True elevation terrain and sea-zone polygons are not part of this update.


### 1.0.0 RC4.11 — Advanced Terrain & HOI4-Inspired Map Rendering

- Optional GPU hillshade using Mapzen / Tilezen Terrarium elevation tiles (AWS Open Data), with mode-specific strength and source attribution. Real modern elevation reference; not historical terrain reconstruction, 3D meshes, forests or sea provinces. Remote tiles may be blocked or unavailable; flat political geometry is retained. Toggle off to reduce network and GPU work.
- Original map styling, shadowed borders, selected-country glow, country name size tiers, approximate label anchors for major countries and throttled hover descriptions. CShapes 1936 geometry and all gameplay systems unchanged.
- Terrain data: https://registry.opendata.aws/terrain-tiles/ ; provider credits: https://github.com/tilezen/joerd/blob/master/docs/attribution.md .


### 1.0.0 RC4.12 — Advanced Map Textures & Geographic Detail

- Five original deterministic 64x64 RGBA pattern images generated once in the browser, with independent texture and elevation toggles and reduced opacity for data-driven map modes. No external texture art downloads.
- Natural Earth 1:50m rivers, lakes and modern coastline with 1:110m fallback; named desert/plain/forest polygons when explicitly classified in the geographic-region source (50m, then 10m fallback). Approximate named geographic regions, not complete land-cover mapping or a 1936 reconstruction. Modern coastline is shown only in physical mode. Historical political geometry unchanged.
- River shadows, lake shorelines, restrained atmosphere, map UI and automated regression tests. Missing geographic source files explicitly degrade to existing flat geometry.


### 1.0.0 RC4.13 — Advanced Strategic Map & Province Rendering

- Natural Earth marine polygons (50m, 110m fallback), optional geographic overlay behind historical land, with hover names. These are modern named geographic areas, not military sea provinces or historical maritime jurisdictions.
- Existing historical US administrative polygons now scale their outline by zoom. Optional dashed Swiss guide lines derived from nearest administrative centers and clipped to the dated country geometry; these are explicitly NOT actual canton borders. No new administrative units or gameplay changes.
- Four sourced historical passenger railway connections shown as straight schematic city-to-city lines, not track geometry or a complete railway network. Sources in strategic-map.mjs.
- Collision reduction for country labels at rest, stronger selected borders, city and capital styling, color-coded minimap with selected country and viewport. Retains the 1936 snapshot and existing save schema.


### 1.0.0 RC4.14 — Complete HOI4-Inspired Interface Overhaul

- Original command-window design for all 15 existing tabs, shared outline symbols, live task briefing and bounded dismissible notifications. Campaign menu restyled; archival personality cards retain sources and missing-data states.
- Finance panels put live simulation first, historical records below; bilateral relation bars in diplomacy. Existing commands, access controls and save format retained.
- Persistent balanced/low graphics preset; low switches off terrain, texture, hydrography and sea overlays at selection, disables camera fly-to animations and decorative effects. Manual map controls remain available. Physical map mode still shows hydrology by design. No measured FPS gains claimed.
- Hidden workspace tick refresh uses HUD-only updates until reopened; open biographies retained on same-workspace rerenders. Browser and unit coverage extended.


### 1.0.0 RC4.15 — Advanced HUD & Interface Polish

- Eight current model resource indicators in a compact report, with descriptions and differences from the latest earlier monthly report where data exists. No fabricated trend or historic GDP claims.
- Persistent automatic/compact/wide management window presets, readable typography, diplomatic partner flag and identity, responsive HUD and accessible physical-key shortcuts (disabled in editable controls and dialogs).
- Corrected RC4.14 legacy settings expectation, kept hidden-workspace refresh deferred until reopening, retained game state and action permissions. New tests cover metrics and shortcut guards.


### 1.0.0 RC5 — Advanced Economic Simulation Overhaul

- Aggregate model real/nominal annualized output (GDP proxy), 30-day growth and inflation, relative purchasing-power currency index, real welfare, bounded banking deposits/loans/reserves, adjustable reserve ratio and rate-sensitive output. Values are not historical national accounts, actual FX quotes or individual bank balance sheets.
- World market price pressure includes unmet demand; actual daily import/export values and bilateral deliveries tracked separately without duplicate cash settlement. Existing external market clearing and shared settlement unit remain in place.
- Monthly economic stress/crisis tracking and rate review for AI-controlled countries. Compatible save migration; 36 monthly reports retained; new validation and regression tests. Fixes RC4.15 resource report browser timing.


### 1.0.0 RC5.1 — Advanced GDP & National Accounts

- Reconciled nominal and deflated GDP expenditure estimates; annualized daily flows, GDP per capita when population exists, private investment proxy, public capital expenditure, government consumption excluding transfers and interest, actual market and bilateral net exports, explicit residual/discrepancy. Capacity-weighted sector value-added estimates. Not independently measured GDP or historical national accounts; no changes to treasury settlement.
- Monthly accounting snapshots finalized after bilateral trade, bounded by existing 36-report history; legacy records without accounts remain valid. Charts and current/constant model-price selector.
- Historical archive: 1936 BEA/FRED US nominal and real GDP and 19 rounded Maddison Project 2023 per-capita PPP observations (2011 international dollars; territorial definitions may differ). Source: https://research.rug.nl/en/datasets/maddison-project-database-2023/ ; rounded values as reproduced by https://nationsinquiry.com/datasets/historical-gdp-per-capita/1936 . Full-year retrospective figures are not scenario start balances. Maddison Project attribution: Bolt and van Zanden, 2023 release.
- Fixed multiplayer workspace removing its own heading and ambiguous browser test file-menu selector from earlier interface versions.

### 1.0.0 RC5.2 — Advanced Currency & Monetary Simulation

- Separate monetary state with floating, managed and simplified gold-parity regimes, model reserves, notes, monetary base and money supply, daily exchange-rate evolution and monthly history.
- Validated 30-day policy actions, inflation feedback, AI reserve stress response, external reserve flows for global and bilateral settlements, and currency conversion display. The USD is the reference currency; fiscal and trade cash remain in the common model unit. Reserves are bounded model indicators, not an independently conserved world ledger or a hard import restriction.
- January 1936 monthly USD quotations for 15 currencies, sourced from [Survey of Current Business, March 1936, p. 33](https://apps.bea.gov/scb/issues/1936/scb-1936-march.pdf#page=35). Unknown quotes remain unavailable; initial regimes and reserve quantities are simplified scenario assumptions, not archival reconstructions. Belgium quotation is per belga (five francs).
- Legacy saves initialize monetary data without rewriting their existing fiscal balances or inventing history.

### 1.0.0 RC5.3 — Advanced International Trade & Global Markets

- Fix RC5.2 server static allowlist; add all new modules. Tariffs (0–100%) affect import demand and affordability; duties are imputed internal transfers, not extra treasury income. Daily shared import/export quotas constrain abstract market and bilateral deals. Existing dynamic three-category global prices remain in use; no fully matched commodity exchange.
- Daily partner flows, trade dependence indicators, monthly goods balance and reserve-change reconciliation, bounded history. No full balance of payments or bilateral historical matrix. 25 historical country entries and world totals, old-parity gold dollars, from League of Nations, Review of World Trade 1936, pp. 10 and 24. Archive separate from simulation. Legacy save migration preserves existing balances.

### 1.0.0 RC5.4 — Advanced Banking & Financial Markets

- Three model banking segments partition existing deposits, credit and reserves; supervisory policy and bounded refinancing influence liquidity, banking stress and credit supply. No individual bank balance sheets, bank failures or historical institutional calibration.
- Sovereign bond issues draw from a separate model investor cash pool and increase existing public debt and treasury equally. Fixed coupons are included in fiscal interest, scheduled principal payments consume treasury cash, unpaid principal remains outstanding. General and cabinet debt payments reconcile bond principal. No secondary bond trading.
- Three civilian sector equity indices and composite, simulated yield, monthly financial history and AI supervision/refinancing. No individual stocks, stock orders or full central-bank ledger. Save migration does not fabricate earlier reports.

### 1.0.0 RC5.5 — Advanced Corporations & Private Economy

- Automatic push-triggered CI disabled; RC browser QA remains available through workflow_dispatch. No automatic test run for this release.
- Representative civilian firms in three sectors and three size classes; separate cash, capital, profit, loss persistence, bankruptcies, competitive shares, retained-earnings investment and private market entry. Companies model part of existing aggregate activity, not historical named firms or separately added GDP. Existing publicly funded industrial plants remain separate.
- Corporate profit taxes replace 25% of the earlier imputed business-tax base; the remaining 75% covers unrepresented activity. Investment grows existing capacity; the existing national-accounts investment estimate is not separately increased. Ownership transfers are paid from treasury or bounded model private buyer pool, with a 30-day cooldown and a 5-point public-share adjustment. No individual market-priced shares, private loan contracts or full corporate double-entry ledger. Old saves gain a representative registry without invented earlier reports. AI adjusts regulation and monthly reports retain 36 entries.

### 1.0.0 RC5.6 — Advanced Labor Market & Population Economy

- Representative labor indicators use the existing national unemployment measure and population estimate. Sector employment, nominal and real wage indices, skills, union coverage, household income, three fixed population groups, model poverty and inequality, and pension supplement indices. Labor and bargaining policies have validated 30-day cooldowns; AI reviews labor policy. Existing pension expenses are not charged twice.
- Household real income changes consumer goods demand (bounded 0.75–1.25), including trade planning and HUD. Regional migration uses existing internal redistribution with jobs/services/housing/transport attractiveness and a 5,000-person cap; no additional national population creation or cross-border flows. Monthly reports are bounded to 36; missing regional data stays unavailable. All values are scenario indices, not historical wage distributions or actual persons by profession. No individual employment contracts or autonomous union organizations. CI remains manual; release tests not executed automatically.

### 1.0.0 RC5.7 — Advanced Resources & Production Chains

- Five raw resources, renewable and finite model stocks, extraction and civilian processing levels, bounded daily output and costs, input shortages and monthly histories. Power feeds existing industry buffers, civilian final goods enter existing supply once; costs are included in fiscal operations and both systems share available cash. No real-world process recipes, physical conversion ratios, raw commodity trade or full per-plant cost accounting.
- National specialization uses coarse model potential; 20 historical oil/coal observations for 18 countries (Hansard, 1937 and 1940, original units and coverage) and six regional historical references for the USA. Regional entries are references, not separate regional extraction simulation; no invented historical reserve quantities. Old saves get a new resource state with no fabricated reports. CI remains manual.

### 1.0.0 RC5.8 — Advanced Infrastructure, Transport & Logistics

- Abstract civilian road, rail, sea and air freight channels share daily capacity between market orders and bilateral deals. Rail/port/aviation upgrades reuse existing construction; road and warehouse improvements have paid five-level projects. Warehouses expand the existing final-goods stock limit. Regional infrastructure/transport scores and upgrades influence model productivity. No physical route graph, real distances, shipping times, or historical route reconstruction.
- Market freight costs enter fiscal operations; treaty freight is paid directly by the buyer, separate from merchandise value, without double charging. Partner/channel flows and monthly snapshots; infrastructure AI, save migration and validation. Regional logistics use existing regional indicators, not independent cargo simulation. CI remains manual; tests are provided but not automatically executed.

### 1.0.0 RC5.9 — Advanced Agriculture & Food Economy

- Representative family, commercial and cooperative farms partition existing agricultural capacity and base food production; land reforms gradually redistribute the same land. Model seasonal groups affect crop and livestock output, agricultural raw materials and food supply. Paid technology improvements, budgeted subsidies, regional rural infrastructure index, food security, shortage, stock coverage, existing dynamic world food price and monthly history. AI adjusts technology and subsidies.
- Subsidies are charged once within fiscal operations; processing and freight respect the reserved amount. No independent farm ledgers, actual parcels, weather reconstruction, historical yield data, or separate regional agricultural output. Old saves gain agricultural state without fabricated historical reports. CI remains manual; tests are provided but not automatically executed.

### 1.0.0 RC6 — Advanced Political & Government Simulation

- Preserves historical profiles, simulated elections, legislative stages, constitutional procedures, coalitions and ministerial mandates. Adds neutral 60-day lower-house procedural campaign calendar, opposition seat totals, parliamentary inquiries and constitutionally unlocked petitions, public institutional indicators, caretaker/tension status, monthly histories and ministerial overview. Campaign phases do not modify party support. Party program labels remain fictional game agendas, not claims about historical ideologies.
- AI-controlled parliamentary caretaker cabinets may initiate balanced coalition negotiations and ratify eligible drafts after seven days using the existing legal game procedure; no actions for player-controlled or restricted countries. No real-world campaigning, targeting, coercive mechanisms or independent historical opinion data. Old saves gain the civic state without fabricated historical reports. CI remains manual; tests are provided but not executed automatically.

### 1.0.0 RC6.1 — Advanced Political Parties & Ideologies

- Parliamentary group organization, fictional faction shares, seven-day congresses and leadership term rotation, 90-day congress cooldown, party-sponsored existing legislative initiatives, optional seven-day committee reviews, and ratified coalition agreement history. No changes to electoral support from these procedures, no named synthetic leaders or fabricated historical factions. Historical archive: five dated references from US, UK and Canadian political history, separate from game programs. No full ideological reconstruction. CI remains manual; tests are provided but not executed automatically.

### 1.0.0 RC6.2 — Advanced Government & Public Administration

- Six model civilian administrative departments, staffing and institution capacity, current ministry expenditure breakdown from the existing fiscal ledger, efficiency and workload, coordination, a paid staffing expansion, 5-point allocation transfers and a seven-day budget reconciliation. No duplicate fiscal spending or historical claims about civil servant numbers.
- Five paid civilian administrative programs with efficiency-dependent progress, bounded effects and reports; existing national programs and cabinet mandates preserved. AI can initiate audits and selected development programs only for uncontrolled nations. Save migration and validation; 36 monthly snapshots. No individual civil servants, independent ministry treasuries or corruption detection. CI remains manual; tests are provided but not executed automatically.

### 1.0.0 RC6.3 — Advanced Parliament & Legislative System

- Optional chamber readings, hearings, reporting-clause amendment, bicameral procedural conference and procedural review; scheduled holds enforced by existing bill actions and AI. Existing committees, votes, veto and enactment preserved. Reporting clause records an expenditure snapshot on enactment; reviews and conferences are simplified timing procedures, not judicial rulings or real historical constitutional rules. Legislative event and enactment archives; no fabricated dates for older laws.
- Repeatable simplified budget proposal with validated 100% allocations, lower/upper votes and assent; no change in allocations before enactment and no duplicate treasury debit. Budget proposal can be withdrawn and expires after an intervening election. Existing spending controls remain available. No automatic AI budget proposals. Migration and bounded histories; CI remains manual.

### 1.0.0 RC6.4 — Advanced Elections & Electoral Systems

- Fixed fictional lower-house election rules: single-member plurality for USA, GBR, CAN and NZL; proportional multi-member districts elsewhere. Deterministic synthetic ballots, turnout, aggregate fictional reporting zones and full latest district results. No geographic district mapping, historical electorate reconstruction, real voter data, or voter-targeting controls. Totals reconcile across districts, zones, and national seats. Commission status and 12 election summaries; older saves are not given fabricated returns.
- Existing independent US presidential and Senate cycles preserved, with separate records. Presidential selection remains a national model, not an Electoral College simulation. Read-only historical archive includes existing party-data and three additional official references from the US National Archives, Canadian Parliament and Elections NZ. New election UI, validation, migration and tests. CI remains manual; tests are not run automatically.

### 1.0.0 RC6.5 — Advanced Public Opinion & Civil Society

- Four fictional independent civilian service associations with dynamic activity and rotating monthly observations, service-experience indicators, public trust and procedural openness indices. Separate from party support, electoral outcomes, historical polling and real political organizations. No personal data, mobilization or persuasion mechanics.
- Seven-day public hearing, fourteen-day civic initiative and public fiscal summary using existing constitutional amendments and transparency law; responses record existing service indicators and spending without changing legislation or charging the treasury. Public document register, 36 monthly snapshots, society overview and parliament UI, bounded validation and save migration. Press access is represented only by document-access rules, not an independent press simulation or historical freedom assessment. Restricted profiles do not gain unsupported pluralistic procedures. CI remains manual; tests are provided but not executed automatically.

### 1.0.0 RC6.6 — Advanced Constitutional & Judicial System

- Fictional three-level civilian judicial procedures: first-instance public budget access, appellate review, and highest-instance review of legislative vote records. Judicial cases have deterministic outcomes based on existing records, independent of party support and government preference. Pending constitutional review blocks assent, veto or implementation until resolved; inconsistent records return to the lower house. Public budget access judgments publish an existing fiscal snapshot only where current model law permits it. No additional fiscal debit, no real-world legal recommendations.
- Five court institution levels, paid capacity reforms shorten new cases; institutional safeguards and workload indices, three concurrent cases, 36 decisions and monthly snapshots. Uses existing constitutional amendments, legislative and civil-society modules; preserves real historical constitutional reference text. The courts are abstract, not historical national jurisdictions; no individual judges, criminal proceedings, complete civil code or binding real-world law. Restricted profiles do not gain unsupported court procedures. CI remains manual; tests are provided but not executed automatically.

### 1.0.0 RC6.7 — Advanced Media, Press & Information System

- Three civilian communications development tracks, five levels each; access index, paid improvements, AI investment and monthly radio summaries. Fictional independent editorial reports reproduce completed civil-association observations; other public documents are copied on the following day. Media has no influence on party support or election results, no real-world targeting or persuasion.
- National archive (36 entries) and international agency (240 entries) copy existing living-world events with original historical/simulation label and source. Existing historical calendar remains intact; no fabricated past headlines or reconstructed readership. New news-tab controls, filters, migration and validation. No individual publishers, real historical radio stations, independent news-agency competition or press freedom ratings. CI remains manual.

### 1.0.0 RC6.8 — Advanced Education, Science & Cultural Development

- Seven civilian educational, scientific and cultural institution tracks, five levels each; one paid construction/program queue, five repeatable programs with institution prerequisites, bounded history and monthly access/capacity indices. Education and science improve gradually through developed institutions, literacy and skills feed the existing labor/economy model. Universities and civilian research institutes reduce the duration of newly started existing civilian research by up to 20%; ongoing research keeps its original deadline. No duplicate project debit or additional independent GDP sector.
- Existing scientific exchanges and multilateral educational/statistical initiatives are displayed without duplicating their funding or effects. AI develops institutions for uncontrolled nations. New science-tab panels, migration and validation. No individual schools, students, scientists, real historical discoveries or cultural institutions reconstructed. CI remains manual; tests are supplied but not executed automatically.

### 1.0.0 RC6.9 — Advanced Healthcare & Social Welfare

- Three civilian healthcare facility tracks, five levels each; one paid facility/program queue and three repeatable medical service programs. Abstract access and public-health indices, social insurance, unemployment benefits and family support (levels 0–3). Insurance is treasury-funded and included in health spending; transfers are included in the existing pensions expense bucket with individual breakdown. Existing pension policy and rate preserved, no second debit. Benefits modify the existing household income index. AI invests in services and adjusts benefits subject to reserves.
- Bounded welfare and output effects (maximum 3% output factor), a small national population growth modifier inherited by regional demography, no separate population generation. Monthly reports, society UI, save migration and validation. No individual patients, hospitals, actuarial contribution ledger, historical medical statistics or clinical predictions. CI remains manual; tests provided but not executed automatically.

### 1.0.0 RC7 — Advanced Diplomacy & International Relations

- Paid abstract embassy and consular service records under active representation treaties. Closure on treaty expiration or termination, no double debit or individual staff. Consensual seven-day civilian treaty consultations record existing implementation figures; no coercive actions or automatic treaty amendments. Existing trade, counteroffers, mediation and international initiatives preserved. AI can open an embassy and accept consultations only for uncontrolled nations.
- Voluntary national reports on accepted League recommendations, nonbinding and fictional. Historical membership reference is unchanged; no reconstruction of international law or real diplomatic missions. Bounded lifecycle archive covers proposals, treaties, conferences, mediation, missions, consultations and reports; treaty completion ratio is a game activity statistic, not a rating of actual countries. Save migration and validation; no invented prior events. CI remains manual; tests provided but not executed automatically.

### 1.0.0 RC7.1 — Advanced International Treaties & Negotiations

- Separate consensual civilian multilateral agreements (3–5 members): invitations and named country delegations, seven-day negotiations on fixed terms, separate unanimous ratification, active term, expiry or withdrawal. Rejection closes the draft. Existing bilateral agreements, League, mediation and international initiatives remain available. No reconstruction of national ratification law, customs unions, actual diplomats or real-world political influence.
- Renewal proposals for existing bilateral and new multilateral agreements, 7–60 days before expiry. All members must consent; the existing treaty ID, missions, deliveries and start date remain unchanged. Closed or expired treaties cancel pending renewal requests.
- Explicitly agreed monthly civilian projects: one unit from each member on a funded report, all-or-none funding, single existing service/education/welfare effect, no second debit or pooled currency. Archive of 240 procedural and funding records; up to 48 accords and 128 renewals; expiry and bounded retention. AI responds only for uncontrolled nations and only when enabled. Migration, validation, UI and regression tests; automatic CI remains disabled.

### RC7.1 — Harbor Main Menu

Original 1930s-inspired menu artwork is loaded from `public/menu-harbor.webp` (1672 × 941, WebP). The full illustration is a mock-up: the real HTML controls cover its painted central menu, remain keyboard accessible, and preserve the existing country picker, saved campaigns, multiplayer and settings. The title is rendered as live text when the illustration is unavailable, with the original atlas as fallback. The web Exit screen explains how to save and close a browser tab; it does not erase the campaign. Add the approved artwork binary at that exact path to enable the cinematic background. No external image URL is used. CI stays manual.


### 1.0.0 RC8 — Global Economic Intelligence & World Analysis

- A new seventeenth simulation module aggregates the live economic state of every country into a shared world overview: total modeled output, known-population coverage, weighted welfare and unemployment, public debt, trade flows, market prices and a bounded market-pressure index.
- Five complete country rankings (output, welfare, stability, employment and trade) update daily and are visible in the World workspace. A selectable top-ten view and the selected country's global output position make comparisons immediate.
- Monthly world reports are retained for up to 120 entries. The campaign output index uses its own starting baseline; legacy saves receive a current baseline and no invented historical reports.
- The world dashboard clearly labels modeled indicators and partial population coverage. It does not present simulated values as verified 1936 statistics or alter historical events.
- The new phase runs in the same authoritative daily engine used by single-player and multiplayer. Save migration and strict validation are included. Regression tests cover ranking updates, monthly snapshots, determinism and old-save recovery. CI remains manual; tests are supplied but have not been run automatically.
