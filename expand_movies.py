import json
import os
import time
import urllib.parse
import urllib.request

NEW_MOVIES = [
    # --- РУССКИЕ И СОВЕТСКИЕ НОВОГОДНИЕ СКАЗКИ И КЛАССИКА ---
    {
        "tmdb_id": 29896,
        "title_ru": "Морозко",
        "title_en": "Jack Frost (Morozko)",
        "wiki": "Jack Frost (1964 film)",
        "year": 1964,
        "runtime": 84,
        "rating": 7.4,
        "genres_ru": ["Сказка", "Фэнтези", "Семейный"],
        "genres_en": ["Fairytale", "Fantasy", "Family"],
        "mood": ["soviet", "fairytale", "family", "nostalgia"],
        "overview_ru": "Главная зимняя сказка детства: добрая Настенька, хвастливый Иванушка и могучий волшебник Морозко в заснеженном лесу.",
        "overview_en": "Beloved Soviet winter fairytale about kind Nastenka, boastful Ivan, and the mighty winter spirit Morozko.",
        "palette": ["#1E3B5A", "#6D1B22"]
    },
    {
        "tmdb_id": 57933,
        "title_ru": "Двенадцать месяцев",
        "title_en": "The Twelve Months",
        "wiki": "The Twelve Months (1956 film)",
        "year": 1956,
        "runtime": 56,
        "rating": 7.6,
        "genres_ru": ["Мультфильм", "Сказка"],
        "genres_en": ["Animation", "Fairytale"],
        "mood": ["soviet", "fairytale", "disney", "nostalgia"],
        "overview_ru": "В канун Нового года капризная королева требует подснежников — и девочка встречает у лесного костра всех двенадцать братьев-месяцев.",
        "overview_en": "On New Year's Eve, a girl sent into the winter forest meets all twelve months gathered around a glowing campfire.",
        "palette": ["#13293D", "#C88A32"]
    },
    {
        "tmdb_id": 52794,
        "title_ru": "Вечера на хуторе близ Диканьки",
        "title_en": "The Night Before Christmas",
        "wiki": "The Night Before Christmas (1961 film)",
        "year": 1961,
        "runtime": 69,
        "rating": 7.5,
        "genres_ru": ["Фэнтези", "Комедия", "Сказка"],
        "genres_en": ["Fantasy", "Comedy", "Fairytale"],
        "mood": ["soviet", "fairytale", "comedy", "nostalgia"],
        "overview_ru": "Кузнец Вакула седлает чёрта и летит в Петербург за царскими черевичками, чтобы покорить красавицу Оксану в волшебную ночь перед Рождеством.",
        "overview_en": "Blacksmith Vakula outwits a mischievous devil to fetch royal slippers for his beloved on a magical Christmas Eve.",
        "palette": ["#122138", "#8A1E24"]
    },
    {
        "tmdb_id": 65501,
        "title_ru": "Зима в Простоквашино",
        "title_en": "Winter in Prostokvashino",
        "wiki": "Winter in Prostokvashino",
        "year": 1984,
        "runtime": 16,
        "rating": 8.0,
        "genres_ru": ["Мультфильм", "Комедия", "Семейный"],
        "genres_en": ["Animation", "Comedy", "Family"],
        "mood": ["soviet", "comedy", "family", "nostalgia"],
        "overview_ru": "Шарик и Матроскин поссорились из-за кед, но в новогоднюю ночь вся семья собирается в заснеженной деревне — «кабы не было зимы».",
        "overview_en": "Beloved animated winter classic where friends reunite in a snowed-in village for New Year's Eve.",
        "palette": ["#1A344D", "#B84A27"]
    },
    {
        "tmdb_id": 65502,
        "title_ru": "Падал прошлогодний снег",
        "title_en": "Last Year's Snow Was Falling",
        "wiki": "Last Year's Snow Was Falling",
        "year": 1983,
        "runtime": 20,
        "rating": 8.2,
        "genres_ru": ["Мультфильм", "Комедия"],
        "genres_en": ["Animation", "Comedy"],
        "mood": ["soviet", "comedy", "nostalgia"],
        "overview_ru": "Пластилиновый шедевр Александра Татарского: мужичок идёт в зимний лес за ёлкой и попадает в череду абсурдных и невероятно смешных превращений.",
        "overview_en": "Iconic claymation comedy following a hapless man's surreal New Year's quest to fetch a Christmas tree.",
        "palette": ["#243B2E", "#A63826"]
    },
    {
        "tmdb_id": 57935,
        "title_ru": "Щелкунчик (1973)",
        "title_en": "The Nutcracker (1973)",
        "wiki": "The Nutcracker (1973 film)",
        "year": 1973,
        "runtime": 27,
        "rating": 7.9,
        "genres_ru": ["Мультфильм", "Сказка", "Музыка"],
        "genres_en": ["Animation", "Fairytale", "Music"],
        "mood": ["soviet", "fairytale", "nostalgia"],
        "overview_ru": "Поэтический мультфильм без единого слова под великую музыку Чайковского: рождественский бал, битва с Мышиным королём и настоящее чудо.",
        "overview_en": "Poetic wordless animated adaptation set to Tchaikovsky's timeless Nutcracker score.",
        "palette": ["#1A1F38", "#A8202B"]
    },
    {
        "tmdb_id": 20892,
        "title_ru": "Джентльмены удачи",
        "title_en": "Gentlemen of Fortune",
        "wiki": "Gentlemen of Fortune",
        "year": 1971,
        "runtime": 88,
        "rating": 8.1,
        "genres_ru": ["Комедия", "Приключения"],
        "genres_en": ["Comedy", "Adventure"],
        "mood": ["soviet", "comedy", "nostalgia"],
        "overview_ru": "Добрейший заведующий детсадом выдаёт себя за грозного рецидивиста Доцента, чтобы найти украденный золотой шлем перед Новым годом.",
        "overview_en": "A kind kindergarten director goes undercover as a notorious gangster in a snow-filled Soviet comedy classic.",
        "palette": ["#2A241E", "#8A1C22"]
    },
    {
        "tmdb_id": 698967,
        "title_ru": "Серебряные коньки",
        "title_en": "The Silver Skates",
        "wiki": "The Silver Skates",
        "year": 2020,
        "runtime": 136,
        "rating": 7.4,
        "genres_ru": ["Романтика", "Приключения", "Драма"],
        "genres_en": ["Romance", "Adventure", "Drama"],
        "mood": ["romance", "fairytale", "soviet"],
        "overview_ru": "Заснеженный Петербург 1899 года, ледяные каналы, ярмарки и история любви сына фонарщика и юной аристократки в канун нового века.",
        "overview_en": "Frozen 1899 St. Petersburg canals, festive markets, and a sweeping winter romance on silver skates.",
        "palette": ["#142A3A", "#8A262B"]
    },
    {
        "tmdb_id": 53042,
        "title_ru": "Ёлки",
        "title_en": "Six Degrees of Celebration (Yolki)",
        "wiki": "Yolki",
        "year": 2010,
        "runtime": 90,
        "rating": 6.8,
        "genres_ru": ["Комедия", "Семейный"],
        "genres_en": ["Comedy", "Family"],
        "mood": ["soviet", "comedy", "family"],
        "overview_ru": "Теория шести рукопожатий в действии: 11 городов России объединяются 31 декабря, чтобы исполнить новогоднюю мечту девочки из детского дома.",
        "overview_en": "Eleven Russian cities connect through six degrees of separation on New Year's Eve to make a child's wish come true.",
        "palette": ["#173128", "#A81C24"]
    },
    {
        "tmdb_id": 47004,
        "title_ru": "Тариф Новогодний",
        "title_en": "New Year's Tariff",
        "wiki": "Tariff New Year",
        "year": 2008,
        "runtime": 83,
        "rating": 6.9,
        "genres_ru": ["Фэнтези", "Романтика", "Комедия"],
        "genres_en": ["Fantasy", "Romance", "Comedy"],
        "mood": ["soviet", "romance", "comedy"],
        "overview_ru": "Случайный звонок в новогоднюю ночь соединяет Андрея из 2009 года с Алёной из 2008-го — и теперь у него есть всего несколько часов, чтобы изменить судьбу.",
        "overview_en": "A midnight New Year's phone call connects two strangers separated by exactly one year in Moscow.",
        "palette": ["#1C2236", "#B3242E"]
    },

    # --- СОВРЕМЕННЫЕ ХИТЫ (NETFLIX / APPLE TV+ / КИНОПОИСК 2018-2024) ---
    {
        "tmdb_id": 845781,
        "title_ru": "Миссия: Красный",
        "title_en": "Red One",
        "wiki": "Red One (film)",
        "year": 2024,
        "runtime": 123,
        "rating": 7.0,
        "genres_ru": ["Приключения", "Комедия", "Фэнтези"],
        "genres_en": ["Adventure", "Comedy", "Fantasy"],
        "mood": ["comedy", "family", "fairytale"],
        "overview_ru": "Накануне Рождества похищают Санта-Клауса под кодовым именем «Красный». Начальник охраны Северного полюса и лучший охотник за головами объединяются, чтобы спасти праздник.",
        "overview_en": "When Santa Claus is kidnapped, the North Pole's Head of Security teams up with a master tracker to save Christmas.",
        "palette": ["#7A1219", "#13222E"]
    },
    {
        "tmdb_id": 840430,
        "title_ru": "Оставленные",
        "title_en": "The Holdovers",
        "wiki": "The Holdovers",
        "year": 2023,
        "runtime": 133,
        "rating": 7.9,
        "genres_ru": ["Комедия", "Драма"],
        "genres_en": ["Comedy", "Drama"],
        "mood": ["nostalgia", "comedy", "family"],
        "overview_ru": "Зима 1970 года: ворчливый преподаватель, ершистый ученик и повар школы остаются втроём в заснеженном пансионе на все рождественские каникулы.",
        "overview_en": "A curmudgeonly teacher, a bright troublemaker, and a grieving cook spend Christmas break together at a snowy 1970 boarding school.",
        "palette": ["#24332C", "#7C3022"]
    },
    {
        "tmdb_id": 787699,
        "title_ru": "Вонка",
        "title_en": "Wonka",
        "wiki": "Wonka (film)",
        "year": 2023,
        "runtime": 116,
        "rating": 7.2,
        "genres_ru": ["Фэнтези", "Мюзикл", "Семейный"],
        "genres_en": ["Fantasy", "Musical", "Family"],
        "mood": ["fairytale", "family", "comedy"],
        "overview_ru": "Молодой мечтатель и фокусник Вилли Вонка приезжает в заснеженный европейский город с шляпой, полной волшебного шоколада и больших надежд.",
        "overview_en": "Armed with a hatful of dreams and magical chocolates, young Willy Wonka arrives in a wintry city to open his own shop.",
        "palette": ["#5A1A2D", "#253B4D"]
    },
    {
        "tmdb_id": 914215,
        "title_ru": "То самое Рождество",
        "title_en": "That Christmas",
        "wiki": "That Christmas",
        "year": 2024,
        "runtime": 91,
        "rating": 7.1,
        "genres_ru": ["Мультфильм", "Комедия", "Семейный"],
        "genres_en": ["Animation", "Comedy", "Family"],
        "mood": ["disney", "family", "comedy", "fairytale"],
        "overview_ru": "Новогодний мультфильм Netflix от сценариста «Реальной любви»: сильнейшая метель меняет планы целого приморского городка — и самого Санты.",
        "overview_en": "From the writer of Love Actually: a massive blizzard scrambles every Christmas plan in a cozy seaside town—including Santa's.",
        "palette": ["#16324A", "#A82026"]
    },
    {
        "tmdb_id": 653664,
        "title_ru": "В духе Рождества",
        "title_en": "Spirited",
        "wiki": "Spirited (film)",
        "year": 2022,
        "runtime": 127,
        "rating": 6.8,
        "genres_ru": ["Комедия", "Мюзикл", "Фэнтези"],
        "genres_en": ["Comedy", "Musical", "Fantasy"],
        "mood": ["comedy", "fairytale", "family"],
        "overview_ru": "Уилл Феррелл и Райан Рейнольдс в остроумной музыкальной версии истории о Духе Рождества, который решил перевоспитать «неисправимого» циника.",
        "overview_en": "Will Ferrell and Ryan Reynolds headline a witty musical twist on A Christmas Carol told from the ghosts' perspective.",
        "palette": ["#1A3B31", "#9C1C24"]
    },
    {
        "tmdb_id": 527435,
        "title_ru": "Рождественские хроники",
        "title_en": "The Christmas Chronicles",
        "wiki": "The Christmas Chronicles",
        "year": 2018,
        "runtime": 104,
        "rating": 7.2,
        "genres_ru": ["Приключения", "Комедия", "Семейный"],
        "genres_en": ["Adventure", "Comedy", "Family"],
        "mood": ["family", "comedy", "fairytale"],
        "overview_ru": "Брат и сестра пытаются заснять Санту на видео, случайно ломают его сани и вместе с харизматичным Куртом Расселом спасают Рождество за одну ночь.",
        "overview_en": "Two siblings accidentally crash Santa's sleigh and team up with a rock-and-roll Santa (Kurt Russell) to save Christmas Eve.",
        "palette": ["#8C171E", "#162A3D"]
    },
    {
        "tmdb_id": 654028,
        "title_ru": "Рождественские хроники 2",
        "title_en": "The Christmas Chronicles 2",
        "wiki": "The Christmas Chronicles 2",
        "year": 2020,
        "runtime": 112,
        "rating": 6.6,
        "genres_ru": ["Приключения", "Фэнтези", "Семейный"],
        "genres_en": ["Adventure", "Fantasy", "Family"],
        "mood": ["family", "fairytale", "comedy"],
        "overview_ru": "Кейт возвращается в деревню Санты на Северном полюсе, чтобы остановить озорного эльфа Белсникеля, который хочет украсть Рождественскую звезду.",
        "overview_en": "Kate reunites with Santa and Mrs. Claus at the North Pole to stop a mischievous troublemaker from extinguishing Christmas.",
        "palette": ["#18382F", "#9E1F28"]
    },
    {
        "tmdb_id": 615666,
        "title_ru": "Мальчик по имени Рождество",
        "title_en": "A Boy Called Christmas",
        "wiki": "A Boy Called Christmas",
        "year": 2021,
        "runtime": 106,
        "rating": 7.2,
        "genres_ru": ["Фэнтези", "Приключения", "Семейный"],
        "genres_en": ["Fantasy", "Adventure", "Family"],
        "mood": ["fairytale", "family"],
        "overview_ru": "Тёплая сказка о мальчике Николасе, который вместе с говорящей мышкой и упрямым оленем отправляется на крайний север искать легендарную деревню эльфов.",
        "overview_en": "Young Nikolas sets out across the snowy north with a loyal mouse and stubborn reindeer to find the fabled village of Elfhelm.",
        "palette": ["#193347", "#B0252C"]
    },
    {
        "tmdb_id": 549053,
        "title_ru": "Рождество на двоих",
        "title_en": "Last Christmas",
        "wiki": "Last Christmas (film)",
        "year": 2019,
        "runtime": 103,
        "rating": 7.2,
        "genres_ru": ["Романтика", "Комедия", "Драма"],
        "genres_en": ["Romance", "Comedy", "Drama"],
        "mood": ["romance", "comedy"],
        "overview_ru": "Эмилия Кларк работает эльфом в круглогодичном рождественском магазине в Лондоне и однажды встречает загадочного Тома, который учит её снова верить в чудо.",
        "overview_en": "A cynical London Christmas-shop elf meets a charming stranger who helps her rediscover holiday magic.",
        "palette": ["#19382D", "#A81F29"]
    },
    {
        "tmdb_id": 734265,
        "title_ru": "Неуловимый аромат любви",
        "title_en": "Love Hard",
        "wiki": "Love Hard",
        "year": 2021,
        "runtime": 106,
        "rating": 7.0,
        "genres_ru": ["Романтика", "Комедия"],
        "genres_en": ["Romance", "Comedy"],
        "mood": ["romance", "comedy"],
        "overview_ru": "Журналистка летит через всю страну на Рождество к «идеальному парню» из приложения для знакомств — и обнаруживает, что он использовал чужие фото.",
        "overview_en": "An LA writer flies 3,000 miles to surprise her dating-app crush for Christmas, only to discover she's been catfished.",
        "palette": ["#7A1D2B", "#1F2E3D"]
    },
    {
        "tmdb_id": 116149,
        "title_ru": "Приключения Паддингтона",
        "title_en": "Paddington",
        "wiki": "Paddington (film)",
        "year": 2014,
        "runtime": 95,
        "rating": 7.2,
        "genres_ru": ["Комедия", "Семейный", "Приключения"],
        "genres_en": ["Comedy", "Family", "Adventure"],
        "mood": ["family", "comedy", "fairytale"],
        "overview_ru": "Вежливый медвежонок в красной шляпе приезжает из Перу в дождливый предрождественский Лондон в поисках дома и сэндвичей с апельсиновым мармеладом.",
        "overview_en": "A polite young bear from Peru arrives in London looking for a home and marmalade sandwiches.",
        "palette": ["#1E344D", "#A82428"]
    },
    {
        "tmdb_id": 346648,
        "title_ru": "Приключения Паддингтона 2",
        "title_en": "Paddington 2",
        "wiki": "Paddington 2",
        "year": 2017,
        "runtime": 103,
        "rating": 7.5,
        "genres_ru": ["Комедия", "Семейный", "Приключения"],
        "genres_en": ["Comedy", "Family", "Adventure"],
        "mood": ["family", "comedy", "fairytale"],
        "overview_ru": "Один из самых добрых фильмов современности: Паддингтон копит на антикварную книгу-панораму в подарок тётушке Люси, но книгу похищает хитрый актёр.",
        "overview_en": "Paddington takes odd jobs to buy a pop-up book for Aunt Lucy's birthday, sparking a joyful London adventure.",
        "palette": ["#21384F", "#B52E28"]
    },
    {
        "tmdb_id": 798021,
        "title_ru": "Семейный обмен",
        "title_en": "Family Switch",
        "wiki": "Family Switch",
        "year": 2023,
        "runtime": 106,
        "rating": 6.4,
        "genres_ru": ["Комедия", "Семейный", "Фэнтези"],
        "genres_en": ["Comedy", "Family", "Fantasy"],
        "mood": ["comedy", "family"],
        "overview_ru": "За несколько дней до Рождества редкое расположение планет меняет местами родителей, детей и даже семейного пса прямо перед самым важным днём в году.",
        "overview_en": "A rare planetary alignment causes parents and teens to swap bodies right before Christmas.",
        "palette": ["#1A332C", "#9E1F2A"]
    },

    # --- ЛЮБИМАЯ КЛАССИКА США, DISNEY И МУЛЬТФИЛЬМЫ ---
    {
        "tmdb_id": 81188,
        "title_ru": "Хранители снов",
        "title_en": "Rise of the Guardians",
        "wiki": "Rise of the Guardians",
        "year": 2012,
        "runtime": 97,
        "rating": 7.4,
        "genres_ru": ["Мультфильм", "Фэнтези", "Приключения"],
        "genres_en": ["Animation", "Fantasy", "Adventure"],
        "mood": ["disney", "fairytale", "family"],
        "overview_ru": "Северянин (Санта), Ледяной Джек, Пасхальный кролик и Зубная фея объединяются, чтобы защитить детские сны и веру в чудо от Кромешника.",
        "overview_en": "Jack Frost joins Santa Claus, the Tooth Fairy, and the Easter Bunny to protect children's wonder from Pitch Black.",
        "palette": ["#10283E", "#3B6E94"]
    },
    {
        "tmdb_id": 11395,
        "title_ru": "Санта-Клаус",
        "title_en": "The Santa Clause",
        "wiki": "The Santa Clause",
        "year": 1994,
        "runtime": 97,
        "rating": 6.5,
        "genres_ru": ["Комедия", "Фэнтези", "Семейный"],
        "genres_en": ["Comedy", "Fantasy", "Family"],
        "mood": ["comedy", "family", "nostalgia"],
        "overview_ru": "Обычный продавец игрушек Скотт Кэлвин случайно надевает красный костюм в рождественскую ночь — и по волшебному контракту сам превращается в Санту.",
        "overview_en": "After accidentally taking over Santa's sleigh on Christmas Eve, an ordinary dad slowly transforms into the new Santa Claus.",
        "palette": ["#8C171E", "#193026"]
    },
    {
        "tmdb_id": 17979,
        "title_ru": "Рождественская история",
        "title_en": "A Christmas Carol",
        "wiki": "A Christmas Carol (2009 film)",
        "year": 2009,
        "runtime": 96,
        "rating": 6.9,
        "genres_ru": ["Мультфильм", "Фэнтези", "Драма"],
        "genres_en": ["Animation", "Fantasy", "Drama"],
        "mood": ["disney", "fairytale", "nostalgia"],
        "overview_ru": "Атмосферная экранизация Диккенса от Disney и Роберта Земекиса с Джимом Керри: полёт над заснеженным викторианским Лондоном в ночь перерождения Скруджа.",
        "overview_en": "Disney and Robert Zemeckis bring Dickens' Victorian London to life as three spirits visit Ebenezer Scrooge on Christmas Eve.",
        "palette": ["#142030", "#822026"]
    },
    {
        "tmdb_id": 850,
        "title_ru": "Рождественская история (1983)",
        "title_en": "A Christmas Story",
        "wiki": "A Christmas Story",
        "year": 1983,
        "runtime": 93,
        "rating": 7.3,
        "genres_ru": ["Комедия", "Семейный"],
        "genres_en": ["Comedy", "Family"],
        "mood": ["comedy", "family", "nostalgia"],
        "overview_ru": "Культовая американская комедия о девятилетнем Ральфи, у которого на Рождество есть ровно одна заветная мечта, а все взрослые твердят: «Глаз себе выбьешь!».",
        "overview_en": "In the 1940s, nine-year-old Ralphie campaigns relentlessly for the ultimate Christmas gift despite every adult's warning.",
        "palette": ["#782022", "#1F302B"]
    },
    {
        "tmdb_id": 13394,
        "title_ru": "Шрек Мороз, зелёный нос",
        "title_en": "Shrek the Halls",
        "wiki": "Shrek the Halls",
        "year": 2007,
        "runtime": 28,
        "rating": 6.5,
        "genres_ru": ["Мультфильм", "Комедия", "Семейный"],
        "genres_en": ["Animation", "Comedy", "Family"],
        "mood": ["disney", "comedy", "family"],
        "overview_ru": "Шрек пытается устроить идеальное тихое Рождество для Фионы и малышей, но на болото врываются Осёл, Кот в сапогах и Пряня со своими историями.",
        "overview_en": "Shrek's attempt at a quiet family Christmas is hilariously crashed by Donkey, Puss in Boots, and Gingy.",
        "palette": ["#244225", "#A61D24"]
    },
    {
        "tmdb_id": 330457,
        "title_ru": "Холодное сердце 2",
        "title_en": "Frozen II",
        "wiki": "Frozen II",
        "year": 2019,
        "runtime": 103,
        "rating": 7.3,
        "genres_ru": ["Мультфильм", "Фэнтези", "Мюзикл"],
        "genres_en": ["Animation", "Fantasy", "Musical"],
        "mood": ["disney", "fairytale", "family"],
        "overview_ru": "Эльза, Анна, Кристофф и Олаф отправляются далеко за пределы Эренделла в зачарованный лес, чтобы узнать тайну ледяной магии.",
        "overview_en": "Elsa, Anna, Kristoff, and Olaf journey beyond Arendelle into an enchanted forest to uncover the origin of Elsa's powers.",
        "palette": ["#14283D", "#6C3B5E"]
    },
    {
        "tmdb_id": 9444,
        "title_ru": "Анастасия",
        "title_en": "Anastasia",
        "wiki": "Anastasia (1997 film)",
        "year": 1997,
        "runtime": 94,
        "rating": 7.6,
        "genres_ru": ["Мультфильм", "Сказка", "Романтика"],
        "genres_en": ["Animation", "Fairytale", "Romance"],
        "mood": ["disney", "fairytale", "romance", "nostalgia"],
        "overview_ru": "Заснеженный Санкт-Петербург, волшебная шкатулка и мелодия «Однажды в декабре» — история поиска дома, семьи и любви.",
        "overview_en": "Snowy St. Petersburg, a glowing music box, and 'Once Upon a December' anchor this beloved animated classic.",
        "palette": ["#1A2342", "#8C1E33"]
    },
    {
        "tmdb_id": 411,
        "title_ru": "Хроники Нарнии: Лев, колдунья и волшебный шкаф",
        "title_en": "The Chronicles of Narnia",
        "wiki": "The Chronicles of Narnia: The Lion, the Witch and the Wardrobe",
        "year": 2005,
        "runtime": 143,
        "rating": 7.1,
        "genres_ru": ["Фэнтези", "Приключения", "Семейный"],
        "genres_en": ["Fantasy", "Adventure", "Family"],
        "mood": ["fairytale", "family", "disney"],
        "overview_ru": "Четверо детей открывают дверцу старого шкафа и оказываются в волшебной стране, где всегда зима — и вместе с Асланом возвращают в Нарнию Рождество.",
        "overview_en": "Four siblings step through a wardrobe into a snowbound magical kingdom where it is always winter.",
        "palette": ["#182C3E", "#7D1F28"]
    },
    {
        "tmdb_id": 118,
        "title_ru": "Чарли и шоколадная фабрика",
        "title_en": "Charlie and the Chocolate Factory",
        "wiki": "Charlie and the Chocolate Factory (film)",
        "year": 2005,
        "runtime": 115,
        "rating": 7.0,
        "genres_ru": ["Фэнтези", "Комедия", "Семейный"],
        "genres_en": ["Fantasy", "Comedy", "Family"],
        "mood": ["fairytale", "family", "comedy"],
        "overview_ru": "Снежная зима, пять золотых билетов и экскурсия по самой невероятной шоколадной фабрике в мире от Тима Бёртона.",
        "overview_en": "Tim Burton's snowy, whimsical tour inside Willy Wonka's magical chocolate factory after five golden tickets are found.",
        "palette": ["#4A1828", "#212E3B"]
    },
    {
        "tmdb_id": 12193,
        "title_ru": "Четыре Рождества",
        "title_en": "Four Christmases",
        "wiki": "Four Christmases",
        "year": 2008,
        "runtime": 88,
        "rating": 5.9,
        "genres_ru": ["Комедия", "Романтика"],
        "genres_en": ["Comedy", "Romance"],
        "mood": ["comedy", "romance"],
        "overview_ru": "Пара планировала сбежать на Фиджи, но из-за тумана им приходится за один день объехать всех четверых разведённых родителей.",
        "overview_en": "When fog cancels their tropical getaway, a couple must survive visiting all four of their divorced parents in one Christmas Day.",
        "palette": ["#8C1C22", "#1C352C"]
    },
    {
        "tmdb_id": 5994,
        "title_ru": "Семьянин",
        "title_en": "The Family Man",
        "wiki": "The Family Man",
        "year": 2000,
        "runtime": 125,
        "rating": 6.8,
        "genres_ru": ["Романтика", "Драма", "Фэнтези"],
        "genres_en": ["Romance", "Drama", "Fantasy"],
        "mood": ["romance", "family", "nostalgia"],
        "overview_ru": "Успешный холостяк с Уолл-стрит просыпается утром на Рождество в другой жизни — женатым на своей первой любви, с двумя детьми и собакой.",
        "overview_en": "A wealthy Wall Street bachelor wakes up on Christmas morning in an alternate life married to his college sweetheart.",
        "palette": ["#1E2D3D", "#7A2A24"]
    },
    {
        "tmdb_id": 2064,
        "title_ru": "Пока ты спал",
        "title_en": "While You Were Sleeping",
        "wiki": "While You Were Sleeping (film)",
        "year": 1995,
        "runtime": 103,
        "rating": 7.0,
        "genres_ru": ["Романтика", "Комедия"],
        "genres_en": ["Romance", "Comedy"],
        "mood": ["romance", "comedy", "nostalgia"],
        "overview_ru": "Уютная зимняя мелодрама с Сандрой Буллок в заснеженном Чикаго: из-за нелепого недоразумения огромная шумная семья принимает скромную Люси за невесту своего сына.",
        "overview_en": "A lonely Chicago transit worker saves her crush on Christmas and is hilariously mistaken for his fiancée by his warm family.",
        "palette": ["#243342", "#8A2830"]
    },
    {
        "tmdb_id": 331482,
        "title_ru": "Маленькие женщины",
        "title_en": "Little Women",
        "wiki": "Little Women (2019 film)",
        "year": 2019,
        "runtime": 135,
        "rating": 7.9,
        "genres_ru": ["Драма", "Романтика", "Семейный"],
        "genres_en": ["Drama", "Romance", "Family"],
        "mood": ["romance", "family", "nostalgia"],
        "overview_ru": "Тёплая, светлая экранизация Греты Гервиг о четырёх сёстрах Марч, зимних вечерах у камина, рождественских подарках и взрослении.",
        "overview_en": "Greta Gerwig's luminous, fireside-warm adaptation following the four March sisters through snowy New England winters.",
        "palette": ["#4A2622", "#20332C"]
    }
]


