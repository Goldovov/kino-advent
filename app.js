/* ==========================================================================
   КИНО-АДВЕНТ 2026 — Midnight Luxury Holiday Engine
   Botanical Pine Needles • Metallic Tinsel • Bengal Sparklers • Web Audio
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'kino_advent_2026_v1';

  /* -------------------- I18N DICTIONARY -------------------- */
  const I18N = {
    ru: {
      brand: 'Кино-Адвент',
      nav_calendar: 'Календарь',
      nav_tree: 'Ёлка',
      nav_wheel: 'Колесо удачи',
      nav_cozy: 'Уют и кухня',
      nav_wrapped: 'Итоги',
      snow_btn: 'Снег',
      theme_btn_day: 'День',
      theme_btn_night: 'Ночь',
      streak_suffix: 'дн. подряд',
      tomorrow_badge: 'Завтра…',
      letter_eyebrow: 'КАПСУЛА ВРЕМЕНИ',
      letter_title: 'Письмо себе в 2027',
      letter_sub: 'Напиши пару строк себе будущему — о чём мечтаешь. Запечатаем и откроем 31 декабря.',
      letter_ph: 'Дорогой я в 2027-м…',
      letter_seal: 'Запечатать ✦',
      letter_edit: 'Открыть и изменить',
      letter_save: 'Сохранить',
      letter_sealed_msg: 'Запечатано ✦ откроется 31 декабря',
      letter_opened_msg: 'С Новым годом! Вот твоё письмо из декабря ✦',
      letter_empty: 'Пока пусто — напиши пару строк и запечатай.',
      btn_tg_backup: 'Сохранить прогресс в Избранное Telegram',
      toast_streak: 'Серия: {n} дн. подряд! Так держать 🔥',
      toast_letter_sealed: 'Письмо запечатано — откроем 31 декабря ✦',
      toast_tg_backup: 'Открыли Telegram — отправь ссылку себе в Избранное',
      sparkler_label: 'Огни',
      music_off: 'Музыка',
      sfx_label: 'Звук',
      hero_dates: '5 — 31 декабря 2026',
      hero_h1: 'Что посмотреть до Нового года',
      hero_sub: '27 фильмов — по одному на каждый вечер декабря. Внутри ещё простое дело на 15 минут, чтобы появилось настроение, ёлка, которая наряжается сама, и колесо на случай, если хочется сюрприз. Стартуем 5 декабря — так получается ровно 27 вечеров до Нового года.',
      countdown_title: 'До 2027 года:',
      cd_days: 'дн',
      cd_hours: 'ч',
      cd_mins: 'мин',
      cd_secs: 'сек',
      btn_open_today: 'Открыть сегодняшнее кино',
      btn_all_days: 'Все 27 дней',
      btn_light_sparkler: 'Зажечь бенгальский огонь',
      ticket_today: 'СЕГОДНЯ В ПРОГРАММЕ',
      ticket_open_btn: 'Открыть карточку и ещё 2 варианта →',
      stat_opened: 'открыто',
      tree_lead: 'За каждый открытый день появляется шар, за выполненное дело — звезда. Нажми на любой шар, чтобы вспомнить фильм того вечера.',
      wheel_lead: 'Если хочется небольшой бонус к фильму: рецепт напитка, предсказание, викторина или секретный режим огней.',
      mosaic_lead: 'Нажми на любой постер — сразу откроем подборку похожего настроения.',
      wrap_lead: 'Всё, что ты выбрал и сделал за месяц. В любой день можно сохранить открытку на память.',
      fc1_title: 'Фильм дня и подборщик',
      fc1_desc: 'Три детерминированных фильма на каждую дату + умный подборщик по настроению: классика Disney, советский Новый год, уютная романтика и сказки.',
      fc2_title: 'Живая ёлка и ритуалы',
      fc2_desc: 'С каждым открытым днём на пушистых ветвях появляются стеклянные шары, а за выполненные зимние задания зажигаются золотые звёзды.',
      fc3_title: 'Колесо фортуны и Wrapped',
      fc3_desc: 'Одно вращение в день за согревающим рецептом, предсказанием на 2027 год или золотым билетом — и красивая открытка-итог в PNG.',
      pillar_go_cal: 'Открыть календарь →',
      pillar_go_tree: 'Нарядить ёлку →',
      pillar_go_wheel: 'Крутить колесо →',
      cal_eyebrow: '5 – 31 ДЕКАБРЯ • ОТКРЫВАЙ ПО ОДНОМУ',
      cal_title: 'Адвент-календарь',
      mood_all: 'Всё подряд',
      mood_disney: 'Disney и мультфильмы',
      mood_soviet: 'Советский Новый год',
      mood_comedy: 'Комедия',
      mood_family: 'Семейный уют',
      mood_romance: 'Романтика',
      mood_fairytale: 'Сказка',
      mood_nostalgia: 'Ностальгия',
      btn_pick_mood: 'Подобрать фильм на вечер',
      tree_eyebrow: 'ЖИВАЯ ХВОЯ, МИШУРА И ОГНИ',
      tree_title: 'Твоя новогодняя ёлка',
      tree_star_hint: 'Нажми на звезду для бенгальского салюта или кликни на любой шар на ёлке',
      tree_progress_title: 'Наряд ёлки',
      tree_ornaments_word: 'шаров',
      tree_stars_word: 'звёзд за задания',
      garland_mode_title: 'Режим гирлянды и мишуры',
      gm_gold: 'Тёплое шампанское',
      gm_cola: 'Рубиновый бархат',
      gm_frost: 'Серебряный иней',
      gm_party: 'Бенгальская ночь',
      oi_placeholder: 'Открывай окошки календаря — каждый стеклянный шар на ёлке хранит твой фильм и задание дня. Кликни на шар, чтобы вспомнить вечер.',
      wheel_eyebrow: 'ОДИН БОНУС КАЖДЫЙ ВЕЧЕР',
      wheel_title: 'Колесо фортуны',
      wheel_go: 'КРУТИТЬ',
      wheel_ready_badge: 'Доступно сегодня',
      wheel_done_badge: 'Выпало сегодня',
      wheel_extra_badge: 'Бонусное вращение',
      wheel_ready_title: 'Снежинка удачи на вечер',
      wheel_ready_desc: '12 ледяных лучей: северное сияние на ёлке, подарок под ёлку, золотой билет на любой из 100 фильмов, письмо в 2027 или пряничный вечер.',
      wheel_spin_btn: 'Крутить снежинку',
      wheel_spun_btn: 'Приходи завтра',
      mosaic_eyebrow: 'ИЗБРАННАЯ КОЛЛЕКЦИЯ',
      mosaic_title: 'Мозаика декабря',
      quotes_eyebrow: 'ЦИТАТЫ И ПРЕДСКАЗАНИЯ НА 2027',
      wrap_eyebrow: 'ТВОЯ ЛИЧНАЯ ХРОНИКА',
      wrap_title: 'Итоги декабря',
      wrap_movies_tag: 'КИНО',
      wrap_movies_title: 'Выбранные фильмы',
      wrap_tasks_tag: 'РИТУАЛЫ',
      wrap_tasks_title: 'Выполненные задания',
      wrap_prizes_tag: 'ФОРТУНА',
      wrap_prizes_title: 'Выпавшие бонусы',
      postcard_cta_title: 'Создай свою открытку-итог декабря',
      postcard_cta_desc: 'Элегантная вертикальная карточка в стиле Wrapped — сохрани в PNG или отправь друзьям в Telegram и Stories.',
      postcard_cta_btn: 'Создать открытку (PNG)',
      footer_desc: 'Коллекция зимнего кино 2026–2027. Весь прогресс сохраняется локально в твоём браузере без регистрации.',
      footer_tg: 'Telegram',
      footer_share: 'Поделиться',
      watch_where: 'Где смотреть',
      link_kinopoisk: 'Кинопоиск',
      link_vk: 'VK Видео',
      link_online: 'Найти в Яндекс Видео',
      link_tg_channel: 'Telegram-канал',
      tab_daily: '3 фильма дня',
      tab_matcher: 'Подборщик настроения',
      dur_all: 'Любая длительность',
      dur_short: 'До 95 мин (короткий)',
      dur_med: '95–125 мин (стандарт)',
      dur_long: 'От 125 мин (долгий вечер)',
      btn_shuffle: 'Перемешать',
      task_of_day: 'РИТУАЛ ДНЯ',
      btn_done: 'Сделано',
      btn_done_active: 'Выполнено ✦',
      modal_wheel_hint: 'Не забудь покрутить Колесо фортуны и забрать бонус вечера',
      btn_go_wheel: 'К колесу →',
      postcard_ready: 'Твоя открытка готова',
      btn_download_png: 'Скачать PNG',
      btn_share_tg: 'Поделиться в Telegram',
      month_dec: 'дек',
      today_badge: 'СЕГОДНЯ',
      locked_toast: 'Откроется {d} декабря — совсем скоро',
      pick_btn: 'Выбрать фильмом дня',
      picked_btn: '✓ Выбран на этот вечер',
      main_pick: 'Главный фильм',
      alt_pick: 'Альтернатива',
      mood_pick: 'Под настроение',
      min_short: 'мин',
      link_trailer: 'Трейлер',
      link_tmdb: 'TMDB',
      empty_movies: 'Пока не выбран ни один фильм — открой сегодняшнее окошко.',
      empty_tasks: 'Выполни первый ритуал дня, чтобы зажечь звезду на ёлке.',
      empty_prizes: 'Покрути Колесо фортуны — здесь соберутся все твои бонусы.',
      today_banner_in: 'Сегодня {d} декабря — доступно {n} из 27 окошек. Выбирай настроение и открывай.',
      today_banner_before: 'Адвент откроется 5 декабря. А пока можно зажечь бенгальские огни и изучить коллекцию.',
      today_banner_after: 'С Новым 2027 годом! Все 27 окошек декабря открыты.',
      oi_open_day: 'Открыть это окошко',
      oi_movie_label: 'Фильм:',
      oi_task_label: 'Ритуал:',
      oi_done: 'выполнен ✦',
      oi_not_done: 'ещё впереди',
      toast_movie_picked: 'Выбран фильм вечера: «{t}»',
      toast_task_done: 'Звезда за выполненный ритуал зажглась на ёлке ✦',
      toast_fireworks: 'Загадай новогоднее желание ✦',
      toast_copied: 'Ссылка скопирована — можно отправить друзьям',
      toast_imported: 'Прогресс успешно восстановлен',
      toast_reset: 'Прогресс сброшен',
      type_eyebrow: 'ОДИН ВЕЧЕР — ОДНО ОКОШКО',
      type_text: 'Не марафон, а ритуал: 15 минут на задание, ~100 минут на кино, одна звезда на ёлку. К 31 декабря — полностью наряженная ёлка и своя открытка года.',
      btn_export_progress: 'Скачать прогресс',
      btn_import_progress: 'Вернуть прогресс',
      btn_reset_progress: 'Сбросить',
      btn_reset_hold: 'Удержи для сброса',
      skip_to_content: 'Перейти к контенту',
      menu_btn: 'Меню',
      cmd_btn: 'Поиск',
      cmd_hint_nav: '↑↓ навигация · Enter выбрать',
      ach_eyebrow: 'ШАРИКИ-ДОСТИЖЕНИЯ НА ЁЛКУ',
      ach_title: 'Особые игрушки декабря',
      kitchen_title: 'Кухня декабря',
      kitchen_sub: '6 тёплых рецептов под кино: имбирные человечки, какао, глинтвейн. Нажми «Приготовил» — получишь шаг к шарику-прянику на ёлку.',
      kitchen_open: 'Открыть рецепт →',
      kitchen_cooked_badge: 'Готово',
      recipe_ingredients: 'ИНГРЕДИЕНТЫ',
      recipe_steps: 'КАК ГОТОВИТЬ',
      recipe_mark_done: 'Приготовил!',
      recipe_marked_done: '✓ Приготовлено',
      recipe_back: 'К рецептам',
      globe_eyebrow: 'СТЕКЛЯННЫЙ ШАР СО СНЕГОМ',
      globe_title: 'Потряси — пойдёт метель',
      globe_sub: 'Внутри — зимние герои: снеговик в шапочке Деда Мороза, имбирный пряник, северный олень и тёплый домик. Переключай сцены и поднимай снежный вихрь.',
      globe_hint: 'Потряси шар мышкой, пальцем или нажми кнопку справа',
      scene_snowman: 'Снеговик',
      scene_gingerbread: 'Пряник',
      scene_reindeer: 'Олень',
      scene_cabin: 'Зимний домик',
      btn_shake_globe: 'Потрясти шар',
      cut_eyebrow: 'МАСТЕРСКАЯ БУМАЖНОЙ СНЕЖИНКИ',
      cut_title: 'Вырежи свою снежинку',
      cut_sub: 'Веди мышкой или пальцем прямо по всему полю слева — вырезай края, узоры и отверстия как ножницами. Справа снежинка сразу раскроется, а кнопка «Мне повезёт» создаст готовый ажурный узор.',
      cut_paper_label: 'ВЫРЕЗАНИЕ',
      cut_preview_label: 'ЧТО ПОЛУЧИТСЯ',
      cut_lucky: 'Мне повезёт',
      cut_undo: 'Отменить',
      cut_clear: 'Очистить',
      cut_hang: 'Повесить на ёлку',
      cut_print: 'Скачать PNG',
      hearth_eyebrow: 'КАМИН И ПРЯНИЧНЫЙ ДОМИК',
      hearth_title: 'Посидеть у живого огня',
      hearth_sub: 'На каминной полке стоит пряничный домик в глазури, а внизу потрескивают дрова. Включи звук камина на фон, пока выбираешь фильм или пьёшь какао.',
      hearth_audio_on: 'Включить треск камина',
      hearth_audio_off: 'Выключить треск камина',
      hearth_stoke: 'Подбросить дров →',
      globe_oracle_init: 'Потряси шар, чтобы поднять метель и получить подсказку на этот вечер.'
    },
    en: {
      brand: 'Cinema Advent',
      nav_calendar: 'Calendar',
      nav_tree: 'Tree',
      nav_wheel: 'Wheel of Fortune',
      nav_cozy: 'Cozy & Kitchen',
      nav_wrapped: 'Wrapped',
      snow_btn: 'Snow',
      theme_btn_day: 'Day',
      theme_btn_night: 'Night',
      streak_suffix: 'day streak',
      tomorrow_badge: 'Tomorrow…',
      letter_eyebrow: 'TIME CAPSULE',
      letter_title: 'Letter to yourself in 2027',
      letter_sub: 'Write a few lines to your future self — what are you dreaming of. Sealed until December 31.',
      letter_ph: 'Dear me in 2027…',
      letter_seal: 'Seal ✦',
      letter_edit: 'Open & edit',
      letter_save: 'Save',
      letter_sealed_msg: 'Sealed ✦ opens December 31',
      letter_opened_msg: 'Happy New Year! Here is your December letter ✦',
      letter_empty: 'Still empty — write a few lines and seal it.',
      btn_tg_backup: 'Save progress to Telegram Saved Messages',
      toast_streak: 'Streak: {n} days in a row! Keep going 🔥',
      toast_letter_sealed: 'Letter sealed — see you on December 31 ✦',
      toast_tg_backup: 'Telegram opened — send the link to your Saved Messages',
      sparkler_label: 'Sparklers',
      music_off: 'Music',
      sfx_label: 'Sound',
      hero_dates: 'Dec 5 — 31, 2026',
      hero_h1: 'What to watch before New Year',
      hero_sub: '27 films — one for each December evening. Plus a simple 15-minute winter task, a tree that decorates itself, and a daily wheel. We start December 5 — exactly 27 evenings before New Year.',
      countdown_title: 'Until 2027:',
      cd_days: 'd',
      cd_hours: 'h',
      cd_mins: 'm',
      cd_secs: 's',
      btn_open_today: 'Open today’s film',
      btn_all_days: 'All 27 days',
      btn_light_sparkler: 'Light a sparkler',
      ticket_today: 'TONIGHT’S PICK',
      ticket_open_btn: 'Open card & 2 alternatives →',
      stat_opened: 'opened',
      tree_lead: 'Every opened day adds a glass bauble; every finished task lights a star. Click any ornament to revisit that evening.',
      wheel_lead: 'A small extra for tonight’s movie: a warm drink recipe, a 2027 note, trivia, or a secret tree light mode.',
      mosaic_lead: 'Click any poster to open films with a similar mood.',
      wrap_lead: 'Everything you picked and finished this month. Save a vintage postcard anytime.',
      fc1_title: 'Daily Film & Mood Matcher',
      fc1_desc: 'Three daily picks plus a smart Mood Matcher: classic Disney animation, retro winter gems, snowy romance, and fairytales.',
      fc2_title: 'Living Tree & Rituals',
      fc2_desc: 'Each opened door hangs a blown-glass bauble on real pine boughs, and every completed ritual lights a golden star.',
      fc3_title: 'Wheel of Fortune & Wrapped',
      fc3_desc: 'Spin once daily for warm drink recipes, 2027 fortunes, or a Golden Ticket — plus a dark-gold Wrapped PNG postcard.',
      pillar_go_cal: 'Open Calendar →',
      pillar_go_tree: 'Decorate Tree →',
      pillar_go_wheel: 'Spin Wheel →',
      cal_eyebrow: 'DEC 5 – 31 • ONE DOOR EVERY EVENING',
      cal_title: 'Advent Calendar',
      mood_all: 'All vibes',
      mood_disney: 'Disney & Animation',
      mood_soviet: 'Retro Classics',
      mood_comedy: 'Comedy',
      mood_family: 'Family Cozy',
      mood_romance: 'Romance',
      mood_fairytale: 'Fairytale',
      mood_nostalgia: 'Nostalgia',
      btn_pick_mood: 'Match Tonight’s Movie',
      tree_eyebrow: 'REAL PINE NEEDLES, TINSEL & LIGHTS',
      tree_title: 'Your Christmas Tree',
      tree_star_hint: 'Click the star for Bengal sparklers or tap any glass ornament on the tree',
      tree_progress_title: 'Tree Progress',
      tree_ornaments_word: 'ornaments',
      tree_stars_word: 'ritual stars',
      garland_mode_title: 'Garland & Tinsel Palette',
      gm_gold: 'Warm Champagne',
      gm_cola: 'Ruby Velvet',
      gm_frost: 'Silver Frost',
      gm_party: 'Sparkler Night',
      oi_placeholder: 'Open calendar doors — each glass ornament holds your film and ritual of the day. Click a bauble to revisit it.',
      wheel_eyebrow: 'ONE FESTIVE BONUS EVERY NIGHT',
      wheel_title: 'Wheel of Fortune',
      wheel_go: 'SPIN',
      wheel_ready_badge: 'Available today',
      wheel_done_badge: 'Won today',
      wheel_extra_badge: 'Bonus spin',
      wheel_ready_title: 'Evening Crystal Snowflake',
      wheel_ready_desc: '12 icy rays: Aurora lights on the tree, a gift under the tree, a Golden Ticket for any of 100 films, a 2027 letter, or a cozy ritual.',
      wheel_spin_btn: 'Spin Snowflake',
      wheel_spun_btn: 'Come back tomorrow',
      mosaic_eyebrow: 'CURATED WINTER ARCHIVE',
      mosaic_title: 'December Mosaic',
      quotes_eyebrow: 'QUOTES & 2027 FORTUNES',
      wrap_eyebrow: 'YOUR PERSONAL CHRONICLE',
      wrap_title: 'December Wrapped',
      wrap_movies_tag: 'CINEMA',
      wrap_movies_title: 'Chosen Films',
      wrap_tasks_tag: 'RITUALS',
      wrap_tasks_title: 'Completed Quests',
      wrap_prizes_tag: 'FORTUNE',
      wrap_prizes_title: 'Wheel Bonuses',
      postcard_cta_title: 'Create Your December Wrapped Postcard',
      postcard_cta_desc: 'A refined vertical Wrapped card — download as PNG or share on Telegram and Stories.',
      postcard_cta_btn: 'Create Postcard (PNG)',
      footer_desc: 'Winter Cinema Advent 2026–2027. Progress is stored locally in your browser with no sign-up required.',
      footer_tg: 'Telegram',
      footer_share: 'Share',
      watch_where: 'Where to watch',
      link_kinopoisk: 'Kinopoisk',
      link_vk: 'VK Video',
      link_online: 'Find on Yandex Video',
      link_tg_channel: 'Telegram channel',
      tab_daily: '3 Daily Picks',
      tab_matcher: 'Mood Matcher',
      dur_all: 'Any runtime',
      dur_short: 'Under 95 min (short)',
      dur_med: '95–125 min (standard)',
      dur_long: '125+ min (long evening)',
      btn_shuffle: 'Shuffle',
      task_of_day: 'EVENING RITUAL',
      btn_done: 'Complete',
      btn_done_active: 'Completed ✦',
      modal_wheel_hint: 'Don’t forget to spin the Wheel of Fortune for tonight’s bonus',
      btn_go_wheel: 'Go to Wheel →',
      postcard_ready: 'Your Postcard is Ready',
      btn_download_png: 'Download PNG',
      btn_share_tg: 'Share on Telegram',
      month_dec: 'Dec',
      today_badge: 'TODAY',
      locked_toast: 'Unlocks on December {d} — almost there',
      pick_btn: 'Pick for Tonight',
      picked_btn: '✓ Selected for Tonight',
      main_pick: 'Featured',
      alt_pick: 'Alternative',
      mood_pick: 'Mood Match',
      min_short: 'min',
      link_trailer: 'Trailer',
      link_tmdb: 'TMDB',
      empty_movies: 'No films chosen yet — open today’s window.',
      empty_tasks: 'Complete your first ritual to light a star on the tree.',
      empty_prizes: 'Spin the Wheel of Fortune to collect your bonuses.',
      today_banner_in: 'Today is December {d} — {n} of 27 doors are unlocked. Choose your mood and explore.',
      today_banner_before: 'Advent opens on December 5. Light a sparkler and browse the archive while you wait.',
      today_banner_after: 'Happy New Year 2027! All 27 December doors are unlocked.',
      oi_open_day: 'Open this window',
      oi_movie_label: 'Film:',
      oi_task_label: 'Ritual:',
      oi_done: 'completed ✦',
      oi_not_done: 'still ahead',
      toast_movie_picked: 'Tonight’s selection: “{t}”',
      toast_task_done: 'A golden star lit up on your tree ✦',
      toast_fireworks: 'Make a New Year’s wish ✦',
      toast_copied: 'Link copied — share with friends',
      toast_imported: 'Progress restored successfully',
      toast_reset: 'Progress reset',
      type_eyebrow: 'ONE EVENING — ONE WINDOW',
      type_text: 'Not a binge, but a ritual: 15 minutes for a cozy task, ~100 minutes for cinema, one star on the tree. By December 31 — a fully lit tree and your personal postcard.',
      btn_export_progress: 'Export progress',
      btn_import_progress: 'Restore progress',
      btn_reset_progress: 'Reset',
      btn_reset_hold: 'Hold to reset',
      skip_to_content: 'Skip to content',
      menu_btn: 'Menu',
      cmd_btn: 'Search',
      cmd_hint_nav: '↑↓ navigate · Enter select',
      ach_eyebrow: 'ACHIEVEMENT BAUBLES FOR YOUR TREE',
      ach_title: 'Special December Ornaments',
      kitchen_title: 'December Kitchen',
      kitchen_sub: '6 cozy movie-night recipes: gingerbread men, cocoa, mulled cider. Mark cooked to unlock the Gingerbread Man bauble on your tree.',
      kitchen_open: 'Open recipe →',
      kitchen_cooked_badge: 'Cooked',
      recipe_ingredients: 'INGREDIENTS',
      recipe_steps: 'DIRECTIONS',
      recipe_mark_done: 'I made this!',
      recipe_marked_done: '✓ Cooked',
      recipe_back: 'Back to recipes',
      globe_eyebrow: 'INTERACTIVE GLASS SNOW GLOBE',
      globe_title: 'Shake for a Winter Flurry',
      globe_sub: 'Inside: a snowman in a Santa hat, a gingerbread man, a reindeer, and a snowy cabin. Switch scenes and drag or shake to swirl the snow.',
      globe_hint: 'Drag or shake the globe, or press the button on the right',
      scene_snowman: 'Snowman',
      scene_gingerbread: 'Gingerbread',
      scene_reindeer: 'Reindeer',
      scene_cabin: 'Winter Cabin',
      btn_shake_globe: 'Shake the Globe',
      cut_eyebrow: 'PAPER SNOWFLAKE WORKSHOP',
      cut_title: 'Cut Your Own Snowflake',
      cut_sub: 'Drag anywhere across the left canvas to snip out shapes like real scissors — watch the paper snowflake unfold live on the right, or click “I’m feeling lucky”.',
      cut_paper_label: 'CUTTING',
      cut_preview_label: 'PREVIEW',
      cut_lucky: 'I’m feeling lucky',
      cut_undo: 'Undo',
      cut_clear: 'Clear',
      cut_hang: 'Hang on tree',
      cut_print: 'Download PNG',
      hearth_eyebrow: 'FIREPLACE & GINGERBREAD HOUSE',
      hearth_title: 'Warm Up by the Hearth',
      hearth_sub: 'A frosted gingerbread house sits on the mantelpiece above crackling logs. Turn on the fireplace crackle while you browse films or sip cocoa.',
      hearth_audio_on: 'Turn on fireplace crackle',
      hearth_audio_off: 'Mute fireplace crackle',
      hearth_stoke: 'Add a log →',
      globe_oracle_init: 'Shake the globe to swirl the snow and get tonight’s winter tip.'
    }
  };

  const QUOTES = [
    {
      ru: '«Искреннее доброе дело всегда зажигает другое.»',
      en: '“A true selfless act always sparks another.”',
      author_ru: 'Клаус (2019)',
      author_en: 'Klaus (2019)'
    },
    {
      ru: '«Колокольчик всё ещё звенит для тех, кто по-настоящему верит.»',
      en: '“The bell still rings for all who truly believe.”',
      author_ru: 'Полярный экспресс (2004)',
      author_en: 'The Polar Express (2004)'
    },
    {
      ru: '«Ни один человек не может считаться неудачником, если у него есть друзья.»',
      en: '“Remember, no man is a failure who has friends.”',
      author_ru: 'Эта замечательная жизнь (1946)',
      author_en: 'It’s a Wonderful Life (1946)'
    },
    {
      ru: '«Предсказание на 2027: год принесёт неожиданно лёгкое решение и вечер, который ты будешь вспоминать с улыбкой.»',
      en: '“2027 Fortune: this year brings an unexpectedly easy breakthrough and an evening you will cherish forever.”',
      author_ru: 'Новогодний оракул Кино-Адвента',
      author_en: 'Cinema Advent Oracle'
    },
    {
      ru: '«Какой же это Новый год — без тихого снега за окном, гирлянд и любимого кино?»',
      en: '“What kind of New Year is it without quiet snow outside, warm lights, and a beloved film?”',
      author_ru: 'Традиция декабря',
      author_en: 'December Tradition'
    }
  ];

  // 27 ornament slots mapped onto interactive-tree-canvas (520x620)
  const ORNAMENT_SLOTS = [
    { x: 260, y: 138 },
    { x: 230, y: 178 }, { x: 290, y: 178 },
    { x: 206, y: 222 }, { x: 260, y: 218 }, { x: 314, y: 222 },
    { x: 184, y: 270 }, { x: 234, y: 276 }, { x: 286, y: 276 }, { x: 336, y: 270 },
    { x: 162, y: 324 }, { x: 210, y: 332 }, { x: 260, y: 322 }, { x: 310, y: 332 }, { x: 358, y: 324 },
    { x: 142, y: 384 }, { x: 190, y: 396 }, { x: 238, y: 388 }, { x: 284, y: 388 }, { x: 330, y: 396 }, { x: 378, y: 384 },
    { x: 124, y: 450 }, { x: 176, y: 464 }, { x: 232, y: 458 }, { x: 288, y: 458 }, { x: 344, y: 464 }, { x: 396, y: 450 }
  ];

  const LUXURY_ORNAMENT_STYLES = [
    { base: '#A61128', hi: '#FF758F', rim: '#F7DF9C' }, // Ruby glass
    { base: '#C8983C', hi: '#FFF3C4', rim: '#FFF6D8' }, // Champagne gold
    { base: '#1B5E48', hi: '#7AD9B8', rim: '#E8C67A' }, // Emerald glass
    { base: '#7E1E32', hi: '#E88B9D', rim: '#F7DF9C' }, // Burgundy velvet
    { base: '#9EB7C9', hi: '#FFFFFF', rim: '#E6F2FA' }  // Silver frost
  ];

  const GARLAND_MODES = {
    gold:   { lights: ['#FFF5D1', '#F7DF9C', '#E8B84B'], tinsel: 'rgba(232, 198, 122, 0.55)' },
    cola:   { lights: ['#FF4D6D', '#FFF3D6', '#E8C67A'], tinsel: 'rgba(220, 60, 82, 0.55)' },
    frost:  { lights: ['#FFFFFF', '#CBE8FF', '#8CC8F5'], tinsel: 'rgba(215, 238, 255, 0.55)' },
    party:  { lights: ['#FFE58F', '#FF5C77', '#72EFDD', '#FFFFFF'], tinsel: 'rgba(247, 223, 156, 0.6)' },
    aurora: { lights: ['#64DFDF', '#80FFDB', '#C77DFF', '#E0FBFC'], tinsel: 'rgba(128, 255, 219, 0.52)' }
  };

  /* -------------------- CALM FELT-PIANO & SOFT TACTILE AUDIO ENGINE -------------------- */
  class HolidayAudio {
    constructor() {
      this.ctx = null;
      this.sfxEnabled = false;
      this.musicEnabled = false;
      this.musicTimer = null;
      this.chordIndex = 0;
    }

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    // Soft felt-hammer warm tone passed through a gentle low-pass filter (zero harshness)
    playFeltNote(freq, duration = 1.6, gainVal = 0.04, cutoff = 900, delay = 0) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.08);
    }

    // Very soft, delicate spark shimmer (only for explicit sparkler ignition)
    playSparklerCrackle(durationSec = 1.1) {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const sampleRate = ctx.sampleRate;
      const len = Math.floor(sampleRate * durationSec);
      const buffer = ctx.createBuffer(1, len, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.sin((i / len) * Math.PI) * 0.45;
        const pop = Math.random() > 0.992 ? (Math.random() * 2 - 1) * 0.45 : (Math.random() * 2 - 1) * 0.04;
        data[i] = pop * env;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2400;
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.value = 0.09;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    }

    playDoorOpen() {
      if (!this.sfxEnabled) return;
      // Gentle two-note warm felt interval (C5 -> G5)
      this.playFeltNote(523.25, 0.9, 0.042, 1100, 0);
      this.playFeltNote(783.99, 1.1, 0.032, 1100, 0.09);
    }

    playLockedShake() {
      if (!this.sfxEnabled) return;
      // Whisper-soft wooden mute thud
      this.playFeltNote(150, 0.09, 0.045, 340, 0);
    }

    playWheelTick() {
      if (!this.sfxEnabled) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      // Realistic 9ms soft wooden peg tap (filtered noise impulse, zero buzzy sine wave)
      const len = Math.floor(ctx.sampleRate * 0.009);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.22));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1650;
      bp.Q.value = 2.2;
      const g = ctx.createGain();
      g.gain.value = 0.22;
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start();
    }

    playWinFanfare() {
      if (!this.sfxEnabled) return;
      [392.0, 493.88, 587.33, 783.99].forEach((f, i) => {
        this.playFeltNote(f, 1.4, 0.038, 1050, i * 0.11);
      });
    }

    playTaskSparkle() {
      if (!this.sfxEnabled) return;
      [523.25, 659.25, 783.99].forEach((f, i) => {
        this.playFeltNote(f, 1.2, 0.036, 1050, i * 0.09);
      });
    }

    playBell() {
      if (!this.sfxEnabled) return;
      // Single soft crystal-felt chime
      this.playFeltNote(659.25, 0.95, 0.036, 1000, 0);
    }

    // Slow, serene, cozy winter ambient felt-piano progression (never rushes or jumps)
    startMusic() {
      if (this.musicTimer) return;
      this.ensureCtx();
      this.musicEnabled = true;

      // Warm slow winter major7 & add9 chords (C, Am9, Fmaj7, G6) — calm fireplace vibe
      const chords = [
        [261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
        [220.00, 261.63, 329.63, 392.00, 493.88], // Am9
        [174.61, 220.00, 261.63, 329.63, 392.00], // Fmaj9
        [196.00, 246.94, 293.66, 329.63, 440.00], // G6/9
        [261.63, 329.63, 392.00, 493.88, 523.25], // Cmaj7
        [174.61, 220.00, 261.63, 329.63, 440.00]  // Fmaj7
      ];

      const playChord = () => {
        if (!this.musicEnabled) return;
        const notes = chords[this.chordIndex % chords.length];
        // Gentle slow arpeggio rolled over 1.2 seconds, holding softly for 3.6 seconds
        notes.forEach((freq, i) => {
          const vol = i === 0 ? 0.028 : 0.022;
          this.playFeltNote(freq, 3.8, vol, 780, i * 0.28);
        });
        this.chordIndex = (this.chordIndex + 1) % chords.length;
        this.musicTimer = setTimeout(playChord, 3800);
      };
      playChord();
    }

    stopMusic() {
      this.musicEnabled = false;
      if (this.musicTimer) {
        clearTimeout(this.musicTimer);
        this.musicTimer = null;
      }
    }

    // Authentic crackling fireplace Web Audio generator (warm low rumble + organic wood pops)
    startFireplace() {
      if (this.fireRunning) return;
      const ctx = this.ensureCtx();
      if (!ctx) return;
      this.fireRunning = true;

      // Continuous soft warm hearth rumble (filtered pink-ish noise)
      const bufLen = ctx.sampleRate * 3;
      const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufLen; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2) * 0.45;
      }
      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = noiseBuf;
      rumbleSrc.loop = true;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 260;
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.value = 0.22;
      rumbleSrc.connect(lp);
      lp.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);
      rumbleSrc.start();
      this.fireNodes = { rumbleSrc, rumbleGain };

      // Organic random crackling sparks & wood pops
      const schedulePop = () => {
        if (!this.fireRunning || !this.ctx) return;
        const popLen = Math.floor(this.ctx.sampleRate * (0.008 + Math.random() * 0.018));
        const pBuf = this.ctx.createBuffer(1, popLen, this.ctx.sampleRate);
        const ch = pBuf.getChannelData(0);
        for (let i = 0; i < popLen; i++) {
          ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (popLen * 0.22));
        }
        const src = this.ctx.createBufferSource();
        src.buffer = pBuf;
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 900 + Math.random() * 2600;
        bp.Q.value = 1.6;
        const g = this.ctx.createGain();
        g.gain.value = 0.05 + Math.random() * 0.14;
        src.connect(bp);
        bp.connect(g);
        g.connect(this.ctx.destination);
        src.start();
        this.firePopTimer = setTimeout(schedulePop, 70 + Math.random() * 320);
      };
      schedulePop();
    }

    stopFireplace() {
      this.fireRunning = false;
      if (this.firePopTimer) { clearTimeout(this.firePopTimer); this.firePopTimer = null; }
      if (this.fireNodes) {
        try { this.fireNodes.rumbleSrc.stop(); } catch (_) {}
        this.fireNodes = null;
      }
    }
  }

  /* -------------------- REAL BENGAL SPARKLER ENGINE -------------------- */
  class SparklerEngine {
    constructor() {
      this.canvas = document.getElementById('sparkler-canvas');
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.enabled = true;
      this.sparks = [];
      this.emitters = [];
      this.w = 0;
      this.h = 0;
      if (this.canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.loop();
      }
    }

    resize() {
      if (!this.canvas) return;
      this.w = this.canvas.width = window.innerWidth;
      this.h = this.canvas.height = window.innerHeight;
    }

    // Spawn a crackling Bengal sparkler emitter at (x, y) for duration ms
    ignite(x, y, durationMs = 2400, intensity = 1) {
      if (!this.enabled || !this.ctx) return;
      if (this.emitters.length > 12) this.emitters.shift(); // anti-spam cap: max 12 live emitters
      if (this.sparks.length > 2500) this.sparks.splice(0, this.sparks.length - 2500);
      this.emitters.push({ x, y, end: performance.now() + Math.min(durationMs, 3000), intensity: Math.min(intensity, 1.5) });
      audio.playSparklerCrackle(Math.min(1.8, durationMs / 1000));
    }

    burst(x, y, count = 48) {
      if (!this.enabled || !this.ctx) return;
      if (this.sparks.length > 3000) return; // hard cap: tab never freezes
      count = Math.min(count, 60);
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.8 + Math.random() * 6.5;
        this.sparks.push({
          x, y,
          px: x, py: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          life: 1,
          decay: 0.018 + Math.random() * 0.025,
          branch: Math.random() > 0.72
        });
      }
    }

    loop() {
      const now = performance.now();
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Update active Bengal sparkler emitters
      for (let i = this.emitters.length - 1; i >= 0; i--) {
        const em = this.emitters[i];
        if (now > em.end) {
          this.emitters.splice(i, 1);
          continue;
        }
        // White-hot sparkler core glow
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const grad = ctx.createRadialGradient(em.x, em.y, 1, em.x, em.y, 44 * em.intensity);
        grad.addColorStop(0, 'rgba(255, 255, 250, 0.95)');
        grad.addColorStop(0.25, 'rgba(255, 224, 130, 0.55)');
        grad.addColorStop(1, 'rgba(255, 160, 40, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(em.x, em.y, 44 * em.intensity, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Emit rapid golden-white sparks
        const perFrame = Math.round(7 * em.intensity);
        for (let k = 0; k < perFrame; k++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 1.6 + Math.random() * 5.8;
          this.sparks.push({
            x: em.x + (Math.random() - 0.5) * 4,
            y: em.y + (Math.random() - 0.5) * 4,
            px: em.x,
            py: em.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.5,
            life: 1,
            decay: 0.024 + Math.random() * 0.032,
            branch: Math.random() > 0.78
          });
        }
      }

      // Draw & update sparks with glowing streaks
      if (this.sparks.length) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        for (let i = this.sparks.length - 1; i >= 0; i--) {
          const s = this.sparks[i];
          s.px = s.x;
          s.py = s.y;
          s.vx *= 0.965;
          s.vy = s.vy * 0.965 + 0.11;
          s.x += s.vx;
          s.y += s.vy;
          s.life -= s.decay;

          if (s.life <= 0) {
            // Tiny micro-fork spark at end of life (classic Bengal sparkler look!)
            if (s.branch) {
              for (let b = 0; b < 3; b++) {
                const a = Math.random() * Math.PI * 2;
                this.sparks.push({
                  x: s.x, y: s.y, px: s.x, py: s.y,
                  vx: Math.cos(a) * (1.2 + Math.random() * 2.2),
                  vy: Math.sin(a) * (1.2 + Math.random() * 2.2),
                  life: 0.45, decay: 0.06, branch: false
                });
              }
            }
            this.sparks.splice(i, 1);
            continue;
          }

          const g = Math.round(170 + s.life * 85);
          const b = Math.round(s.life * s.life * 220);
          ctx.strokeStyle = `rgba(255, ${g}, ${b}, ${s.life})`;
          ctx.lineWidth = 1.1 + s.life * 1.4;
          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  /* -------------------- REAL BOTANICAL PINE NEEDLES & TINSEL RENDERER -------------------- */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Draws a single realistic spruce branch with dozens of individual needles
  function drawSpruceBranch(ctx, x1, y1, x2, y2, needleLen, density, rng, frostChance = 0.16) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);

    // Woody dark stem
    ctx.strokeStyle = '#1E1610';
    ctx.lineWidth = Math.max(1.2, needleLen * 0.14);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const greens = ['#081C15', '#0D2B20', '#143D2E', '#1D523E', '#2A6B52'];
    const steps = Math.max(12, Math.floor(len * density));
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const bx = x1 + dx * p;
      const by = y1 + dy * p;
      const taper = 1 - p * 0.38;

      for (const side of [-1, 1]) {
        const spread = 0.42 + rng() * 0.58;
        const nAngle = angle + side * spread;
        const nLen = needleLen * taper * (0.72 + rng() * 0.48);
        const nx = bx + Math.cos(nAngle) * nLen;
        const ny = by + Math.sin(nAngle) * nLen;

        const isFrost = rng() < frostChance && p > 0.45;
        ctx.strokeStyle = isFrost ? 'rgba(218, 236, 245, 0.55)' : greens[Math.floor(rng() * greens.length)];
        ctx.lineWidth = 1.05 + rng() * 0.7;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(nx, ny);
        ctx.stroke();
      }
    }
  }

  // Draws shimmering metallic tinsel garland (мишура) along a quadratic curve
  function drawTinselGarland(ctx, x0, y0, cx, cy, x1, y1, color, rng) {
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
      const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;

      for (let j = 0; j < 4; j++) {
        const a = rng() * Math.PI * 2;
        const r = 4 + rng() * 8;
        ctx.strokeStyle = rng() > 0.78 ? 'rgba(255, 250, 230, 0.75)' : color;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
        ctx.stroke();
      }
    }
  }

  // Draws a glowing fairy light with soft optical bloom
  function drawBloomLight(ctx, x, y, color, radius, intensity = 1) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(x, y, 0.5, x, y, radius * 4.2);
    g.addColorStop(0, `rgba(255, 255, 248, ${0.95 * intensity})`);
    g.addColorStop(0.28, color);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius * 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draws a 3D blown-glass ornament with specular highlight
  function drawGlassBauble(ctx, x, y, r, style) {
    // Gold cap
    ctx.fillStyle = '#E8C67A';
    ctx.fillRect(x - r * 0.24, y - r - 3, r * 0.48, 4);

    // Sphere gradient
    const g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.34, r * 0.1, x, y, r);
    g.addColorStop(0, style.hi);
    g.addColorStop(0.45, style.base);
    g.addColorStop(1, '#070A0F');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Rim reflection
    ctx.strokeStyle = style.rim;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.globalAlpha = 1;

    // Crisp specular shine
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.32, y - r * 0.32, r * 0.22, r * 0.13, -0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Framing Evergreen Pine Boughs on Left & Right Sides of Screen ("иголки торчат сбоку + гирлянды + мишура")
  let frameLightCache = [];
  function renderPineFrame() {
    const canvas = document.getElementById('pine-frame-canvas');
    if (!canvas) return;
    const parent = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    const w = canvas.width = parent ? parent.clientWidth : window.innerWidth;
    const h = canvas.height = parent ? parent.clientHeight : window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    const isMobile = w < 720;
    const rng = mulberry32(20261231);
    const scale = isMobile ? 0.52 : 1;

    // Left corner overhanging pine boughs
    const leftBranches = [
      [-10, 0, 175 * scale, 58 * scale],
      [-10, 26, 145 * scale, 125 * scale],
      [-10, 74, 110 * scale, 185 * scale],
      [-10, 130, 82 * scale, 240 * scale],
      [60 * scale, -10, 230 * scale, 36 * scale]
    ];
    // Right corner overhanging pine boughs
    const rightBranches = [
      [w + 10, 0, w - 175 * scale, 58 * scale],
      [w + 10, 26, w - 145 * scale, 125 * scale],
      [w + 10, 74, w - 110 * scale, 185 * scale],
      [w + 10, 130, w - 82 * scale, 240 * scale],
      [w - 60 * scale, -10, w - 230 * scale, 36 * scale]
    ];

    leftBranches.forEach(([x1, y1, x2, y2]) => {
      drawSpruceBranch(ctx, x1, y1, x2, y2, 22 * scale, 0.55, rng, 0.22);
    });
    rightBranches.forEach(([x1, y1, x2, y2]) => {
      drawSpruceBranch(ctx, x1, y1, x2, y2, 22 * scale, 0.55, rng, 0.22);
    });

    // Subtle metallic tinsel drape on corners
    drawTinselGarland(ctx, 0, 42 * scale, 78 * scale, 96 * scale, 162 * scale, 48 * scale, 'rgba(232, 198, 122, 0.42)', rng);
    drawTinselGarland(ctx, w, 42 * scale, w - 78 * scale, 96 * scale, w - 162 * scale, 48 * scale, 'rgba(232, 198, 122, 0.42)', rng);

    // Warm fairy lights nestled in the side boughs
    frameLightCache = [
      [42 * scale, 32 * scale], [98 * scale, 54 * scale], [148 * scale, 44 * scale],
      [56 * scale, 112 * scale], [28 * scale, 174 * scale],
      [w - 42 * scale, 32 * scale], [w - 98 * scale, 54 * scale], [w - 148 * scale, 44 * scale],
      [w - 56 * scale, 112 * scale], [w - 28 * scale, 174 * scale]
    ];
    const palette = (GARLAND_MODES[state.progress.garlandMode] || GARLAND_MODES.gold).lights;
    frameLightCache.forEach(([lx, ly], idx) => {
      drawBloomLight(ctx, lx, ly, palette[idx % palette.length], 4.2 * scale, 0.85);
    });
  }

  // Builds a cached offscreen photorealistic botanical spruce tree (for Hero & Interactive sections)
  function buildBotanicalTreeBase(width, height, seed, withHeroOrnaments) {
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const ctx = off.getContext('2d');
    const rng = mulberry32(seed);
    const cx = width / 2;

    // Soft ambient floor shadow
    const sh = ctx.createRadialGradient(cx, height - 46, 10, cx, height - 46, width * 0.38);
    sh.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    sh.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(cx, height - 46, width * 0.38, 28, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rich dark wooden trunk
    const trGrad = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0);
    trGrad.addColorStop(0, '#1B110B');
    trGrad.addColorStop(0.5, '#3A2518');
    trGrad.addColorStop(1, '#120B07');
    ctx.fillStyle = trGrad;
    ctx.fillRect(cx - 18, height - 110, 36, 72);

    // Build 13 organic tiers of drooping spruce boughs from bottom to top
    const topY = height * 0.11;
    const botY = height * 0.84;
    const tiers = 13;
    const lightSpots = [];
    const tinselCurves = [];

    for (let t = 0; t < tiers; t++) {
      const frac = 1 - t / (tiers - 1); // 1 at bottom, 0 at top
      const y = topY + frac * (botY - topY);
      const maxSpan = width * (0.07 + frac * 0.37);
      const boughsInTier = Math.max(5, Math.round(5 + frac * 9));

      for (let b = 0; b < boughsInTier; b++) {
        const spreadFrac = (b / (boughsInTier - 1)) * 2 - 1; // -1..1
        const endX = cx + spreadFrac * maxSpan * (0.86 + rng() * 0.24);
        const droop = 18 + frac * 34 + Math.abs(spreadFrac) * 14;
        const endY = y + droop * (0.75 + rng() * 0.45);
        const startX = cx + spreadFrac * (maxSpan * 0.12);
        const needleSize = 14 + frac * 11;

        drawSpruceBranch(ctx, startX, y, endX, endY, needleSize, 0.62, rng, 0.14);

        // Add organic sub-twig for lush side needles
        if (Math.abs(spreadFrac) > 0.35) {
          const midX = (startX + endX) * 0.55;
          const midY = (y + endY) * 0.55;
          drawSpruceBranch(ctx, midX, midY, endX + Math.sign(spreadFrac) * 18, endY - 12, needleSize * 0.85, 0.55, rng, 0.22);
        }

        if (rng() > 0.42) {
          lightSpots.push({
            x: startX + (endX - startX) * (0.45 + rng() * 0.45),
            y: y + (endY - y) * (0.45 + rng() * 0.45),
            phase: rng() * Math.PI * 2,
            size: 2.8 + rng() * 2.2
          });
        }
      }

      if (t % 3 === 1 && frac > 0.18) {
        tinselCurves.push([
          cx - maxSpan * 0.78, y + 18,
          cx, y + 52 + frac * 18,
          cx + maxSpan * 0.78, y + 16
        ]);
      }
    }

    // Hero tree gets curated glossy blown-glass baubles baked in
    const heroOrnaments = [];
    if (withHeroOrnaments) {
      for (let i = 0; i < 20; i++) {
        const frac = 0.16 + (i / 20) * 0.78;
        const y = topY + frac * (botY - topY) + 12;
        const span = width * (0.06 + frac * 0.31);
        const x = cx + ((i % 2 === 0 ? -1 : 1) * (0.25 + rng() * 0.68)) * span;
        heroOrnaments.push({ x, y, r: 8 + rng() * 4.5, style: LUXURY_ORNAMENT_STYLES[i % LUXURY_ORNAMENT_STYLES.length] });
      }
    }

    return { baseCanvas: off, lightSpots, tinselCurves, heroOrnaments, cx, topY };
  }

  let heroTreeData = null;
  let interactiveTreeData = null;

  function initBotanicalTrees() {
    const heroCanvas = document.getElementById('hero-tree-canvas');
    if (heroCanvas) {
      heroTreeData = buildBotanicalTreeBase(heroCanvas.width, heroCanvas.height, 7772026, true);
    }
    const intCanvas = document.getElementById('interactive-tree-canvas');
    if (intCanvas) {
      interactiveTreeData = buildBotanicalTreeBase(intCanvas.width, intCanvas.height, 9992026, false);
    }

    const animateTrees = (now) => {
      const mode = GARLAND_MODES[state.progress.garlandMode] || GARLAND_MODES.gold;
      const tSec = now * 0.0022;

      if (heroCanvas && heroTreeData) {
        const ctx = heroCanvas.getContext('2d');
        ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
        ctx.drawImage(heroTreeData.baseCanvas, 0, 0);

        // Shimmering metallic tinsel
        const rng = mulberry32(42);
        heroTreeData.tinselCurves.forEach(c => drawTinselGarland(ctx, c[0], c[1], c[2], c[3], c[4], c[5], mode.tinsel, rng));

        // Blown-glass baubles
        heroTreeData.heroOrnaments.forEach(o => drawGlassBauble(ctx, o.x, o.y, o.r, o.style));

        // Animated blooming fairy lights
        heroTreeData.lightSpots.forEach((l, i) => {
          const pulse = 0.55 + 0.45 * Math.sin(tSec + l.phase);
          drawBloomLight(ctx, l.x, l.y, mode.lights[i % mode.lights.length], l.size, pulse);
        });

        // Glowing golden star on top
        drawBloomLight(ctx, heroTreeData.cx, heroTreeData.topY - 6, '#FFE599', 8.5, 0.9 + 0.1 * Math.sin(tSec * 2));
        ctx.fillStyle = '#FFF6D8';
        ctx.font = '40px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('✦', heroTreeData.cx, heroTreeData.topY - 4);
      }

      if (intCanvas && interactiveTreeData) {
        const ctx = intCanvas.getContext('2d');
        ctx.clearRect(0, 0, intCanvas.width, intCanvas.height);
        ctx.drawImage(interactiveTreeData.baseCanvas, 0, 0);

        const rng = mulberry32(84);
        interactiveTreeData.tinselCurves.forEach(c => drawTinselGarland(ctx, c[0], c[1], c[2], c[3], c[4], c[5], mode.tinsel, rng));

        interactiveTreeData.lightSpots.forEach((l, i) => {
          const pulse = 0.5 + 0.5 * Math.sin(tSec * 1.1 + l.phase);
          drawBloomLight(ctx, l.x, l.y, mode.lights[i % mode.lights.length], l.size, pulse);
        });
      }

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        requestAnimationFrame(animateTrees);
      }
    };
    requestAnimationFrame(animateTrees);
  }

  /* -------------------- APPLICATION STATE -------------------- */
  const audio = new HolidayAudio();
  const sparklers = new SparklerEngine();

  const state = {
    config: null,
    movies: [],
    moviesById: new Map(),
    days: [],
    tasksByDate: new Map(),
    prizes: [],
    recipes: [],
    activeRecipeId: null,
    todayStr: '',
    lang: 'ru',
    activeMood: 'all',
    modalDate: null,
    modalTab: 'daily',
    matcherMood: 'all',
    matcherDur: 'all',
    matcherSeedOffset: 0,
    quoteIdx: 0,
    wheelAngle: 0,
    wheelSpinning: false,
    progress: {
      opened: {},
      pickedMovie: {},
      doneTask: {},
      wheelSpins: {},
      extraSpinDate: '',
      garlandMode: 'gold',
      lang: 'ru',
      cookedRecipes: {},
      globeShakes: 0,
      globeScene: 'snowman',
      oracleLog: [],
      fireplaceNights: {},
      postcardTheme: 'tree',
      customFlakes: [],
      unlockedAch: {},
      snowEnabled: true,
      theme: 'dark',
      visitLog: {},
      letterText: '',
      letterSealed: false
    }
  };

  /* -------------------- HELPERS -------------------- */
  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.ru;
    let str = dict[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, v);
    }
    return str;
  }

  // Whitelist-sanitizer shared by loadProgress() and file import.
  // Prevents localStorage/file poisoning: drops unknown keys, huge blobs and bad dates.
  function sanitizeProgress(parsed) {
    const clean = {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return clean;
    const isDateKey = (k) => /^\d{4}-\d{2}-\d{2}$/.test(k);
    const capKeys = (obj, max = 500) => Object.keys(obj).length <= max;
    try {
      if (parsed.opened && typeof parsed.opened === 'object' && !Array.isArray(parsed.opened) && capKeys(parsed.opened)) {
        clean.opened = {};
        for (const [d, v] of Object.entries(parsed.opened)) if (isDateKey(d) && v) clean.opened[d] = 1;
      }
      if (parsed.pickedMovie && typeof parsed.pickedMovie === 'object' && !Array.isArray(parsed.pickedMovie) && capKeys(parsed.pickedMovie)) {
        clean.pickedMovie = {};
        for (const [d, id] of Object.entries(parsed.pickedMovie)) {
          if (isDateKey(d) && Number.isFinite(Number(id))) clean.pickedMovie[d] = Number(id);
        }
      }
      if (parsed.doneTask && typeof parsed.doneTask === 'object' && !Array.isArray(parsed.doneTask) && capKeys(parsed.doneTask)) {
        clean.doneTask = {};
        for (const [d, v] of Object.entries(parsed.doneTask)) if (isDateKey(d) && v) clean.doneTask[d] = 1;
      }
      if (parsed.wheelSpins && typeof parsed.wheelSpins === 'object' && capKeys(parsed.wheelSpins, 100)) {
        clean.wheelSpins = {};
        for (const [d, v] of Object.entries(parsed.wheelSpins)) {
          if (!isDateKey(d)) continue;
          const arr = Array.isArray(v) ? v : [v];
          const ids = arr.filter(x => typeof x === 'string' && /^[a-z0-9_]{1,40}$/.test(x)).slice(0, 2);
          if (ids.length) clean.wheelSpins[d] = ids;
        }
      }
      if (typeof parsed.extraSpinDate === 'string' && (parsed.extraSpinDate === '' || isDateKey(parsed.extraSpinDate))) clean.extraSpinDate = parsed.extraSpinDate;
      if (typeof parsed.garlandMode === 'string' && /^(gold|cola|frost|party|aurora)$/.test(parsed.garlandMode)) clean.garlandMode = parsed.garlandMode;
      if (parsed.cookedRecipes && typeof parsed.cookedRecipes === 'object' && !Array.isArray(parsed.cookedRecipes) && capKeys(parsed.cookedRecipes, 50)) {
        clean.cookedRecipes = {};
        for (const [k, v] of Object.entries(parsed.cookedRecipes)) if (/^[a-z0-9_]{1,40}$/.test(k) && v) clean.cookedRecipes[k] = 1;
      }
      if (typeof parsed.globeShakes === 'number' && parsed.globeShakes >= 0 && parsed.globeShakes < 100000) clean.globeShakes = Math.floor(parsed.globeShakes);
      if (typeof parsed.globeScene === 'string' && /^(snowman|gingerbread|reindeer|cabin)$/.test(parsed.globeScene)) clean.globeScene = parsed.globeScene;
      if (Array.isArray(parsed.customFlakes)) {
        // PNG-only: старые JPEG-флешки (чёрный квадрат вместо прозрачности) отбрасываем — надо перевесить
        clean.customFlakes = parsed.customFlakes
          .filter(x => typeof x === 'string' && x.startsWith('data:image/png;base64,') && x.length < 200000)
          .slice(-4);
      }
      if (parsed.unlockedAch && typeof parsed.unlockedAch === 'object' && !Array.isArray(parsed.unlockedAch) && capKeys(parsed.unlockedAch, 50)) {
        clean.unlockedAch = {};
        for (const [k, v] of Object.entries(parsed.unlockedAch)) if (/^[a-z0-9_]{1,40}$/.test(k) && v) clean.unlockedAch[k] = true;
      }
      if (typeof parsed.bonusGifts === 'number') clean.bonusGifts = Math.min(99, Math.max(0, Math.floor(parsed.bonusGifts)));
      if (Array.isArray(parsed.oracleLog)) {
        clean.oracleLog = parsed.oracleLog
          .filter(x => x && typeof x === 'object' && typeof x.text === 'string' && typeof x.scene === 'string')
          .map(x => ({ date: typeof x.date === 'string' ? x.date.slice(0, 10) : '', scene: /^(snowman|gingerbread|reindeer|cabin)$/.test(x.scene) ? x.scene : 'snowman', text: String(x.text).slice(0, 500) }))
          .slice(-12);
      }
      if (parsed.fireplaceNights && typeof parsed.fireplaceNights === 'object' && !Array.isArray(parsed.fireplaceNights) && capKeys(parsed.fireplaceNights, 100)) {
        clean.fireplaceNights = {};
        for (const [d, v] of Object.entries(parsed.fireplaceNights)) if (isDateKey(d) && v) clean.fireplaceNights[d] = 1;
      }
      if (typeof parsed.postcardTheme === 'string' && /^(tree|fireplace|globe|posters)$/.test(parsed.postcardTheme)) clean.postcardTheme = parsed.postcardTheme;
      if (typeof parsed.letterText === 'string') clean.letterText = parsed.letterText.slice(0, 1000);
      if (typeof parsed.letterSealed === 'boolean') clean.letterSealed = parsed.letterSealed;
      if (parsed.visitLog && typeof parsed.visitLog === 'object' && !Array.isArray(parsed.visitLog) && capKeys(parsed.visitLog, 100)) {
        clean.visitLog = {};
        for (const [d, v] of Object.entries(parsed.visitLog)) if (isDateKey(d)) clean.visitLog[d] = 1;
      }
      if (typeof parsed.snowEnabled === 'boolean') clean.snowEnabled = parsed.snowEnabled;
      if (parsed.theme === 'light' || parsed.theme === 'dark') clean.theme = parsed.theme;
    } catch (_) {}
    return clean;
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        if (raw.length > 1000000) return; // corrupted / farmed blob — ignore, keep defaults
        const parsed = JSON.parse(raw);
        const clean = sanitizeProgress(parsed);
        state.progress = { ...state.progress, ...clean };
        normalizeWheelSpins();
        if (!state.progress.cookedRecipes) state.progress.cookedRecipes = {};
        if (!Array.isArray(state.progress.customFlakes)) state.progress.customFlakes = [];
        if (!state.progress.unlockedAch) state.progress.unlockedAch = {};
        if (typeof state.progress.globeShakes !== 'number') state.progress.globeShakes = 0;
        if (!state.progress.globeScene) state.progress.globeScene = 'snowman';
        if (!Array.isArray(state.progress.oracleLog)) state.progress.oracleLog = [];
        if (!state.progress.fireplaceNights || typeof state.progress.fireplaceNights !== 'object') state.progress.fireplaceNights = {};
        if (!['tree', 'fireplace', 'globe', 'posters'].includes(state.progress.postcardTheme)) state.progress.postcardTheme = 'tree';
        if (typeof state.progress.snowEnabled !== 'boolean') state.progress.snowEnabled = true;
        if (state.progress.theme !== 'light' && state.progress.theme !== 'dark') state.progress.theme = 'dark';
        if (!state.progress.visitLog || typeof state.progress.visitLog !== 'object') state.progress.visitLog = {};
        if (typeof state.progress.letterText !== 'string') state.progress.letterText = '';
        if (typeof state.progress.letterSealed !== 'boolean') state.progress.letterSealed = false;
        if (parsed.lang === 'ru' || parsed.lang === 'en') state.lang = parsed.lang;
        // Migrate stale Mickey TMDB ID (13377 -> 13187)
        if (state.progress.pickedMovie) {
          for (const [k, v] of Object.entries(state.progress.pickedMovie)) {
            if (v === 13377) state.progress.pickedMovie[k] = 13187;
          }
        }
      }
    } catch (_) {}
  }

  function saveProgress() {
    state.progress.lang = state.lang;
    try {
      // Global overflow guard: trim heavy fields before hitting 5MB quota
      let json = JSON.stringify(state.progress);
      if (json.length > 800000) {
        if (Array.isArray(state.progress.customFlakes) && state.progress.customFlakes.length > 2) {
          state.progress.customFlakes = state.progress.customFlakes.slice(-2);
        }
        if (Array.isArray(state.progress.oracleLog) && state.progress.oracleLog.length > 12) {
          state.progress.oracleLog = state.progress.oracleLog.slice(-12);
        }
        json = JSON.stringify(state.progress);
        if (json.length > 1500000) {
          state.progress.customFlakes = [];
          json = JSON.stringify(state.progress);
        }
      }
      localStorage.setItem(STORAGE_KEY, json);
    } catch (err) {
      // localStorage quota (custom snowflake dataURLs are the usual culprit)
      const isQuota = err && (err.name === 'QuotaExceededError' || err.code === 22);
      if (isQuota && Array.isArray(state.progress.customFlakes) && state.progress.customFlakes.length) {
        try {
          // Drop oldest snowflakes and retry once so the rest of the progress survives
          state.progress.customFlakes = state.progress.customFlakes.slice(-2);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
          showToast(state.lang === 'ru'
            ? 'Память переполнена: старые снежинки удалены, прогресс сохранён'
            : 'Storage full: oldest snowflakes removed, progress saved');
          return;
        } catch (_) {}
      }
      showToast(state.lang === 'ru'
        ? 'Не удалось сохранить прогресс: переполнена память браузера'
        : 'Could not save progress: browser storage is full');
    }
  }

  function isLocalHost() {
    const h = (window.location.hostname || '').toLowerCase();
    return h === '' || h === 'localhost' || h === '127.0.0.1' || h === '::1' || h.endsWith('.local') || window.location.protocol === 'file:';
  }

  function isDateOverrideAllowed() {
    // ?date= is a dev-only tool: production visitors always get the real Moscow date
    try {
      const params = new URLSearchParams(window.location.search);
      if (!params.get('date')) return false;
      return isLocalHost();
    } catch (_) { return false; }
  }

  function getMoscowNowParts() {
    // All advent logic (unlocks, countdown) is anchored to Europe/Moscow, not visitor's locale
    try {
      const fmt = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Europe/Moscow',
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
      });
      const parts = Object.fromEntries(fmt.formatToParts(new Date()).map(p => [p.type, p.value]));
      return {
        dateStr: `${parts.year}-${parts.month}-${parts.day}`,
        timeStr: `${parts.hour}:${parts.minute}`
      };
    } catch (_) {
      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      return {
        dateStr: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
        timeStr: `${pad(now.getHours())}:${pad(now.getMinutes())}`
      };
    }
  }

  function getEffectiveTodayStr() {
    if (isDateOverrideAllowed()) {
      const override = new URLSearchParams(window.location.search).get('date');
      if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) return override;
    }
    return getMoscowNowParts().dateStr;
  }

  function dayNumFromDate(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
    if (!m) return 0;
    return parseInt(m[3], 10);
  }

  function formatDatePretty(dateStr) {
    const d = dayNumFromDate(dateStr);
    return state.lang === 'ru' ? `${d} декабря` : `December ${d}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function movieTitle(m) { if (!m) return '—'; return state.lang === 'ru' ? (m.title_ru || m.title_en || '—') : (m.title_en || m.title_ru || '—'); }
  function movieOverview(m) { if (!m) return ''; return state.lang === 'ru' ? (m.overview_ru || '') : (m.overview_en || ''); }
  function movieGenres(m) { if (!m) return ''; return ((state.lang === 'ru' ? m.genres_ru : m.genres_en) || []).join(' · '); }

  function posterGradient(m) {
    const [c1, c2] = m.palette || ['#5A0B1B', '#102420'];
    return `linear-gradient(155deg, ${c1} 0%, ${c2} 100%)`;
  }

  // Escapes trusted-catalog strings before innerHTML (defense in depth if JSON/host is compromised)
  function escapeHTML(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeAttr(s) { return escapeHTML(s).replace(/`/g, '&#96;'); }

  // Allowlist for all external/asset URLs. Blocks javascript:/data:text/html:/vbscript:
  // even if movies.json / recipes.json / config.json is compromised on host/CDN.
  function safeHttpUrl(u, fallback = '#') {
    try {
      const s = String(u == null ? '' : u).trim();
      if (!s) return fallback;
      if (/^assets\//.test(s) && !/["'<>\s]/.test(s)) return s;
      if (/^\/(?!\/)[^"'<>\s]*$/.test(s)) return s;
      if (/^https:\/\/(www\.youtube\.com|youtu\.be|www\.themoviedb\.org|image\.tmdb\.org|t\.me|vk\.com|www\.kinopoisk\.ru|vkvideo\.ru|yandex\.ru|fonts\.googleapis\.com|fonts\.gstatic\.com)\//.test(s)) return s;
      return fallback;
    } catch (_) { return fallback; }
  }

  // All "where to watch" links go to Kinopoisk search: https://www.kinopoisk.ru/index.php?kp_query=<encoded "Title Year">
  // Watch links are built at runtime from the Russian title + year — no stored vendor URLs.
  function watchLinks(titleRu, year) {
    const q = `${titleRu} ${year}`;
    return {
      kinopoisk: 'https://www.kinopoisk.ru/index.php?kp_query=' + encodeURIComponent(q),
      vk: 'https://vkvideo.ru/search?q=' + encodeURIComponent(`${q} фильм`),
      online: 'https://yandex.ru/video/search?text=' + encodeURIComponent(`${q} смотреть онлайн`)
    };
  }

  function vkShareUrl(pageUrl, text) {
    return 'https://vk.com/share.php?url=' + encodeURIComponent(pageUrl) + (text ? '&title=' + encodeURIComponent(text) : '');
  }

  function tgShareUrl(pageUrl, text) {
    return 'https://t.me/share/url?url=' + encodeURIComponent(pageUrl) + (text ? '&text=' + encodeURIComponent(text) : '');
  }

  function getSiteBaseUrl() {
    try {
      const cfg = String((state.config && state.config.siteUrl) || '').trim();
      if (cfg && !cfg.includes('example.com')) return cfg.replace(/\/$/, '');
    } catch (_) {}
    try { return window.location.origin; } catch (_) { return ''; }
  }

  /* -------------------- UX-UPGRADE: STREAK, LETTER, THEME, TG BACKUP -------------------- */
  function nextDateStr(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    if (!m) return '';
    const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + 1);
    const pad = (n) => String(n).padStart(2, '0');
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  function prevDateStr(dateStr) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr || '');
    if (!m) return '';
    const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) - 1);
    const pad = (n) => String(n).padStart(2, '0');
    return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
  }

  // Series of consecutive visit days (visitLog seeded from opened doors for old profiles)
  function recordVisit() {
    if (!state.progress.visitLog || typeof state.progress.visitLog !== 'object') state.progress.visitLog = {};
    if (!state.todayStr) return;
    Object.keys(state.progress.opened || {}).forEach(d => { state.progress.visitLog[d] = 1; });
    if (!state.progress.visitLog[state.todayStr]) {
      state.progress.visitLog[state.todayStr] = 1;
      saveProgress();
    }
    const keys = Object.keys(state.progress.visitLog).sort();
    if (keys.length > 90) {
      keys.slice(0, keys.length - 90).forEach(k => delete state.progress.visitLog[k]);
      saveProgress();
    }
  }

  function getStreak() {
    if (!state.todayStr) return 0;
    const log = state.progress.visitLog || {};
    const opened = state.progress.opened || {};
    const has = (d) => log[d] || opened[d];
    let streak = 0;
    let cursor = has(state.todayStr) ? state.todayStr : prevDateStr(state.todayStr);
    while (cursor && has(cursor) && streak < 40) {
      streak++;
      cursor = prevDateStr(cursor);
    }
    return streak;
  }

  function updateStreakUI() {
    const el = document.getElementById('hero-streak-count');
    if (el) el.textContent = String(Math.max(1, getStreak()));
  }

  function applyTheme() {
    const isLight = state.progress.theme === 'light';
    if (isLight) document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    const btn = document.getElementById('btn-theme');
    if (btn) {
      btn.classList.toggle('is-active', isLight);
      btn.setAttribute('aria-pressed', String(isLight));
      const lbl = btn.querySelector('.ctrl-label');
      if (lbl) lbl.textContent = isLight ? t('theme_btn_night') : t('theme_btn_day');
    }
  }

  // Compact progress -> URL-safe base64 (no server, restores tree on any device)
  function encodeProgressToHash() {
    const dayNums = (obj) => Object.keys(obj || {}).filter(isDateUnlocked).map(dayNumFromDate);
    const compact = {
      v: 1,
      o: dayNums(state.progress.opened),
      p: state.progress.pickedMovie || {},
      d: dayNums(state.progress.doneTask),
      w: state.progress.wheelSpins || {},
      g: state.progress.garlandMode || 'gold',
      c: Object.keys(state.progress.cookedRecipes || {}),
      s: state.progress.globeShakes || 0,
      lt: (state.progress.letterText || '').slice(0, 1000),
      ls: state.progress.letterSealed ? 1 : 0
    };
    const json = JSON.stringify(compact);
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeProgressFromHash(code) {
    if (!code || code.length > 6000) return null;
    try {
      const b64 = code.replace(/-/g, '+').replace(/_/g, '/');
      const json = decodeURIComponent(escape(atob(b64)));
      const c = JSON.parse(json);
      if (!c || typeof c !== 'object' || c.v !== 1) return null;
      const clean = {};
      const numToDate = (n) => {
        n = Number(n);
        if (!Number.isFinite(n) || n < 5 || n > 31) return null;
        return `2026-12-${String(n).padStart(2, '0')}`;
      };
      if (Array.isArray(c.o)) {
        clean.opened = {};
        c.o.forEach(n => { const d = numToDate(n); if (d) clean.opened[d] = true; });
      }
      if (c.p && typeof c.p === 'object') {
        clean.pickedMovie = {};
        for (const [d, id] of Object.entries(c.p)) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Number(id))) clean.pickedMovie[d] = Number(id);
        }
      }
      if (Array.isArray(c.d)) {
        clean.doneTask = {};
        c.d.forEach(n => { const d = numToDate(n); if (d) clean.doneTask[d] = true; });
      }
      if (c.w && typeof c.w === 'object') {
        clean.wheelSpins = {};
        for (const [d, v] of Object.entries(c.w)) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) continue;
          const arr = Array.isArray(v) ? v : [v];
          const ids = arr.filter(x => typeof x === 'string' && /^[a-z0-9_]{1,40}$/.test(x));
          if (ids.length) clean.wheelSpins[d] = ids;
        }
      }
      if (typeof c.g === 'string' && /^(gold|cola|frost|party|aurora)$/.test(c.g)) clean.garlandMode = c.g;
      if (Array.isArray(c.c)) {
        clean.cookedRecipes = {};
        c.c.forEach(id => { if (typeof id === 'string' && id.length < 60) clean.cookedRecipes[id] = true; });
      }
      if (typeof c.s === 'number' && c.s >= 0 && c.s < 100000) clean.globeShakes = Math.floor(c.s);
      if (typeof c.lt === 'string') clean.letterText = c.lt.slice(0, 1000);
      if (c.ls === 1) clean.letterSealed = true;
      if (clean.pickedMovie) {
        for (const [k, v] of Object.entries(clean.pickedMovie)) {
          if (v === 13377) clean.pickedMovie[k] = 13187;
        }
      }
      return clean;
    } catch (_) { return null; }
  }

  function restoreProgressFromHash() {
    let code = '';
    try {
      const h = window.location.hash || '';
      if (h.startsWith('#restore=')) code = h.slice('#restore='.length);
    } catch (_) {}
    if (!code) return false;
    const clean = decodeProgressFromHash(code);
    if (!clean) return false;
    state.progress = { ...state.progress, ...clean };
    if (!state.progress.visitLog || typeof state.progress.visitLog !== 'object') state.progress.visitLog = {};
    Object.keys(state.progress.opened || {}).forEach(d => { state.progress.visitLog[d] = 1; });
    saveProgress();
    try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (_) {}
    return true;
  }

  // Letter to 2027 capsule
  function renderLetter() {
    const ta = document.getElementById('letter-text');
    const st = document.getElementById('letter-state');
    const btn = document.getElementById('btn-letter-seal');
    if (!ta || !st || !btn) return;
    const canOpen = state.todayStr && state.config && state.todayStr >= state.config.endDate;
    const sealed = Boolean(state.progress.letterSealed);
    if (ta.value !== (state.progress.letterText || '')) ta.value = state.progress.letterText || '';
    const label = btn.querySelector('span') || btn;
    if (sealed && !canOpen) {
      ta.disabled = true;
      st.textContent = t('letter_sealed_msg');
      label.textContent = t('letter_edit');
    } else {
      ta.disabled = false;
      if (sealed && canOpen) st.textContent = t('letter_opened_msg');
      else if ((state.progress.letterText || '').trim()) st.textContent = `${(state.progress.letterText || '').trim().length} / 1000`;
      else st.textContent = t('letter_empty');
      label.textContent = (sealed && canOpen) ? t('letter_save') : t('letter_seal');
      if (sealed && canOpen) { state.progress.letterSealed = false; saveProgress(); }
    }
    const ph = ta.getAttribute('data-i18n-ph');
    if (ph) ta.placeholder = t(ph);
  }

  /* -------------------- SNOWFALL -------------------- */
  function initSnow() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = document.getElementById('snow-canvas');
    if (!canvas) return;
    state.snowOn = state.progress.snowEnabled !== false;
    const applySnowVisibility = () => {
      canvas.style.display = state.snowOn ? '' : 'none';
      const btn = document.getElementById('btn-snow');
      if (btn) {
        btn.classList.toggle('is-active', state.snowOn);
        btn.setAttribute('aria-pressed', String(state.snowOn));
      }
    };
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const count = window.innerWidth < 768 ? 28 : 72;
    const flakes = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);
    applySnowVisibility();
    state.applySnowVisibility = applySnowVisibility;

    for (let i = 0; i < count; i++) {
      const layer = i % 3;
      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: layer === 0 ? 1.1 + Math.random() : layer === 1 ? 2.0 + Math.random() * 1.2 : 3.2 + Math.random() * 1.4,
        vy: layer === 0 ? 0.3 + Math.random() * 0.35 : layer === 1 ? 0.65 + Math.random() * 0.5 : 1.0 + Math.random() * 0.6,
        vx: (Math.random() - 0.5) * 0.35,
        alpha: layer === 0 ? 0.25 : layer === 1 ? 0.48 : 0.68,
        phase: Math.random() * Math.PI * 2
      });
    }

    function draw() {
      if (!state.snowOn) { requestAnimationFrame(draw); return; }
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.01;
        f.x += f.vx + Math.sin(f.phase) * 0.3;
        f.y += f.vy;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        if (f.x < -8) f.x = w + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 239, 230, ${f.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* -------------------- LIVE COUNTDOWN -------------------- */
  function getNewYearTargetMs() {
    const raw = String(state.config.targetNewYear || '2027-01-01T00:00:00');
    // Config stores wall-clock Moscow time without offset — interpret it as Europe/Moscow
    const hasTz = /[zZ]|[+-]\d{2}:?\d{2}$/.test(raw);
    const iso = hasTz ? raw : `${raw}+03:00`;
    const ms = Date.parse(iso);
    return Number.isFinite(ms) ? ms : new Date(state.config.targetNewYear).getTime();
  }

  function startCountdown() {
    const target = getNewYearTargetMs();

    function tick() {
      // Absolute time: Moscow midnight target vs real now. ?date= only shifts the simulated
      // date on localhost dev machines, never in production.
      let nowMs = Date.now();
      if (isDateOverrideAllowed()) {
        const override = new URLSearchParams(window.location.search).get('date');
        if (override && /^\d{4}-\d{2}-\d{2}$/.test(override)) {
          const real = new Date();
          const sim = Date.parse(`${override}T${String(real.getHours()).padStart(2, '0')}:${String(real.getMinutes()).padStart(2, '0')}:${String(real.getSeconds()).padStart(2, '0')}+03:00`);
          if (Number.isFinite(sim)) nowMs = sim;
        }
      }
      const diff = Math.max(0, target - nowMs);
      document.getElementById('cd-days').textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
      document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
      document.getElementById('cd-mins').textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      document.getElementById('cd-secs').textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
    }
    tick();
    setInterval(tick, 1000);
  }

  /* -------------------- ADVENT CALENDAR -------------------- */
  function isDateUnlocked(dateStr) {
    if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
    if (typeof state.todayStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(state.todayStr)) return false;
    return dateStr <= state.todayStr;
  }

  function renderCalendar() {
    const grid = document.getElementById('advent-grid');
    const banner = document.getElementById('today-banner');
    if (!grid) return;
    if (!state.movies.length || !state.days.length) {
      grid.innerHTML = `<p class="wrap-empty">${escapeHTML(state.lang === 'ru' ? 'Каталог загружается… проверьте соединение и обновите страницу.' : 'Catalog is loading… check connection and reload.')}</p>`;
      return;
    }

    const unlockedCount = state.days.filter(d => isDateUnlocked(d.date)).length;

    let bannerHtml = '';
    if (state.todayStr < state.config.startDate) {
      bannerHtml = t('today_banner_before');
    } else if (state.todayStr > state.config.endDate) {
      bannerHtml = t('today_banner_after');
    } else {
      bannerHtml = t('today_banner_in', { d: dayNumFromDate(state.todayStr), n: unlockedCount });
    }
    banner.textContent = bannerHtml;

    document.getElementById('hero-opened-count').textContent =
      Object.keys(state.progress.opened).filter(isDateUnlocked).length;

    updateOpenTodayBtn();
    updateStreakUI();

    // Teaser: tomorrow's locked door shows a blurred poster silhouette
    const teaserDate = state.todayStr < state.config.startDate
      ? state.config.startDate
      : nextDateStr(state.todayStr);

    grid.innerHTML = '';
    state.days.forEach((dayObj) => {
      const { date, pick_ids } = dayObj;
      const num = dayNumFromDate(date);
      const unlocked = isDateUnlocked(date);
      const isToday = date === state.todayStr;
      const isOpened = Boolean(state.progress.opened[date]);
      const chosenId = state.progress.pickedMovie[date] || pick_ids[0];
      const movie = state.moviesById.get(chosenId) || state.moviesById.get(pick_ids[0]) || state.movies[0] || { title_ru: '—', title_en: '—', year: '', runtime: 0, mood: [], poster: '', emoji: '✦' };
      const taskDone = Boolean(state.progress.doneTask[date]);
      // Mood filter: day matches when the chosen film or any of the 3 daily picks has this mood
      let matchesMood = true;
      if (state.activeMood && state.activeMood !== 'all') {
        const pool = [movie, ...(pick_ids || []).map(id => state.moviesById.get(id)).filter(Boolean)];
        matchesMood = pool.some(m => (m.mood || []).includes(state.activeMood));
      }

      const btn = document.createElement('button');
      btn.type = 'button';

      if (!unlocked) {
        const isTeaser = date === teaserDate && state.days.some(d => d.date === teaserDate);
        if (isTeaser) {
          const teaserDay = state.days.find(d => d.date === teaserDate);
          const teaserMovie = (teaserDay && state.moviesById.get(teaserDay.pick_ids[0])) || movie;
          btn.className = 'advent-door is-locked is-tomorrow' + (matchesMood ? '' : ' is-dimmed');
          btn.setAttribute('aria-label', `${formatDatePretty(date)} — ${t('tomorrow_badge')}`);
          btn.innerHTML = `
            ${teaserMovie.poster ? `<img class="door-teaser-img" src="${escapeAttr(safeHttpUrl(teaserMovie.poster))}?v=3" alt="" loading="lazy">` : ''}
            <span class="door-num">${num}</span>
            <span class="door-tomorrow-label">${escapeHTML(t('tomorrow_badge'))}</span>
          `;
        } else {
          btn.className = 'advent-door is-locked' + (matchesMood ? '' : ' is-dimmed');
          btn.setAttribute('aria-label', `${formatDatePretty(date)} — locked`);
          btn.innerHTML = `
            <span class="door-num">${num}</span>
            <span class="door-month">${t('month_dec')}</span>
            <span class="door-lock-glyph">✦</span>
          `;
        }
        btn.addEventListener('click', () => {
          audio.playLockedShake();
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          showToast(t('locked_toast', { d: num }));
        });
      } else if (isOpened) {
        btn.className = 'advent-door is-opened' + (matchesMood ? '' : ' is-dimmed');
        btn.style.background = posterGradient(movie);
        btn.setAttribute('aria-label', `${formatDatePretty(date)} — ${movieTitle(movie)}`);
        btn.innerHTML = `
          ${movie.poster ? `<img class="door-poster-img" src="${escapeAttr(safeHttpUrl(movie.poster))}?v=3" alt="${escapeAttr(movieTitle(movie))}" loading="lazy">` : `<div class="poster-fallback" aria-hidden="true">${escapeHTML(movie.emoji || '✦')}</div>`}
          <div class="door-opened-top">
            <span>${num} ${escapeHTML(t('month_dec'))}</span>
            <span>${taskDone ? '✦' : '·'}</span>
          </div>
          <div class="door-opened-title">${escapeHTML(movieTitle(movie))}</div>
        `;
        btn.addEventListener('click', () => openDayModal(date, 'daily', false));
      } else {
        btn.className = `advent-door ${isToday ? 'is-today' : 'is-available'}` + (matchesMood ? '' : ' is-dimmed');
        btn.setAttribute('aria-label', `${formatDatePretty(date)} — open`);
        btn.innerHTML = `
          ${isToday ? `<span class="door-today-badge">${t('today_badge')}</span>` : ''}
          <span class="door-num">${num}</span>
          <span class="door-month">${t('month_dec')}</span>
          <span class="door-lock-glyph">✦</span>
        `;
        btn.addEventListener('click', (e) => {
          const now = performance.now();
          if (btn._lastClick && now - btn._lastClick < 300) return; // debounce 300ms anti-spam
          btn._lastClick = now;
          sparklers.burst(e.clientX, e.clientY, 34);
          openDayModal(date, 'daily', true);
        });
      }

      grid.appendChild(btn);
    });
  }

  /* -------------------- DAY MODAL & MOOD MATCHER -------------------- */
  function openDayModal(dateStr, initialTab = 'daily', isFirstOpen = false) {
    state.modalDate = dateStr;
    state.modalTab = initialTab;

    if (!state.progress.opened[dateStr]) {
      state.progress.opened[dateStr] = true;
      const dayObj = state.days.find(d => d.date === dateStr);
      if (dayObj && !state.progress.pickedMovie[dateStr]) {
        state.progress.pickedMovie[dateStr] = dayObj.pick_ids[0];
      }
      saveProgress();
      isFirstOpen = true;
    }

    audio.playDoorOpen();

    const modal = document.getElementById('day-modal');
    const ribbon = document.getElementById('modal-unwrap-ribbon');
    ribbon.classList.remove('play');
    if (isFirstOpen && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void ribbon.offsetWidth;
      ribbon.classList.add('play');
    }

    document.getElementById('modal-date-pill').textContent = formatDatePretty(dateStr);
    document.getElementById('modal-day-title').textContent =
      state.lang === 'ru' ? `Окошко ${dayNumFromDate(dateStr)} декабря` : `December ${dayNumFromDate(dateStr)} Window`;

    renderModalTabs();
    renderModalMovies();
    renderModalTask();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    renderCalendar();
    renderInteractiveTreeOverlay();
    renderWrapped();
  }

  function closeDayModal() {
    const modal = document.getElementById('day-modal');
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderModalTabs() {
    document.getElementById('tab-daily').classList.toggle('active', state.modalTab === 'daily');
    document.getElementById('tab-matcher').classList.toggle('active', state.modalTab === 'matcher');
    document.getElementById('matcher-controls').classList.toggle('hidden', state.modalTab !== 'matcher');
    if (state.modalTab === 'matcher') renderModalMoodChips();
  }

  function renderModalMoodChips() {
    const wrap = document.getElementById('modal-mood-chips');
    const moods = [
      ['all', 'mood_all'], ['disney', 'mood_disney'], ['soviet', 'mood_soviet'],
      ['comedy', 'mood_comedy'], ['family', 'mood_family'], ['romance', 'mood_romance'],
      ['fairytale', 'mood_fairytale'], ['nostalgia', 'mood_nostalgia']
    ];
    wrap.innerHTML = '';
    moods.forEach(([key, i18nKey]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mood-chip ${state.matcherMood === key ? 'active' : ''}`;
      btn.textContent = t(i18nKey);
      btn.addEventListener('click', () => {
        state.matcherMood = key;
        state.matcherSeedOffset = 0;
        renderModalMoodChips();
        renderModalMovies();
      });
      wrap.appendChild(btn);
    });
  }

  function getMatcherCandidates() {
    let list = state.movies.slice();
    if (state.matcherMood !== 'all') list = list.filter(m => (m.mood || []).includes(state.matcherMood));
    if (state.matcherDur === 'short') list = list.filter(m => m.runtime <= 95);
    else if (state.matcherDur === 'medium') list = list.filter(m => m.runtime > 95 && m.runtime <= 125);
    else if (state.matcherDur === 'long') list = list.filter(m => m.runtime > 125);
    if (!list.length) list = state.movies.slice();

    const start = (state.matcherSeedOffset * 3) % list.length;
    const picks = [];
    for (let i = 0; i < Math.min(3, list.length); i++) {
      picks.push(list[(start + i) % list.length]);
    }
    return picks;
  }

  function renderModalMovies() {
    const grid = document.getElementById('modal-movies-grid');
    if (!grid || !state.modalDate) return;

    const dayObj = state.days.find(d => d.date === state.modalDate);
    const moviesToShow = (state.modalTab === 'daily' && dayObj)
      ? dayObj.pick_ids.map(id => state.moviesById.get(id)).filter(Boolean)
      : getMatcherCandidates();

    const selectedId = state.progress.pickedMovie[state.modalDate];
    grid.innerHTML = '';

    moviesToShow.forEach((m, idx) => {
      const isSelected = selectedId === m.tmdb_id;
      const badgeText = state.modalTab === 'daily'
        ? (idx === 0 ? t('main_pick') : t('alt_pick'))
        : t('mood_pick');

      const rawTrailer = state.lang === 'ru' ? m.trailer_url : (m.trailer_url_en || m.trailer_url);
      const trailerUrl = escapeAttr(safeHttpUrl(rawTrailer));
      const wl = watchLinks(m.title_ru, m.year);
      const channelUrl = escapeAttr(safeHttpUrl((state.config && state.config.telegramChannelUrl) || 'https://t.me/kinoadvent2027'));
      const tmdbUrl = escapeAttr(safeHttpUrl(m.tmdb_url));

      const card = document.createElement('article');
      card.className = `movie-card ${isSelected ? 'is-selected' : ''}`;
      card.innerHTML = `
        <div class="mc-poster" style="background: ${posterGradient(m)}">
          ${m.poster ? `<img src="${escapeAttr(safeHttpUrl(m.poster) === '#' ? 'assets/posters/fallback.jpg' : m.poster)}?v=3" alt="${escapeAttr(movieTitle(m))}" loading="lazy">` : `<div class="poster-fallback" aria-hidden="true">${escapeHTML(m.emoji || '✦')}</div>`}
          <div class="mc-poster-top">
            <span class="mc-badge">${escapeHTML(badgeText)}</span>
            <span class="mc-rating">★ ${Number(m.rating).toFixed(1)}</span>
          </div>
          <div class="mc-poster-title">${escapeHTML(movieTitle(m))}</div>
        </div>
        <div class="mc-body">
          <div class="mc-meta">${escapeHTML(`${m.year} · ${m.runtime} ${t('min_short')} · ${movieGenres(m)}`)}</div>
          <p class="mc-overview">${escapeHTML(movieOverview(m))}</p>
          <button type="button" class="${isSelected ? 'btn-solid btn-sm' : 'btn-text'} mc-pick-btn">
            ${escapeHTML(isSelected ? t('picked_btn') : t('pick_btn'))}
          </button>
          <div class="mc-links">
            <a class="mc-link" href="${trailerUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_trailer'))}</a>
            <a class="mc-link" href="${tmdbUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_tmdb'))}</a>
          </div>
          <div class="mc-watch">
            <span class="mc-watch-title">${escapeHTML(t('watch_where'))}</span>
            <div class="mc-watch-btns">
              <a class="mc-watch-btn" href="${escapeAttr(wl.kinopoisk)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_kinopoisk'))}</a>
              <a class="mc-watch-btn" href="${escapeAttr(wl.vk)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_vk'))}</a>
              <a class="mc-watch-btn" href="${escapeAttr(wl.online)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_online'))}</a>
              <a class="mc-watch-btn" href="${channelUrl}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('link_tg_channel'))}</a>
            </div>
          </div>
        </div>
      `;

      card.querySelector('.mc-pick-btn').addEventListener('click', (e) => {
        state.progress.pickedMovie[state.modalDate] = m.tmdb_id;
        saveProgress();
        audio.playBell();
        sparklers.burst(e.clientX, e.clientY, 24);
        showToast(t('toast_movie_picked', { t: movieTitle(m) }));
        updateHeroTicket();
        renderModalMovies();
        renderCalendar();
        renderInteractiveTreeOverlay();
        renderWrapped();
        checkAchievements();
      });

      grid.appendChild(card);
    });
  }

  function renderModalTask() {
    const task = state.tasksByDate.get(state.modalDate);
    if (!task) return;
    const isDone = Boolean(state.progress.doneTask[state.modalDate]);

    const mtIcon = document.getElementById('mt-icon');
    if (mtIcon) mtIcon.textContent = task.icon || '✦';
    document.getElementById('mt-meta').textContent = `${task.minutes} ${t('min_short')} · ${'★'.repeat(task.difficulty)}`;
    document.getElementById('mt-title').textContent = state.lang === 'ru' ? task.title_ru : task.title_en;
    document.getElementById('mt-desc').textContent = state.lang === 'ru' ? task.desc_ru : task.desc_en;

    const btn = document.getElementById('btn-complete-task');
    btn.classList.toggle('is-done', isDone);
    document.getElementById('btn-task-label').textContent = isDone ? t('btn_done_active') : t('btn_done');
  }

  /* -------------------- INTERACTIVE TREE OVERLAY (GLASS ORNAMENTS) -------------------- */
  function renderInteractiveTreeOverlay() {
    const ornLayer = document.getElementById('tree-ornaments-layer');
    if (!ornLayer) return;

    const openedDates = Object.keys(state.progress.opened).filter(isDateUnlocked);
    const doneTasksCount = Object.keys(state.progress.doneTask).filter(isDateUnlocked).length;

    document.getElementById('tree-progress-text').textContent = `${openedDates.length} / ${state.days.length}`;
    document.getElementById('tree-progress-bar').style.width = `${Math.round((openedDates.length / state.days.length) * 100)}%`;
    document.getElementById('tree-orn-count').textContent = openedDates.length;
    document.getElementById('tree-task-count').textContent = doneTasksCount;

    ornLayer.innerHTML = '';
    state.days.forEach((dayObj, idx) => {
      if (!isDateUnlocked(dayObj.date) || !state.progress.opened[dayObj.date]) return;
      const slot = ORNAMENT_SLOTS[idx % ORNAMENT_SLOTS.length];
      const st = LUXURY_ORNAMENT_STYLES[idx % LUXURY_ORNAMENT_STYLES.length];
      const taskDone = Boolean(state.progress.doneTask[dayObj.date]);
      const dayNum = dayNumFromDate(dayObj.date);

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'tree-ornament');
      g.setAttribute('transform', `translate(${slot.x}, ${slot.y})`);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', formatDatePretty(dayObj.date));

      const gradId = `ornG_${idx}`;
      g.innerHTML = `
        <defs>
          <radialGradient id="${gradId}" cx="34%" cy="30%" r="68%">
            <stop offset="0%" stop-color="${st.hi}"/>
            <stop offset="52%" stop-color="${st.base}"/>
            <stop offset="100%" stop-color="#070A0F"/>
          </radialGradient>
        </defs>
        <line x1="0" y1="-19" x2="0" y2="-13" stroke="#E8C67A" stroke-width="1.4"/>
        <rect x="-4" y="-15" width="8" height="4" rx="1" fill="#E8C67A"/>
        <circle cx="0" cy="0" r="14" fill="url(#${gradId})" stroke="${st.rim}" stroke-opacity="0.55" stroke-width="1.2"/>
        <ellipse cx="-4.5" cy="-4.5" rx="3.4" ry="2" transform="rotate(-35 -4.5 -4.5)" fill="#FFFFFF" opacity="0.55"/>
        <text x="0" y="4" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFF8EE" font-family="Manrope, sans-serif">${dayNum}</text>
        ${taskDone ? `<text x="12" y="-10" text-anchor="middle" font-size="11" fill="#F9E5AE">✦</text>` : ''}
      `;

      const inspect = (e) => {
        audio.playBell();
        g.classList.remove('swing');
        void g.getBoundingClientRect();
        g.classList.add('swing');
        if (e && e.clientX) sparklers.burst(e.clientX, e.clientY, 18);
        showOrnamentInspector(dayObj.date);
      };

      g.addEventListener('click', inspect);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspect(); }
      });
      ornLayer.appendChild(g);
    });

    // Hang unlocked Achievement Baubles on dedicated tree slots
    const ACH_TREE_SLOTS = [
      { x: 260, y: 162 },
      { x: 196, y: 248 },
      { x: 324, y: 248 },
      { x: 170, y: 356 },
      { x: 350, y: 356 },
      { x: 260, y: 422 }
    ];
    ACHIEVEMENTS.forEach((ach, idx) => {
      if (!isAchievementUnlocked(ach)) return;
      const slot = ACH_TREE_SLOTS[idx % ACH_TREE_SLOTS.length];
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'tree-ornament tree-ach-ornament');
      g.setAttribute('transform', `translate(${slot.x}, ${slot.y})`);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', state.lang === 'ru' ? ach.title_ru : ach.title_en);
      g.innerHTML = buildAchievementTreeSvg(ach);
      const inspectAch = (e) => {
        audio.playBell();
        g.classList.remove('swing');
        void g.getBoundingClientRect();
        g.classList.add('swing');
        if (e && e.clientX) sparklers.burst(e.clientX, e.clientY, 22);
        const box = document.getElementById('ornament-inspector');
        if (box) {
          box.innerHTML = `
            <div class="oi-filled">
              <h4>${state.lang === 'ru' ? ach.title_ru : ach.title_en}</h4>
              <p>${state.lang === 'ru' ? ach.desc_ru : ach.desc_en}</p>
              <p style="color:#F2D07D">${state.lang === 'ru' ? 'Шарик-достижение открыт и висит на ёлке' : 'Achievement bauble unlocked on your tree'}</p>
            </div>
          `;
        }
      };
      g.addEventListener('click', inspectAch);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inspectAch(); }
      });
      ornLayer.appendChild(g);
    });

    // Hang user's custom cut paper snowflakes on the tree branches (large & luminous so thin lines shine!)
    const FLAKE_TREE_SLOTS = [
      { x: 218, y: 204, s: 54 },
      { x: 304, y: 294, s: 58 },
      { x: 202, y: 372, s: 56 },
      { x: 326, y: 428, s: 60 }
    ];
    (state.progress.customFlakes || []).slice(0, 4).forEach((dataUrl, idx) => {
      const slot = FLAKE_TREE_SLOTS[idx % FLAKE_TREE_SLOTS.length];
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'tree-ornament');
      g.setAttribute('transform', `translate(${slot.x}, ${slot.y})`);
      g.setAttribute('style', 'filter: drop-shadow(0 0 6px rgba(215, 240, 255, 0.9))');
      g.innerHTML = `
        <line x1="0" y1="${-slot.s * 0.62}" x2="0" y2="${-slot.s * 0.42}" stroke="#F2D07D" stroke-width="1.2"/>
        <image href="${dataUrl}" x="${-slot.s / 2}" y="${-slot.s / 2}" width="${slot.s}" height="${slot.s}" opacity="1"/>
      `;
      g.addEventListener('click', (e) => {
        audio.playBell();
        if (e && e.clientX) sparklers.burst(e.clientX, e.clientY, 16);
        const box = document.getElementById('ornament-inspector');
        if (box) {
          box.innerHTML = `
            <div class="oi-filled">
              <h4>${state.lang === 'ru' ? `Твоя снежинка #${idx + 1}` : `Your paper snowflake #${idx + 1}`}</h4>
              <p>${state.lang === 'ru' ? 'Вырезана вручную в мастерской снежинок.' : 'Hand-carved in the paper snowflake workshop.'}</p>
            </div>
          `;
        }
      });
      ornLayer.appendChild(g);
    });

    // Render wrapped gifts beneath the Christmas tree!
    const giftsLayer = document.getElementById('tree-gifts-layer');
    if (giftsLayer) {
      giftsLayer.innerHTML = '';
      const cookedCnt = Object.keys(state.progress.cookedRecipes || {}).length;
      const bonusGifts = state.progress.bonusGifts || 0;
      const hearthGifts = Math.floor(Object.keys(state.progress.fireplaceNights || {}).length / 2); // +1 подарок за каждые 2 вечера у камина
      const totalGifts = Math.min(5, Math.max(1, Math.floor(openedDates.length / 2) + cookedCnt + bonusGifts + hearthGifts));
      const GIFT_DEFS = [
        { x: 178, y: 566, w: 46, h: 38, box: '#8F1820', rib: '#F2D07D', wish_ru: 'Пусть в 2027 году рядом всегда будут люди, с которыми тепло молчать и весело смеяться.', wish_en: 'May 2027 surround you with people who feel like home.' },
        { x: 298, y: 564, w: 50, h: 40, box: '#174A38', rib: '#E8C67A', wish_ru: 'Желаем неожиданного путешествия и вечера, который запомнится навсегда.', wish_en: 'Wishing you an unforgettable journey and a night you will cherish forever.' },
        { x: 236, y: 572, w: 44, h: 32, box: '#B5842D', rib: '#8F1820', wish_ru: 'Пусть задуманное получится легче и быстрее, чем ты ожидаешь.', wish_en: 'May your biggest wish come together easier than you ever imagined.' },
        { x: 126, y: 572, w: 40, h: 30, box: '#23425E', rib: '#F3EFE7', wish_ru: 'Побольше уютных вечеров без спешки, с любимым кино и горячим какао.', wish_en: 'Here is to unhurried evenings, beloved films, and warm cocoa.' },
        { x: 358, y: 570, w: 42, h: 32, box: '#701C34', rib: '#F2D07D', wish_ru: 'В 2027 году случится маленькое чудо — именно тогда, когда оно будет нужнее всего.', wish_en: 'A quiet little miracle is waiting for you right when you need it most.' }
      ];
      for (let i = 0; i < totalGifts; i++) {
        const gf = GIFT_DEFS[i];
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'tree-ornament');
        g.setAttribute('transform', `translate(${gf.x}, ${gf.y})`);
        g.setAttribute('role', 'button');
        g.setAttribute('tabindex', '0');
        g.innerHTML = `
          <rect x="0" y="0" width="${gf.w}" height="${gf.h}" rx="2" fill="${gf.box}" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <rect x="-2" y="-5" width="${gf.w + 4}" height="8" rx="1.5" fill="${gf.box}" stroke="rgba(255,255,255,0.22)" stroke-width="0.9"/>
          <rect x="${gf.w / 2 - 3.5}" y="-5" width="7" height="${gf.h + 5}" fill="${gf.rib}"/>
          <rect x="0" y="${gf.h / 2 - 3}" width="${gf.w}" height="6" fill="${gf.rib}" opacity="0.9"/>
          <path d="M${gf.w / 2},-5 C${gf.w / 2 - 12},-16 ${gf.w / 2 - 15},-5 ${gf.w / 2},-5 C${gf.w / 2 + 15},-5 ${gf.w / 2 + 12},-16 ${gf.w / 2},-5" fill="none" stroke="${gf.rib}" stroke-width="2.2"/>
        `;
        g.addEventListener('click', (e) => {
          audio.playTaskSparkle();
          if (e && e.clientX) sparklers.burst(e.clientX, e.clientY, 26);
          const box = document.getElementById('ornament-inspector');
          if (box) {
            box.innerHTML = `
              <div class="oi-filled">
                <h4>${state.lang === 'ru' ? `Подарок под ёлкой #${i + 1}` : `Gift under the tree #${i + 1}`}</h4>
                <p>${state.lang === 'ru' ? gf.wish_ru : gf.wish_en}</p>
              </div>
            `;
          }
        });
        giftsLayer.appendChild(g);
      }
    }

    document.querySelectorAll('#garland-modes .gm-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mode === state.progress.garlandMode);
    });
  }

  function showOrnamentInspector(dateStr) {
    const box = document.getElementById('ornament-inspector');
    const chosenId = state.progress.pickedMovie[dateStr];
    const movie = state.moviesById.get(chosenId);
    const task = state.tasksByDate.get(dateStr);
    const isDone = Boolean(state.progress.doneTask[dateStr]);

    box.innerHTML = `
      <div class="oi-filled">
        <h4>${formatDatePretty(dateStr)}</h4>
        <p><strong>${t('oi_movie_label')}</strong> ${movie ? `${movieTitle(movie)} (${movie.year})` : '—'}</p>
        <p><strong>${t('oi_task_label')}</strong> ${task ? (state.lang === 'ru' ? task.title_ru : task.title_en) : '—'} (${isDone ? t('oi_done') : t('oi_not_done')})</p>
        <button type="button" class="btn-text" id="oi-reopen-btn" style="margin-top:10px">${t('oi_open_day')} →</button>
      </div>
    `;
    box.querySelector('#oi-reopen-btn').addEventListener('click', () => openDayModal(dateStr, 'daily', false));
  }

  function igniteTreeSparkler() {
    const starEl = document.getElementById('tree-top-star');
    if (starEl) {
      const rect = starEl.getBoundingClientRect();
      sparklers.ignite(rect.left + rect.width / 2, rect.top + rect.height / 2, 2600, 1.25);
    }
    audio.playTaskSparkle();
    showToast(t('toast_fireworks'));
  }

  /* -------------------- GRACEFUL ORNATE CRYSTAL SNOWFLAKE WHEEL (SVG) -------------------- */
  let wheelSvgBuiltKey = '';

  function buildWheelSvgStructure(svg, n, arc) {
    const tipR = 242;
    const hubR = 45;
    const SVG_NS = 'http://www.w3.org/2000/svg';

    let stardustMarkup = '';
    const starRng = mulberry32(202612);
    for (let s = 0; s < 42; s++) {
      const sa = starRng() * Math.PI * 2;
      const sr = hubR + 26 + starRng() * (tipR - hubR - 22);
      const sx = (Math.cos(sa) * sr).toFixed(1);
      const sy = (Math.sin(sa) * sr).toFixed(1);
      const rad = (0.75 + starRng() * 1.45).toFixed(2);
      const op = (0.16 + starRng() * 0.42).toFixed(2);
      stardustMarkup += `<circle cx="${sx}" cy="${sy}" r="${rad}" fill="#EBF7FF" opacity="${op}"/>`;
    }

    // Intricate two-tier crystalline dendritic webs & starlets between the 12 rays
    let filigreeMarkup = '';
    let innerStarPts = [];
    for (let i = 0; i < n; i++) {
      const a1 = (i + 0.5) * arc - Math.PI / 2;
      const a2 = (i + 1.5) * arc - Math.PI / 2;
      const midA = (a1 + a2) / 2;

      innerStarPts.push(`${(Math.cos(a1) * 76).toFixed(1)},${(Math.sin(a1) * 76).toFixed(1)}`);
      innerStarPts.push(`${(Math.cos(midA) * 58).toFixed(1)},${(Math.sin(midA) * 58).toFixed(1)}`);

      const p1x = (Math.cos(a1) * 94).toFixed(1), p1y = (Math.sin(a1) * 94).toFixed(1);
      const pm1x = (Math.cos(midA) * 114).toFixed(1), pm1y = (Math.sin(midA) * 114).toFixed(1);
      const p2x = (Math.cos(a2) * 94).toFixed(1), p2y = (Math.sin(a2) * 94).toFixed(1);

      const q1x = (Math.cos(a1) * 158).toFixed(1), q1y = (Math.sin(a1) * 158).toFixed(1);
      const qmx = (Math.cos(midA) * 136).toFixed(1), qmy = (Math.sin(midA) * 136).toFixed(1);
      const q2x = (Math.cos(a2) * 158).toFixed(1), q2y = (Math.sin(a2) * 158).toFixed(1);

      const smx = (Math.cos(midA) * 58).toFixed(1), smy = (Math.sin(midA) * 58).toFixed(1);
      const j1x = (Math.cos(midA) * 124).toFixed(1), j1y = (Math.sin(midA) * 124).toFixed(1);
      const j2x = (Math.cos(midA) * 182).toFixed(1), j2y = (Math.sin(midA) * 182).toFixed(1);
      const midDeg = ((midA * 180) / Math.PI).toFixed(2);

      filigreeMarkup += `
        <line x1="${smx}" y1="${smy}" x2="${pm1x}" y2="${pm1y}" stroke="rgba(182, 228, 255, 0.20)" stroke-width="0.9"/>
        <polyline points="${p1x},${p1y} ${pm1x},${pm1y} ${p2x},${p2y}" fill="none" stroke="rgba(198, 236, 255, 0.38)" stroke-width="1.15" stroke-linejoin="round"/>
        <polyline points="${q1x},${q1y} ${qmx},${qmy} ${q2x},${q2y}" fill="none" stroke="rgba(176, 224, 255, 0.25)" stroke-width="1" stroke-linejoin="round"/>
        <g transform="translate(${j1x}, ${j1y}) rotate(${midDeg})">
          <polygon points="7,0 0,-3.6 -7,0 0,3.6" fill="url(#wheelTipGem)" opacity="0.72"/>
        </g>
        <g transform="translate(${j2x}, ${j2y}) rotate(${midDeg})">
          <polygon points="4.5,0 0,-2.2 -4.5,0 0,2.2" fill="#E3F5FF" opacity="0.46"/>
        </g>
      `;
    }

    // 12 Faceted Ice-Crystal Spears with 60-degree Dendritic Frost Branches (NO pill capsules!)
    let raysMarkup = '';
    for (let i = 0; i < n; i++) {
      const p = state.prizes[i];
      const rayAngle = (i + 0.5) * arc - Math.PI / 2;
      const rayDeg = ((rayAngle * 180) / Math.PI).toFixed(3);
      const isMajor = i % 2 === 0;
      const len = isMajor ? tipR : tipR - 11;
      const label = state.lang === 'ru' ? p.short_ru : p.short_en;

      const b0 = hubR + 26;
      const b1 = len - 54;
      const b2 = len - 32;
      const tipStart = len - 18;
      const textR = (hubR + 10 + tipStart - 4) * 0.5;

      raysMarkup += `
        <g class="wheel-crystal-ray" data-ray-idx="${i}" transform="rotate(${rayDeg})">
          <!-- Inner base crystal chevrons -->
          <path d="M${b0 - 4},0 L${b0 + 9},-14.5 M${b0 - 4},0 L${b0 + 9},14.5" stroke="rgba(196, 234, 255, 0.42)" stroke-width="1.35" stroke-linecap="round"/>

          <!-- Faceted symmetric dendritic frost branches near outer third -->
          <polygon points="${b1 - 4},-6.5 ${b1 + 17},-24 ${b1 + 21},-19.5 ${b1 + 5},-5.8" fill="url(#wheelBranchGrad)" stroke="rgba(222, 244, 255, 0.58)" stroke-width="0.8"/>
          <polygon points="${b1 - 4},6.5 ${b1 + 17},24 ${b1 + 21},19.5 ${b1 + 5},5.8" fill="url(#wheelBranchGrad)" stroke="rgba(222, 244, 255, 0.58)" stroke-width="0.8"/>

          <!-- Secondary crystal crown chevrons -->
          <polygon points="${b2 - 3},-4.2 ${b2 + 12},-16.5 ${b2 + 15},-12.5 ${b2 + 4},-3.2" fill="url(#wheelTipGem)" opacity="${isMajor ? '0.86' : '0.68'}"/>
          <polygon points="${b2 - 3},4.2 ${b2 + 12},16.5 ${b2 + 15},12.5 ${b2 + 4},3.2" fill="url(#wheelTipGem)" opacity="${isMajor ? '0.86' : '0.68'}"/>
          ${isMajor ? `<path d="M${b1 + 9},-15.5 L${b1 + 9},-23.5 M${b1 + 9},15.5 L${b1 + 9},23.5" stroke="#E6F6FF" stroke-width="1.15" stroke-linecap="round" opacity="0.75"/>` : ''}

          <!-- Faceted Hexagonal Ice-Crystal Spear Blade (Upper lit facet + Lower sapphire facet) -->
          <polygon points="${hubR},0 ${hubR + 15},-7.6 ${len - 50},-8.6 ${tipStart},-3.2 ${len - 4},0" fill="url(#wheelBladeUpper)"/>
          <polygon points="${hubR},0 ${hubR + 15},7.6 ${len - 50},8.6 ${tipStart},3.2 ${len - 4},0" fill="url(#wheelBladeLower)"/>
          <polygon points="${hubR},0 ${hubR + 15},-7.6 ${len - 50},-8.6 ${tipStart},-3.2 ${len - 4},0 ${tipStart},3.2 ${len - 50},8.6 ${hubR + 15},7.6" fill="none" stroke="${isMajor ? 'rgba(224, 245, 255, 0.78)' : 'rgba(186, 228, 252, 0.56)'}" stroke-width="${isMajor ? '1.15' : '0.95'}" stroke-linejoin="round"/>

          <!-- Central crystal refraction ridge -->
          <line x1="${hubR + 2}" y1="0" x2="${tipStart}" y2="0" stroke="#F0FAFF" stroke-width="0.9" stroke-opacity="0.45"/>

          <!-- Brilliant Cut Star-Diamond Ice Tip -->
          <polygon points="${tipStart - 2},0 ${len - 7},-6.8 ${len + 7},0" fill="#FFFFFF" opacity="0.95"/>
          <polygon points="${tipStart - 2},0 ${len - 7},6.8 ${len + 7},0" fill="url(#wheelTipGem)" opacity="0.92"/>
          <polygon points="${tipStart - 2},0 ${len - 7},-6.8 ${len + 7},0 ${len - 7},6.8" fill="none" stroke="#FFFFFF" stroke-width="0.85" stroke-linejoin="round"/>

          <!-- Crisp upright ray label (dynamically flipped so lower/left rays are never upside down) -->
          <text class="wheel-ray-label" id="wheel-label-${i}" data-text-r="${textR.toFixed(1)}" text-anchor="middle" dominant-baseline="central">${label}</text>
        </g>
      `;
    }

    svg.innerHTML = `
      <defs>
        <radialGradient id="wheelMoonHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#3E8EC4" stop-opacity="0.38"/>
          <stop offset="46%" stop-color="#1C4668" stop-opacity="0.24"/>
          <stop offset="78%" stop-color="#0E2236" stop-opacity="0.11"/>
          <stop offset="100%" stop-color="#0A0F14" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="wheelFrostCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#6CC2F2" stop-opacity="0.34"/>
          <stop offset="65%" stop-color="#1E4B6E" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#10273B" stop-opacity="0.12"/>
        </radialGradient>
        <linearGradient id="wheelBladeUpper" x1="45" y1="-6" x2="235" y2="-2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#16324A" stop-opacity="0.92"/>
          <stop offset="52%" stop-color="#295E87" stop-opacity="0.88"/>
          <stop offset="86%" stop-color="#6CB8E6" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#DDF3FF" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="wheelBladeLower" x1="45" y1="6" x2="235" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0D1F30" stop-opacity="0.95"/>
          <stop offset="54%" stop-color="#1A3F5E" stop-opacity="0.91"/>
          <stop offset="88%" stop-color="#478CB8" stop-opacity="0.86"/>
          <stop offset="100%" stop-color="#A8DCFA" stop-opacity="0.92"/>
        </linearGradient>
        <linearGradient id="wheelBranchGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#7CC6F2" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#EEFAFF" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="wheelTipGem" x1="0" y1="-1" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="52%" stop-color="#C4E8FF"/>
          <stop offset="100%" stop-color="#6BB5E6"/>
        </linearGradient>
        <filter id="wheelCrystalGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" result="iceBlur"/>
          <feMerge>
            <feMergeNode in="iceBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Ambient Arctic Moonlight Medallion Backdrop -->
      <circle cx="0" cy="0" r="254" fill="url(#wheelMoonHalo)"/>
      <circle cx="0" cy="0" r="218" fill="none" stroke="rgba(196, 232, 255, 0.13)" stroke-width="1" stroke-dasharray="2 6"/>
      <circle cx="0" cy="0" r="158" fill="none" stroke="rgba(182, 224, 252, 0.09)" stroke-width="0.9"/>
      <g>${stardustMarkup}</g>

      <!-- Rotating Crystal Snowflake Assembly -->
      <g id="wheel-rotor">
        <!-- Inner 12-Point Frosted Star Prism Plate -->
        <polygon points="${innerStarPts.join(' ')}" fill="url(#wheelFrostCore)" stroke="rgba(206, 238, 255, 0.42)" stroke-width="1.1" filter="url(#wheelCrystalGlow)"/>
        <!-- Connecting Dendritic Frost Webs & Jewels -->
        <g>${filigreeMarkup}</g>
        <!-- 12 Faceted Ice-Crystal Spears -->
        <g>${raysMarkup}</g>
        <!-- Center Faceted Frost Rosette Collar -->
        <circle cx="0" cy="0" r="${hubR + 3}" fill="#0B1520" stroke="rgba(218, 242, 255, 0.72)" stroke-width="1.5"/>
      </g>
    `;

    svg.setAttribute('xmlns', SVG_NS);
  }

  function drawWheel() {
    const svg = document.getElementById('wheel-svg');
    if (!svg || !state.prizes.length) return;

    const n = state.prizes.length;
    const arc = (Math.PI * 2) / n;
    const key = `${state.lang}:${n}`;

    if (wheelSvgBuiltKey !== key || !svg.querySelector('#wheel-rotor')) {
      buildWheelSvgStructure(svg, n, arc);
      wheelSvgBuiltKey = key;
    }

    const rotor = svg.querySelector('#wheel-rotor');
    if (rotor) {
      const deg = (state.wheelAngle * 180) / Math.PI;
      rotor.setAttribute('transform', `rotate(${deg.toFixed(3)})`);
    }

    // Update every ray's text orientation in world/screen space so lower & left rays are NEVER upside down:
    // - Keeps every label's screen baseline strictly upright (letter tops always in upper screen hemisphere).
    // - Biases steep near-vertical lower rays (+72°..+108°, e.g. 5:30 & 6:00 bottom rays) to read naturally bottom-to-top (-90°..-105° -> flipped cleanly so bottom rays never hang head-down).
    for (let i = 0; i < n; i++) {
      const lblEl = document.getElementById(`wheel-label-${i}`);
      if (!lblEl) continue;
      const textR = lblEl.getAttribute('data-text-r') || '136';
      const rayAngle = (i + 0.5) * arc - Math.PI / 2;
      const worldAngle = rayAngle + state.wheelAngle;
      const cosW = Math.cos(worldAngle);
      const sinW = Math.sin(worldAngle);
      // Flip whenever ray points into left hemisphere OR is a steep downward lower ray (bottom ~5:30–6:30 zone)
      const flip = cosW < -0.001 || (sinW > 0.92 && cosW < 0.32);
      lblEl.setAttribute(
        'transform',
        flip ? `translate(${textR}, 0) rotate(180)` : `translate(${textR}, 0)`
      );
    }
  }

  // Wheel prizes per day are stored as an ARRAY so extra_spin never overwrites the first prize.
  // Legacy saves (string id) are migrated to [id] on load.
  function getWheelPrizes(dateStr) {
    const v = state.progress.wheelSpins[dateStr];
    if (!v) return [];
    return Array.isArray(v) ? v.filter(Boolean) : [v];
  }

  function normalizeWheelSpins() {
    if (!state.progress.wheelSpins || typeof state.progress.wheelSpins !== 'object') {
      state.progress.wheelSpins = {};
      return;
    }
    for (const k of Object.keys(state.progress.wheelSpins)) {
      const v = state.progress.wheelSpins[k];
      if (Array.isArray(v)) state.progress.wheelSpins[k] = v.filter(Boolean);
      else if (v) state.progress.wheelSpins[k] = [v];
      else delete state.progress.wheelSpins[k];
    }
    // Single-use bonus invariant: extraSpinDate may only survive while the day
    // has exactly 1 spin (clears stale/farmed flags from older saves).
    if (state.progress.extraSpinDate) {
      if (getWheelPrizes(state.progress.extraSpinDate).length !== 1) {
        state.progress.extraSpinDate = '';
      }
    }
  }

  function getWheelPrizeCount() {
    return Object.keys(state.progress.wheelSpins || {})
      .filter(isDateUnlocked)
      .reduce((sum, d) => sum + getWheelPrizes(d).length, 0);
  }

  function updateWheelUI() {
    const dayPrizes = getWheelPrizes(state.todayStr);
    const spunId = dayPrizes.length ? dayPrizes[dayPrizes.length - 1] : null;
    const hasExtra = state.progress.extraSpinDate === state.todayStr;
    const badge = document.getElementById('wheel-status-badge');
    const iconEl = document.getElementById('wheel-res-icon');
    const titleEl = document.getElementById('wheel-res-title');
    const descEl = document.getElementById('wheel-res-desc');
    const btnSpin = document.getElementById('btn-spin');

    if (spunId && !hasExtra) {
      const prize = state.prizes.find(p => p.id === spunId);
      if (prize) {
        badge.textContent = t('wheel_done_badge') + (dayPrizes.length > 1 ? ` · ${dayPrizes.length}` : '');
        if (iconEl) iconEl.textContent = '';
        titleEl.textContent = state.lang === 'ru' ? prize.title_ru : prize.title_en;
        descEl.textContent = state.lang === 'ru' ? prize.desc_ru : prize.desc_en;
      }
      btnSpin.disabled = true;
      btnSpin.style.opacity = '0.55';
      btnSpin.querySelector('span:last-child').textContent = t('wheel_spun_btn');
    } else {
      if (spunId && hasExtra) {
        // Bonus spin available: keep showing the last won prize, offer one more spin
        const prize = state.prizes.find(p => p.id === spunId);
        badge.textContent = t('wheel_extra_badge');
        if (prize) {
          if (iconEl) iconEl.textContent = '';
          titleEl.textContent = state.lang === 'ru' ? prize.title_ru : prize.title_en;
          descEl.textContent = (state.lang === 'ru' ? prize.desc_ru : prize.desc_en) + (dayPrizes.length > 1 ? ` (${dayPrizes.length})` : '');
        }
      } else {
        badge.textContent = t('wheel_ready_badge');
        if (iconEl) iconEl.textContent = '';
        titleEl.textContent = t('wheel_ready_title');
        descEl.textContent = t('wheel_ready_desc');
      }
      btnSpin.disabled = false;
      btnSpin.style.opacity = '1';
      btnSpin.querySelector('span:last-child').textContent = t('wheel_spin_btn');
    }
  }

  function spinWheel() {
    if (state.wheelSpinning) return;
    const spinsToday = getWheelPrizes(state.todayStr).length;
    const alreadySpun = spinsToday > 0;
    const hasExtra = state.progress.extraSpinDate === state.todayStr;
    // Hard cap: no more than 2 spins per day, bonus is strictly single-use
    if (spinsToday >= 2 || (alreadySpun && !hasExtra)) {
      showToast(t('wheel_spun_btn'));
      return;
    }
    // This spin consumes the bonus (if it is one); a fresh extra_spin prize
    // below grants exactly one new bonus — so max 2 spins/day total.
    const wasBonusSpin = alreadySpun && hasExtra;

    state.wheelSpinning = true;
    const n = state.prizes.length;
    const arc = (Math.PI * 2) / n;
    const targetIdx = Math.floor(Math.random() * n);
    const desiredFinalMod = (Math.PI * 2 - (targetIdx + 0.5) * arc) % (Math.PI * 2);
    const currentMod = ((state.wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let delta = desiredFinalMod - currentMod;
    if (delta < 0) delta += Math.PI * 2;
    const totalRotation = delta + Math.PI * 2 * (5 + Math.floor(Math.random() * 2));

    const startAngle = state.wheelAngle;
    const duration = 4200;
    const startTime = performance.now();
    let lastSector = -1;
    const pointer = document.getElementById('wheel-pointer');

    function animate(now) {
      const elapsed = now - startTime;
      const tNorm = Math.min(1, elapsed / duration);
      const ease = 1 - Math.pow(1 - tNorm, 3.2);
      state.wheelAngle = startAngle + totalRotation * ease;
      drawWheel();

      const normAngle = (((-state.wheelAngle) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const curSector = Math.floor(normAngle / arc);
      if (curSector !== lastSector) {
        lastSector = curSector;
        audio.playWheelTick();
        pointer.classList.add('tick');
        setTimeout(() => pointer.classList.remove('tick'), 70);
      }

      if (tNorm < 1) {
        requestAnimationFrame(animate);
      } else {
        state.wheelSpinning = false;
        const prize = state.prizes[targetIdx];
        // Append prize: extra_spin grants one more spin but never erases earlier prizes of the day.
        // The bonus is single-use: a bonus spin always consumes it, a first spin
        // grants it only when the prize itself is extra_spin (max 2 spins/day).
        const prev = getWheelPrizes(state.todayStr);
        prev.push(prize.id);
        state.progress.wheelSpins[state.todayStr] = prev;
        if (wasBonusSpin) state.progress.extraSpinDate = '';
        else state.progress.extraSpinDate = (prize.effect === 'extra_spin' && prev.length === 1) ? state.todayStr : '';
        saveProgress();
        audio.playWinFanfare();
        updateWheelUI();
        renderWrapped();
        checkAchievements();

        const rimRect = document.querySelector('.wheel-rim').getBoundingClientRect();
        sparklers.ignite(rimRect.left + rimRect.width / 2, rimRect.top + rimRect.height / 2, 1800, 1.1);

        if (prize.effect === 'surprise') {
          state.progress.garlandMode = 'aurora';
          saveProgress();
          renderPineFrame();
          renderInteractiveTreeOverlay();
        } else if (prize.effect === 'gift') {
          state.progress.bonusGifts = (state.progress.bonusGifts || 0) + 1;
          saveProgress();
          renderInteractiveTreeOverlay();
        } else if (prize.effect === 'swap_movie') {
          showToast(state.lang === 'ru' ? 'Золотой билет: открой подборщик настроения!' : 'Golden Ticket: open the Mood Matcher!');
        }
      }
    }
    requestAnimationFrame(animate);
  }

  /* -------------------- ACHIEVEMENT BAUBLES (ON TREE + STRIP) -------------------- */
  const ACHIEVEMENTS = [
    {
      id: 'cinephile',
      target: 3,
      title_ru: 'Киноман',
      title_en: 'Cinephile',
      desc_ru: 'Выбрать 3 фильма вечера',
      desc_en: 'Pick 3 evening films',
      color: '#8E1A22',
      progress: () => Object.keys(state.progress.pickedMovie || {}).filter(isDateUnlocked).length
    },
    {
      id: 'baker',
      target: 2,
      title_ru: 'Имбирный пряник',
      title_en: 'Gingerbread Baker',
      desc_ru: 'Приготовить 2 блюда из Кухни',
      desc_en: 'Cook 2 recipes from Kitchen',
      color: '#9A5B2A',
      progress: () => Object.keys(state.progress.cookedRecipes || {}).length
    },
    {
      id: 'reindeer',
      target: 3,
      title_ru: 'Северный олень',
      title_en: 'Santa’s Reindeer',
      desc_ru: 'Выполнить 3 дела вечера',
      desc_en: 'Finish 3 evening tasks',
      color: '#1C4E3C',
      progress: () => Object.keys(state.progress.doneTask || {}).filter(isDateUnlocked).length
    },
    {
      id: 'snowman',
      target: 3,
      title_ru: 'Снеговик в шапке',
      title_en: 'Snowman Keeper',
      desc_ru: 'Потрясти снежный шар 3 раза',
      desc_en: 'Shake the snow globe 3 times',
      color: '#234663',
      progress: () => state.progress.globeShakes || 0
    },
    {
      id: 'snowflake',
      target: 1,
      title_ru: 'Мастер снежинок',
      title_en: 'Snowflake Cutter',
      desc_ru: 'Вырезать и повесить снежинку',
      desc_en: 'Cut & hang a paper snowflake',
      color: '#2A4E68',
      progress: () => (state.progress.customFlakes || []).length
    },
    {
      id: 'santahat',
      target: 1,
      title_ru: 'Шапка Деда Мороза',
      title_en: 'Santa’s Hat',
      desc_ru: 'Крутануть колесо-снежинку',
      desc_en: 'Spin the icicle snowflake',
      color: '#A61A24',
      progress: () => Object.keys(state.progress.wheelSpins || {}).filter(isDateUnlocked).length
    }
  ];

  function isAchievementUnlocked(ach) {
    return ach.progress() >= ach.target;
  }

  // Detailed, expressive miniature vector illustrations inside each blown-glass achievement bauble
  function getAchCharmPaths(id, uid) {
    switch (id) {
      case 'baker': // Plump sculpted Gingerbread Man cookie with royal icing & gumdrops
        return `
          <defs>
            <radialGradient id="${uid}_cookie" cx="42%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#E59E56"/>
              <stop offset="58%" stop-color="#B86B2B"/>
              <stop offset="100%" stop-color="#7A3E12"/>
            </radialGradient>
          </defs>
          <g transform="translate(0, 1.2)">
            <!-- Sculpted plump cookie body -->
            <path d="M0,-13.4 C3.4,-13.4 5.9,-10.9 5.9,-7.6 C5.9,-5.6 4.9,-3.9 3.4,-2.9 L10.6,-2.4 C12.4,-2.2 13.4,-0.7 13.1,1 C12.8,2.6 11.3,3.5 9.6,3.3 L4.6,2.7 L7.6,10.5 C8.3,12.2 7.5,14 5.8,14.6 C4.1,15.2 2.4,14.3 1.7,12.6 L0,8.1 L-1.7,12.6 C-2.4,14.3 -4.1,15.2 -5.8,14.6 C-7.5,14 -8.3,12.2 -7.6,10.5 L-4.6,2.7 L-9.6,3.3 C-11.3,3.5 -12.8,2.6 -13.1,1 C-13.4,-0.7 -12.4,-2.2 -10.6,-2.4 L-3.4,-2.9 C-4.9,-3.9 -5.9,-5.6 -5.9,-7.6 C-5.9,-10.9 -3.4,-13.4 0,-13.4 Z" fill="url(#${uid}_cookie)" stroke="#5E2D0C" stroke-width="0.75" stroke-linejoin="round"/>
            <!-- Wavy royal icing cuffs -->
            <path d="M-10.2,-2.2 Q-9.3,0.5 -10.2,3.1 M10.2,-2.2 Q9.3,0.5 10.2,3.1 M-6.8,9.8 Q-4.4,8.9 -2.2,10.8 M2.2,10.8 Q4.4,8.9 6.8,9.8" stroke="#FFFDF9" stroke-width="1.35" fill="none" stroke-linecap="round"/>
            <!-- Expressive icing eyebrows, bright eyes, rosy cheeks & cheerful smile -->
            <path d="M-3.3,-9.8 Q-2.1,-10.9 -0.9,-9.9 M0.9,-9.9 Q2.1,-10.9 3.3,-9.8" stroke="#FFFDF9" stroke-width="0.95" fill="none" stroke-linecap="round"/>
            <circle cx="-2.1" cy="-8.1" r="1.05" fill="#1F140E"/>
            <circle cx="2.1" cy="-8.1" r="1.05" fill="#1F140E"/>
            <circle cx="-2.4" cy="-8.4" r="0.38" fill="#FFFFFF"/>
            <circle cx="1.8" cy="-8.4" r="0.38" fill="#FFFFFF"/>
            <circle cx="-3.6" cy="-6.6" r="1" fill="#E86470" opacity="0.55"/>
            <circle cx="3.6" cy="-6.6" r="1" fill="#E86470" opacity="0.55"/>
            <path d="M-2.3,-5.8 Q0,-3.8 2.3,-5.8" stroke="#FFFDF9" stroke-width="1.15" fill="none" stroke-linecap="round"/>
            <!-- Crimson ribbon bowtie -->
            <polygon points="0,-2.3 -3.4,-3.8 -3.4,-0.8" fill="#D42029"/>
            <polygon points="0,-2.3 3.4,-3.8 3.4,-0.8" fill="#D42029"/>
            <circle cx="0" cy="-2.3" r="0.95" fill="#FF6E78"/>
            <!-- Glossy gumdrop buttons -->
            <circle cx="0" cy="1.3" r="1.45" fill="#D92B38"/><circle cx="-0.45" cy="0.85" r="0.45" fill="#FFFFFF" opacity="0.85"/>
            <circle cx="0" cy="5.0" r="1.45" fill="#37A866"/><circle cx="-0.45" cy="4.55" r="0.45" fill="#FFFFFF" opacity="0.85"/>
          </g>
        `;
      case 'reindeer': // Expressive Nordic Reindeer with branching antlers, cozy scarf & glowing red nose
        return `
          <defs>
            <radialGradient id="${uid}_fur" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#B87648"/>
              <stop offset="65%" stop-color="#854E2B"/>
              <stop offset="100%" stop-color="#522C14"/>
            </radialGradient>
            <radialGradient id="${uid}_nose" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#FF8A92"/>
              <stop offset="45%" stop-color="#E31E29"/>
              <stop offset="100%" stop-color="#8A0911"/>
            </radialGradient>
          </defs>
          <g transform="translate(0, 1.5)">
            <!-- Branching velvet-ivory antlers -->
            <g stroke="#F0D9B5" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <path d="M-3.5,-5.5 C-5.5,-9.5 -9.5,-12.5 -10.5,-15.5 M-7.2,-10.8 L-11.8,-10.5 M-5.6,-8.6 L-5.2,-13.2"/>
              <path d="M3.5,-5.5 C5.5,-9.5 9.5,-12.5 10.5,-15.5 M7.2,-10.8 L11.8,-10.5 M5.6,-8.6 L5.2,-13.2"/>
            </g>
            <!-- Flared ears -->
            <ellipse cx="-7.8" cy="-3.8" rx="3.4" ry="1.8" transform="rotate(-24 -7.8 -3.8)" fill="#854E2B"/>
            <ellipse cx="-7.6" cy="-3.8" rx="2.1" ry="0.95" transform="rotate(-24 -7.6 -3.8)" fill="#E3B396"/>
            <ellipse cx="7.8" cy="-3.8" rx="3.4" ry="1.8" transform="rotate(24 7.8 -3.8)" fill="#854E2B"/>
            <ellipse cx="7.6" cy="-3.8" rx="2.1" ry="0.95" transform="rotate(24 7.6 -3.8)" fill="#E3B396"/>
            <!-- Cozy neck & red-gold knitted scarf -->
            <path d="M-4.8,6.5 L-5.8,13.5 H5.8 L4.8,6.5 Z" fill="#6E3E20"/>
            <rect x="-6.4" y="6.8" width="12.8" height="3.6" rx="1.8" fill="#C91E27"/>
            <line x1="-5" y1="8.6" x2="5" y2="8.6" stroke="#F2D07D" stroke-width="0.9" stroke-dasharray="2 1.8"/>
            <path d="M2.2,9.5 L4.2,14.2 L1.4,14.4 L0.4,9.8 Z" fill="#A8151D"/>
            <!-- Sculpted head & cream muzzle -->
            <path d="M0,-7.2 C5.2,-7.2 7.4,-3.2 6.8,2.2 C6.3,6.4 3.6,8.6 0,8.6 C-3.6,8.6 -6.3,6.4 -6.8,2.2 C-7.4,-3.2 -5.2,-7.2 0,-7.2 Z" fill="url(#${uid}_fur)"/>
            <ellipse cx="0" cy="3.8" rx="5.2" ry="4.1" fill="#EAD0B3"/>
            <!-- Soulful eyes with catchlights -->
            <circle cx="-3.0" cy="-1.2" r="1.25" fill="#17110E"/>
            <circle cx="3.0" cy="-1.2" r="1.25" fill="#17110E"/>
            <circle cx="-3.35" cy="-1.6" r="0.46" fill="#FFFFFF"/>
            <circle cx="2.65" cy="-1.6" r="0.46" fill="#FFFFFF"/>
            <!-- Smiling mouth -->
            <path d="M-1.8,5.8 Q0,7.1 1.8,5.8" stroke="#63361A" stroke-width="0.9" fill="none" stroke-linecap="round"/>
            <!-- Luminous glowing red Rudolph nose -->
            <circle cx="0" cy="2.5" r="4.6" fill="#FF3845" opacity="0.28"/>
            <circle cx="0" cy="2.5" r="2.7" fill="url(#${uid}_nose)"/>
            <ellipse cx="-0.85" cy="1.75" rx="0.85" ry="0.55" transform="rotate(-25 -0.85 1.75)" fill="#FFFFFF" opacity="0.88"/>
          </g>
        `;
      case 'snowman': // 3D Shaded Snowman in plush Santa Hat & striped scarf
        return `
          <defs>
            <radialGradient id="${uid}_snow" cx="36%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="62%" stop-color="#E6F1F8"/>
              <stop offset="100%" stop-color="#9AB8D1"/>
            </radialGradient>
          </defs>
          <g transform="translate(0, 1.2)">
            <!-- Twig arms -->
            <path d="M-6.5,3.5 L-12.5,-0.5 M-10.2,1 L-12.2,2.2 M6.5,3.5 L12.5,-0.8 M10.2,0.8 L11.8,-2.8" stroke="#5E3A22" stroke-width="1.25" stroke-linecap="round"/>
            <!-- Volumetric lower & upper snowballs -->
            <circle cx="0" cy="7.5" r="7.4" fill="url(#${uid}_snow)"/>
            <circle cx="0" cy="-2.2" r="5.3" fill="url(#${uid}_snow)"/>
            <!-- Coal buttons -->
            <circle cx="0" cy="6.2" r="0.9" fill="#1E1C1A"/>
            <circle cx="0" cy="9.6" r="0.9" fill="#1E1C1A"/>
            <!-- Knitted crimson-and-gold scarf -->
            <path d="M-5.2,1.6 Q0,3.4 5.2,1.6" stroke="#C91E27" stroke-width="2.7" stroke-linecap="round" fill="none"/>
            <path d="M-4.6,1.7 Q0,3.3 4.6,1.7" stroke="#F2D07D" stroke-width="0.9" stroke-dasharray="1.8 1.8" fill="none"/>
            <path d="M2.6,2.5 L4.8,8.8 L2.1,9.3 L0.8,2.8 Z" fill="#B51720"/>
            <!-- Eyes, coal smile & 3D carrot nose -->
            <circle cx="-1.9" cy="-3.2" r="0.85" fill="#1A1817"/>
            <circle cx="1.9" cy="-3.2" r="0.85" fill="#1A1817"/>
            <circle cx="-2.15" cy="-3.45" r="0.3" fill="#FFFFFF"/>
            <circle cx="1.65" cy="-3.45" r="0.3" fill="#FFFFFF"/>
            <path d="M-1.9,-0.4 Q0,0.9 1.9,-0.4" stroke="#24201E" stroke-width="0.85" stroke-dasharray="0.9 0.8" fill="none" stroke-linecap="round"/>
            <polygon points="-0.2,-2.4 5.8,-1.4 -0.2,-0.8" fill="#F27922" stroke="#B84F0B" stroke-width="0.35"/>
            <!-- Jaunty plush Santa Hat -->
            <path d="M-5.4,-5.8 C-4.2,-12.6 2.8,-14.4 8.6,-9.2 C6.4,-8.4 5.2,-6.8 4.8,-5.5 Z" fill="#C91E27"/>
            <circle cx="8.9" cy="-8.6" r="2.0" fill="#FFFFFF"/>
            <rect x="-5.8" y="-6.9" width="11.4" height="2.7" rx="1.35" fill="#FFFFFF"/>
          </g>
        `;
      case 'santahat': // Volumetric draped velvet Santa Hat with cloud fur brim & holly sprig
        return `
          <defs>
            <linearGradient id="${uid}_velvet" x1="-11" y1="-11" x2="10" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#F23842"/>
              <stop offset="52%" stop-color="#BA1620"/>
              <stop offset="100%" stop-color="#6B080F"/>
            </linearGradient>
          </defs>
          <g transform="translate(-0.6, 1.4)">
            <!-- Lush velvet crown & folded tail -->
            <path d="M-10.8,5.2 C-9.8,-6.8 -2.2,-13.2 5.4,-10.6 C9.6,-9.2 12.2,-4.4 11.8,0.8 C9.6,-1.6 7.5,-1.8 6.4,5.2 Z" fill="url(#${uid}_velvet)"/>
            <!-- Soft fabric drape crease -->
            <path d="M-3.5,-6.2 C1.8,-6.8 5.6,-3.8 7.6,0.5" stroke="#5E070D" stroke-width="1.1" stroke-linecap="round" fill="none" opacity="0.55"/>
            <path d="M-7.2,2.2 C-5.8,-4.5 -1.4,-8.8 3.6,-8.6" stroke="#FF8C94" stroke-width="1.1" stroke-linecap="round" fill="none" opacity="0.45"/>
            <!-- Fluffy 3D pom-pom -->
            <circle cx="11.6" cy="2.2" r="3.4" fill="#EAE2D7"/>
            <circle cx="11.3" cy="1.8" r="3.2" fill="#FFFFFF"/>
            <!-- Cloud-scalloped shearling fur brim -->
            <path d="M-11.6,5.8 C-12.4,3.8 -10.4,2.4 -8.6,3.2 C-7.4,1.9 -4.8,2.0 -3.6,3.2 C-2.2,1.9 0.6,1.9 2.0,3.2 C3.4,2.0 6.2,2.1 7.2,3.5 C8.6,4.2 8.4,7.2 6.6,7.8 C4.8,8.5 2.4,8.2 0.8,7.7 C-1.2,8.4 -4.0,8.4 -5.8,7.7 C-7.8,8.4 -11.0,7.8 -11.6,5.8 Z" fill="#EFE8DE"/>
            <path d="M-11.2,5.2 C-11.8,3.5 -9.9,2.4 -8.4,3.1 C-7.1,1.9 -4.7,2.0 -3.5,3.1 C-2.1,1.9 0.5,1.9 1.9,3.1 C3.2,2.1 5.8,2.2 6.8,3.5 C7.8,4.2 7.5,6.5 6.0,7.0 C1.2,7.5 -5.8,7.5 -10.2,6.8 C-10.9,6.5 -11.1,5.8 -11.2,5.2 Z" fill="#FFFFFF"/>
            <!-- Festive holly sprig tucked into brim -->
            <path d="M-8.2,3.6 C-11.2,1.4 -11.8,-0.8 -9.0,0.4 C-7.6,1.0 -7.6,2.4 -8.2,3.6 Z" fill="#23754C"/>
            <path d="M-7.6,3.6 C-6.2,0.5 -4.0,0.2 -5.0,2.6 C-5.5,3.6 -6.6,3.8 -7.6,3.6 Z" fill="#2E8F5E"/>
            <circle cx="-7.8" cy="3.8" r="1.25" fill="#D91E2A"/>
            <circle cx="-6.3" cy="4.4" r="1.1" fill="#E82C38"/>
            <circle cx="-8.1" cy="3.5" r="0.35" fill="#FFFFFF"/>
          </g>
        `;
      case 'snowflake': // Intricate 6-point dendritic crystal snowflake (jewelry-grade!)
        return `
          <g transform="translate(0, 0.5)">
            <!-- Inner hexagonal crystal web -->
            <polygon points="0,-6.2 5.4,-3.1 5.4,3.1 0,6.2 -5.4,3.1 -5.4,-3.1" fill="rgba(186, 234, 255, 0.18)" stroke="#CBEBFF" stroke-width="0.9"/>
            <!-- 6 Dendritic arms with double V-chevrons & diamond tips -->
            ${[0, 60, 120, 180, 240, 300].map(deg => `
              <g transform="rotate(${deg})">
                <line x1="0" y1="0" x2="0" y2="-13.2" stroke="#F2FAFF" stroke-width="1.35" stroke-linecap="round"/>
                <path d="M-3.4,-6.8 L0,-4.4 L3.4,-6.8 M-4.2,-10.2 L0,-7.5 L4.2,-10.2" fill="none" stroke="#D9F2FF" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
                <polygon points="0,-15.0 1.8,-12.6 0,-10.6 -1.8,-12.6" fill="#FFFFFF"/>
              </g>
              <g transform="rotate(${deg + 30})">
                <polygon points="0,-9.6 1.1,-7.8 0,-6.2 -1.1,-7.8" fill="#BAE6FF" opacity="0.82"/>
              </g>
            `).join('')}
            <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
            <circle cx="0" cy="0" r="1.0" fill="#7CC8F8"/>
          </g>
        `;
      default: // Detailed Director's Clapperboard & Golden 35mm Filmstrip (cinephile)
        return `
          <g transform="translate(0, 1.4)">
            <!-- Curling golden 35mm filmstrip ribbon behind slate -->
            <path d="M-12.5,7.5 C-14.5,1.5 -10.5,-9.5 -2,-10.5 C5.5,-11.2 12.5,-6.5 13.2,1.5" fill="none" stroke="#E8C67A" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>
            <path d="M-12.5,7.5 C-14.5,1.5 -10.5,-9.5 -2,-10.5 C5.5,-11.2 12.5,-6.5 13.2,1.5" fill="none" stroke="#161412" stroke-width="1.2" stroke-dasharray="1.3 1.7" opacity="0.75"/>
            <g transform="rotate(-5)">
              <!-- Main dark cinema slate body -->
              <rect x="-10" y="-2.8" width="20" height="13.4" rx="1.6" fill="#171615" stroke="#F3EFE7" stroke-width="1.15"/>
              <line x1="-7.8" y1="0.4" x2="7.8" y2="0.4" stroke="rgba(243,239,231,0.28)" stroke-width="0.75"/>
              <line x1="-7.8" y1="7.6" x2="7.8" y2="7.6" stroke="rgba(243,239,231,0.25)" stroke-width="0.75"/>
              <line x1="0" y1="7.6" x2="0" y2="10.2" stroke="rgba(243,239,231,0.25)" stroke-width="0.75"/>
              <!-- Center crimson & gold play button emblem -->
              <circle cx="0" cy="4.0" r="2.9" fill="#C42027"/>
              <polygon points="-0.9,2.5 1.8,4.0 -0.9,5.5" fill="#FFF8EE"/>
              <!-- Hinged upper clap-stick tilted slightly open with crisp chevron stripes -->
              <g transform="rotate(-11 -10 -2.8)">
                <rect x="-10" y="-6.6" width="20" height="3.6" rx="0.9" fill="#F3EFE7" stroke="#F3EFE7" stroke-width="0.6"/>
                <polygon points="-7.2,-6.6 -4.4,-6.6 -6.2,-3.0 -9.0,-3.0" fill="#171615"/>
                <polygon points="-1.6,-6.6 1.2,-6.6 -0.6,-3.0 -3.4,-3.0" fill="#171615"/>
                <polygon points="4.0,-6.6 6.8,-6.6 5.0,-3.0 2.2,-3.0" fill="#171615"/>
              </g>
              <!-- Metallic corner hinge plate & brass rivets -->
              <polygon points="-10.3,-4.8 -6.6,-3.2 -10.3,-1.2" fill="#D9B15F" stroke="#171615" stroke-width="0.4"/>
              <circle cx="-9.2" cy="-3.1" r="0.55" fill="#FFF6D6"/>
            </g>
          </g>
        `;
    }
  }

  function buildGlassBaubleMarkup(ach, uid, radius = 22) {
    const paletteMap = {
      cinephile: { hi: '#FF808B', mid: '#9C1421', deep: '#240307', caustic: '#FF5468', rim: '#FFC4C9' },
      baker:     { hi: '#FFD494', mid: '#9E541E', deep: '#240E03', caustic: '#FFA64C', rim: '#FFE4B8' },
      reindeer:  { hi: '#82EDBE', mid: '#155941', deep: '#031A11', caustic: '#3ECF94', rim: '#BFF7DD' },
      snowman:   { hi: '#94D0FF', mid: '#1D4B78', deep: '#051322', caustic: '#54ACFF', rim: '#CBE8FF' },
      snowflake: { hi: '#C2F0FF', mid: '#266287', deep: '#061824', caustic: '#72D3FA', rim: '#E3F8FF' },
      santahat:  { hi: '#FF8A92', mid: '#B31823', deep: '#290307', caustic: '#FF5C67', rim: '#FFD1D4' }
    };
    const pal = paletteMap[ach.id] || paletteMap.cinephile;
    const R = 22;
    const scale = (radius / R).toFixed(4);

    return `
      <defs>
        <!-- Main 3D Blown-Glass Jewel Sphere Gradient -->
        <radialGradient id="${uid}_sphere" cx="34%" cy="27%" r="74%">
          <stop offset="0%" stop-color="${pal.hi}"/>
          <stop offset="44%" stop-color="${pal.mid}"/>
          <stop offset="86%" stop-color="${pal.deep}"/>
          <stop offset="100%" stop-color="#05070A"/>
        </radialGradient>
        <!-- Subsurface Lower-Right Glass Caustic Bounce Light -->
        <radialGradient id="${uid}_caustic" cx="72%" cy="78%" r="48%">
          <stop offset="0%" stop-color="${pal.caustic}" stop-opacity="0.52"/>
          <stop offset="58%" stop-color="${pal.caustic}" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="${pal.deep}" stop-opacity="0"/>
        </radialGradient>
        <!-- Cylindrical Vintage Brass Crown Cap Gradient -->
        <linearGradient id="${uid}_brass" x1="-7.5" y1="0" x2="7.5" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6E4B16"/>
          <stop offset="26%" stop-color="#FCE9A8"/>
          <stop offset="52%" stop-color="#D9A643"/>
          <stop offset="78%" stop-color="#9C6D21"/>
          <stop offset="100%" stop-color="#4D320B"/>
        </linearGradient>
        <!-- Curved Window-Pane Specular Glass Highlight -->
        <linearGradient id="${uid}_shine" x1="-16" y1="-17" x2="-3" y2="-2" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.78"/>
          <stop offset="55%" stop-color="#FFFFFF" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
        </linearGradient>
        <!-- Fresnel Rim Stroke Gradient -->
        <linearGradient id="${uid}_rim" x1="-20" y1="-20" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>
          <stop offset="45%" stop-color="${pal.rim}" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#F2D07D" stop-opacity="0.48"/>
        </linearGradient>
        <clipPath id="${uid}_clip">
          <circle cx="0" cy="0" r="${R}"/>
        </clipPath>
        <filter id="${uid}_charmShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="1.4" stdDeviation="1.3" flood-color="#000000" flood-opacity="0.55"/>
        </filter>
      </defs>

      <g transform="scale(${scale})">
        <!-- 1. Golden Thread, Hanging Ring & Ornate Scalloped Brass Crown Cap -->
        <line x1="0" y1="-36.5" x2="0" y2="-32.5" stroke="#E8C67A" stroke-width="1.25" stroke-linecap="round"/>
        <circle cx="0" cy="-29.8" r="3.3" fill="none" stroke="url(#${uid}_brass)" stroke-width="1.65"/>
        <!-- Top collar bead -->
        <rect x="-3.5" y="-27.2" width="7" height="2.1" rx="1" fill="url(#${uid}_brass)"/>
        <!-- Filigree 5-scallop crown cap hugging the glass sphere -->
        <path d="M-5.8,-25.4 H5.8 L7.0,-20.4 C5.5,-19.3 4.3,-21.2 3.3,-20.0 C2.1,-18.9 1.1,-21.1 0,-19.8 C-1.1,-21.1 -2.1,-18.9 -3.3,-20.0 C-4.3,-21.2 -5.5,-19.3 -7.0,-20.4 Z" fill="url(#${uid}_brass)" stroke="#4A300A" stroke-width="0.45" stroke-linejoin="round"/>
        <line x1="-5.9" y1="-23.8" x2="5.9" y2="-23.8" stroke="#FFF6D2" stroke-width="0.65" opacity="0.7"/>
        <line x1="-3.2" y1="-25.1" x2="-3.6" y2="-20.5" stroke="#5C3D10" stroke-width="0.5" opacity="0.55"/>
        <line x1="0" y1="-25.1" x2="0" y2="-20.2" stroke="#5C3D10" stroke-width="0.5" opacity="0.55"/>
        <line x1="3.2" y1="-25.1" x2="3.6" y2="-20.5" stroke="#5C3D10" stroke-width="0.5" opacity="0.55"/>

        <!-- 2. Blown-Glass Sphere Interior -->
        <g clip-path="url(#${uid}_clip)">
          <circle cx="0" cy="0" r="${R}" fill="url(#${uid}_sphere)"/>
          <circle cx="0" cy="0" r="${R}" fill="url(#${uid}_caustic)"/>

          <!-- Subtle crown cap contact shadow on top of glass -->
          <ellipse cx="0" cy="-20.4" rx="7.6" ry="2.2" fill="rgba(0,0,0,0.48)"/>

          <!-- Tiny inner magical bokeh sparkles behind miniature -->
          <circle cx="-11" cy="7" r="0.8" fill="#FFFFFF" opacity="0.25"/>
          <circle cx="11.5" cy="-6.5" r="0.95" fill="#FFF3C4" opacity="0.28"/>
          <circle cx="8.5" cy="10.5" r="0.7" fill="#FFFFFF" opacity="0.22"/>
          <circle cx="-8.5" cy="-10" r="0.65" fill="#FFFFFF" opacity="0.22"/>

          <!-- 3. Detailed Miniature Illustration Floating Inside Sphere -->
          <g filter="url(#${uid}_charmShadow)">
            ${getAchCharmPaths(ach.id, uid)}
          </g>

          <!-- 4. Front Curved Glass Dome Specular Highlights & Rim Caustics -->
          <!-- Soft wide window sheen -->
          <path d="M-18.2,-3.2 A19.0,19.0 0 0,1 -3.0,-18.4 C-6.8,-14.6 -13.4,-8.4 -18.2,-3.2 Z" fill="url(#${uid}_shine)"/>
          <!-- Crisp bright crescent specular highlight -->
          <path d="M-15.6,-7.6 A17.4,17.4 0 0,1 -5.8,-16.6" fill="none" stroke="#FFFFFF" stroke-width="2.1" stroke-linecap="round" opacity="0.74"/>
          <!-- Secondary tiny catchlight dot -->
          <ellipse cx="-14.4" cy="-3.6" rx="1.25" ry="0.85" transform="rotate(-62 -14.4 -3.6)" fill="#FFFFFF" opacity="0.65"/>
          <!-- Lower-right internal glass rim bounce arc -->
          <path d="M6.5,18.2 A19.2,19.2 0 0,0 18.2,6.5" fill="none" stroke="${pal.rim}" stroke-width="1.2" stroke-linecap="round" opacity="0.38"/>
        </g>

        <!-- 5. Crisp Fresnel Glass Rim Outline -->
        <circle cx="0" cy="0" r="${R}" fill="none" stroke="url(#${uid}_rim)" stroke-width="1.05"/>
      </g>
    `;
  }

  function buildAchievementTreeSvg(ach) {
    return buildGlassBaubleMarkup(ach, `treeAch_${ach.id}`, 15);
  }

  function renderAchievements() {
    const grid = document.getElementById('achievements-grid');
    const counter = document.getElementById('ach-counter');
    if (!grid) return;

    let unlockedTotal = 0;
    grid.innerHTML = '';

    ACHIEVEMENTS.forEach(ach => {
      const val = Math.min(ach.target, ach.progress());
      const unlocked = val >= ach.target;
      if (unlocked) unlockedTotal++;

      const item = document.createElement('div');
      item.className = `ach-item ${unlocked ? 'is-unlocked' : ''}`;
      item.innerHTML = `
        <svg class="ach-bauble-icon" viewBox="-30 -38 60 66" aria-hidden="true">
          ${buildGlassBaubleMarkup(ach, `stripAch_${ach.id}`, 22)}
        </svg>
        <span class="ach-prog">${unlocked ? '✓' : `${Number(val) || 0} / ${Number(ach.target) || 0}`}</span>
        <div class="ach-name">${escapeHTML(state.lang === 'ru' ? ach.title_ru : ach.title_en)}</div>
        <p class="ach-desc">${escapeHTML(state.lang === 'ru' ? ach.desc_ru : ach.desc_en)}</p>
      `;
      grid.appendChild(item);
    });

    if (counter) counter.textContent = `${unlockedTotal} / ${ACHIEVEMENTS.length}`;
  }

  function checkAchievements(silent = false) {
    let newlyUnlocked = null;
    ACHIEVEMENTS.forEach(ach => {
      if (isAchievementUnlocked(ach) && !state.progress.unlockedAch[ach.id]) {
        state.progress.unlockedAch[ach.id] = true;
        newlyUnlocked = ach;
      }
    });
    if (newlyUnlocked) {
      saveProgress();
      if (!silent) {
        audio.playWinFanfare();
        const title = state.lang === 'ru' ? newlyUnlocked.title_ru : newlyUnlocked.title_en;
        showToast(state.lang === 'ru'
          ? `Открыт шарик-достижение: «${title}» — уже на ёлке!`
          : `Achievement bauble unlocked: “${title}” — hung on your tree!`);
      }
    }
    renderAchievements();
    renderInteractiveTreeOverlay();
    try { updateFireplaceDecor(); } catch (_) {}
  }

  /* -------------------- DECEMBER KITCHEN (RECIPES) -------------------- */
  function renderKitchen() {
    const grid = document.getElementById('kitchen-grid');
    const counter = document.getElementById('kitchen-counter');
    if (!grid || !state.recipes.length) return;

    const cookedCount = state.recipes.filter(r => state.progress.cookedRecipes && state.progress.cookedRecipes[r.id]).length;
    if (counter) {
      counter.textContent = state.lang === 'ru'
        ? `${cookedCount} / ${state.recipes.length} · приготовлено`
        : `${cookedCount} / ${state.recipes.length} · cooked`;
    }

    grid.innerHTML = '';
    state.recipes.forEach(r => {
      const isCooked = Boolean(state.progress.cookedRecipes && state.progress.cookedRecipes[r.id]);
      const title = state.lang === 'ru' ? r.title_ru : r.title_en;
      const desc = state.lang === 'ru' ? r.short_ru : r.short_en;

      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'kitchen-tile';
      card.innerHTML = `
        <img src="${escapeAttr(safeHttpUrl(r.image))}" alt="${escapeHTML(title)}" loading="lazy">
        <div class="kt-top">
          <span class="kt-time">★ ${Number(r.minutes) || 0} ${escapeHTML(t('min_short').toUpperCase())}</span>
          ${isCooked ? `<span class="kt-cooked-mark">✓ ${escapeHTML(t('kitchen_cooked_badge'))}</span>` : ''}
        </div>
        <div class="kt-bottom">
          <h3 class="kt-title">${escapeHTML(title)}</h3>
          <p class="kt-desc">${escapeHTML(desc)}</p>
          <span class="kt-link">${escapeHTML(t('kitchen_open'))}</span>
        </div>
      `;
      card.addEventListener('click', () => openRecipeModal(r.id));
      grid.appendChild(card);
    });
  }

  function openRecipeModal(recipeId) {
    const r = state.recipes.find(x => x.id === recipeId);
    if (!r) return;
    state.activeRecipeId = r.id;

    document.getElementById('recipe-modal-img').src = safeHttpUrl(r.image);
    document.getElementById('recipe-modal-img').alt = state.lang === 'ru' ? r.title_ru : r.title_en;
    document.getElementById('recipe-modal-time').textContent = `${Number(r.minutes) || 0} ${t('min_short').toUpperCase()}`;
    document.getElementById('recipe-modal-title').textContent = state.lang === 'ru' ? r.title_ru : r.title_en;
    document.getElementById('recipe-modal-pairing').textContent = state.lang === 'ru'
      ? `Идеально под фильм: ${r.pairing_ru}`
      : `Pairs nicely with: ${r.pairing_en}`;

    const ingList = document.getElementById('recipe-modal-ingredients');
    ingList.innerHTML = (state.lang === 'ru' ? r.ingredients_ru : r.ingredients_en)
      .map(item => `<li>${escapeHTML(item)}</li>`).join('');

    const stepList = document.getElementById('recipe-modal-steps');
    stepList.innerHTML = (state.lang === 'ru' ? r.steps_ru : r.steps_en)
      .map(step => `<li>${escapeHTML(step)}</li>`).join('');

    updateRecipeCookedBtn();
    const modal = document.getElementById('recipe-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function updateRecipeCookedBtn() {
    const rId = state.activeRecipeId;
    const isCooked = Boolean(rId && state.progress.cookedRecipes && state.progress.cookedRecipes[rId]);
    const lbl = document.getElementById('btn-recipe-cooked-label');
    if (lbl) lbl.textContent = isCooked ? t('recipe_marked_done') : t('recipe_mark_done');
  }

  function closeRecipeModal() {
    const modal = document.getElementById('recipe-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* -------------------- INTERACTIVE GLASS SNOW GLOBE ENGINE -------------------- */
  class SnowGlobeEngine {
    constructor() {
      this.canvas = document.getElementById('snowglobe-canvas');
      this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
      this.flakes = [];
      this.tilt = 0;
      this.tiltVel = 0;
      this.energy = 0.25;
      this.dragging = false;
      this.lastX = 0;
      this.shakeAccum = 0;
      this.cx = 220;
      this.cy = 204;
      this.R = 166;
      if (!this.canvas || !this.ctx) return;

      for (let i = 0; i < 160; i++) {
        const a = Math.random() * Math.PI * 2;
        const rad = Math.sqrt(Math.random()) * (this.R - 14);
        this.flakes.push({
          x: this.cx + Math.cos(a) * rad,
          y: this.cy + Math.sin(a) * rad,
          vx: (Math.random() - 0.5) * 0.4,
          vy: 0.25 + Math.random() * 0.7,
          r: 1.2 + Math.random() * 2.4,
          glitter: Math.random() > 0.84,
          phase: Math.random() * Math.PI * 2
        });
      }

      this.bindDrag();
      this.loop();
    }

    bindDrag() {
      const wrap = document.getElementById('snowglobe-wrap');
      if (!wrap) return;
      wrap.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.lastX = e.clientX;
        this.shakeAccum = 0;
        wrap.setPointerCapture(e.pointerId);
      });
      wrap.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        const dx = e.clientX - this.lastX;
        this.lastX = e.clientX;
        this.tilt = Math.max(-0.22, Math.min(0.22, this.tilt + dx * 0.004));
        this.energy = Math.min(1.6, this.energy + Math.abs(dx) * 0.025);
        this.shakeAccum += Math.abs(dx);
        this.swirlParticles(dx * 0.14);
        if (this.shakeAccum > 130) {
          this.shakeAccum = 0;
          this.registerShake();
        }
      });
      const endDrag = () => { this.dragging = false; };
      wrap.addEventListener('pointerup', endDrag);
      wrap.addEventListener('pointercancel', endDrag);
    }

    swirlParticles(impulseX) {
      for (const f of this.flakes) {
        f.vx += impulseX + (Math.random() - 0.5) * 2.2;
        f.vy -= 1.2 + Math.random() * 2.8;
      }
    }

    shake(fromButton = false) {
      this.tiltVel = (Math.random() > 0.5 ? 1 : -1) * 0.095;
      this.energy = 1.5;
      this.swirlParticles((Math.random() - 0.5) * 5);
      audio.playBell();
      if (fromButton) this.registerShake();
    }

    registerShake() {
      state.progress.globeShakes = (state.progress.globeShakes || 0) + 1;
      saveProgress();
      updateGlobeUI();
      revealGlobeOracle();
      checkAchievements();
    }

    drawScene(ctx, scene, tSec) {
      const cx = this.cx;
      const floorY = this.cy + 108;

      // Snowy ground mound inside globe
      ctx.fillStyle = '#E8EEF2';
      ctx.beginPath();
      ctx.ellipse(cx, floorY + 22, 148, 56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(cx - 18, floorY + 12, 110, 32, -0.06, 0, Math.PI * 2);
      ctx.fill();

      if (scene === 'snowman') {
        // Tiny pine tree in background
        ctx.fillStyle = '#193C2E';
        ctx.beginPath(); ctx.moveTo(cx - 72, floorY - 70); ctx.lineTo(cx - 102, floorY + 4); ctx.lineTo(cx - 42, floorY + 4); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx + 76, floorY - 56); ctx.lineTo(cx + 50, floorY + 6); ctx.lineTo(cx + 102, floorY + 6); ctx.closePath(); ctx.fill();

        // Snowman body
        ctx.fillStyle = '#F7F9FB';
        ctx.beginPath(); ctx.arc(cx, floorY - 12, 42, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, floorY - 64, 30, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, floorY - 106, 22, 0, Math.PI * 2); ctx.fill();

        // Twig arms
        ctx.strokeStyle = '#5C3B24'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 28, floorY - 68); ctx.lineTo(cx - 64, floorY - 92); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 28, floorY - 68); ctx.lineTo(cx + 64, floorY - 88); ctx.stroke();

        // Crimson knitted scarf
        ctx.fillStyle = '#C42027';
        ctx.beginPath(); ctx.roundRect(cx - 23, floorY - 88, 46, 11, 5); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx + 8, floorY - 82, 12, 30, 4); ctx.fill();

        // Coal buttons & eyes
        ctx.fillStyle = '#1B1918';
        [floorY - 66, floorY - 50, floorY - 34].forEach(by => {
          ctx.beginPath(); ctx.arc(cx, by, 3, 0, Math.PI * 2); ctx.fill();
        });
        ctx.beginPath(); ctx.arc(cx - 7, floorY - 110, 2.7, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7, floorY - 110, 2.7, 0, Math.PI * 2); ctx.fill();

        // Carrot nose
        ctx.fillStyle = '#E87324';
        ctx.beginPath(); ctx.moveTo(cx, floorY - 106); ctx.lineTo(cx + 18, floorY - 102); ctx.lineTo(cx, floorY - 100); ctx.closePath(); ctx.fill();

        // Santa Hat on Snowman!
        ctx.fillStyle = '#C42027';
        ctx.beginPath();
        ctx.moveTo(cx - 22, floorY - 122);
        ctx.quadraticCurveTo(cx - 4, floorY - 164, cx + 28, floorY - 134);
        ctx.lineTo(cx + 20, floorY - 122);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.roundRect(cx - 24, floorY - 126, 48, 10, 5); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 29, floorY - 132, 7, 0, Math.PI * 2); ctx.fill();
      } else if (scene === 'gingerbread') {
        // Shrek-style Gingerbread Man (Пряня!)
        ctx.fillStyle = '#B86B32';
        ctx.strokeStyle = '#7D4218';
        ctx.lineWidth = 2;

        // Legs & Arms
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#B86B32';
        ctx.lineWidth = 26;
        ctx.beginPath(); ctx.moveTo(cx - 44, floorY - 66); ctx.lineTo(cx + 44, floorY - 66); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 12, floorY - 40); ctx.lineTo(cx - 28, floorY + 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 12, floorY - 40); ctx.lineTo(cx + 28, floorY + 2); ctx.stroke();

        // Torso & Head
        ctx.fillStyle = '#B86B32';
        ctx.beginPath(); ctx.roundRect(cx - 24, floorY - 82, 48, 52, 18); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, floorY - 106, 28, 0, Math.PI * 2); ctx.fill();

        // White icing cuffs (wavy)
        ctx.strokeStyle = '#FFFDF9';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cx - 42, floorY - 76); ctx.lineTo(cx - 42, floorY - 56); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 42, floorY - 76); ctx.lineTo(cx + 42, floorY - 56); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 34, floorY - 6); ctx.lineTo(cx - 16, floorY - 11); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 16, floorY - 11); ctx.lineTo(cx + 34, floorY - 6); ctx.stroke();

        // Expressive Shrek-style icing eyebrows, eyes & cheeky smile
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx - 9, floorY - 115, 6, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx + 9, floorY - 115, 6, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();

        ctx.fillStyle = '#6CC2F0';
        ctx.beginPath(); ctx.arc(cx - 9, floorY - 108, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 9, floorY - 108, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath(); ctx.arc(cx - 10.2, floorY - 109.5, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(cx + 7.8, floorY - 109.5, 1.5, 0, Math.PI * 2); ctx.fill();

        ctx.strokeStyle = '#D93B48'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.arc(cx, floorY - 102, 11, 0.18 * Math.PI, 0.82 * Math.PI); ctx.stroke();

        // Crimson bowtie
        ctx.fillStyle = '#C42027';
        ctx.beginPath(); ctx.moveTo(cx, floorY - 78); ctx.lineTo(cx - 13, floorY - 84); ctx.lineTo(cx - 13, floorY - 72); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx, floorY - 78); ctx.lineTo(cx + 13, floorY - 84); ctx.lineTo(cx + 13, floorY - 72); ctx.closePath(); ctx.fill();

        // Iconic gumdrop buttons!
        ctx.fillStyle = '#C4458B';
        ctx.beginPath(); ctx.arc(cx, floorY - 60, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#5AC475';
        ctx.beginPath(); ctx.arc(cx, floorY - 43, 5.5, 0, Math.PI * 2); ctx.fill();
      } else if (scene === 'reindeer') {
        // Pine tree behind reindeer
        ctx.fillStyle = '#183C2E';
        ctx.beginPath(); ctx.moveTo(cx + 58, floorY - 96); ctx.lineTo(cx + 18, floorY + 6); ctx.lineTo(cx + 98, floorY + 6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#F2D07D';
        ctx.beginPath(); ctx.arc(cx + 58, floorY - 98, 5, 0, Math.PI * 2); ctx.fill();

        // Reindeer legs
        ctx.strokeStyle = '#6E4528'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 38, floorY - 36); ctx.lineTo(cx - 42, floorY + 4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 22, floorY - 36); ctx.lineTo(cx - 18, floorY + 4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 4, floorY - 36); ctx.lineTo(cx + 2, floorY + 4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + 18, floorY - 36); ctx.lineTo(cx + 24, floorY + 4); ctx.stroke();

        // Body & Neck
        ctx.fillStyle = '#8A5634';
        ctx.beginPath(); ctx.ellipse(cx - 12, floorY - 48, 38, 22, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx - 46, floorY - 92, 22, 48, 10); ctx.fill();

        // Scarf
        ctx.fillStyle = '#C42027';
        ctx.beginPath(); ctx.roundRect(cx - 49, floorY - 68, 28, 10, 4); ctx.fill();

        // Head & Muzzle
        ctx.fillStyle = '#8A5634';
        ctx.beginPath(); ctx.ellipse(cx - 38, floorY - 98, 22, 16, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#C49A74';
        ctx.beginPath(); ctx.ellipse(cx - 56, floorY - 94, 12, 9, 0, 0, Math.PI * 2); ctx.fill();

        // Antlers
        ctx.strokeStyle = '#DFC39B'; ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(cx - 34, floorY - 112); ctx.lineTo(cx - 42, floorY - 144);
        ctx.moveTo(cx - 39, floorY - 128); ctx.lineTo(cx - 54, floorY - 134);
        ctx.moveTo(cx - 26, floorY - 112); ctx.lineTo(cx - 14, floorY - 144);
        ctx.moveTo(cx - 20, floorY - 128); ctx.lineTo(cx - 6, floorY - 134);
        ctx.stroke();

        // Eye & Glowing Red Nose
        ctx.fillStyle = '#181513';
        ctx.beginPath(); ctx.arc(cx - 42, floorY - 102, 2.8, 0, Math.PI * 2); ctx.fill();
        const noseGlow = 0.65 + 0.35 * Math.sin(tSec * 4);
        ctx.fillStyle = `rgba(255, 50, 60, ${noseGlow * 0.35})`;
        ctx.beginPath(); ctx.arc(cx - 66, floorY - 94, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E0242E';
        ctx.beginPath(); ctx.arc(cx - 66, floorY - 94, 5.5, 0, Math.PI * 2); ctx.fill();
      } else {
        // Snowy Winter Cabin
        ctx.fillStyle = '#183C2E';
        ctx.beginPath(); ctx.moveTo(cx - 86, floorY - 78); ctx.lineTo(cx - 114, floorY + 4); ctx.lineTo(cx - 58, floorY + 4); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(cx + 88, floorY - 68); ctx.lineTo(cx + 62, floorY + 6); ctx.lineTo(cx + 114, floorY + 6); ctx.closePath(); ctx.fill();

        // Chimney + soft rising smoke
        ctx.fillStyle = '#523424';
        ctx.fillRect(cx + 26, floorY - 118, 16, 36);
        for (let s = 0; s < 3; s++) {
          const drift = ((tSec * 14 + s * 16) % 44);
          ctx.fillStyle = `rgba(240, 246, 255, ${0.38 * (1 - drift / 44)})`;
          ctx.beginPath();
          ctx.arc(cx + 34 + Math.sin(tSec + s) * 6, floorY - 124 - drift, 6 + drift * 0.14, 0, Math.PI * 2);
          ctx.fill();
        }

        // Cabin walls
        ctx.fillStyle = '#4B2E1E';
        ctx.fillRect(cx - 56, floorY - 64, 112, 68);

        // Snow-blanketed roof
        ctx.fillStyle = '#C42027';
        ctx.beginPath(); ctx.moveTo(cx - 68, floorY - 62); ctx.lineTo(cx, floorY - 112); ctx.lineTo(cx + 68, floorY - 62); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(cx - 66, floorY - 64); ctx.lineTo(cx, floorY - 110); ctx.lineTo(cx + 66, floorY - 64); ctx.stroke();

        // Warm glowing windows & door
        ctx.fillStyle = '#F7C96A';
        ctx.fillRect(cx - 42, floorY - 46, 24, 24);
        ctx.fillRect(cx + 18, floorY - 46, 24, 24);
        ctx.strokeStyle = '#4B2E1E'; ctx.lineWidth = 2;
        ctx.strokeRect(cx - 42, floorY - 46, 24, 24);
        ctx.strokeRect(cx + 18, floorY - 46, 24, 24);
        ctx.fillStyle = '#7A1A20';
        ctx.fillRect(cx - 11, floorY - 38, 22, 42);
      }
    }

    loop() {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
      const tSec = performance.now() * 0.001;

      // Spring damping for globe tilt
      if (!this.dragging) {
        this.tiltVel += -this.tilt * 0.14;
        this.tiltVel *= 0.84;
        this.tilt += this.tiltVel;
      }
      this.energy = Math.max(0.18, this.energy * 0.992);

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(this.cx, this.cy + 170);
      ctx.rotate(this.tilt);
      ctx.translate(-this.cx, -(this.cy + 170));

      // 1. Glass Sphere Interior Clip
      ctx.save();
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, this.R, 0, Math.PI * 2);
      ctx.clip();

      // Deep wintry night sky inside glass
      const sky = ctx.createRadialGradient(this.cx - 30, this.cy - 48, 20, this.cx, this.cy, this.R);
      sky.addColorStop(0, '#1B3347');
      sky.addColorStop(0.65, '#0F1D29');
      sky.addColorStop(1, '#081018');
      ctx.fillStyle = sky;
      ctx.fillRect(this.cx - this.R, this.cy - this.R, this.R * 2, this.R * 2);

      // Draw active holiday character scene
      this.drawScene(ctx, state.progress.globeScene || 'snowman', tSec);

      // Swirling snow & glitter particles
      for (const f of this.flakes) {
        f.phase += 0.03;
        f.vx *= 0.96;
        f.vy = Math.min(1.6, f.vy + 0.032);
        f.x += f.vx + Math.sin(f.phase) * (0.35 + this.energy * 0.8);
        f.y += f.vy * (0.45 + this.energy * 0.65);

        // Keep inside glass sphere
        const dx = f.x - this.cx;
        const dy = f.y - this.cy;
        const dist = Math.hypot(dx, dy);
        if (dist > this.R - 6) {
          const ang = Math.atan2(dy, dx);
          f.x = this.cx + Math.cos(ang) * (this.R - 7);
          f.y = this.cy + Math.sin(ang) * (this.R - 7);
          f.vx *= -0.5;
          f.vy *= -0.3;
        }
        if (f.y > this.cy + 132) {
          f.y = this.cy - this.R + 14 + Math.random() * 24;
          f.x = this.cx + (Math.random() - 0.5) * (this.R * 1.4);
          f.vy = 0.25 + Math.random() * 0.5;
        }

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.glitter
          ? `rgba(242, 208, 125, ${0.55 + 0.4 * Math.sin(tSec * 6 + f.phase)})`
          : 'rgba(248, 252, 255, 0.88)';
        ctx.fill();
      }

      // Glass inner rim shadow
      const rimShade = ctx.createRadialGradient(this.cx, this.cy, this.R * 0.78, this.cx, this.cy, this.R);
      rimShade.addColorStop(0, 'rgba(0,0,0,0)');
      rimShade.addColorStop(1, 'rgba(180, 224, 255, 0.22)');
      ctx.fillStyle = rimShade;
      ctx.fillRect(this.cx - this.R, this.cy - this.R, this.R * 2, this.R * 2);

      // Curved glass specular highlight arc
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, this.R - 14, Math.PI * 1.12, Math.PI * 1.38);
      ctx.stroke();

      ctx.restore();

      // Glass outer crisp outline
      ctx.strokeStyle = 'rgba(218, 240, 255, 0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(this.cx, this.cy, this.R, 0, Math.PI * 2);
      ctx.stroke();

      // 2. Mahogany Wood Stand + Brass Plate
      const baseTopY = this.cy + 128;
      const woodGrad = ctx.createLinearGradient(this.cx - 115, 0, this.cx + 115, 0);
      woodGrad.addColorStop(0, '#1B110B');
      woodGrad.addColorStop(0.35, '#4A2B1B');
      woodGrad.addColorStop(0.65, '#3A2114');
      woodGrad.addColorStop(1, '#160D08');

      ctx.fillStyle = woodGrad;
      ctx.beginPath();
      ctx.moveTo(this.cx - 98, baseTopY);
      ctx.lineTo(this.cx + 98, baseTopY);
      ctx.lineTo(this.cx + 122, baseTopY + 76);
      ctx.lineTo(this.cx - 122, baseTopY + 76);
      ctx.closePath();
      ctx.fill();

      // Rim bevel on wooden base
      ctx.fillStyle = '#5E3824';
      ctx.beginPath();
      ctx.roundRect(this.cx - 106, baseTopY - 4, 212, 12, 5);
      ctx.fill();

      // Subtle brass plaque
      ctx.fillStyle = '#C9A45C';
      ctx.beginPath();
      ctx.roundRect(this.cx - 38, baseTopY + 26, 76, 22, 3);
      ctx.fill();
      ctx.fillStyle = '#1B110B';
      ctx.font = '700 11px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('2026', this.cx, baseTopY + 41);

      ctx.restore();

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        requestAnimationFrame(() => this.loop());
      }
    }
  }

  let snowGlobe = null;
  const GLOBE_ORACLES = {
    snowman: {
      ru: [
        'Предсказание Снеговика: в 2027 году тебя ждёт неожиданная дорога, которая станет лучшим воспоминанием года.',
        'Снеговик шепчет: не откладывай маленький праздник на 31 декабря — зажги гирлянду уже сегодня вечером.',
        'В новом году одно смелое «да» откроет дверь, о которой ты даже не догадывался.',
        'Совет Снеговика: выйди на 10 минут под снег, вдохни морозный воздух и загадай самое простое желание.'
      ],
      en: [
        'Snowman’s forecast: 2027 holds an unexpected trip that will become your favorite memory.',
        'The Snowman whispers: don’t wait for Dec 31 to feel festive — light a candle tonight.',
        'One bold “yes” in 2027 will open a door you didn’t even know was there.',
        'Step outside into the crisp winter air for 10 minutes tonight and make a simple wish.'
      ]
    },
    gingerbread: {
      ru: [
        '«Не мои пуговки из глазури!» — Челлендж от Пряни: приготовь сегодня горячий шоколад с щепоткой соли из Кухни декабря.',
        'Пряня требует: включи «Шрек Мороз, зелёный нос» или «Один дома» и съешь минимум два мандарина за просмотром!',
        'Сладкий квест от Пряни: испеки имбирных человечков и нарисуй самому кривому самое довольное лицо.',
        'Пряня советует: добавь в чай или какао щепотку корицы — квартира сразу запахнет как рождественская ярмарка.'
      ],
      en: [
        '“Not my gumdrop buttons!” — Gingy dares you to make Parisian Hot Chocolate from December Kitchen tonight.',
        'Gingy’s order: put on Shrek the Halls or Home Alone and peel at least two tangerines!',
        'Bake gingerbread men this week and give the most lopsided one the happiest icing smile.',
        'Sprinkle a pinch of cinnamon into your mug tonight — instant holiday market aroma.'
      ]
    },
    cabin: {
      ru: [
        'Идея маленького чуда: оставь тёплую записку с пожеланием в кармане куртки близкого человека.',
        'Уютный ритуал: выключи верхний свет, включи треск камина выше на странице и почитай 15 минут под пледом.',
        'Послание из зимнего домика: в этом декабре ты уже сделал достаточно — позволь себе тихий вечер без дел.',
        'Маленькое чудо: напиши сегодня человеку, с которым давно не общался, и просто пожелай хорошей зимы.'
      ],
      en: [
        'Tiny miracle idea: tuck a warm handwritten note into a loved one’s winter coat pocket.',
        'Cozy ritual: switch off ceiling lights, turn on our crackling fireplace above, and unwind under a blanket.',
        'Message from the snowy cabin: you’ve done enough this year — gift yourself one completely unhurried evening.',
        'Send a warm message to someone you haven’t spoken to in months, just to wish them a gentle winter.'
      ]
    }
  };

  function pushOracleLog(scene, text) {
    if (!text) return;
    if (!Array.isArray(state.progress.oracleLog)) state.progress.oracleLog = [];
    state.progress.oracleLog.push({ date: state.todayStr || '', scene, text: String(text).slice(0, 500) });
    if (state.progress.oracleLog.length > 12) {
      state.progress.oracleLog = state.progress.oracleLog.slice(-12);
    }
    saveProgress();
  }

  function revealGlobeOracle() {
    const tagEl = document.getElementById('globe-oracle-tag');
    const textEl = document.getElementById('globe-oracle-text');
    const actEl = document.getElementById('globe-oracle-action');
    if (!textEl || !actEl) return;

    const scene = state.progress.globeScene || 'snowman';
    actEl.innerHTML = '';

    if (scene === 'reindeer' && state.movies.length) {
      const m = state.movies[Math.floor(Math.random() * state.movies.length)];
      if (tagEl) tagEl.textContent = state.lang === 'ru' ? 'ОЛЕНЬ СОВЕТУЕТ ФИЛЬМ' : 'REINDEER’S FILM PICK';
      textEl.textContent = state.lang === 'ru'
        ? `«${movieTitle(m)}» (${m.year}) — ${movieOverview(m)}`
        : `“${movieTitle(m)}” (${m.year}) — ${movieOverview(m)}`;
      pushOracleLog(scene, textEl.textContent);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-text';
      btn.textContent = state.lang === 'ru' ? 'Выбрать этот фильм на сегодня →' : 'Pick this film for tonight →';
      btn.addEventListener('click', () => {
        const targetDate = getBestOpenableDate();
        state.progress.opened[targetDate] = true;
        state.progress.pickedMovie[targetDate] = m.tmdb_id;
        saveProgress();
        openDayModal(targetDate, 'daily', false);
      });
      actEl.appendChild(btn);
      renderWrapped();
      return;
    }

    const pool = (GLOBE_ORACLES[scene] || GLOBE_ORACLES.snowman)[state.lang === 'ru' ? 'ru' : 'en'];
    const msg = pool[Math.floor(Math.random() * pool.length)];
    const labels = {
      snowman: state.lang === 'ru' ? 'ПРОГНОЗ СНЕГОВИКА' : 'SNOWMAN’S FORECAST',
      gingerbread: state.lang === 'ru' ? 'ЧЕЛЛЕНДЖ ОТ ПРЯНИ' : 'GINGERBREAD DARE',
      cabin: state.lang === 'ru' ? 'ИДЕЯ ИЗ ДОМИКА' : 'WINTER CABIN NOTE'
    };
    if (tagEl) tagEl.textContent = labels[scene] || '';
    textEl.textContent = msg;
    pushOracleLog(scene, msg);
    // Связка 2: кросс-кнопки из шара в Кухню и к Камину
    if (scene === 'gingerbread') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-text';
      btn.textContent = state.lang === 'ru' ? 'Открыть Кухню декабря →' : 'Open December Kitchen →';
      btn.addEventListener('click', () => {
        const sec = document.getElementById('kitchen-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      actEl.appendChild(btn);
    } else if (scene === 'cabin') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-text';
      btn.textContent = state.lang === 'ru' ? 'Включить треск камина →' : 'Turn on fireplace crackle →';
      btn.addEventListener('click', () => {
        try { audio.startFireplace(); } catch (_) {}
        recordFireplaceNight();
        const lbl = document.getElementById('fireplace-audio-label');
        const btnAudio = document.getElementById('btn-fireplace-audio');
        if (btnAudio) btnAudio.setAttribute('aria-pressed', 'true');
        if (lbl) lbl.textContent = t('hearth_audio_off');
        const sec = document.getElementById('fireplace-section');
        if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      actEl.appendChild(btn);
    }
    renderWrapped();
  }

  function updateGlobeUI() {
    const stat = document.getElementById('globe-shake-stat');
    if (stat) {
      stat.textContent = state.lang === 'ru'
        ? `Встряхнули: ${state.progress.globeShakes || 0}`
        : `Shakes: ${state.progress.globeShakes || 0}`;
    }
    document.querySelectorAll('#globe-scenes .gm-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.scene === (state.progress.globeScene || 'snowman'));
    });
  }

  /* -------------------- CRACKLING FIREPLACE & GINGERBREAD HOUSE ENGINE (SVG) -------------------- */
  class FireplaceEngine {
    constructor() {
      this.svg = document.getElementById('fireplace-svg');
      this.flamesLayer = document.getElementById('fp-flames-layer');
      this.embersLayer = document.getElementById('fp-embers-layer');
      this.wallGlow = document.getElementById('fp-wall-glow');
      this.floorGlow = document.getElementById('fp-floor-glow');
      this.fireboxGlow = document.getElementById('fp-firebox-glow');
      this.archReflection = document.getElementById('fp-arch-reflection');
      this.coalBed = document.getElementById('fp-coal-bed');
      this.winHalos = document.getElementById('fp-window-halos');
      this.smokePuffs = this.svg ? Array.from(this.svg.querySelectorAll('.fp-smoke-puff')) : [];
      this.candleFlames = this.svg ? Array.from(this.svg.querySelectorAll('.fp-candle-flame')) : [];
      this.emberCracks = this.svg ? Array.from(this.svg.querySelectorAll('.fp-ember-crack')) : [];
      this.brassGlints = this.svg ? Array.from(this.svg.querySelectorAll('.fp-brass-glint')) : [];

      this.embers = [];
      this.emberNodes = [];
      this.flameNodes = [];
      this.boost = 0;

      if (!this.svg || !this.flamesLayer || !this.embersLayer) return;

      const SVG_NS = 'http://www.w3.org/2000/svg';

      // Ensure rich multi-stop flame gradients exist in #fireplace-svg defs
      const defs = this.svg.querySelector('defs');
      if (defs && !this.svg.querySelector('#fpFlameOuterGrad')) {
        const gWrap = document.createElementNS(SVG_NS, 'g');
        gWrap.innerHTML = `
          <linearGradient id="fpFlameOuterGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#9E1A08" stop-opacity="0.92"/>
            <stop offset="48%" stop-color="#E34A12" stop-opacity="0.86"/>
            <stop offset="88%" stop-color="#FF9A28" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#FFD066" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="fpFlameMidGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#D9320D" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#FF881C" stop-opacity="0.92"/>
            <stop offset="85%" stop-color="#FFD85E" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#FFF3B8" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="fpFlameCoreGrad" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stop-color="#FFA62B" stop-opacity="0.96"/>
            <stop offset="52%" stop-color="#FFE98A" stop-opacity="0.95"/>
            <stop offset="90%" stop-color="#FFFDF2" stop-opacity="0.82"/>
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
          </linearGradient>
        `;
        while (gWrap.firstChild) defs.appendChild(gWrap.firstChild);
      }

      // 8 organic fluid S-curved Bezier flame tongues (outer crimson mantle -> golden body -> white-hot core)
      this.flameSpecs = [
        { x: 290, baseY: 392, w: 92, h: 112, speed: 2.6, ph: 0.2, sway: 11, grad: 'url(#fpFlameOuterGrad)' },
        { x: 252, baseY: 391, w: 54, h: 86,  speed: 3.3, ph: 1.4, sway: 12, grad: 'url(#fpFlameOuterGrad)' },
        { x: 328, baseY: 391, w: 52, h: 82,  speed: 3.1, ph: 2.7, sway: 12, grad: 'url(#fpFlameOuterGrad)' },
        { x: 266, baseY: 390, w: 42, h: 92,  speed: 4.1, ph: 0.9, sway: 10, grad: 'url(#fpFlameMidGrad)' },
        { x: 292, baseY: 392, w: 52, h: 118, speed: 3.6, ph: 2.1, sway: 13, grad: 'url(#fpFlameMidGrad)' },
        { x: 316, baseY: 390, w: 40, h: 86,  speed: 4.4, ph: 3.6, sway: 10, grad: 'url(#fpFlameMidGrad)' },
        { x: 282, baseY: 391, w: 28, h: 72,  speed: 5.0, ph: 1.7, sway: 7,  grad: 'url(#fpFlameCoreGrad)' },
        { x: 300, baseY: 391, w: 26, h: 66,  speed: 5.3, ph: 4.2, sway: 7,  grad: 'url(#fpFlameCoreGrad)' }
      ];

      this.flamesLayer.innerHTML = '';
      this.flameSpecs.forEach(spec => {
        const p = document.createElementNS(SVG_NS, 'path');
        p.setAttribute('fill', spec.grad);
        this.flamesLayer.appendChild(p);
        this.flameNodes.push(p);
      });

      // Pool of 48 reusable SVG ember circles (zero per-frame DOM allocations)
      this.embersLayer.innerHTML = '';
      const POOL_SIZE = 48;
      for (let i = 0; i < POOL_SIZE; i++) {
        const e = this.spawnEmber(true);
        if (i >= 32) e.life = 0; // extra reserve sparks for stoking
        this.embers.push(e);
        const c = document.createElementNS(SVG_NS, 'circle');
        c.setAttribute('r', e.r.toFixed(2));
        this.embersLayer.appendChild(c);
        this.emberNodes.push(c);
      }

      this.renderFrame(1.2);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        this.loop();
      }
    }

    spawnEmber(randomY = false) {
      return {
        x: 226 + Math.random() * 128,
        y: randomY ? 250 + Math.random() * 135 : 378 + Math.random() * 12,
        vx: (Math.random() - 0.5) * 0.55,
        vy: -(0.55 + Math.random() * 1.35),
        r: 1.0 + Math.random() * 1.9,
        life: randomY ? 0.25 + Math.random() * 0.75 : 1,
        hot: Math.random() > 0.45
      };
    }

    stoke() {
      this.boost = 1.45;
      for (let i = 0; i < this.embers.length; i++) {
        if (this.embers[i].life <= 0.18 || i >= 28) {
          const e = this.spawnEmber(false);
          e.vy *= 1.65;
          e.life = 1;
          this.embers[i] = e;
        }
      }
      audio.playSparklerCrackle(0.65);
    }

    buildFluidFlamePath(spec, tSec, boost) {
      const { x, baseY, w, h, speed, ph, sway } = spec;
      const hw = w * 0.5 * (1 + boost * 0.12);
      const breath = 0.9 + 0.11 * Math.sin(tSec * (speed * 0.85) + ph) + 0.06 * Math.sin(tSec * (speed * 1.7) + ph * 1.9);
      const fh = h * (breath + boost * 0.34);

      // Traveling S-wave lateral offsets from waist -> belly -> tip for smooth living lick motion
      const w1 = Math.sin(tSec * speed + ph) * (sway * 0.42);
      const w2 = Math.sin(tSec * speed - 0.85 + ph) * (sway * 0.78);
      const tipShift = Math.sin(tSec * (speed * 1.15) - 1.55 + ph) * (sway * (1 + boost * 0.25));

      const tipX = x + tipShift;
      const tipY = baseY - fh;

      const lx0 = x - hw;
      const rx0 = x + hw;
      const lx1 = x - hw * 0.84 + w1;
      const ly1 = baseY - fh * 0.34;
      const lx2 = x - hw * 0.36 + w2;
      const ly2 = baseY - fh * 0.72;

      const rx2 = x + hw * 0.36 + w2;
      const ry2 = baseY - fh * 0.70;
      const rx1 = x + hw * 0.84 + w1;
      const ry1 = baseY - fh * 0.32;

      return `M${lx0.toFixed(1)},${baseY} C${lx1.toFixed(1)},${ly1.toFixed(1)} ${lx2.toFixed(1)},${ly2.toFixed(1)} ${tipX.toFixed(1)},${tipY.toFixed(1)} C${rx2.toFixed(1)},${ry2.toFixed(1)} ${rx1.toFixed(1)},${ry1.toFixed(1)} ${rx0.toFixed(1)},${baseY} Q${x.toFixed(1)},${(baseY + 6).toFixed(1)} ${lx0.toFixed(1)},${baseY} Z`;
    }

    renderFrame(tSec) {
      // Smooth multi-harmonic hearth breathing (gentle & organic, never jittery)
      const pulse = 0.86 + 0.09 * Math.sin(tSec * 3.1) + 0.05 * Math.sin(tSec * 6.7 + 1.1) + this.boost * 0.28;

      // 1. Update fluid Bezier flame tongues
      for (let i = 0; i < this.flameSpecs.length; i++) {
        this.flameNodes[i].setAttribute('d', this.buildFluidFlamePath(this.flameSpecs[i], tSec, this.boost));
      }

      // 2. Update rising embers
      const activeBaseline = 32;
      for (let i = 0; i < this.embers.length; i++) {
        const e = this.embers[i];
        const node = this.emberNodes[i];
        if (e.life <= 0) {
          if (i < activeBaseline) {
            this.embers[i] = this.spawnEmber(false);
          } else {
            node.setAttribute('opacity', '0');
            continue;
          }
        }
        const cur = this.embers[i];
        cur.x += cur.vx + Math.sin(tSec * 3.4 + i * 0.9) * 0.32;
        cur.y += cur.vy * (1 + this.boost * 0.55);
        cur.life -= 0.0105;

        if (cur.life <= 0 || cur.y < 216) {
          if (i < activeBaseline) {
            this.embers[i] = this.spawnEmber(false);
          } else {
            cur.life = 0;
          }
          node.setAttribute('opacity', '0');
          continue;
        }

        node.setAttribute('cx', cur.x.toFixed(1));
        node.setAttribute('cy', cur.y.toFixed(1));
        node.setAttribute('r', (cur.r * (0.55 + cur.life * 0.45)).toFixed(2));
        node.setAttribute('fill', cur.hot && cur.life > 0.55 ? '#FFF3BD' : '#FF9636');
        node.setAttribute('opacity', Math.min(1, cur.life * 1.15).toFixed(2));
      }

      // 3. Dynamic optical reflections on stone arch, floor slab, wall, logs & brass andirons
      if (this.wallGlow) this.wallGlow.setAttribute('opacity', Math.min(1, 0.76 * pulse).toFixed(2));
      if (this.fireboxGlow) this.fireboxGlow.setAttribute('opacity', Math.min(1, 0.84 * pulse).toFixed(2));
      if (this.archReflection) this.archReflection.setAttribute('opacity', Math.min(1, 0.68 * pulse).toFixed(2));
      if (this.coalBed) this.coalBed.setAttribute('opacity', Math.min(1, 0.78 + 0.18 * Math.sin(tSec * 4.2) + this.boost * 0.2).toFixed(2));
      if (this.floorGlow) {
        this.floorGlow.setAttribute('opacity', Math.min(1, 0.74 * pulse).toFixed(2));
        this.floorGlow.setAttribute('rx', (158 + 14 * Math.sin(tSec * 3.5) + this.boost * 22).toFixed(1));
      }

      // Glowing log fissures & brass specular glints
      const crackOp = Math.min(1, 0.68 + 0.24 * Math.sin(tSec * 4.8) + this.boost * 0.25).toFixed(2);
      for (let i = 0; i < this.emberCracks.length; i++) {
        this.emberCracks[i].setAttribute('opacity', crackOp);
      }
      for (let i = 0; i < this.brassGlints.length; i++) {
        this.brassGlints[i].setAttribute('opacity', Math.min(1, 0.58 + 0.34 * Math.sin(tSec * 5.6 + i)).toFixed(2));
      }

      // Warm breathing light inside Gingerbread House windows, mantel candles & chimney wisps
      if (this.winHalos) {
        const winBreath = (0.86 + 0.14 * Math.sin(tSec * 2.4)).toFixed(2);
        this.winHalos.setAttribute('opacity', winBreath);
      }
      for (let i = 0; i < this.candleFlames.length; i++) {
        const tilt = (Math.sin(tSec * 3.8 + i * 1.7) * 3.5).toFixed(2);
        const origins = ['98 116', '113.5 126', '488 122'];
        this.candleFlames[i].setAttribute('transform', `rotate(${tilt} ${origins[i] || '98 116'})`);
      }
      for (let i = 0; i < this.smokePuffs.length; i++) {
        const cycle = ((tSec * 0.42 + i * 0.33) % 1);
        const sx = 336 + Math.sin(tSec * 1.6 + i * 2) * (3 + cycle * 6);
        const sy = 25 - cycle * 24;
        const sr = 3.5 + cycle * 6.5;
        const sop = Math.sin(cycle * Math.PI) * 0.38;
        this.smokePuffs[i].setAttribute('cx', sx.toFixed(1));
        this.smokePuffs[i].setAttribute('cy', sy.toFixed(1));
        this.smokePuffs[i].setAttribute('r', sr.toFixed(1));
        this.smokePuffs[i].setAttribute('opacity', sop.toFixed(2));
      }
    }

    loop() {
      const tSec = performance.now() * 0.001;
      this.boost = Math.max(0, this.boost * 0.965);
      this.renderFrame(tSec);

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        requestAnimationFrame(() => this.loop());
      }
    }
  }

  let fireplace = null;

  /* -------------------- СВЯЗКА 1: ВЕЧЕРА У КАМИНА -------------------- */
  function getFireplaceNightsCount() {
    return Object.keys(state.progress.fireplaceNights || {}).length;
  }

  function getFireplaceGiftBonus() {
    return Math.floor(getFireplaceNightsCount() / 2);
  }

  // Первый stoke() или включение треска за день = +1 уютный вечер. Возвращает true, если вечер новый.
  function recordFireplaceNight() {
    const day = state.todayStr || getBestOpenableDate();
    if (!state.progress.fireplaceNights || typeof state.progress.fireplaceNights !== 'object') {
      state.progress.fireplaceNights = {};
    }
    if (state.progress.fireplaceNights[day]) return false;
    state.progress.fireplaceNights[day] = 1;
    saveProgress();
    updateFireplaceDecor();
    renderInteractiveTreeOverlay();
    renderWrapped();
    return true;
  }

  function updateFireplaceStatUI() {
    const el = document.getElementById('fireplace-night-stat');
    if (!el) return;
    const n = getFireplaceNightsCount();
    el.textContent = state.lang === 'ru' ? `Вечеров у камина: ${n}` : `Cozy nights: ${n}`;
  }

  // Этапы декора: 1+ вечер — свечи ярко, 3+ — гирлянда ярче, 5+ — тёплые окна домика.
  // Плюс мини-маркеры открытых ачивок на каминной полке (baker / snowflake / snowman).
  function updateFireplaceDecor() {
    updateFireplaceStatUI();
    const svg = document.getElementById('fireplace-svg');
    if (!svg) return;
    const n = getFireplaceNightsCount();
    const stage = n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
    svg.setAttribute('data-cozy-stage', String(stage));
    svg.querySelectorAll('.fp-candle-flame').forEach(f => {
      f.setAttribute('opacity', stage >= 1 ? '1' : '0.55');
    });
    svg.querySelectorAll('.fp-garland-bulb').forEach(b => {
      b.setAttribute('opacity', stage >= 2 ? '1' : '0.55');
      b.setAttribute('r', stage >= 2 ? '2.6' : '2.2');
    });
    const halos = document.getElementById('fp-window-halos');
    if (halos) halos.setAttribute('opacity', stage >= 3 ? '1' : '0.72');

    let layer = svg.querySelector('#fp-ach-decor-layer');
    if (!layer) {
      layer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      layer.setAttribute('id', 'fp-ach-decor-layer');
      svg.appendChild(layer);
    }
    const marks = [];
    try {
      if (typeof isAchievementUnlocked === 'function') {
        const byId = (id) => (typeof ACHIEVEMENTS !== 'undefined' ? ACHIEVEMENTS.find(a => a.id === id) : null);
        const baker = byId('baker');
        const flake = byId('snowflake');
        const snow = byId('snowman');
        if (baker && isAchievementUnlocked(baker)) marks.push('baker');
        if (flake && isAchievementUnlocked(flake)) marks.push('snowflake');
        if (snow && isAchievementUnlocked(snow)) marks.push('snowman');
      }
    } catch (_) {}
    // Fallback по сырому прогрессу, если ачивки ещё не инициализированы
    if (!marks.length) {
      if (Object.keys(state.progress.cookedRecipes || {}).length >= 2) marks.push('baker');
      if ((state.progress.customFlakes || []).length >= 1) marks.push('snowflake');
      if ((state.progress.globeShakes || 0) >= 3) marks.push('snowman');
    }
    layer.innerHTML = marks.map((m, i) => {
      const x = 120 + i * 34;
      if (m === 'baker') return `<g transform="translate(${x},132)"><circle r="9" fill="#B86B32" stroke="#5E2D0C" stroke-width="1"/><circle cx="-3" cy="-2" r="1.4" fill="#FFF"/><circle cx="3" cy="-2" r="1.4" fill="#1F140E"/><path d="M-3,3 Q0,5.5 3,3" stroke="#FFF" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`;
      if (m === 'snowflake') return `<g transform="translate(${x},132)"><g stroke="#D9F2FF" stroke-width="1.4" stroke-linecap="round"><line x1="0" y1="-8" x2="0" y2="8"/><line x1="-7" y1="0" x2="7" y2="0"/><line x1="-5" y1="-5" x2="5" y2="5"/><line x1="-5" y1="5" x2="5" y2="-5"/></g><circle r="1.8" fill="#FFF"/></g>`;
      return `<g transform="translate(${x},132)"><circle cy="4" r="6" fill="#FFF" stroke="#9AB8D1" stroke-width="1"/><circle cy="-4" r="4" fill="#FFF" stroke="#9AB8D1" stroke-width="1"/><circle cx="-1.5" cy="-4.5" r="0.8" fill="#1A1817"/><circle cx="1.5" cy="-4.5" r="0.8" fill="#1A1817"/></g>`;
    }).join('');
  }

  /* -------------------- FREEHAND PENCIL SNOWFLAKE STUDIO -------------------- */
  class SnowflakeStudio {
    constructor() {
      this.cutCanvas = document.getElementById('flake-cut-canvas');
      this.prevCanvas = document.getElementById('flake-preview-canvas');
      if (!this.cutCanvas || !this.prevCanvas) return;

      this.cutCtx = this.cutCanvas.getContext('2d');
      this.prevCtx = this.prevCanvas.getContext('2d');
      this.W = this.cutCanvas.width;
      this.H = this.cutCanvas.height;

      // Offscreen drawing layer (full square freehand strokes)
      this.drawLayer = document.createElement('canvas');
      this.drawLayer.width = this.W;
      this.drawLayer.height = this.H;
      this.drawCtx = this.drawLayer.getContext('2d');

      this.folds = 6; // 6 or 8 rays
      this.brushSize = 3.5;
      this.drawing = false;
      this.lastPt = null;
      this.history = [];

      this.resetPaper();
      this.bindEvents();
    }

    resetPaper() {
      this.drawCtx.clearRect(0, 0, this.W, this.H);
      this.history = [this.drawCtx.getImageData(0, 0, this.W, this.H)];
      this.render();
    }

    saveSnapshot() {
      if (this.history.length > 24) this.history.shift();
      this.history.push(this.drawCtx.getImageData(0, 0, this.W, this.H));
    }

    undo() {
      if (this.history.length <= 1) return;
      this.history.pop();
      this.drawCtx.putImageData(this.history[this.history.length - 1], 0, 0);
      this.render();
    }

    setFolds(n) {
      this.folds = n;
      const b6 = document.getElementById('btn-folds-6');
      const b8 = document.getElementById('btn-folds-8');
      if (b6) b6.classList.toggle('active', n === 6);
      if (b8) b8.classList.toggle('active', n === 8);
      this.render();
    }

    // "Мне повезёт" — draws a delicate, intricate frost crystal pattern
    luckyCut() {
      this.drawCtx.clearRect(0, 0, this.W, this.H);
      const ctx = this.drawCtx;
      const cx = this.W / 2;
      const cy = this.H / 2;
      ctx.save();
      ctx.strokeStyle = '#F3FAFF';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Main delicate spine upward from center
      const len = 175 + Math.random() * 26;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - len);
      ctx.stroke();

      // Delicate side crystal twigs & diamonds along the ray
      const twigs = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < twigs; i++) {
        const y = cy - (36 + (i / twigs) * (len - 52));
        const span = (22 + Math.random() * 38) * (1 - i * 0.11);
        const rise = 16 + Math.random() * 24;
        ctx.lineWidth = 2.2 + Math.random() * 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, y);
        ctx.lineTo(cx + span, y - rise);
        if (Math.random() > 0.35) {
          ctx.moveTo(cx + span * 0.55, y - rise * 0.55);
          ctx.lineTo(cx + span * 0.55 + 14, y - rise * 0.55 + 10);
        }
        ctx.stroke();
      }

      // Delicate inner frost loop
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 28);
      ctx.quadraticCurveTo(cx + 26 + Math.random() * 16, cy - 46, cx, cy - 68);
      ctx.stroke();

      ctx.restore();
      this.saveSnapshot();
      this.render();
    }

    getPoint(e) {
      const rect = this.cutCanvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * this.W,
        y: ((e.clientY - rect.top) / rect.height) * this.H
      };
    }

    drawStroke(p1, p2) {
      const ctx = this.drawCtx;
      ctx.save();
      ctx.strokeStyle = '#F3FAFF';
      ctx.lineWidth = this.brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.restore();
      this.render();
    }

    bindEvents() {
      this.cutCanvas.addEventListener('pointerdown', (e) => {
        this.drawing = true;
        this.cutCanvas.setPointerCapture(e.pointerId);
        const pt = this.getPoint(e);
        this.lastPt = pt;
        this.drawStroke(pt, { x: pt.x + 0.1, y: pt.y + 0.1 });
      });
      this.cutCanvas.addEventListener('pointermove', (e) => {
        if (!this.drawing) return;
        const pt = this.getPoint(e);
        this.drawStroke(this.lastPt, pt);
        this.lastPt = pt;
      });
      const finish = () => {
        if (!this.drawing) return;
        this.drawing = false;
        this.lastPt = null;
        this.saveSnapshot();
      };
      this.cutCanvas.addEventListener('pointerup', finish);
      this.cutCanvas.addEventListener('pointercancel', finish);
    }

    render() {
      const c = this.cutCtx;
      const cx = this.W / 2;
      const cy = this.H / 2;
      c.clearRect(0, 0, this.W, this.H);

      // Clean open dark canvas with just a tiny subtle center crosshair dot (NO triangle!)
      c.save();
      c.strokeStyle = 'rgba(243, 239, 231, 0.10)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(cx - 10, cy); c.lineTo(cx + 10, cy);
      c.moveTo(cx, cy - 10); c.lineTo(cx, cy + 10);
      c.stroke();
      c.restore();

      // User's freehand pencil strokes across the entire square
      c.drawImage(this.drawLayer, 0, 0);

      // Live mirrored snowflake in the right circular frame!
      this.drawUnfolded(this.prevCtx, this.W, this.H, '#F3FAFF', true);
    }

    drawUnfolded(targetCtx, w, h, tintColor = '#F3FAFF', withGlow = true, clearFirst = true) {
      if (clearFirst) targetCtx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const scale = w / this.W;
      const step = (Math.PI * 2) / this.folds;

      const src = document.createElement('canvas');
      src.width = this.W;
      src.height = this.H;
      const sctx = src.getContext('2d');
      sctx.drawImage(this.drawLayer, 0, 0);
      if (tintColor !== '#F3FAFF') {
        sctx.globalCompositeOperation = 'source-in';
        sctx.fillStyle = tintColor;
        sctx.fillRect(0, 0, this.W, this.H);
      }

      targetCtx.save();
      if (withGlow) {
        targetCtx.shadowColor = 'rgba(186, 230, 255, 0.42)';
        targetCtx.shadowBlur = 10;
      }
      for (let i = 0; i < this.folds; i++) {
        // Normal ray
        targetCtx.save();
        targetCtx.translate(cx, cy);
        targetCtx.rotate(i * step);
        targetCtx.scale(scale, scale);
        targetCtx.drawImage(src, -this.W / 2, -this.H / 2);
        targetCtx.restore();

        // Mirrored half for true snowflake symmetry
        targetCtx.save();
        targetCtx.translate(cx, cy);
        targetCtx.rotate(i * step);
        targetCtx.scale(-scale, scale);
        targetCtx.drawImage(src, -this.W / 2, -this.H / 2);
        targetCtx.restore();
      }
      targetCtx.restore();
    }

    exportMiniDataURL() {
      const mini = document.createElement('canvas');
      mini.width = 128;
      mini.height = 128;
      const mctx = mini.getContext('2d');
      // Draw twice with crisp white glow so fine pencil strokes stay vivid on the tree
      this.drawUnfolded(mctx, 128, 128, '#FFFFFF', true, true);
      this.drawUnfolded(mctx, 128, 128, '#FFFFFF', false, false);
      // PNG preserves transparency (JPEG fills transparent pixels black → black square on tree)
      try {
        return mini.toDataURL('image/png');
      } catch (_) { return ''; }
    }

    downloadPrintablePNG() {
      const sheet = document.createElement('canvas');
      sheet.width = 1200;
      sheet.height = 1200;
      const ctx = sheet.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 1200, 1200);
      this.drawUnfolded(ctx, 1200, 1140, '#141E28', false, false);

      ctx.fillStyle = '#4A5560';
      ctx.font = '500 22px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(
        state.lang === 'ru'
          ? 'Кино-Адвент 2026 — Твоя уникальная снежинка для печати и вырезания'
          : 'Cinema Advent 2026 — Printable Unique Snowflake Template',
        600,
        1162
      );

      const a = document.createElement('a');
      a.href = sheet.toDataURL('image/png');
      a.download = 'snowflake-template-2026.png';
      a.click();
    }
  }

  let flakeStudio = null;
  function updateFlakeCountUI() {
    const el = document.getElementById('flake-hung-count');
    if (el) {
      const cnt = (state.progress.customFlakes || []).length;
      el.textContent = state.lang === 'ru' ? `На ёлке: ${cnt}` : `On tree: ${cnt}`;
    }
  }

  /* -------------------- MOSAIC & QUOTE SLIDER -------------------- */
  function renderMosaic() {
    const wrap = document.getElementById('poster-mosaic');
    if (!wrap) return;
    const featuredIds = [771, 508965, 26517, 671, 13187, 1581, 10020, 5255, 43817, 109445];
    const items = featuredIds.map(id => state.moviesById.get(id)).filter(Boolean);

    wrap.innerHTML = '';
    items.forEach((m, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const spanClass = i === 0 ? 'span-tall' : i === 3 ? 'span-wide' : '';
      btn.className = `mosaic-tile ${spanClass}`;
      btn.style.background = posterGradient(m);
      btn.innerHTML = `
        ${m.poster ? `<img class="mosaic-poster-img" src="${escapeAttr(safeHttpUrl(m.poster))}?v=3" alt="${escapeAttr(movieTitle(m))}" loading="lazy">` : `<div class="poster-fallback" aria-hidden="true">${escapeHTML(m.emoji || '✦')}</div>`}
        <div class="mt-top">
          <span>★ ${Number(m.rating).toFixed(1)}</span>
          <span>${escapeHTML(`${m.runtime} ${t('min_short')}`)}</span>
        </div>
        <div class="mt-bottom">
          <div class="mt-name">${escapeHTML(movieTitle(m))}</div>
          <div class="mt-year">${escapeHTML(`${m.year} · ${movieGenres(m)}`)}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        const targetDate = getBestOpenableDate();
        state.matcherMood = (m.mood && m.mood[0]) || 'all';
        openDayModal(targetDate, 'matcher', false);
      });
      wrap.appendChild(btn);
    });
  }

  function renderQuoteSlider() {
    const q = QUOTES[state.quoteIdx % QUOTES.length];
    document.getElementById('qs-text').textContent = state.lang === 'ru' ? q.ru : q.en;
    document.getElementById('qs-author').textContent = state.lang === 'ru' ? q.author_ru : q.author_en;

    const dots = document.getElementById('qs-dots');
    dots.innerHTML = '';
    QUOTES.forEach((_, i) => {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = `qs-dot ${i === state.quoteIdx ? 'active' : ''}`;
      d.setAttribute('aria-label', `Quote ${i + 1}`);
      d.addEventListener('click', () => { state.quoteIdx = i; renderQuoteSlider(); });
      dots.appendChild(d);
    });
  }

  /* -------------------- WRAPPED & MIDNIGHT-GOLD PNG POSTCARD -------------------- */
  function renderWrapped() {
    const mList = document.getElementById('wrap-movies-list');
    const tList = document.getElementById('wrap-tasks-list');
    const pList = document.getElementById('wrap-prizes-list');
    const cList = document.getElementById('wrap-cozy-list');
    const oList = document.getElementById('wrap-oracle-list');

    const movieEntries = Object.entries(state.progress.pickedMovie).filter(([d]) => isDateUnlocked(d)).sort();
    if (mList) {
      mList.innerHTML = movieEntries.length
        ? movieEntries.map(([d, id]) => {
            const m = state.moviesById.get(id);
            return m ? `<li><span>${escapeHTML(movieTitle(m))}</span><span style="color:var(--gold)">${dayNumFromDate(d)} ${escapeHTML(t('month_dec'))}</span></li>` : '';
          }).join('')
        : `<li class="wrap-empty">${escapeHTML(t('empty_movies'))}</li>`;
    }

    const taskEntries = Object.keys(state.progress.doneTask).filter(isDateUnlocked).sort();
    if (tList) {
      tList.innerHTML = taskEntries.length
        ? taskEntries.map(d => {
            const tk = state.tasksByDate.get(d);
            return tk ? `<li><span>${escapeHTML(state.lang === 'ru' ? tk.title_ru : tk.title_en)}</span><span style="color:var(--gold)">✓</span></li>` : '';
          }).join('')
        : `<li class="wrap-empty">${escapeHTML(t('empty_tasks'))}</li>`;
    }

    const prizeEntries = Object.entries(state.progress.wheelSpins).filter(([d]) => isDateUnlocked(d)).sort()
      .flatMap(([d, v]) => {
        const ids = Array.isArray(v) ? v : [v];
        return ids.filter(Boolean).map(pid => [d, pid]);
      });
    if (pList) {
      pList.innerHTML = prizeEntries.length
        ? prizeEntries.map(([d, pid]) => {
            const pr = state.prizes.find(x => x.id === pid);
            return pr ? `<li><span>${escapeHTML(state.lang === 'ru' ? pr.title_ru : pr.title_en)}</span><span style="color:var(--gold)">${dayNumFromDate(d)} ${escapeHTML(t('month_dec'))}</span></li>` : '';
          }).join('')
        : `<li class="wrap-empty">${escapeHTML(t('empty_prizes'))}</li>`;
    }

    // Связки 1–3: уютный блок — кухня, снежинки, шар, камин
    if (cList) {
      const cooked = Object.keys(state.progress.cookedRecipes || {}).length;
      const totalRecipes = state.recipes.length || 6;
      const flakes = (state.progress.customFlakes || []).length;
      const shakes = state.progress.globeShakes || 0;
      const nights = Object.keys(state.progress.fireplaceNights || {}).length;
      const rows = state.lang === 'ru'
        ? [
            `<li><span>Кухня: приготовлено</span><span style="color:var(--gold)">${cooked} / ${totalRecipes}</span></li>`,
            `<li><span>Снежинок вырезано</span><span style="color:var(--gold)">${flakes}</span></li>`,
            `<li><span>Встрясок шара</span><span style="color:var(--gold)">${shakes}</span></li>`,
            `<li><span>Вечеров у камина</span><span style="color:var(--gold)">${nights}</span></li>`
          ]
        : [
            `<li><span>Kitchen cooked</span><span style="color:var(--gold)">${cooked} / ${totalRecipes}</span></li>`,
            `<li><span>Paper snowflakes</span><span style="color:var(--gold)">${flakes}</span></li>`,
            `<li><span>Globe shakes</span><span style="color:var(--gold)">${shakes}</span></li>`,
            `<li><span>Fireplace nights</span><span style="color:var(--gold)">${nights}</span></li>`
          ];
      cList.innerHTML = rows.join('');
    }

    // Связка 2: последние послания оракула из снежного шара
    if (oList) {
      const log = (state.progress.oracleLog || []).slice(-4).reverse();
      oList.innerHTML = log.length
        ? log.map(e => `<li><span>${escapeHTML((e.text || '').slice(0, 90))}</span><span style="color:var(--gold)">${escapeHTML(e.date ? String(e.date).slice(5) : '')}</span></li>`).join('')
        : `<li class="wrap-empty">${escapeHTML(state.lang === 'ru' ? 'Потряси снежный шар — здесь соберутся его послания.' : 'Shake the snow globe to collect its messages here.')}</li>`;
    }

    // Подсветка активной темы открытки
    document.querySelectorAll('#postcard-themes .gm-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === (state.progress.postcardTheme || 'tree'));
    });

    const cozyTitle = document.getElementById('wrap-cozy-title');
    if (cozyTitle) cozyTitle.textContent = state.lang === 'ru' ? 'Уют и кухня' : 'Hearth & Kitchen';
    const oracleTitle = document.getElementById('wrap-oracle-title');
    if (oracleTitle) oracleTitle.textContent = state.lang === 'ru' ? 'Послания шара' : 'Globe Messages';
  }

  function postcardStats() {
    const openedCount = Object.keys(state.progress.opened).filter(isDateUnlocked).length;
    const taskCount = Object.keys(state.progress.doneTask).filter(isDateUnlocked).length;
    const prizeCount = getWheelPrizeCount();
    const cooked = Object.keys(state.progress.cookedRecipes || {}).length;
    const totalRecipes = state.recipes.length || 6;
    const flakes = (state.progress.customFlakes || []).length;
    const shakes = state.progress.globeShakes || 0;
    const nights = Object.keys(state.progress.fireplaceNights || {}).length;
    return { openedCount, taskCount, prizeCount, cooked, totalRecipes, flakes, shakes, nights };
  }

  function drawPostcardHeader(ctx, W, title) {
    ctx.textAlign = 'left';
    ctx.fillStyle = '#C42027';
    ctx.font = '700 20px Manrope, sans-serif';
    ctx.fillText('КИНО-АДВЕНТ', 72, 96);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(243, 239, 231, 0.52)';
    ctx.font = '600 20px Manrope, sans-serif';
    ctx.fillText('ДЕКАБРЬ 2026', W - 72, 96);
    ctx.strokeStyle = 'rgba(243, 239, 231, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(72, 122);
    ctx.lineTo(W - 72, 122);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F3EFE7';
    ctx.font = '500 72px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(title, W / 2, 206);
  }

  function drawPostcardStatsRow(ctx, W, y0, stats) {
    // stats: array of 3 {num, lbl} — рисует одну строку из 3 колонок
    ctx.strokeStyle = 'rgba(243, 239, 231, 0.14)';
    ctx.beginPath();
    ctx.moveTo(72, y0);
    ctx.lineTo(W - 72, y0);
    ctx.moveTo(72, y0 + 120);
    ctx.lineTo(W - 72, y0 + 120);
    ctx.moveTo(W / 3, y0 + 20);
    ctx.lineTo(W / 3, y0 + 100);
    ctx.moveTo((W / 3) * 2, y0 + 20);
    ctx.lineTo((W / 3) * 2, y0 + 100);
    ctx.stroke();
    stats.forEach((s, i) => {
      const x = (W / 6) + i * (W / 3);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F3EFE7';
      ctx.font = '500 54px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(String(s.num), x, y0 + 64);
      ctx.fillStyle = 'rgba(243, 239, 231, 0.54)';
      ctx.font = '500 19px Manrope, sans-serif';
      ctx.fillText(s.lbl, x, y0 + 98);
    });
  }

  function drawPostcardFilms(ctx, W, yStart, maxItems) {
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(243, 239, 231, 0.45)';
    ctx.font = '600 18px Manrope, sans-serif';
    ctx.fillText(state.lang === 'ru' ? 'ВЫБРАННЫЕ ФИЛЬМЫ' : 'SELECTED FILMS', 72, yStart);
    const pickedMovies = Object.entries(state.progress.pickedMovie)
      .filter(([d]) => isDateUnlocked(d))
      .map(([d, id]) => ({ d, m: state.moviesById.get(id) }))
      .filter(x => x.m)
      .slice(0, maxItems);
    if (pickedMovies.length) {
      pickedMovies.forEach(({ d, m }, idx) => {
        const y = yStart + 66 + idx * 62;
        const dateStr = `${dayNumFromDate(d)} ${t('month_dec')}`;
        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(243, 239, 231, 0.45)';
        ctx.font = '500 20px Manrope, sans-serif';
        ctx.fillText(dateStr, W - 72, y);
        const dateW = ctx.measureText(dateStr).width;
        // Название ужимаем по реальной ширине, а не слепым срезом — с многоточием
        ctx.textAlign = 'left';
        ctx.fillStyle = '#F3EFE7';
        ctx.font = '500 32px "Cormorant Garamond", Georgia, serif';
        let title = `${movieTitle(m)} (${m.year})`;
        const maxTitleW = W - 144 - dateW - 24;
        if (ctx.measureText(title).width > maxTitleW) {
          while (title.length > 4 && ctx.measureText(title + '…').width > maxTitleW) title = title.slice(0, -1);
          title += '…';
        }
        ctx.fillText(title, 72, y);
        ctx.strokeStyle = 'rgba(243, 239, 231, 0.1)';
        ctx.beginPath();
        ctx.moveTo(72, y + 18);
        ctx.lineTo(W - 72, y + 18);
        ctx.stroke();
      });
    } else {
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(243, 239, 231, 0.5)';
      ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(state.lang === 'ru' ? 'Фильмы декабря ещё впереди' : 'December films ahead', 72, yStart + 72);
    }
  }

  function drawPostcardSignoff(ctx, W, y) {
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(243, 239, 231, 0.72)';
    ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(state.lang === 'ru' ? 'С наступающим 2027 годом' : 'Happy New Year 2027', W / 2, y);
  }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function finishPostcard(canvas) {
    try {
      document.getElementById('btn-download-postcard').href = canvas.toDataURL('image/png');
    } catch (_) {}
    const modal = document.getElementById('postcard-modal');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function paintPostcardTree(ctx, W, H, s) {
    ctx.fillStyle = '#0E0D0C';
    ctx.fillRect(0, 0, W, H);
    const treeGlow = ctx.createRadialGradient(W / 2, 430, 30, W / 2, 430, 340);
    treeGlow.addColorStop(0, 'rgba(18, 42, 33, 0.72)');
    treeGlow.addColorStop(1, 'rgba(14, 13, 12, 0)');
    ctx.fillStyle = treeGlow;
    ctx.fillRect(0, 180, W, 520);
    drawPostcardHeader(ctx, W, state.lang === 'ru' ? 'Мой декабрь в кино' : 'My December in Film');
    const liveTreeCanvas = document.getElementById('interactive-tree-canvas');
    if (liveTreeCanvas) ctx.drawImage(liveTreeCanvas, W / 2 - 175, 224, 350, 418);
    state.days.forEach((dayObj, idx) => {
      if (!isDateUnlocked(dayObj.date) || !state.progress.opened[dayObj.date]) return;
      const slot = ORNAMENT_SLOTS[idx % ORNAMENT_SLOTS.length];
      const st = LUXURY_ORNAMENT_STYLES[idx % LUXURY_ORNAMENT_STYLES.length];
      const ox = (W / 2 - 175) + (slot.x / 520) * 350;
      const oy = 224 + (slot.y / 620) * 418;
      ctx.beginPath();
      ctx.arc(ox, oy, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = st.base;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox - 2.5, oy - 2.5, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      ctx.fill();
    });
    drawPostcardStatsRow(ctx, W, 672, [
      { num: s.openedCount, lbl: state.lang === 'ru' ? 'Окошек' : 'Doors' },
      { num: s.taskCount, lbl: state.lang === 'ru' ? 'Дел' : 'Tasks' },
      { num: s.prizeCount, lbl: state.lang === 'ru' ? 'Бонусов' : 'Spins' }
    ]);
    drawPostcardStatsRow(ctx, W, 792, [
      { num: `${s.cooked}/${s.totalRecipes}`, lbl: state.lang === 'ru' ? 'Кухня' : 'Kitchen' },
      { num: `${s.flakes} · ${s.shakes}`, lbl: state.lang === 'ru' ? 'Снежинки · Шар' : 'Flakes · Shakes' },
      { num: s.nights, lbl: state.lang === 'ru' ? 'Вечеров у камина' : 'Hearth nights' }
    ]);
    drawPostcardFilms(ctx, W, 972, 5);
    drawPostcardSignoff(ctx, W, 1356);
    // Миниатюры вырезанных снежинок вокруг ёлки (Связка 3)
    const flakes = (state.progress.customFlakes || []).slice(0, 4);
    if (flakes.length) {
      const spots = [[150, 560], [750, 560], [150, 640], [750, 640]];
      Promise.all(flakes.map(loadImage)).then(imgs => {
        imgs.forEach((img, i) => {
          if (!img) return;
          ctx.save();
          ctx.globalAlpha = 0.95;
          ctx.drawImage(img, spots[i][0] - 28, spots[i][1] - 28, 56, 56);
          ctx.restore();
        });
        try { document.getElementById('btn-download-postcard').href = ctx.canvas.toDataURL('image/png'); } catch (_) {}
      });
    }
  }

  function paintPostcardFireplace(ctx, W, H, s) {
    // Тёплый янтарный вечер: градиент каминного света
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#17100B');
    bg.addColorStop(0.45, '#2B1608');
    bg.addColorStop(0.75, '#120C08');
    bg.addColorStop(1, '#0E0D0C');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W / 2, 470, 20, W / 2, 470, 380);
    glow.addColorStop(0, 'rgba(255, 150, 50, 0.5)');
    glow.addColorStop(0.5, 'rgba(200, 80, 20, 0.22)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 200, W, 560);
    drawPostcardHeader(ctx, W, state.lang === 'ru' ? 'Вечера у камина' : 'Nights by the Fire');
    // Камин: полка + портал + топка с градиентом + layered flame tongues + поленья + свечи + пряничный домик
    const cx = W / 2, baseY = 560;
    // полка
    ctx.fillStyle = '#4A2E1B';
    ctx.fillRect(cx - 210, baseY - 196, 420, 18);
    ctx.fillStyle = 'rgba(255,220,180,0.18)';
    ctx.fillRect(cx - 210, baseY - 196, 420, 2);
    // портал
    ctx.fillStyle = '#241A14';
    ctx.fillRect(cx - 190, baseY - 178, 380, 178);
    // топка с градиентом
    const fbGrad = ctx.createLinearGradient(0, baseY - 158, 0, baseY);
    fbGrad.addColorStop(0, '#1A0D06');
    fbGrad.addColorStop(1, '#0B0605');
    ctx.fillStyle = fbGrad;
    ctx.fillRect(cx - 140, baseY - 158, 280, 158);
    // зарево огня
    const fireGlow = ctx.createRadialGradient(cx, baseY - 60, 10, cx, baseY - 60, 170);
    fireGlow.addColorStop(0, 'rgba(255,150,60,0.55)');
    fireGlow.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = fireGlow;
    ctx.fillRect(cx - 170, baseY - 200, 340, 200);
    // поленья крест-накрест
    ctx.save();
    ctx.translate(cx, baseY - 26);
    ctx.rotate(-0.09);
    ctx.fillStyle = '#3A2312';
    ctx.fillRect(-110, -11, 220, 22);
    ctx.restore();
    ctx.save();
    ctx.translate(cx, baseY - 26);
    ctx.rotate(0.1);
    ctx.fillStyle = '#2E1B0E';
    ctx.fillRect(-100, -10, 200, 20);
    ctx.restore();
    // языки пламени: капли Безье от внешнего к ядру
    const tongue = (w, h, color, dx) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(cx + dx - w / 2, baseY - 24);
      ctx.bezierCurveTo(cx + dx - w / 2, baseY - 70, cx + dx - w * 0.22, baseY - h * 0.55, cx + dx, baseY - h);
      ctx.bezierCurveTo(cx + dx + w * 0.22, baseY - h * 0.55, cx + dx + w / 2, baseY - 70, cx + dx + w / 2, baseY - 24);
      ctx.closePath();
      ctx.fill();
    };
    tongue(120, 132, '#9E1A08', 0);
    tongue(88, 108, '#E36414', 4);
    tongue(56, 82, '#FFB13D', -3);
    tongue(28, 56, '#FFF6DA', 0);
    // угли
    ctx.fillStyle = '#FF7B24';
    for (let i = 0; i < 7; i++) {
      const ex = cx - 90 + i * 30 + ((i * 37) % 13);
      ctx.beginPath();
      ctx.arc(ex, baseY - 16, 3 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    // свечи на полке (стоят на полке, огоньки выше)
    const candleLit = s.nights >= 1;
    [[cx - 245, 0.9], [cx + 245, 1]].forEach(([x]) => {
      ctx.fillStyle = '#EFE5D4';
      ctx.fillRect(x - 8, baseY - 196 - 58, 16, 58);
      ctx.fillStyle = '#D9C6A8';
      ctx.fillRect(x - 8, baseY - 196 - 58, 5, 58);
      if (candleLit) {
        const fl = ctx.createRadialGradient(x, baseY - 266, 1, x, baseY - 266, 16);
        fl.addColorStop(0, 'rgba(255,230,148,0.9)');
        fl.addColorStop(1, 'rgba(255,230,148,0)');
        ctx.fillStyle = fl;
        ctx.beginPath(); ctx.arc(x, baseY - 266, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFE694';
        ctx.beginPath();
        ctx.ellipse(x, baseY - 264, 6, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    // Пряничный домик на полке: корпус + симметричная крыша + дверь + тёплые окна
    const hx = cx, hy = baseY - 196; // верх полки
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.beginPath(); ctx.ellipse(hx, hy + 2, 72, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9E5625';
    ctx.fillRect(hx - 55, hy - 78, 110, 78);
    ctx.fillStyle = 'rgba(255,243,224,0.16)';
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(hx - 38 + i * 19, hy - 60 + (i % 2) * 22, 1.6, 0, Math.PI * 2); ctx.fill(); }
    // крыша — симметричный скат с коньком по центру
    ctx.fillStyle = '#FBF6EC';
    ctx.beginPath();
    ctx.moveTo(hx - 70, hy - 76);
    ctx.lineTo(hx, hy - 128);
    ctx.lineTo(hx + 70, hy - 76);
    ctx.lineTo(hx + 58, hy - 76);
    ctx.lineTo(hx, hy - 114);
    ctx.lineTo(hx - 58, hy - 76);
    ctx.closePath();
    ctx.fill();
    // дверь-арочка
    ctx.fillStyle = '#5E2B0E';
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy);
    ctx.lineTo(hx - 14, hy - 34);
    ctx.arc(hx, hy - 34, 14, Math.PI, 0);
    ctx.lineTo(hx + 14, hy);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#FFD978';
    ctx.beginPath(); ctx.arc(hx, hy - 26, 3.4, 0, Math.PI * 2); ctx.fill();
    // окна с тёплым светом
    const winLit = s.nights >= 1;
    [[hx - 36, hy - 58], [hx + 22, hy - 58]].forEach(([wx, wy]) => {
      ctx.fillStyle = winLit ? '#FFD670' : 'rgba(255,214,112,0.35)';
      ctx.fillRect(wx, wy, 22, 24);
      ctx.strokeStyle = '#FFFDF9';
      ctx.lineWidth = 2;
      ctx.strokeRect(wx, wy, 22, 24);
      ctx.beginPath();
      ctx.moveTo(wx + 11, wy); ctx.lineTo(wx + 11, wy + 24);
      ctx.moveTo(wx, wy + 12); ctx.lineTo(wx + 22, wy + 12);
      ctx.stroke();
    });
    drawPostcardStatsRow(ctx, W, 700, [
      { num: s.nights, lbl: state.lang === 'ru' ? 'Вечеров у камина' : 'Hearth nights' },
      { num: `${s.cooked}/${s.totalRecipes}`, lbl: state.lang === 'ru' ? 'Кухня' : 'Kitchen' },
      { num: s.taskCount, lbl: state.lang === 'ru' ? 'Дел' : 'Tasks' }
    ]);
    drawPostcardStatsRow(ctx, W, 820, [
      { num: s.openedCount, lbl: state.lang === 'ru' ? 'Окошек' : 'Doors' },
      { num: s.prizeCount, lbl: state.lang === 'ru' ? 'Бонусов' : 'Spins' },
      { num: `${s.flakes} · ${s.shakes}`, lbl: state.lang === 'ru' ? 'Снежинки · Шар' : 'Flakes · Shakes' }
    ]);
    drawPostcardFilms(ctx, W, 992, 4);
    drawPostcardSignoff(ctx, W, 1356);
  }

  function paintPostcardGlobe(ctx, W, H, s) {
    // Морозный сине-золотой стиль
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0A1522');
    bg.addColorStop(0.55, '#0E1E33');
    bg.addColorStop(1, '#0E0D0C');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) {
      const x = (i * 137.5) % W, y = 140 + ((i * 89.3) % 420);
      ctx.fillStyle = `rgba(255,255,255,${0.12 + (i % 5) * 0.06})`;
      ctx.beginPath();
      ctx.arc(x, y, 1 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    drawPostcardHeader(ctx, W, state.lang === 'ru' ? 'Шар предсказаний' : 'Snow Globe Magic');
    // Стеклянный шар по центру
    const cx = W / 2, cy = 450, R = 150;
    const sky = ctx.createRadialGradient(cx - 30, cy - 50, 20, cx, cy, R);
    sky.addColorStop(0, '#1B3347');
    sky.addColorStop(0.65, '#0F1D29');
    sky.addColorStop(1, '#081018');
    ctx.fillStyle = sky;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    // Мини-снеговик внутри: сугроб + тело + руки-веточки + шарф + шапка Деда Мороза
    ctx.fillStyle = 'rgba(240,246,252,0.92)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 118, 118, 30, 0, Math.PI, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#F7F9FB';
    ctx.beginPath(); ctx.arc(cx, cy + 60, 42, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 8, 30, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy - 34, 22, 0, Math.PI * 2); ctx.fill();
    // руки-веточки
    ctx.strokeStyle = '#6B4A2E';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx - 28, cy + 6); ctx.lineTo(cx - 62, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 52, cy - 6); ctx.lineTo(cx - 58, cy - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 28, cy + 6); ctx.lineTo(cx + 62, cy - 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 52, cy - 6); ctx.lineTo(cx + 58, cy - 20); ctx.stroke();
    // пуговки-угольки
    ctx.fillStyle = '#1B1918';
    ctx.beginPath(); ctx.arc(cx, cy + 4, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 18, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy + 58, 3, 0, Math.PI * 2); ctx.fill();
    // шарф с хвостиком
    ctx.fillStyle = '#C42027';
    ctx.fillRect(cx - 23, cy - 16, 46, 11);
    ctx.save();
    ctx.translate(cx + 18, cy - 5);
    ctx.rotate(0.25);
    ctx.fillRect(0, 0, 12, 30);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(0, 24, 12, 3);
    ctx.restore();
    // морковка и глаза
    ctx.fillStyle = '#E8722A';
    ctx.beginPath();
    ctx.moveTo(cx - 2, cy - 34); ctx.lineTo(cx + 18, cy - 30); ctx.lineTo(cx - 2, cy - 27);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1B1918';
    ctx.beginPath(); ctx.arc(cx - 7, cy - 40, 2.7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 7, cy - 40, 2.7, 0, Math.PI * 2); ctx.fill();
    // шапка Деда Мороза
    ctx.fillStyle = '#C42027';
    ctx.beginPath();
    ctx.moveTo(cx - 21, cy - 48);
    ctx.quadraticCurveTo(cx, cy - 76, cx + 21, cy - 48);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#F7F1E6';
    ctx.fillRect(cx - 23, cy - 52, 46, 9);
    ctx.beginPath(); ctx.arc(cx + 21, cy - 56, 7, 0, Math.PI * 2); ctx.fill();
    // снежинки внутри шара
    for (let i = 0; i < 26; i++) {
      const sx = cx - R + 18 + ((i * 47.3) % (R * 2 - 36));
      const sy = cy - R + 14 + ((i * 71.7) % (R * 2 - 20));
      const dist = Math.hypot(sx - cx, sy - cy);
      if (dist > R - 12) continue;
      ctx.fillStyle = `rgba(255,255,255,${0.35 + (i % 4) * 0.15})`;
      ctx.beginPath(); ctx.arc(sx, sy, 1 + (i % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cx, cy, R - 14, Math.PI * 1.12, Math.PI * 1.38); ctx.stroke();
    // Подставка
    ctx.fillStyle = '#4A2B1B';
    ctx.beginPath();
    ctx.moveTo(cx - 98, cy + 128); ctx.lineTo(cx + 98, cy + 128);
    ctx.lineTo(cx + 122, cy + 204); ctx.lineTo(cx - 122, cy + 204);
    ctx.closePath(); ctx.fill();
    // Цитата-предсказание из oracleLog
    const last = (state.progress.oracleLog || []).slice(-1)[0];
    const quote = last && last.text
      ? String(last.text).slice(0, 120)
      : (state.lang === 'ru' ? 'Потряси шар — и получи подсказку на этот вечер.' : 'Shake the globe for tonight’s winter tip.');
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F2D07D';
    ctx.font = 'italic 400 30px "Cormorant Garamond", Georgia, serif';
    const words = quote.split(' ');
    let line = '', yy = 700;
    words.forEach(w => {
      if ((line + ' ' + w).length > 42) { ctx.fillText(line, cx, yy); yy += 38; line = w; }
      else line = line ? line + ' ' + w : w;
    });
    if (line) ctx.fillText(line, cx, yy);
    drawPostcardStatsRow(ctx, W, 840, [
      { num: s.shakes, lbl: state.lang === 'ru' ? 'Встрясок шара' : 'Globe shakes' },
      { num: s.openedCount, lbl: state.lang === 'ru' ? 'Окошек' : 'Doors' },
      { num: s.nights, lbl: state.lang === 'ru' ? 'Вечеров у камина' : 'Hearth nights' }
    ]);
    drawPostcardStatsRow(ctx, W, 960, [
      { num: s.taskCount, lbl: state.lang === 'ru' ? 'Дел' : 'Tasks' },
      { num: `${s.cooked}/${s.totalRecipes}`, lbl: state.lang === 'ru' ? 'Кухня' : 'Kitchen' },
      { num: s.flakes, lbl: state.lang === 'ru' ? 'Снежинок' : 'Flakes' }
    ]);
    drawPostcardSignoff(ctx, W, 1356);
  }

  function paintPostcardPosters(ctx, W, H, s, done) {
    // Стильный коллаж киноафиши: тёмный фон + сетка постеров (локальные файлы — CORS-safe)
    ctx.fillStyle = '#0E0D0C';
    ctx.fillRect(0, 0, W, H);
    drawPostcardHeader(ctx, W, state.lang === 'ru' ? 'Афиша декабря' : 'December Marquee');
    const picked = Object.entries(state.progress.pickedMovie)
      .filter(([d]) => isDateUnlocked(d))
      .map(([d, id]) => ({ d, m: state.moviesById.get(id) }))
      .filter(x => x.m && x.m.poster)
      .slice(0, 6);
    const gridX = 72, gridW = W - 144, gridY = 240, cellGap = 12;
    const cols = 3;
    const cellW = Math.floor((gridW - cellGap * (cols - 1)) / cols);
    const cellH = Math.floor(cellW * 1.5);
    const drawPlaceholders = () => {
      picked.forEach(({ m }, i) => {
        const col = i % cols, row = Math.floor(i / cols);
        const x = gridX + col * (cellW + cellGap), y = gridY + row * (cellH + cellGap);
        const g = ctx.createLinearGradient(x, y, x + cellW, y + cellH);
        const pal = (m.palette && m.palette[0]) || '#3A2A1A';
        g.addColorStop(0, pal);
        g.addColorStop(1, '#1A1410');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, cellW, cellH);
        ctx.fillStyle = 'rgba(243,239,231,0.9)';
        ctx.font = '600 17px Manrope, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(movieTitle(m).slice(0, 20), x + 10, y + cellH - 14);
      });
      if (!picked.length) {
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(243,239,231,0.5)';
        ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
        ctx.fillText(state.lang === 'ru' ? 'Фильмы декабря ещё впереди' : 'December films ahead', W / 2, gridY + 80);
      }
    };
    drawPlaceholders();
    const afterGridY = gridY + Math.max(1, Math.ceil(Math.max(picked.length, 1) / cols)) * (cellH + cellGap) + 28;
    drawPostcardStatsRow(ctx, W, afterGridY, [
      { num: s.openedCount, lbl: state.lang === 'ru' ? 'Окошек' : 'Doors' },
      { num: s.prizeCount, lbl: state.lang === 'ru' ? 'Бонусов' : 'Spins' },
      { num: `${s.cooked}/${s.totalRecipes}`, lbl: state.lang === 'ru' ? 'Кухня' : 'Kitchen' }
    ]);
    drawPostcardStatsRow(ctx, W, afterGridY + 120, [
      { num: s.taskCount, lbl: state.lang === 'ru' ? 'Дел' : 'Tasks' },
      { num: s.nights, lbl: state.lang === 'ru' ? 'Камин' : 'Hearth' },
      { num: `${s.flakes} · ${s.shakes}`, lbl: state.lang === 'ru' ? 'Снег · Шар' : 'Snow · Shakes' }
    ]);
    // В теме афиши сами постеры — это и есть список фильмов, текстовый индекс не нужен
    drawPostcardSignoff(ctx, W, 1400);
    if (!picked.length) { done(); return; }
    // Подгрузка локальных постеров поверх плейсхолдеров (same-origin — toDataURL безопасен)
    Promise.all(picked.map(p => loadImage(p.m.poster))).then(imgs => {
      imgs.forEach((img, i) => {
        if (!img) return;
        const col = i % cols, row = Math.floor(i / cols);
        const x = gridX + col * (cellW + cellGap), y = gridY + row * (cellH + cellGap);
        try { ctx.drawImage(img, x, y, cellW, cellH); } catch (_) {}
      });
      done();
    });
  }

  function generateWrappedPostcard(theme) {
    const canvas = document.getElementById('postcard-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const activeTheme = theme || state.progress.postcardTheme || 'tree';
    if (theme && ['tree', 'fireplace', 'globe', 'posters'].includes(theme)) {
      state.progress.postcardTheme = theme;
      saveProgress();
    }
    document.querySelectorAll('#postcard-themes .gm-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === (state.progress.postcardTheme || 'tree'));
    });
    const s = postcardStats();

    if (activeTheme === 'fireplace') {
      paintPostcardFireplace(ctx, W, H, s);
      finishPostcard(canvas);
    } else if (activeTheme === 'globe') {
      paintPostcardGlobe(ctx, W, H, s);
      finishPostcard(canvas);
    } else if (activeTheme === 'posters') {
      paintPostcardPosters(ctx, W, H, s, () => finishPostcard(canvas));
    } else {
      paintPostcardTree(ctx, W, H, s);
      finishPostcard(canvas);
    }
  }

  function updateHeroTicket() {
    const dateStr = getBestOpenableDate();
    const dayObj = state.days.find(d => d.date === dateStr) || state.days[0];
    if (!dayObj) return;
    const chosenId = state.progress.pickedMovie[dateStr] || dayObj.pick_ids[0];
    const movie = state.moviesById.get(chosenId) || state.moviesById.get(dayObj.pick_ids[0]) || state.movies[0];
    if (!movie) return;

    const alts = dayObj.pick_ids
      .filter(id => id !== movie.tmdb_id)
      .map(id => state.moviesById.get(id))
      .filter(Boolean);

    const img = document.getElementById('hero-ticket-poster');
    const bgImg = document.getElementById('hero-backdrop-img');
    if (img && movie.poster) {
      img.src = `${movie.poster}?v=3`;
      img.alt = movieTitle(movie);
    }
    if (bgImg && movie.poster) {
      bgImg.src = `${movie.poster}?v=3`;
    }
    const fan1 = document.getElementById('fan-img-1');
    const fan2 = document.getElementById('fan-img-2');
    if (fan1 && alts[0] && alts[0].poster) fan1.src = `${alts[0].poster}?v=3`;
    if (fan2 && alts[1] && alts[1].poster) fan2.src = `${alts[1].poster}?v=3`;

    const stamp = document.getElementById('hero-ticket-date');
    if (stamp) stamp.textContent = `${dayNumFromDate(dateStr)} ${t('month_dec').toUpperCase()}`;
    const rating = document.getElementById('hero-ticket-rating');
    if (rating) rating.textContent = `★ ${movie.rating.toFixed(1)}`;
    const title = document.getElementById('hero-ticket-title');
    if (title) title.textContent = movieTitle(movie);
    const meta = document.getElementById('hero-ticket-meta');
    if (meta) meta.textContent = `${movie.year} · ${movie.runtime} ${t('min_short')} · ${movieGenres(movie)}`;
  }

  /* -------------------- LANGUAGE & BOOTSTRAP -------------------- */
  function applyLanguage() {
    document.documentElement.lang = state.lang;
    document.getElementById('btn-lang').textContent = state.lang.toUpperCase();
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key === 'hero_h1') {
        el.innerHTML = state.lang === 'ru'
          ? 'Что посмотреть<br><em>до Нового года</em>'
          : 'What to watch<br><em>before New Year</em>';
      } else {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-ph'));
    });

    updateHeroTicket();
    renderCalendar();
    updateOpenTodayBtn();
    renderInteractiveTreeOverlay();
    renderAchievements();
    renderKitchen();
    drawWheel();
    updateWheelUI();
    updateGlobeUI();
    updateFlakeCountUI();
    updateFireplaceDecor();
    renderMosaic();
    renderQuoteSlider();
    renderWrapped();
    updateStreakUI();
    renderLetter();
    applyTheme();
    if (state.setMusicUI) state.setMusicUI(audio.musicEnabled);
    if (state.setFireplaceUI) state.setFireplaceUI(audio.fireRunning);
    if (state.applySnowVisibility) state.applySnowVisibility();
    if (state.activeRecipeId && document.getElementById('recipe-modal').classList.contains('is-open')) {
      openRecipeModal(state.activeRecipeId);
    }
    if (state.modalDate && document.getElementById('day-modal').classList.contains('is-open')) {
      renderModalTabs();
      renderModalMovies();
      renderModalTask();
    }
  }

  function getBestOpenableDate() {
    if (state.todayStr >= state.config.startDate && state.todayStr <= state.config.endDate) return state.todayStr;
    if (state.todayStr > state.config.endDate) return state.config.endDate;
    return state.config.startDate;
  }

  // "Open today's film" stays disabled until Dec 5 (Moscow) so visitors can't peek early
  function updateOpenTodayBtn() {
    const btn = document.getElementById('btn-open-today');
    if (!btn || !state.config.startDate) return;
    const locked = state.todayStr < state.config.startDate;
    btn.disabled = locked;
    btn.style.opacity = locked ? '0.5' : '';
    btn.style.pointerEvents = locked ? 'none' : '';
    btn.setAttribute('aria-disabled', String(locked));
  }

  function bindEvents() {
    // Open Today
    document.getElementById('btn-open-today').addEventListener('click', (e) => {
      if (state.todayStr < state.config.startDate) {
        showToast(t('today_banner_before'));
        document.getElementById('calendar').scrollIntoView({ behavior: 'smooth' });
        return;
      }
      sparklers.burst(e.clientX, e.clientY, 36);
      const dateStr = getBestOpenableDate();
      openDayModal(dateStr, 'daily', !state.progress.opened[dateStr]);
    });

    // Hero 3-Poster Fan click
    const fanEl = document.getElementById('hero-poster-fan');
    if (fanEl) {
      const openFan = () => {
        if (state.todayStr < state.config.startDate) {
          showToast(t('today_banner_before'));
          document.getElementById('calendar').scrollIntoView({ behavior: 'smooth' });
          return;
        }
        const dateStr = getBestOpenableDate();
        openDayModal(dateStr, 'daily', !state.progress.opened[dateStr]);
      };
      fanEl.addEventListener('click', openFan);
      fanEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFan(); }
      });
    }

    // Hero Sparkler Button (optional)
    const btnHeroSpark = document.getElementById('btn-hero-spark');
    if (btnHeroSpark) {
      btnHeroSpark.addEventListener('click', () => {
        const rect = document.getElementById('hero-tree-canvas').getBoundingClientRect();
        sparklers.ignite(rect.left + rect.width * 0.5, rect.top + rect.height * 0.14, 2800, 1.3);
        showToast(t('toast_fireworks'));
      });
    }

    // Tree Sparkler Button
    document.getElementById('btn-tree-sparkler').addEventListener('click', igniteTreeSparkler);

    // Sparklers global toggle (optional)
    const btnSpk = document.getElementById('btn-sparkler');
    if (btnSpk) {
      btnSpk.classList.add('is-active');
      btnSpk.addEventListener('click', () => {
        sparklers.enabled = !sparklers.enabled;
        btnSpk.classList.toggle('is-active', sparklers.enabled);
        btnSpk.setAttribute('aria-pressed', String(sparklers.enabled));
      });
    }

    // Music Toggle (mutes fireplace crackle while playing, and vice versa)
    const setMusicUI = (on) => {
      btnMusic.classList.toggle('is-active', on);
      btnMusic.setAttribute('aria-pressed', String(on));
    };
    const setFireplaceUI = (on) => {
      if (btnFireAudio) {
        btnFireAudio.classList.toggle('is-on', on);
        btnFireAudio.setAttribute('aria-pressed', String(on));
        const lbl = document.getElementById('fireplace-audio-label');
        if (lbl) lbl.textContent = on ? t('hearth_audio_off') : t('hearth_audio_on');
      }
    };
    state.setMusicUI = setMusicUI;
    state.setFireplaceUI = setFireplaceUI;
    const btnMusic = document.getElementById('btn-music');
    btnMusic.addEventListener('click', () => {
      if (audio.musicEnabled) {
        audio.stopMusic();
        audio._duckedByFire = false;
        setMusicUI(false);
      } else {
        if (audio.fireRunning) {
          audio.stopFireplace();
          audio._duckedByFire = false;
          setFireplaceUI(false);
        }
        audio.startMusic();
        setMusicUI(true);
      }
    });

    // SFX Toggle
    const btnSfx = document.getElementById('btn-sfx');
    btnSfx.addEventListener('click', () => {
      audio.sfxEnabled = !audio.sfxEnabled;
      btnSfx.classList.toggle('is-active', audio.sfxEnabled);
      btnSfx.setAttribute('aria-pressed', String(audio.sfxEnabled));
      const svg = document.getElementById('sfx-svg');
      svg.innerHTML = audio.sfxEnabled
        ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>'
        : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
      if (audio.sfxEnabled) audio.playBell();
    });

    // Language Toggle
    document.getElementById('btn-lang').addEventListener('click', () => {
      state.lang = state.lang === 'ru' ? 'en' : 'ru';
      saveProgress();
      applyLanguage();
    });

    // Snow on/off (lightweight mode for weak phones, persisted)
    const btnSnow = document.getElementById('btn-snow');
    if (btnSnow) {
      btnSnow.addEventListener('click', () => {
        state.snowOn = !state.snowOn;
        state.progress.snowEnabled = state.snowOn;
        saveProgress();
        if (state.applySnowVisibility) state.applySnowVisibility();
        else {
          const c = document.getElementById('snow-canvas');
          if (c) c.style.display = state.snowOn ? '' : 'none';
          btnSnow.classList.toggle('is-active', state.snowOn);
          btnSnow.setAttribute('aria-pressed', String(state.snowOn));
        }
      });
    }

    // Day / Night theme (dark default, warm light cream-gold)
    const btnTheme = document.getElementById('btn-theme');
    if (btnTheme) {
      btnTheme.addEventListener('click', () => {
        state.progress.theme = state.progress.theme === 'light' ? 'dark' : 'light';
        saveProgress();
        applyTheme();
      });
    }

    // Letter to 2027 capsule
    const btnLetterSeal = document.getElementById('btn-letter-seal');
    if (btnLetterSeal) {
      btnLetterSeal.addEventListener('click', () => {
        const ta = document.getElementById('letter-text');
        const canOpen = state.todayStr && state.config && state.todayStr >= state.config.endDate;
        if (state.progress.letterSealed && !canOpen) {
          state.progress.letterSealed = false;
          saveProgress();
          renderLetter();
          if (ta) ta.focus();
          return;
        }
        state.progress.letterText = (ta ? ta.value : '').slice(0, 1000);
        state.progress.letterSealed = !canOpen;
        saveProgress();
        renderLetter();
        if (state.progress.letterSealed) {
          audio.playBell();
          showToast(t('toast_letter_sealed'));
        }
      });
    }

    // Telegram backup: compact progress in URL hash -> t.me/share/url (no server)
    const btnTgBackup = document.getElementById('btn-tg-backup');
    if (btnTgBackup) {
      btnTgBackup.addEventListener('click', () => {
        try {
          const code = encodeProgressToHash();
          const pageUrl = window.location.href.split('#')[0] + '#restore=' + code;
          const text = state.lang === 'ru'
            ? 'Мой Кино-Адвент 2026 — нажми, чтобы восстановить мою ёлку и прогресс'
            : 'My Cinema Advent 2026 — tap to restore my tree and progress';
          window.open('https://t.me/share/url?url=' + encodeURIComponent(pageUrl) + '&text=' + encodeURIComponent(text), '_blank', 'noopener');
          showToast(t('toast_tg_backup'));
        } catch (_) {}
      });
    }

    // Mobile burger navigation (<920px)
    const btnBurger = document.getElementById('btn-burger');
    const mainNav = document.getElementById('main-nav');
    if (btnBurger && mainNav) {
      const closeBurger = () => {
        mainNav.classList.remove('is-open');
        btnBurger.setAttribute('aria-expanded', 'false');
        btnBurger.setAttribute('aria-label', state.lang === 'ru' ? 'Открыть меню' : 'Open menu');
      };
      btnBurger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mainNav.classList.toggle('is-open');
        btnBurger.setAttribute('aria-expanded', String(isOpen));
        btnBurger.setAttribute('aria-label', isOpen
          ? (state.lang === 'ru' ? 'Закрыть меню' : 'Close menu')
          : (state.lang === 'ru' ? 'Открыть меню' : 'Open menu'));
      });
      mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeBurger));
      document.addEventListener('click', (e) => {
        if (mainNav.classList.contains('is-open') && !mainNav.contains(e.target) && e.target !== btnBurger && !btnBurger.contains(e.target)) closeBurger();
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBurger(); });
      window.addEventListener('resize', () => { if (window.innerWidth >= 920) closeBurger(); });
    }

    // Mood Filter Bar (works for both .mood-tab and .mood-chip)
    document.querySelectorAll('#mood-filter-bar button[data-mood]').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#mood-filter-bar button[data-mood]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.activeMood = chip.dataset.mood;
        renderCalendar();
      });
    });

    document.getElementById('btn-mood-random').addEventListener('click', () => {
      state.matcherMood = state.activeMood;
      state.matcherSeedOffset++;
      openDayModal(getBestOpenableDate(), 'matcher', false);
    });

    // Modal Controls
    document.getElementById('modal-close').addEventListener('click', closeDayModal);
    document.getElementById('day-modal').addEventListener('click', (e) => {
      if (e.target.id === 'day-modal') closeDayModal();
    });
    const swapMoviesSmooth = (fn) => {
      const grid = document.getElementById('modal-movies-grid');
      if (!grid) { fn(); return; }
      grid.classList.add('is-swapping');
      setTimeout(() => {
        fn();
        requestAnimationFrame(() => grid.classList.remove('is-swapping'));
      }, 110);
    };

    document.getElementById('tab-daily').addEventListener('click', () => {
      if (state.modalTab === 'daily') return;
      state.modalTab = 'daily';
      renderModalTabs();
      swapMoviesSmooth(renderModalMovies);
    });
    document.getElementById('tab-matcher').addEventListener('click', () => {
      if (state.modalTab === 'matcher') return;
      state.modalTab = 'matcher';
      renderModalTabs();
      swapMoviesSmooth(renderModalMovies);
    });
    document.getElementById('matcher-duration').addEventListener('change', (e) => {
      state.matcherDur = e.target.value;
      swapMoviesSmooth(renderModalMovies);
    });
    document.getElementById('btn-matcher-shuffle').addEventListener('click', () => {
      state.matcherSeedOffset++;
      audio.playWheelTick();
      swapMoviesSmooth(renderModalMovies);
    });

    document.getElementById('btn-complete-task').addEventListener('click', (e) => {
      if (!state.modalDate) return;
      if (state.progress.doneTask[state.modalDate]) {
        delete state.progress.doneTask[state.modalDate];
      } else {
        state.progress.doneTask[state.modalDate] = true;
        audio.playTaskSparkle();
        sparklers.ignite(e.clientX, e.clientY, 1500, 1);
        showToast(t('toast_task_done'));
      }
      saveProgress();
      renderModalTask();
      renderCalendar();
      renderInteractiveTreeOverlay();
      renderWrapped();
    });

    document.getElementById('btn-modal-to-wheel').addEventListener('click', () => {
      closeDayModal();
      document.getElementById('wheel-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Garland Modes
    document.querySelectorAll('#garland-modes .gm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.progress.garlandMode = btn.dataset.mode;
        saveProgress();
        audio.playBell();
        renderPineFrame();
        renderInteractiveTreeOverlay();
      });
    });

    // Top Star Click
    const topStar = document.getElementById('tree-top-star');
    topStar.addEventListener('click', igniteTreeSparkler);
    topStar.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); igniteTreeSparkler(); }
    });

    // Wheel Spin
    document.getElementById('btn-spin').addEventListener('click', spinWheel);
    document.getElementById('btn-spin-center').addEventListener('click', spinWheel);

    // Recipe Modal Controls
    const btnRecipeClose = document.getElementById('recipe-close');
    if (btnRecipeClose) btnRecipeClose.addEventListener('click', closeRecipeModal);
    const btnRecipeBack = document.getElementById('btn-recipe-close-text');
    if (btnRecipeBack) btnRecipeBack.addEventListener('click', closeRecipeModal);
    const recipeModal = document.getElementById('recipe-modal');
    if (recipeModal) recipeModal.addEventListener('click', (e) => {
      if (e.target.id === 'recipe-modal') closeRecipeModal();
    });
    const btnRecipeCooked = document.getElementById('btn-recipe-cooked');
    if (btnRecipeCooked) {
      btnRecipeCooked.addEventListener('click', (e) => {
        const rId = state.activeRecipeId;
        if (!rId) return;
        if (!state.progress.cookedRecipes) state.progress.cookedRecipes = {};
        if (state.progress.cookedRecipes[rId]) {
          delete state.progress.cookedRecipes[rId];
        } else {
          state.progress.cookedRecipes[rId] = true;
          audio.playTaskSparkle();
          sparklers.burst(e.clientX, e.clientY, 28);
          showToast(state.lang === 'ru' ? 'Блюдо отмечено! Ещё шаг к шарику-прянику.' : 'Recipe cooked! One step closer to the Gingerbread bauble.');
        }
        saveProgress();
        updateRecipeCookedBtn();
        renderKitchen();
        checkAchievements();
      });
    }

    // Fireplace Controls (Связка 1: каждый вечер у камина идёт в прогресс)
    // Ducking: fireplace pauses background music (resumes after), music stops fireplace
    const btnFireAudio = document.getElementById('btn-fireplace-audio');
    if (btnFireAudio) {
      btnFireAudio.addEventListener('click', () => {
        if (audio.fireRunning) {
          audio.stopFireplace();
          state.setFireplaceUI(false);
          if (audio._duckedByFire) {
            audio._duckedByFire = false;
            audio.startMusic();
            state.setMusicUI(true);
          }
        } else {
          if (audio.musicEnabled) {
            audio.stopMusic();
            audio._duckedByFire = true;
            state.setMusicUI(false);
          }
          audio.startFireplace();
          state.setFireplaceUI(true);
          if (recordFireplaceNight()) {
            showToast(state.lang === 'ru' ? 'Уютный вечер засчитан! Загляни к ёлке — там стало теплее.' : 'Cozy night counted!');
          }
        }
      });
    }
    const btnFireStoke = document.getElementById('btn-fireplace-stoke');
    if (btnFireStoke) {
      btnFireStoke.addEventListener('click', (e) => {
        if (fireplace) fireplace.stoke();
        if (recordFireplaceNight()) {
          try { audio.playTaskSparkle(); } catch (_) {}
          if (e && e.clientX) sparklers.burst(e.clientX, e.clientY, 18);
          showToast(state.lang === 'ru' ? 'Подбросил дров: вечер у камина засчитан!' : 'Log added: cozy night counted!');
        }
      });
    }
    updateFireplaceDecor();

    // Snow Globe Controls
    document.querySelectorAll('#globe-scenes .gm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.progress.globeScene = btn.dataset.scene;
        saveProgress();
        updateGlobeUI();
        if (snowGlobe) {
          snowGlobe.shake(false);
          revealGlobeOracle();
        }
      });
    });
    const btnShakeGlobe = document.getElementById('btn-shake-globe');
    if (btnShakeGlobe) {
      btnShakeGlobe.addEventListener('click', () => {
        if (snowGlobe) snowGlobe.shake(true);
      });
    }

    // Scissor-Cut Paper Snowflake Studio Controls
    const btnFolds6 = document.getElementById('btn-folds-6');
    const btnFolds8 = document.getElementById('btn-folds-8');
    if (btnFolds6) btnFolds6.addEventListener('click', () => flakeStudio && flakeStudio.setFolds(6));
    if (btnFolds8) btnFolds8.addEventListener('click', () => flakeStudio && flakeStudio.setFolds(8));
    const btnFlakeLucky = document.getElementById('btn-flake-lucky');
    if (btnFlakeLucky) btnFlakeLucky.addEventListener('click', () => {
      if (!flakeStudio) return;
      flakeStudio.luckyCut();
      audio.playBell();
    });
    const brushInput = document.getElementById('flake-brush-size');
    if (brushInput) brushInput.addEventListener('input', (e) => {
      if (flakeStudio) flakeStudio.brushSize = Number(e.target.value);
    });
    const btnFlakeUndo = document.getElementById('btn-flake-undo');
    if (btnFlakeUndo) btnFlakeUndo.addEventListener('click', () => flakeStudio && flakeStudio.undo());
    const btnFlakeClear = document.getElementById('btn-flake-clear');
    if (btnFlakeClear) btnFlakeClear.addEventListener('click', () => flakeStudio && flakeStudio.resetPaper());
    const btnFlakeHang = document.getElementById('btn-flake-hang');
    if (btnFlakeHang) {
      btnFlakeHang.addEventListener('click', (e) => {
        if (!flakeStudio) return;
        const dataUrl = flakeStudio.exportMiniDataURL();
        if (!Array.isArray(state.progress.customFlakes)) state.progress.customFlakes = [];
        state.progress.customFlakes.push(dataUrl);
        if (state.progress.customFlakes.length > 4) state.progress.customFlakes.shift();
        saveProgress();
        updateFlakeCountUI();
        audio.playTaskSparkle();
        sparklers.burst(e.clientX, e.clientY, 32);
        checkAchievements();
        showToast(state.lang === 'ru' ? 'Снежинка повешена на твою ёлку!' : 'Snowflake hung on your Christmas tree!');
        setTimeout(() => {
          const treeSec = document.getElementById('tree-section');
          if (treeSec) treeSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 280);
      });
    }
    const btnFlakePrint = document.getElementById('btn-flake-print');
    if (btnFlakePrint) {
      btnFlakePrint.addEventListener('click', () => {
        if (!flakeStudio) return;
        flakeStudio.downloadPrintablePNG();
        showToast(state.lang === 'ru' ? 'Шаблон сохранён — можно печатать и вырезать!' : 'Printable snowflake PNG downloaded!');
      });
    }

    // Quote Slider
    document.getElementById('qs-prev').addEventListener('click', () => {
      state.quoteIdx = (state.quoteIdx - 1 + QUOTES.length) % QUOTES.length; renderQuoteSlider();
    });
    document.getElementById('qs-next').addEventListener('click', () => {
      state.quoteIdx = (state.quoteIdx + 1) % QUOTES.length; renderQuoteSlider();
    });

    // Postcard Modal (4 дизайна с мгновенным переключением)
    document.querySelectorAll('#postcard-themes .gm-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        audio.playBell();
        generateWrappedPostcard(btn.dataset.theme);
      });
    });
    document.getElementById('btn-generate-postcard').addEventListener('click', () => {
      audio.playWinFanfare();
      generateWrappedPostcard();
    });
    const closePostcard = () => {
      const m = document.getElementById('postcard-modal');
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
    document.getElementById('postcard-close').addEventListener('click', closePostcard);
    document.getElementById('postcard-modal').addEventListener('click', (e) => {
      if (e.target.id === 'postcard-modal') closePostcard();
    });
    const postcardShareText = () => {
      const opened = Object.keys(state.progress.opened).filter(isDateUnlocked).length;
      return state.lang === 'ru'
        ? `Мой Кино-Адвент 2026: открыто ${opened} из 27 окошек!`
        : `My Cinema Advent 2026: ${opened} of 27 doors opened!`;
    };
    document.getElementById('btn-share-postcard-tg').addEventListener('click', () => {
      window.open(tgShareUrl(getSiteBaseUrl(), postcardShareText()), '_blank', 'noopener');
    });
    document.getElementById('btn-share-postcard-vk').addEventListener('click', () => {
      window.open(vkShareUrl(getSiteBaseUrl(), postcardShareText()), '_blank', 'noopener');
    });

    // "Поделиться" — только копирование ссылки в буфер + тост, без сторонних окон
    document.getElementById('footer-share').addEventListener('click', async () => {
      const shareUrl = (getSiteBaseUrl() || window.location.href.split('?')[0]);
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText(shareUrl);
        else {
          const ta = document.createElement('textarea');
          ta.value = shareUrl;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
      } catch (_) {}
      showToast(t('toast_copied'));
    });

    // Progress export / import / reset — survives browser change
    const btnExport = document.getElementById('btn-export-progress');
    if (btnExport) btnExport.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'kino-advent-progress.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
    const inputImport = document.getElementById('input-import-progress');
    if (inputImport) inputImport.addEventListener('change', () => {
      const f = inputImport.files && inputImport.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          if (f.size > 500 * 1024) {
            showToast(state.lang === 'ru' ? 'Файл слишком большой (макс. 500 КБ)' : 'File too large (max 500 KB)');
            return;
          }
          const parsed = JSON.parse(rd.result);
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            showToast(state.lang === 'ru' ? 'Неверный формат файла прогресса' : 'Invalid progress file');
            return;
          }
          // Whitelist + type checks so a crafted file can't poison the state
          const clean = {};
          const isDateKey = (k) => /^\d{4}-\d{2}-\d{2}$/.test(k);
          const isIdMap = (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).every(isDateKey);
          if (parsed.opened && typeof parsed.opened === 'object') clean.opened = parsed.opened;
          if (parsed.pickedMovie && isIdMap(parsed.pickedMovie)) {
            clean.pickedMovie = {};
            for (const [d, id] of Object.entries(parsed.pickedMovie)) {
              if (Number.isFinite(Number(id))) clean.pickedMovie[d] = Number(id);
            }
          }
          if (parsed.doneTask && typeof parsed.doneTask === 'object') clean.doneTask = parsed.doneTask;
          if (parsed.wheelSpins && typeof parsed.wheelSpins === 'object') {
            clean.wheelSpins = {};
            for (const [d, v] of Object.entries(parsed.wheelSpins)) {
              if (!isDateKey(d)) continue;
              const arr = Array.isArray(v) ? v : [v];
              const ids = arr.filter(x => typeof x === 'string' && /^[a-z0-9_]{1,40}$/.test(x));
              if (ids.length) clean.wheelSpins[d] = ids;
            }
          }
          if (typeof parsed.extraSpinDate === 'string' && (parsed.extraSpinDate === '' || isDateKey(parsed.extraSpinDate))) clean.extraSpinDate = parsed.extraSpinDate;
          if (typeof parsed.garlandMode === 'string' && /^(gold|cola|frost|party|aurora)$/.test(parsed.garlandMode)) clean.garlandMode = parsed.garlandMode;
          if (parsed.cookedRecipes && typeof parsed.cookedRecipes === 'object') clean.cookedRecipes = parsed.cookedRecipes;
          if (typeof parsed.globeShakes === 'number' && parsed.globeShakes >= 0 && parsed.globeShakes < 100000) clean.globeShakes = Math.floor(parsed.globeShakes);
          if (typeof parsed.globeScene === 'string' && /^(snowman|gingerbread|reindeer|cabin)$/.test(parsed.globeScene)) clean.globeScene = parsed.globeScene;
          if (Array.isArray(parsed.customFlakes)) {
            // PNG-only: старые JPEG-флешки (чёрный квадрат вместо прозрачности) отбрасываем — надо перевесить
            clean.customFlakes = parsed.customFlakes
              .filter(x => typeof x === 'string' && x.startsWith('data:image/png;base64,') && x.length < 200000)
              .slice(-4);
          }
          if (parsed.unlockedAch && typeof parsed.unlockedAch === 'object') clean.unlockedAch = parsed.unlockedAch;
          if (typeof parsed.bonusGifts === 'number') clean.bonusGifts = Math.min(99, Math.max(0, Math.floor(parsed.bonusGifts)));
          if (Array.isArray(parsed.oracleLog)) {
            clean.oracleLog = parsed.oracleLog
              .filter(x => x && typeof x === 'object' && typeof x.text === 'string' && typeof x.scene === 'string')
              .map(x => ({ date: typeof x.date === 'string' ? x.date.slice(0, 10) : '', scene: /^(snowman|gingerbread|reindeer|cabin)$/.test(x.scene) ? x.scene : 'snowman', text: x.text.slice(0, 500) }))
              .slice(-12);
          }
          if (parsed.fireplaceNights && typeof parsed.fireplaceNights === 'object' && !Array.isArray(parsed.fireplaceNights)) {
            clean.fireplaceNights = {};
            for (const [d, v] of Object.entries(parsed.fireplaceNights)) {
              if (isDateKey(d) && v) clean.fireplaceNights[d] = 1;
            }
          }
          if (typeof parsed.postcardTheme === 'string' && /^(tree|fireplace|globe|posters)$/.test(parsed.postcardTheme)) clean.postcardTheme = parsed.postcardTheme;
          state.progress = { ...state.progress, ...clean };
          normalizeWheelSpins();
        if (!state.progress.cookedRecipes) state.progress.cookedRecipes = {};
        if (!Array.isArray(state.progress.customFlakes)) state.progress.customFlakes = [];
        if (!state.progress.unlockedAch) state.progress.unlockedAch = {};
        if (typeof state.progress.globeShakes !== 'number') state.progress.globeShakes = 0;
        if (!state.progress.globeScene) state.progress.globeScene = 'snowman';
        if (!Array.isArray(state.progress.oracleLog)) state.progress.oracleLog = [];
        if (!state.progress.fireplaceNights || typeof state.progress.fireplaceNights !== 'object') state.progress.fireplaceNights = {};
        if (!['tree', 'fireplace', 'globe', 'posters'].includes(state.progress.postcardTheme)) state.progress.postcardTheme = 'tree';
        if (typeof state.progress.snowEnabled !== 'boolean') state.progress.snowEnabled = true;
        if (state.progress.theme !== 'light' && state.progress.theme !== 'dark') state.progress.theme = 'dark';
        if (!state.progress.visitLog || typeof state.progress.visitLog !== 'object') state.progress.visitLog = {};
        if (typeof state.progress.letterText !== 'string') state.progress.letterText = '';
        if (typeof state.progress.letterSealed !== 'boolean') state.progress.letterSealed = false;
            if (parsed.lang === 'ru' || parsed.lang === 'en') state.lang = parsed.lang;
            saveProgress();
            applyLanguage();
            showToast(t('toast_imported'));
        } catch (_) { showToast(state.lang === 'ru' ? 'Не удалось прочитать файл' : 'Could not read file'); }
      };
      rd.readAsText(f);
      inputImport.value = '';
    });
    // Emil Kowalski Hold-to-Reset (clip-path 1.35s hold, zero ugly browser confirm popup)
    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      let holdTimer = null;
      const cancelHold = () => {
        btnReset.classList.remove('is-holding');
        if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      };
      const startHold = () => {
        cancelHold();
        btnReset.classList.add('is-holding');
        holdTimer = setTimeout(() => {
          cancelHold();
          state.progress = {
            opened: {}, pickedMovie: {}, doneTask: {}, wheelSpins: {},
            extraSpinDate: '', garlandMode: 'gold', lang: state.lang,
            cookedRecipes: {}, globeShakes: 0, globeScene: 'snowman',
            oracleLog: [], fireplaceNights: {}, postcardTheme: 'tree',
            customFlakes: [], unlockedAch: {},
            snowEnabled: true, theme: 'dark', visitLog: {},
            letterText: '', letterSealed: false
          };
          saveProgress();
          applyLanguage();
          showToast(t('toast_reset'));
        }, 1350);
      };
      btnReset.addEventListener('pointerdown', startHold);
      btnReset.addEventListener('pointerup', cancelHold);
      btnReset.addEventListener('pointerleave', cancelHold);
      btnReset.addEventListener('pointercancel', cancelHold);
    }

    // Sonner click-to-dismiss toast
    const toastEl = document.getElementById('toast');
    if (toastEl) toastEl.addEventListener('click', () => toastEl.classList.remove('show'));

    // shadcn Command Palette (Ctrl+K / Cmd+K) — instant open per Emil's Raycast rule
    const cmdModal = document.getElementById('cmd-modal');
    const cmdInput = document.getElementById('cmd-input');
    const cmdList = document.getElementById('cmd-list');
    let cmdItems = [];
    let cmdActiveIdx = 0;

    const closeCmd = () => {
      if (!cmdModal) return;
      cmdModal.classList.remove('is-open');
      cmdModal.setAttribute('aria-hidden', 'true');
    };

    const renderCmdList = (query = '') => {
      if (!cmdList) return;
      const q = query.trim().toLowerCase();
      cmdItems = [];
      let html = '';

      const quickActions = [
        {
          id: 'today',
          title: state.lang === 'ru' ? 'Открыть сегодняшнее окошко' : 'Open today’s window',
          meta: formatDatePretty(getBestOpenableDate()),
          run: () => openDayModal(getBestOpenableDate(), 'daily', !state.progress.opened[getBestOpenableDate()])
        },
        {
          id: 'kitchen',
          title: state.lang === 'ru' ? 'Кухня декабря — 6 рецептов' : 'December Kitchen — 6 recipes',
          meta: 'Кухня',
          run: () => document.getElementById('kitchen-section').scrollIntoView({ behavior: 'smooth' })
        },
        {
          id: 'globe',
          title: state.lang === 'ru' ? 'Потрясти стеклянный снежный шар' : 'Shake the glass snow globe',
          meta: '4 сцены',
          run: () => document.getElementById('globe-section').scrollIntoView({ behavior: 'smooth' })
        },
        {
          id: 'snowflake',
          title: state.lang === 'ru' ? 'Вырезать свою бумажную снежинку' : 'Cut a paper snowflake',
          meta: 'Мастерская',
          run: () => document.getElementById('snowflake-section').scrollIntoView({ behavior: 'smooth' })
        },
        {
          id: 'wheel',
          title: state.lang === 'ru' ? 'Перейти к Колесу фортуны' : 'Jump to Wheel of Fortune',
          meta: '12 лучей',
          run: () => document.getElementById('wheel-section').scrollIntoView({ behavior: 'smooth' })
        },
        {
          id: 'postcard',
          title: state.lang === 'ru' ? 'Создать открытку-итог (PNG)' : 'Generate Wrapped Postcard (PNG)',
          meta: 'Wrapped 2026',
          run: () => generateWrappedPostcard()
        }
      ].filter(a => !q || a.title.toLowerCase().includes(q));

      if (quickActions.length) {
        html += `<div class="cmd-group-label">${state.lang === 'ru' ? 'Быстрые действия' : 'Quick actions'}</div>`;
        quickActions.forEach(a => {
          const idx = cmdItems.length;
          cmdItems.push(a);
          html += `<button type="button" class="cmd-item ${idx === 0 ? 'is-active' : ''}" data-cmd-idx="${idx}" role="option">
            <div class="cmd-item-main"><div class="cmd-item-title">${escapeHTML(a.title)}</div></div>
            <span class="cmd-item-right">${escapeHTML(a.meta)}</span>
          </button>`;
        });
      }

      const matchedMovies = state.movies.filter(m => {
        if (!q) return true;
        return (
          m.title_ru.toLowerCase().includes(q) ||
          m.title_en.toLowerCase().includes(q) ||
          String(m.year).includes(q) ||
          movieGenres(m).toLowerCase().includes(q)
        );
      }).slice(0, q ? 12 : 8);

      if (matchedMovies.length) {
        html += `<div class="cmd-group-label">${state.lang === 'ru' ? 'Каталог фильмов' : 'Film archive'}</div>`;
        matchedMovies.forEach(m => {
          const idx = cmdItems.length;
          cmdItems.push({
            run: () => {
              const targetDate = getBestOpenableDate();
              state.progress.opened[targetDate] = true;
              state.progress.pickedMovie[targetDate] = m.tmdb_id;
              saveProgress();
              openDayModal(targetDate, 'daily', false);
              showToast(t('toast_movie_picked', { t: movieTitle(m) }));
            }
          });
          html += `<button type="button" class="cmd-item ${idx === 0 ? 'is-active' : ''}" data-cmd-idx="${idx}" role="option">
            ${m.poster ? `<img class="cmd-thumb" src="${escapeAttr(safeHttpUrl(m.poster))}?v=3" alt="" width="28" height="40" loading="lazy">` : `<div class="cmd-thumb cmd-thumb-fallback" aria-hidden="true">${escapeHTML((m.emoji || '✦').slice(0, 2))}</div>`}
            <div class="cmd-item-main">
              <div class="cmd-item-title">${escapeHTML(movieTitle(m))}</div>
              <div class="cmd-item-meta">${escapeHTML(`${m.year} · ${m.runtime} ${t('min_short')} · ${movieGenres(m)}`)}</div>
            </div>
            <span class="cmd-item-right">★ ${Number(m.rating).toFixed(1)}</span>
          </button>`;
        });
      }

      if (!cmdItems.length) {
        html = `<div class="cmd-empty">${state.lang === 'ru' ? 'Ничего не найдено' : 'No results found'}</div>`;
      }

      cmdActiveIdx = 0;
      cmdList.innerHTML = html;
      cmdList.querySelectorAll('.cmd-item').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = cmdItems[Number(btn.dataset.cmdIdx)];
          closeCmd();
          if (item && item.run) item.run();
        });
      });
    };

    const openCmd = () => {
      if (!cmdModal) return;
      cmdModal.classList.add('is-open');
      cmdModal.setAttribute('aria-hidden', 'false');
      if (cmdInput) {
        cmdInput.value = '';
        cmdInput.placeholder = state.lang === 'ru'
          ? 'Поиск фильма, года, настроения или команды…'
          : 'Search films, year, mood, or commands…';
        renderCmdList('');
        cmdInput.focus();
      }
    };

    const btnOpenCmd = document.getElementById('btn-open-cmd');
    if (btnOpenCmd) btnOpenCmd.addEventListener('click', openCmd);
    if (cmdModal) cmdModal.addEventListener('click', (e) => { if (e.target === cmdModal) closeCmd(); });
    if (cmdInput) {
      cmdInput.addEventListener('input', () => renderCmdList(cmdInput.value));
      cmdInput.addEventListener('keydown', (e) => {
        if (!cmdItems.length) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          cmdActiveIdx = e.key === 'ArrowDown'
            ? (cmdActiveIdx + 1) % cmdItems.length
            : (cmdActiveIdx - 1 + cmdItems.length) % cmdItems.length;
          cmdList.querySelectorAll('.cmd-item').forEach((el, i) => {
            el.classList.toggle('is-active', i === cmdActiveIdx);
            if (i === cmdActiveIdx) el.scrollIntoView({ block: 'nearest' });
          });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const item = cmdItems[cmdActiveIdx];
          closeCmd();
          if (item && item.run) item.run();
        }
      });
    }

    window.addEventListener('resize', renderPineFrame);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdModal && cmdModal.classList.contains('is-open')) closeCmd();
        else openCmd();
        return;
      }
      if (e.key === 'Escape') { closeCmd(); closeDayModal(); closeRecipeModal(); closePostcard(); }
    });
  }

  async function init() {
    loadProgress();
    state.todayStr = getEffectiveTodayStr();

    try {
      const [cfgRes, movRes, taskRes, prizeRes, recRes] = await Promise.all([
        fetch('config.json?v=4'),
        fetch('movies.json?v=3'),
        fetch('tasks.json?v=2'),
        fetch('prizes.json?v=3'),
        fetch('recipes.json?v=3')
      ]);

      state.config = await cfgRes.json();
      const movData = await movRes.json();
      const tasks = await taskRes.json();
      state.prizes = await prizeRes.json();
      state.recipes = await recRes.json();

      state.movies = movData.catalog || [];
      state.movies.forEach(m => state.moviesById.set(m.tmdb_id, m));
      state.days = movData.days || [];
      tasks.forEach(tk => state.tasksByDate.set(tk.date, tk));

      // Telegram backup restore (?no server: #restore=...) then daily-visit streak mark
      const restoredFromLink = restoreProgressFromHash();
      recordVisit();

      // Channel button: single source of truth is config.telegramChannelUrl
      try {
        const tgChannel = document.getElementById('footer-tg-channel');
        if (tgChannel && state.config.telegramChannelUrl) tgChannel.href = state.config.telegramChannelUrl;
      } catch (_) {}

      renderPineFrame();
      initBotanicalTrees();
      fireplace = new FireplaceEngine();
      snowGlobe = new SnowGlobeEngine();
      flakeStudio = new SnowflakeStudio();
      initSnow();
      startCountdown();
      bindEvents();
      applyLanguage();
      checkAchievements(true);
      if (restoredFromLink) showToast(t('toast_imported'));

      const cmdCatEl = document.getElementById('cmd-catalog-count');
      if (cmdCatEl && state.movies.length) cmdCatEl.textContent = `${state.movies.length} фильмов`;

      const catEl = document.getElementById('hero-catalog-count');
      if (catEl && state.movies.length) catEl.textContent = String(state.movies.length);

      // No auto-sparkler on load (restraint): only on explicit user action
    } catch (err) {
      console.error('Failed to initialize Advent site:', err);
      showToast('Запусти сайт через локальный сервер (python -m http.server)');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