def fetch_wiki_poster(wiki_title):
    url = (
        "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=original|thumbnail"
        "&pithumbsize=600&pilicense=any&format=json&redirects=1&titles="
        + urllib.parse.quote(wiki_title)
    )
    req = urllib.request.Request(url, headers={"User-Agent": "KinoAdvent/2.0 (holiday-project)"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    pages = list(data.get("query", {}).get("pages", {}).values())
    if not pages:
        return None
    p = pages[0]
    thumb = p.get("thumbnail")
    orig = p.get("original")
    if thumb and thumb.get("source"):
        return thumb["source"]
    if orig and orig.get("source"):
        return orig["source"]
    return None


def main():
    with open("movies.json", "r", encoding="utf-8") as f:
        db = json.load(f)

    existing_ids = {m["tmdb_id"] for m in db["catalog"]}
    os.makedirs("assets/posters", exist_ok=True)
    added = 0
    posters_ok = 0

    for item in NEW_MOVIES:
        if item["tmdb_id"] in existing_ids:
            continue

        poster_path = f"assets/posters/{item['tmdb_id']}.jpg"
        has_poster = os.path.exists(poster_path) and os.path.getsize(poster_path) > 4000
        if not has_poster:
            try:
                img_url = fetch_wiki_poster(item["wiki"])
                if img_url:
                    req = urllib.request.Request(img_url, headers={"User-Agent": "KinoAdvent/2.0"})
                    img_bytes = urllib.request.urlopen(req, timeout=20).read()
                    if len(img_bytes) > 4000:
                        with open(poster_path, "wb") as out:
                            out.write(img_bytes)
                        has_poster = True
                        posters_ok += 1
                        print(f"OK poster {item['tmdb_id']} {item['title_ru']} ({len(img_bytes)} B)")
                    else:
                        print(f"SMALL poster {item['title_ru']}")
                else:
                    print(f"NO wiki poster {item['title_ru']} ({item['wiki']})")
            except Exception as e:
                print(f"ERR {item['title_ru']}: {e}")
            time.sleep(0.55)

        q_ru = urllib.parse.quote(f"{item['title_ru']} {item['year']} трейлер")
        q_en = urllib.parse.quote(f"{item['title_en']} {item['year']} trailer")
        qw_ru = urllib.parse.quote(item["title_ru"])
        qw_en = urllib.parse.quote(item["title_en"])

        entry = {
            "tmdb_id": item["tmdb_id"],
            "title_ru": item["title_ru"],
            "title_en": item["title_en"],
            "year": item["year"],
            "runtime": item["runtime"],
            "rating": item["rating"],
            "genres_ru": item["genres_ru"],
            "genres_en": item["genres_en"],
            "mood": item["mood"],
            "overview_ru": item["overview_ru"],
            "overview_en": item["overview_en"],
            "palette": item["palette"],
            "poster": poster_path if has_poster else "",
            "tmdb_url": f"https://www.themoviedb.org/movie/{item['tmdb_id']}",
            "trailer_url": f"https://www.youtube.com/results?search_query={q_ru}",
            "trailer_url_en": f"https://www.youtube.com/results?search_query={q_en}"
        }
        db["catalog"].append(entry)
        existing_ids.add(item["tmdb_id"])
        added += 1

    with open("movies.json", "w", encoding="utf-8") as f:
        json.dump(db, f, ensure_ascii=False, indent=2)

    print(f"DONE: added {added} movies, total catalog = {len(db['catalog'])}, new posters = {posters_ok}")


if __name__ == "__main__":
    main()
