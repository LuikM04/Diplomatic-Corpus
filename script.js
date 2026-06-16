const LANGUAGES = {
  KZ: { name: "Kazakh", title: "KZ Title", outlet: "KZ Outlet", sourceRole: "KZ Source Role", sourceType: "KZ Source Type", url: "KZ URL", publicationDate: "KZ Publication Date", text: "KZ Example Text", accent: "#2563eb" },
  RU: { name: "Russian", title: "RU Title", outlet: "RU Outlet", sourceRole: "RU Source Role", sourceType: "RU Source Type", url: "RU URL", publicationDate: "RU Publication Date", text: "RU Example Text", accent: "#7c3aed" },
  EN: { name: "English", title: "EN Title", outlet: "EN Outlet", sourceRole: "EN Source Role", sourceType: "EN Source Type", url: "EN URL", publicationDate: "EN Publication Date", text: "EN Example Text", accent: "#0f766e" },
  CN: { name: "Chinese", title: "CN Title", outlet: "CN Outlet", sourceRole: "CN Source Role", sourceType: "CN Source Type", url: "CN URL", publicationDate: "CN Publication Date", text: "CN Example Text", accent: "#b45309" },
};

const UI_LANGUAGES = { EN: "EN", KZ: "KZ", RU: "RU", CN: "CN" };
const LANGUAGE_LABELS = { EN: "English", KZ: "Kazakh", RU: "Russian", CN: "Chinese" };

const LANGUAGE_URL_MARKERS = {
  KZ: ["akorda.kz/kz/", "kaz.inform.kz/", "kt.kz/kaz/", "gov.kz/memleket/", "lang=kk", "malim.kz/", "adyrna.kz/kk/", "kapital.kz/kk/"],
  RU: ["akorda.kz/ru/", "inform.kz/ru/", "russian.news.cn/", "kt.kz/rus/", "lang=ru", "nur.kz/", "kazlenta.kz/", "rus.azattyq-ruhy.kz/", "kapital.kz/gosudarstvo/"],
  EN: ["akorda.kz/en/", "qazinform.com/", "english.news.cn/", "reuters.com/", "apnews.com/", "astanatimes.com/", "kt.kz/eng/", "lang=en"],
  CN: ["cn.inform.kz/", "www.news.cn/", "news.cn/politics/", "mod.gov.cn/", "fmprc.gov.cn/", "china-embassy.gov.cn/"],
};

const COUNTRY_INDEX = [
  { name: "Ukraine", x: "58%", y: "34%", aliases: ["ukraine", "ukrainian", "zelensky", "zelenskyy", "kyiv", "kiev", "crimea", "zaporizhzhia", "bucha", "mariupol", "kremenchuk", "kramatorsk", "kakhovka", "украин", "украина", "украинаға", "украинада", "乌克兰"] },
  { name: "Russia", x: "66%", y: "27%", aliases: ["russia", "putin", "kremlin", "moscow", "nord stream", "kursk", "moskva", "navalny", "ресей", "росси", "путин", "кремл", "俄罗斯", "俄方"] },
  { name: "United States", x: "22%", y: "38%", aliases: ["united states", "u.s.", "us ", "usa", "american", "washington", "white house", "biden", "trump", "nato", "ақш", "сша", "美国", "美方", "拜登", "特朗普"] },
  { name: "China", x: "73%", y: "45%", aliases: ["china", "beijing", "taiwan", "қытай", "китай", "中国", "中方", "台湾"] },
  { name: "Kazakhstan", x: "64%", y: "40%", aliases: ["kazakhstan", "aktau", "astana", "қазақстан", "казахстан", "哈萨克斯坦"] },
  { name: "Australia", x: "78%", y: "75%", aliases: ["australia", "lowy"] },
  { name: "North Korea", x: "78%", y: "41%", aliases: ["north korea", "pyongyang", "dprk", "korean"] },
  { name: "United Kingdom", x: "47%", y: "30%", aliases: ["united kingdom", "uk ", "british", "britain", "london", "cameron", "starmer"] },
  { name: "France", x: "49%", y: "36%", aliases: ["france", "french", "macron", "rafale"] },
  { name: "Germany", x: "52%", y: "33%", aliases: ["germany", "german", "merkel", "baerbock"] },
  { name: "Poland", x: "55%", y: "32%", aliases: ["poland", "polish", "przewodow"] },
  { name: "Romania", x: "56%", y: "39%", aliases: ["romania", "romanian"] },
  { name: "Belarus", x: "57%", y: "31%", aliases: ["belarus", "minsk", "ryanair"] },
  { name: "Moldova", x: "56%", y: "38%", aliases: ["moldova", "moldovan"] },
  { name: "Azerbaijan", x: "60%", y: "43%", aliases: ["azerbaijan", "azerbaijan airlines", "baku"] },
  { name: "Syria", x: "57%", y: "48%", aliases: ["syria", "syrian", "douma"] },
  { name: "Israel", x: "55%", y: "51%", aliases: ["israel", "israeli"] },
  { name: "Palestine", x: "55%", y: "52%", aliases: ["palestine", "palestinian", "gaza", "al-ahli"] },
  { name: "European Union", x: "51%", y: "34%", aliases: ["european union", "eu ", "borrell", "european parliament", "europe"] },
];

const COUNTRY_COORDINATES = {
  Ukraine: { lat: 49.0, lon: 32.0 },
  Russia: { lat: 61.5, lon: 99.0 },
  "United States": { lat: 39.8, lon: -98.6 },
  China: { lat: 35.9, lon: 104.2 },
  Kazakhstan: { lat: 48.0, lon: 68.0 },
  Australia: { lat: -25.3, lon: 133.8 },
  "North Korea": { lat: 40.3, lon: 127.5 },
  "United Kingdom": { lat: 55.4, lon: -3.4 },
  France: { lat: 46.2, lon: 2.2 },
  Germany: { lat: 51.2, lon: 10.4 },
  Poland: { lat: 52.0, lon: 19.1 },
  Romania: { lat: 45.9, lon: 24.9 },
  Belarus: { lat: 53.7, lon: 27.9 },
  Moldova: { lat: 47.4, lon: 28.4 },
  Azerbaijan: { lat: 40.1, lon: 47.6 },
  Syria: { lat: 34.8, lon: 38.9 },
  Israel: { lat: 31.0, lon: 35.0 },
  Palestine: { lat: 31.9, lon: 35.2 },
  "European Union": { lat: 50.9, lon: 4.4 },
};

const COUNTRY_SHAPES = {
  Ukraine: [
    [[52.3, 22.1], [52.4, 31.7], [51.3, 34.8], [50.2, 40.2], [47.9, 39.8], [45.4, 36.5], [45.4, 29.6], [48.3, 22.1]],
  ],
  Russia: [
    [[69.0, 29.0], [71.0, 58.0], [76.0, 100.0], [72.0, 145.0], [66.0, 179.0], [55.0, 180.0], [44.0, 132.0], [43.0, 72.0], [49.0, 31.0]],
  ],
  "United States": [
    [[49.0, -124.8], [49.0, -67.0], [45.0, -67.0], [31.0, -81.0], [25.0, -97.0], [32.0, -117.0], [42.0, -124.5]],
  ],
  China: [
    [[53.5, 73.5], [49.0, 88.0], [50.5, 124.0], [42.0, 132.0], [23.0, 122.0], [18.0, 109.0], [22.0, 98.0], [28.0, 86.0], [35.0, 74.0]],
  ],
  Kazakhstan: [
    [[55.4, 46.5], [55.0, 87.3], [49.0, 87.0], [41.2, 80.0], [40.6, 65.0], [44.2, 49.0]],
  ],
  Australia: [
    [[-11.0, 113.0], [-12.0, 153.5], [-28.0, 154.0], [-39.0, 146.0], [-35.0, 115.0], [-22.0, 113.0]],
  ],
  "North Korea": [
    [[43.0, 124.3], [43.0, 130.8], [39.0, 130.8], [37.6, 126.0], [40.0, 124.3]],
  ],
  "United Kingdom": [
    [[58.7, -6.5], [57.0, -2.0], [55.0, 0.2], [51.0, 1.5], [50.0, -5.5], [54.0, -8.0]],
    [[55.4, -8.2], [54.8, -5.2], [51.4, -5.5], [51.0, -8.1]],
  ],
  France: [
    [[51.2, -5.0], [51.0, 8.2], [43.0, 7.6], [42.4, -1.8], [46.0, -5.0]],
  ],
  Germany: [
    [[55.1, 5.9], [55.1, 15.0], [47.3, 14.9], [47.3, 6.0]],
  ],
  Poland: [
    [[54.9, 14.1], [54.9, 24.2], [49.0, 24.2], [49.0, 14.1]],
  ],
  Romania: [
    [[48.2, 20.2], [48.2, 30.1], [43.6, 29.7], [43.7, 22.0]],
  ],
  Belarus: [
    [[56.2, 23.2], [56.2, 32.8], [51.3, 32.8], [51.3, 23.2]],
  ],
  Moldova: [
    [[48.5, 26.6], [48.5, 30.2], [45.4, 30.0], [45.4, 27.0]],
  ],
  Azerbaijan: [
    [[41.9, 44.7], [41.9, 50.6], [38.4, 50.6], [38.4, 44.7]],
  ],
  Syria: [
    [[37.4, 35.7], [37.4, 42.4], [32.3, 42.4], [32.3, 35.7]],
  ],
  Israel: [
    [[33.3, 34.3], [33.3, 35.9], [29.5, 35.2], [31.1, 34.3]],
  ],
  Palestine: [
    [[32.5, 34.2], [32.5, 35.6], [31.0, 35.6], [31.0, 34.2]],
  ],
};

const GLOBE_CANVASES = {
  small: "earthGlobe",
  large: "earthGlobeLarge",
};

const globePins = {
  small: [],
  large: [],
};

const COUNTRY_SEARCH_FIELDS = [
  "Event Title",
  "Main Diplomatic Topic",
  "Shift Types",
  "Case Type",
  "Control Language",
  "Baseline Wording",
  "Baseline Source Label",
  "Main Change",
  "Analytical Effect",
  "Countries/Actors Involved",
  "KZ Title",
  "KZ Source Role",
  "KZ Source Type",
  "KZ Example Text",
  "KZ Shift Wording",
  "RU Title",
  "RU Source Role",
  "RU Source Type",
  "RU Example Text",
  "RU Shift Wording",
  "EN Title",
  "EN Source Role",
  "EN Source Type",
  "EN Example Text",
  "EN Shift Wording",
  "CN Title",
  "CN Source Role",
  "CN Source Type",
  "CN Example Text",
  "CN Shift Wording",
  "Mistranslation / Disinformation Issue",
];

const UI_TEXT = {
  EN: {
    page_title: "Diplomatic Corpus",
    filters: "Filters",
    filter_note: "Leave filters empty to browse all records.",
    search: "Search the corpus",
    search_placeholder: "Search by event, country, topic, outlet, or keyword...",
    topics: "Diplomatic topics",
    all_topics: "",
    evidence: "Evidence level",
    all_evidence: "",
    status: "Corpus status",
    all_status: "",
    strength: "Strength score",
    sort: "Order results",
    sort_options: { strength_desc: "Strongest first", date_desc: "Newest first", date_asc: "Oldest first", event_id: "Event ID" },
    results: "Results",
    results_note: "Select an event below and open the source in the language you need.",
    no_results: "No records match these filters.",
    no_sources: "No verified language-specific source link available.",
    topic: "Topic",
    actors: "Actors",
    date: "Date",
    issue: "Mistranslation / Disinformation note",
    issue_changed: "What changed",
    issue_keywords: "Keywords",
    publication_date: "Published",
    strength_all: "All",
    strength_high: "High",
    strength_medium: "Medium",
    strength_low: "Low",
    suggested_searches: "Suggested searches",
    details: "Details",
    about: "About corpus",
    data: "Data",
    table: "Table",
    download: "Download filtered corpus CSV",
    navigation: "Navigation",
    nav_results: "Search",
    nav_about: "About corpus",
    nav_data: "Data table",
    menu: "Menu",
    language_versions: "Language versions",
    about_title: "What this corpus does",
    headline: "Headline",
    source_excerpt: "Source excerpt",
    source_unavailable: "Source excerpt not available in the corpus.",
    case_type: "Case type",
    shift_types: "Shift types",
    control_source: "Control source",
    source_role: "Source role",
    source_type: "Source type",
    baseline_wording: "Baseline wording",
    language_shifts: "Language shifts",
    main_change: "Main change",
    effect: "Effect",
    control_label: "control",
  },
  KZ: {
    page_title: "Дипломатиялық корпус",
    filters: "Сүзгілер",
    filter_note: "Барлық жазбаны көру үшін сүзгілерді бос қалдырыңыз.",
    search: "Корпустан іздеу",
    search_placeholder: "Оқиға, ел, тақырып, дереккөз немесе кілтсөз бойынша іздеу...",
    topics: "Дипломатиялық тақырыптар",
    all_topics: "",
    evidence: "Дәлел деңгейі",
    all_evidence: "",
    status: "Корпус мәртебесі",
    all_status: "",
    strength: "Маңыздылық бағасы",
    sort: "Нәтижелерді сұрыптау",
    sort_options: { strength_desc: "Ең жоғары баға алдымен", date_desc: "Жаңалары алдымен", date_asc: "Ескілері алдымен", event_id: "Оқиға ID" },
    results: "Нәтижелер",
    results_note: "Төменнен оқиғаны таңдап, қажет тілдегі дереккөзді ашыңыз.",
    no_results: "Бұл сүзгілер бойынша жазба табылмады.",
    no_sources: "Тексерілген тілдік дереккөз сілтемесі жоқ.",
    topic: "Тақырып",
    actors: "Акторлар",
    date: "Күні",
    issue: "Қате аударма / дезинформация ескертпесі",
    issue_changed: "Не өзгерді",
    issue_keywords: "Кілт сөздер",
    publication_date: "Жарияланды",
    strength_all: "Барлығы",
    strength_high: "Жоғары",
    strength_medium: "Орташа",
    strength_low: "Төмен",
    suggested_searches: "Ұсынылған іздеулер",
    details: "Толығырақ",
    about: "Корпус туралы",
    data: "Деректер",
    table: "Кесте",
    download: "Сүзілген корпус CSV файлын жүктеу",
    navigation: "Навигация",
    nav_results: "Іздеу",
    nav_about: "Корпус туралы",
    nav_data: "Деректер кестесі",
    menu: "Мәзір",
    language_versions: "Тілдік нұсқалар",
    about_title: "Корпустың мүмкіндіктері",
    headline: "Тақырып",
    source_excerpt: "Дереккөз үзіндісі",
    source_unavailable: "Корпуста дереккөз үзіндісі жоқ.",
  },
  RU: {
    page_title: "Дипломатический корпус",
    filters: "Фильтры",
    filter_note: "Оставьте фильтры пустыми, чтобы просматривать все записи.",
    search: "Поиск по корпусу",
    search_placeholder: "Ищите по событию, стране, теме, источнику или ключевому слову...",
    topics: "Дипломатические темы",
    all_topics: "",
    evidence: "Уровень доказательности",
    all_evidence: "",
    status: "Статус корпуса",
    all_status: "",
    strength: "Оценка значимости",
    sort: "Сортировка результатов",
    sort_options: { strength_desc: "Сначала сильные", date_desc: "Сначала новые", date_asc: "Сначала старые", event_id: "ID события" },
    results: "Результаты",
    results_note: "Выберите событие ниже и откройте источник на нужном языке.",
    no_results: "По этим фильтрам записей не найдено.",
    no_sources: "Нет проверенной ссылки на источник на этом языке.",
    topic: "Тема",
    actors: "Акторы",
    date: "Дата",
    issue: "Заметка о неверном переводе / дезинформации",
    issue_changed: "Что изменилось",
    issue_keywords: "Ключевые слова",
    publication_date: "Опубликовано",
    strength_all: "Все",
    strength_high: "Высокий",
    strength_medium: "Средний",
    strength_low: "Низкий",
    suggested_searches: "Подсказки поиска",
    details: "Подробнее",
    about: "О корпусе",
    data: "Данные",
    table: "Таблица",
    download: "Скачать отфильтрованный CSV корпуса",
    navigation: "Навигация",
    nav_results: "Поиск",
    nav_about: "О корпусе",
    nav_data: "Таблица данных",
    menu: "Меню",
    language_versions: "Языковые версии",
    about_title: "Возможности корпуса",
    headline: "Заголовок",
    source_excerpt: "Фрагмент источника",
    source_unavailable: "Фрагмент источника в корпусе отсутствует.",
  },
  CN: {
    page_title: "外交语料库",
    filters: "筛选",
    filter_note: "如需浏览全部记录，请将筛选项留空。",
    search: "搜索语料库",
    search_placeholder: "按事件、国家、主题、媒体或关键词搜索...",
    topics: "外交主题",
    all_topics: "",
    evidence: "证据级别",
    all_evidence: "",
    status: "语料状态",
    all_status: "",
    strength: "强度评分",
    sort: "结果排序",
    sort_options: { strength_desc: "强度优先", date_desc: "最新优先", date_asc: "最早优先", event_id: "事件 ID" },
    results: "结果",
    results_note: "在下方选择事件，并打开所需语言的原始来源。",
    no_results: "没有符合当前筛选条件的记录。",
    no_sources: "暂无已核验的对应语言来源链接。",
    topic: "主题",
    actors: "行为体",
    date: "日期",
    issue: "误译 / 虚假信息说明",
    issue_changed: "变化内容",
    issue_keywords: "关键词",
    publication_date: "发布时间",
    strength_all: "全部",
    strength_high: "高",
    strength_medium: "中",
    strength_low: "低",
    suggested_searches: "建议搜索",
    details: "详情",
    about: "关于语料库",
    data: "数据",
    table: "表格",
    download: "下载筛选后的语料 CSV",
    navigation: "导航",
    nav_results: "搜索",
    nav_about: "关于语料库",
    nav_data: "数据表",
    menu: "菜单",
    language_versions: "语言版本",
    about_title: "语料库功能",
    headline: "标题",
    source_excerpt: "来源摘录",
    source_unavailable: "语料库中暂无来源摘录。",
  },
};

const ABOUT_SECTIONS = {
  EN: [
    ["Purpose", "This website is an interactive multilingual corpus for comparing how diplomatic events are described across Kazakh, Russian, English, and Chinese sources. It helps users see where wording, emphasis, attribution, or legal meaning changes between language versions."],
    ["Core capabilities", "Users can search the corpus, filter records by topic, country, evidence level, and strength score, switch the interface language, open verified source links, and compare headlines, excerpts, and framing notes in one view."],
    ["Evidence in each record", "Each entry combines event metadata, countries or actors, language-specific outlets and URLs, short source excerpts, keywords, a strength score, an evidence level, and a mistranslation or disinformation note."],
    ["Analytical use", "The site supports translation studies, discourse analysis, media framing research, political communication, source criticism, and classroom work by keeping multilingual evidence and interpretation visibly separated."],
    ["Scope", "The corpus is a curated research tool, not a live news feed. Its notes identify observable shifts in language and framing based on the listed sources so users can review the evidence themselves."],
  ],
  KZ: [
    ["Мақсаты", "Бұл сайт қазақ, орыс, ағылшын және қытай дереккөздерінде дипломатиялық оқиғалардың қалай сипатталатынын салыстыруға арналған интерактивті көптілді корпус. Ол тілдік нұсқалар арасында сөз қолданысы, екпін, жауапкершілік атрибуциясы немесе құқықтық мағына қалай өзгеретінін көруге көмектеседі."],
    ["Негізгі мүмкіндіктері", "Пайдаланушылар корпустан іздей алады, жазбаларды тақырып, ел, дәлел деңгейі және маңыздылық бағасы бойынша сүзеді, интерфейс тілін ауыстырады, тексерілген дереккөз сілтемелерін ашады және тақырыптарды, үзінділерді, фрейминг ескертпелерін бір көріністе салыстырады."],
    ["Әр жазбадағы дәлелдер", "Әр жазбада оқиға метадеректері, елдер немесе акторлар, тілдік дереккөздер мен URL-дар, қысқа үзінділер, кілт сөздер, маңыздылық бағасы, дәлел деңгейі және қате аударма немесе дезинформация туралы ескертпе беріледі."],
    ["Талдауда қолдану", "Сайт аударматану, дискурс талдауы, медиа фрейминг, саяси коммуникация, дереккөз сыны және оқу жұмыстары үшін пайдалы, себебі көптілді дәлел мен түсіндірмені бөлек әрі қатар көрсетеді."],
    ["Қолдану шегі", "Корпус тікелей жаңалықтар таспасы емес, іріктелген зерттеу құралы. Ескертпелер көрсетілген дереккөздерге сүйеніп, тіл мен фреймингтегі байқалатын өзгерістерді белгілейді, сондықтан пайдаланушы дәлелді өзі тексере алады."],
  ],
  RU: [
    ["Назначение", "Этот сайт представляет собой интерактивный многоязычный корпус для сравнения того, как дипломатические события описываются в казахских, русских, английских и китайских источниках. Он помогает увидеть, где меняются формулировка, акцент, атрибуция ответственности или юридический смысл."],
    ["Основные возможности", "Пользователь может искать по корпусу, фильтровать записи по теме, стране, уровню доказательности и оценке значимости, переключать язык интерфейса, открывать проверенные ссылки и сравнивать заголовки, фрагменты и заметки о фрейминге в одном окне."],
    ["Доказательства в записи", "Каждая запись содержит метаданные события, страны или акторов, источники и URL по языкам, короткие цитатные фрагменты, ключевые слова, оценку значимости, уровень доказательности и заметку о неверном переводе или дезинформации."],
    ["Аналитическое применение", "Сайт поддерживает переводоведение, дискурс-анализ, исследования медиафрейминга, политическую коммуникацию, критику источников и учебную работу, потому что разделяет многоязычные доказательства и аналитическое объяснение."],
    ["Границы", "Корпус является курируемым исследовательским инструментом, а не новостной лентой в реальном времени. Заметки фиксируют наблюдаемые языковые и фрейминговые сдвиги на основе указанных источников, чтобы пользователь мог самостоятельно проверить доказательства."],
  ],
  CN: [
    ["用途", "本网站是一个交互式多语外交语料库，用于比较外交事件在哈萨克语、俄语、英语和中文来源中的表述方式。它帮助用户观察不同语言版本中措辞、重点、责任归因或法律含义的变化。"],
    ["核心功能", "用户可以搜索语料，按主题、国家、证据级别和强度评分筛选记录，切换界面语言，打开已核验的来源链接，并在同一页面比较标题、摘录和框架说明。"],
    ["每条记录的证据", "每条记录包含事件元数据、涉及国家或行为体、各语言来源及 URL、简短来源摘录、关键词、强度评分、证据级别，以及关于误译或虚假信息风险的说明。"],
    ["分析用途", "本网站可支持翻译研究、话语分析、媒体框架研究、政治传播、来源批判和课堂教学，因为它将多语证据与分析说明分开呈现。"],
    ["范围限制", "本语料库是经过整理的研究工具，并非实时新闻流。说明部分依据列出的来源标记可观察到的语言和框架变化，便于用户自行核查证据。"],
  ],
};

const METHODOLOGY_SECTIONS = {
  EN: [
    ["Methodology", "Each case compares one diplomatic event across four language sources. The control source is used as the baseline. Other versions are analyzed for lexical shift, omission, addition, modulation, concretization, generalization, modality shift, agency shift, evidentiality shift, framing shift, or disinformation risk."],
    ["Disclaimer", "The corpus does not claim that every distortion is intentional disinformation. Where intention cannot be proven, the analysis uses the term disinformation risk or framing distortion."],
  ],
  KZ: [
    ["Әдістеме", "Әр кейс бір дипломатиялық оқиғаны төрт тілдегі дереккөз арқылы салыстырады. Бақылау дереккөзі негізгі өлшем ретінде алынады. Басқа нұсқалар лексикалық ауысу, түсіп қалу, қосымша енгізу, модальдық ауысу, агенттік ауысу, дәлелділік ауысуы, фрейминг ауысуы немесе дезинформация әлеуеті тұрғысынан талданады."],
    ["Ескерту", "Корпус әрбір бұрмалау міндетті түрде әдейі жасалған дезинформация деп мәлімдемейді. Ниетті дәлелдеу мүмкін болмаған жағдайда талдауда дезинформация әлеуеті немесе фрейминг бұрмалануы деген термин қолданылады."],
  ],
  RU: [
    ["Методология", "Каждый кейс сравнивает одно дипломатическое событие по четырем языковым источникам. Контрольный источник используется как базовая формулировка. Остальные версии анализируются на лексический сдвиг, пропуск, добавление, модальный сдвиг, сдвиг агентности, сдвиг доказательности, фрейминг или потенциал дезинформации."],
    ["Оговорка", "Корпус не утверждает, что каждое искажение является намеренной дезинформацией. Когда намерение нельзя доказать, анализ использует термины потенциал дезинформации или фрейминговое искажение."],
  ],
  CN: [
    ["方法说明", "每个案例比较同一外交事件在四种语言来源中的表述。控制来源作为基准，其他版本用于分析词汇转换、省略、添加、模态转换、行动者转换、证据性转换、框架转换或虚假信息潜势。"],
    ["免责声明", "本语料库并不声称每一种扭曲都是有意的虚假信息。若无法证明意图，分析将使用“虚假信息潜势”或“框架扭曲”等表述。"],
  ],
};

const HOW_TO_USE_GUIDE = {
  EN: {
    title: "How to use this corpus",
    steps: [
      "Choose an event.",
      "Read the control source.",
      "Compare the four language versions.",
      "Check the \"What changed\" explanation.",
      "Open the original sources for verification.",
    ],
  },
  KZ: {
    title: "Бұл корпусты қалай пайдалану керек",
    steps: [
      "Оқиғаны таңдаңыз.",
      "Бақылау дереккөзін оқыңыз.",
      "Төрт тілдегі нұсқаларды салыстырыңыз.",
      "«Не өзгерді» түсіндірмесін тексеріңіз.",
      "Тексеру үшін түпнұсқа дереккөздерді ашыңыз.",
    ],
  },
  RU: {
    title: "Как пользоваться корпусом",
    steps: [
      "Выберите событие.",
      "Прочитайте контрольный источник.",
      "Сравните версии на четырех языках.",
      "Проверьте объяснение «Что изменилось».",
      "Откройте оригинальные источники для проверки.",
    ],
  },
  CN: {
    title: "如何使用本语料库",
    steps: [
      "选择一个事件。",
      "阅读控制来源。",
      "比较四种语言版本。",
      "查看“发生了什么变化”的解释。",
      "打开原始来源进行核验。",
    ],
  },
};

const CORPUS_STATS_TEXT = {
  EN: {
    title: "Corpus statistics",
    totalCases: "Total cases",
    totalSources: "Total article sources",
    languages: "Languages",
    highStrength: "High-strength cases",
    commonShift: "Most common shift type",
    frequentTopics: "Most frequent topics",
    cases: "cases",
  },
  KZ: {
    title: "Корпус статистикасы",
    totalCases: "Жалпы кейстер",
    totalSources: "Мақала дереккөздерінің саны",
    languages: "Тілдер",
    highStrength: "Жоғары күш көрсеткіші бар кейстер",
    commonShift: "Ең жиі ығысу түрі",
    frequentTopics: "Ең жиі тақырыптар",
    cases: "кейс",
  },
  RU: {
    title: "Статистика корпуса",
    totalCases: "Всего кейсов",
    totalSources: "Всего источников-статей",
    languages: "Языки",
    highStrength: "Кейсы высокой силы",
    commonShift: "Самый частый тип сдвига",
    frequentTopics: "Самые частые темы",
    cases: "кейсов",
  },
  CN: {
    title: "语料库统计",
    totalCases: "案例总数",
    totalSources: "文章来源总数",
    languages: "语言",
    highStrength: "高强度案例",
    commonShift: "最常见的转换类型",
    frequentTopics: "最常见主题",
    cases: "个案例",
  },
};

const ABOUT_PAGE_CONTENT = {
  EN: {
    title: "A multilingual corpus for tracing how diplomatic meaning changes across media languages",
    subtitle: "This corpus compares news coverage of diplomatic and diplomatic-crisis events in English, Kazakh, Russian, and Chinese. It focuses on how wording, attribution, modality, evidence, and framing may change when the same event is reported across different media environments.",
    flowTitle: "Comparison workflow",
    flow: [
      ["Event", "A diplomatic statement, official denial, international crisis, or state-level claim."],
      ["Control source", "A baseline article, official statement, or reliable report used for comparison."],
      ["Language versions", "Kazakh, Russian, English, and Chinese media versions of the same event."],
      ["Shift analysis", "The corpus identifies changes in wording, certainty, blame, agency, and framing."],
      ["Interpretation", "Each case is classified by distortion type and evidence strength."],
    ],
    revealTitle: "What the corpus helps reveal",
    reveal: [
      ["Meaning shifts", "Shows how diplomatic wording can become stronger, softer, narrower, or more accusatory in another language."],
      ["Framing differences", "Shows how the same event may be presented as a warning, threat, accusation, denial, or geopolitical move."],
      ["Evidence and attribution", "Tracks whether media versions present a claim as confirmed fact, allegation, official position, or disputed information."],
      ["Disinformation risk", "Identifies cases where translation, omission, exaggeration, or source framing may mislead readers."],
    ],
    descriptionTitle: "About the Diplomatic Corpus",
    description: [
      "The Diplomatic Corpus is a multilingual research database designed to compare how diplomatic and diplomatic-crisis events are reported across English, Kazakh, Russian, and Chinese media. The corpus focuses on cases where the meaning of an official statement, international event, or state-level claim changes through translation, omission, addition, attribution, modality, or media framing.",
      "Each case is built around one diplomatic event or one clearly defined diplomatic narrative. A control source is used as the baseline for comparison, while other language versions are examined to identify how the event is represented differently. The aim is not only to find direct mistranslation, but also to show how wording choices, headline framing, evidential certainty, and political context can influence public understanding.",
      "The corpus classifies changes according to several analytical categories, including lexical mistranslation, modality shift, agency shift, omission, addition, modulation, concretization, generalization, evidentiality shift, legal-term distortion, ideological framing, and disinformation risk. This structure allows users to see not only that the wording changed, but also what kind of change occurred and why it matters.",
      "The website is intended as both a research tool and an educational resource. It helps students, researchers, translators, and readers compare multilingual media texts, verify source links, and understand how diplomatic discourse may be reshaped in international news coverage.",
    ],
    whyTitle: "Why this matters",
    why: "Diplomatic language is usually careful, indirect, and politically sensitive. Small changes in translation or media framing can create major differences in interpretation. A modal phrase such as \"may,\" \"could,\" or \"cannot be ruled out\" may become a direct accusation. A legal complaint may be reframed as a military threat. An allegation may be presented as confirmed evidence. These shifts can affect how readers understand international conflicts, state responsibility, negotiations, and foreign policy decisions. This corpus makes such changes visible by placing multilingual sources side by side and explaining the specific linguistic or discursive shift in each case.",
    note: "The corpus does not claim that every case represents intentional disinformation. Some cases show direct mistranslation, while others show framing shift, omission, evidentiality change, or disinformation risk. The analysis focuses on the observable difference between source wording and media representation.",
  },
  KZ: {
    title: "Дипломатиялық мағынаның медиа тілдер арасында қалай өзгеретінін бақылауға арналған көптілді корпус",
    subtitle: "Бұл корпус дипломатиялық және дипломатиялық дағдарыс оқиғаларының ағылшын, қазақ, орыс және қытай тілдеріндегі жаңалықтарда қалай берілетінін салыстырады. Негізгі назар бір оқиға әртүрлі медиа ортада жарияланғанда сөз қолданысы, атрибуция, модальдік, дәлелділік және фрейминг қалай өзгеретініне аударылады.",
    flowTitle: "Салыстыру логикасы",
    flow: [
      ["Оқиға", "Дипломатиялық мәлімдеме, ресми терістеу, халықаралық дағдарыс немесе мемлекет деңгейіндегі талап."],
      ["Бақылау дереккөзі", "Салыстыруға негіз болатын базалық мақала, ресми мәлімдеме немесе сенімді есеп."],
      ["Тілдік нұсқалар", "Сол оқиғаның қазақ, орыс, ағылшын және қытай тілдеріндегі медиа нұсқалары."],
      ["Ығысу талдауы", "Корпус сөз, сенімділік, кінә тағу, агенттік және фрейминг өзгерістерін анықтайды."],
      ["Түсіндіру", "Әр кейс бұрмалау түрі және дәлел күші бойынша жіктеледі."],
    ],
    revealTitle: "Корпус нені көрсетеді",
    reveal: [
      ["Мағыналық ығысу", "Дипломатиялық сөз басқа тілде күшейіп, жұмсарып, тарылып немесе айыптау мәніне ие болуы мүмкін екенін көрсетеді."],
      ["Фрейминг айырмашылығы", "Бір оқиға ескерту, қауіп, айыптау, терістеу немесе геосаяси қадам ретінде берілуі мүмкін екенін көрсетеді."],
      ["Дәлел және атрибуция", "Медиа нұсқалар талапты расталған факт, болжам, ресми позиция немесе даулы ақпарат ретінде ұсынатынын бақылайды."],
      ["Дезинформация әлеуеті", "Аударма, түсіріп қалдыру, асыра көрсету немесе дереккөз фреймингі оқырманды шатастыруы мүмкін жағдайларды белгілейді."],
    ],
    descriptionTitle: "Дипломатиялық корпус туралы",
    description: [
      "Дипломатиялық корпус - дипломатиялық және дипломатиялық дағдарыс оқиғаларының ағылшын, қазақ, орыс және қытай медиасында қалай хабарланатынын салыстыруға арналған көптілді зерттеу дерекқоры. Корпус ресми мәлімдеме, халықаралық оқиға немесе мемлекет деңгейіндегі талап мағынасының аударма, түсіріп қалдыру, қосу, атрибуция, модальдік немесе медиа фрейминг арқылы өзгеретін жағдайларына назар аударады.",
      "Әр кейс бір дипломатиялық оқиғаға немесе анық белгіленген дипломатиялық нарративке негізделеді. Бақылау дереккөзі салыстырудың базалық нұсқасы ретінде алынады, ал басқа тілдік нұсқалар оқиғаның қалай өзгеше ұсынылғанын анықтау үшін қаралады. Мақсат тек тікелей қате аударманы табу емес, сондай-ақ сөз таңдауы, тақырып фреймингі, дәлелділік деңгейі және саяси контекст қоғамдық түсінікке қалай әсер ететінін көрсету.",
      "Корпус өзгерістерді лексикалық қате аударма, модальдік ығысу, агенттік ығысу, түсіріп қалдыру, қосу, дәлелділік ығысуы, құқықтық терминнің бұрмалануы, идеологиялық фрейминг, жалған атрибуция және дезинформация әлеуеті сияқты аналитикалық санаттар бойынша жіктейді. Бұл құрылым қолданушыға сөздің өзгергенін ғана емес, қандай өзгеріс болғанын және оның неге маңызды екенін көруге мүмкіндік береді.",
      "Веб-сайт зерттеу құралы әрі білім беру ресурсы ретінде жасалған. Ол студенттерге, зерттеушілерге, аудармашыларға және оқырмандарға көптілді медиа мәтіндерді салыстыруға, дереккөз сілтемелерін тексеруге және дипломатиялық дискурстың халықаралық жаңалықтарда қалай қайта құрылатынын түсінуге көмектеседі.",
    ],
    whyTitle: "Неге бұл маңызды",
    why: "Дипломатиялық тіл әдетте сақ, жанама және саяси тұрғыдан сезімтал болады. Аудармадағы немесе медиа фреймингтегі шағын өзгерістер түсіндіруде үлкен айырмашылық тудыруы мүмкін. \"Мүмкін\", \"ықтимал\" немесе \"жоққа шығаруға болмайды\" сияқты модальдік тіркес тікелей айыптауға айналуы мүмкін. Құқықтық шағым әскери қауіп ретінде берілуі мүмкін. Болжам расталған дәлел ретінде ұсынылуы мүмкін. Мұндай ығысулар оқырмандардың халықаралық қақтығыстарды, мемлекет жауапкершілігін, келіссөздерді және сыртқы саясат шешімдерін түсінуіне әсер етеді. Бұл корпус көптілді дереккөздерді қатар қойып, әр кейстегі нақты тілдік немесе дискурсивтік ығысуды түсіндіру арқылы осындай өзгерістерді көрінетін етеді.",
    note: "Ескерту: корпус әрбір кейс қасақана дезинформацияны білдіреді деп мәлімдемейді. Кейбір кейстер тікелей қате аударманы, ал басқалары фрейминг ығысуын, түсіріп қалдыруды, дәлелділік өзгерісін немесе дезинформация әлеуетін көрсетеді. Талдау дереккөздегі сөз бен медиа репрезентация арасындағы байқалатын айырмашылыққа негізделеді.",
  },
  RU: {
    title: "Многоязычный корпус для отслеживания того, как дипломатический смысл меняется в медиаязыках",
    subtitle: "Корпус сравнивает освещение дипломатических и дипломатико-кризисных событий на английском, казахском, русском и китайском языках. Он показывает, как формулировка, атрибуция, модальность, доказательность и фрейминг могут меняться, когда одно и то же событие описывается в разных медиасредах.",
    flowTitle: "Логика сравнения",
    flow: [
      ["Событие", "Дипломатическое заявление, официальное опровержение, международный кризис или государственное утверждение."],
      ["Контрольный источник", "Базовая статья, официальное заявление или надежный материал, используемый для сравнения."],
      ["Языковые версии", "Казахские, русские, английские и китайские медиаверсии одного события."],
      ["Анализ сдвига", "Корпус выявляет изменения в формулировке, степени уверенности, обвинении, агентности и фрейминге."],
      ["Интерпретация", "Каждый кейс классифицируется по типу искажения и силе доказательности."],
    ],
    revealTitle: "Что помогает выявить корпус",
    reveal: [
      ["Смысловые сдвиги", "Показывает, как дипломатическая формулировка может стать сильнее, мягче, уже или более обвинительной в другом языке."],
      ["Различия фрейминга", "Показывает, как одно событие может быть представлено как предупреждение, угроза, обвинение, отрицание или геополитический шаг."],
      ["Доказательность и атрибуция", "Отслеживает, представляют ли медиа версию как подтвержденный факт, утверждение, официальную позицию или спорную информацию."],
      ["Потенциал дезинформации", "Выявляет случаи, когда перевод, пропуск, преувеличение или фрейминг источника могут вводить читателей в заблуждение."],
    ],
    descriptionTitle: "О Diplomatic Corpus",
    description: [
      "Diplomatic Corpus - это многоязычная исследовательская база данных для сравнения того, как дипломатические и дипломатико-кризисные события освещаются в английских, казахских, русских и китайских медиа. Корпус сосредоточен на случаях, где смысл официального заявления, международного события или государственного утверждения меняется через перевод, пропуск, добавление, атрибуцию, модальность или медиафрейминг.",
      "Каждый кейс построен вокруг одного дипломатического события или четко определенного дипломатического нарратива. Контрольный источник используется как базовая версия для сравнения, а остальные языковые версии анализируются, чтобы определить, как событие представлено иначе. Цель состоит не только в поиске прямой ошибки перевода, но и в том, чтобы показать, как выбор слов, заголовочный фрейминг, степень доказательности и политический контекст влияют на общественное понимание.",
      "Корпус классифицирует изменения по нескольким аналитическим категориям, включая лексическую ошибку перевода, модальный сдвиг, сдвиг агентности, пропуск, добавление, сдвиг доказательности, искажение юридического термина, идеологический фрейминг, ложную атрибуцию и потенциал дезинформации. Такая структура позволяет увидеть не только сам факт изменения формулировки, но и тип изменения и его значение.",
      "Сайт предназначен одновременно как исследовательский инструмент и образовательный ресурс. Он помогает студентам, исследователям, переводчикам и читателям сравнивать многоязычные медиатексты, проверять ссылки на источники и понимать, как дипломатический дискурс может трансформироваться в международном новостном освещении.",
    ],
    whyTitle: "Почему это важно",
    why: "Дипломатический язык обычно осторожен, косвенен и политически чувствителен. Небольшие изменения в переводе или медиафрейминге могут создавать существенные различия в интерпретации. Модальная фраза вроде \"may\", \"could\" или \"cannot be ruled out\" может превратиться в прямое обвинение. Юридическая жалоба может быть переосмыслена как военная угроза. Утверждение может быть представлено как подтвержденное доказательство. Такие сдвиги влияют на то, как читатели понимают международные конфликты, ответственность государств, переговоры и внешнеполитические решения. Корпус делает эти изменения видимыми, размещая многоязычные источники рядом и объясняя конкретный лингвистический или дискурсивный сдвиг в каждом кейсе.",
    note: "Примечание: корпус не утверждает, что каждый кейс представляет собой намеренную дезинформацию. Некоторые кейсы показывают прямую ошибку перевода, другие - фрейминговый сдвиг, пропуск, изменение доказательности или потенциал дезинформации. Анализ сосредоточен на наблюдаемой разнице между формулировкой источника и медиарепрезентацией.",
  },
  CN: {
    title: "用于追踪外交意义如何在不同媒体语言中变化的多语种语料库",
    subtitle: "本语料库比较英语、哈萨克语、俄语和中文媒体对外交及外交危机事件的报道。它关注同一事件在不同媒体环境中被报道时，措辞、归因、情态、证据性和框架如何发生变化。",
    flowTitle: "比较流程",
    flow: [
      ["事件", "外交声明、官方否认、国际危机或国家层面的说法。"],
      ["控制来源", "用于比较的基线文章、官方声明或可靠报道。"],
      ["语言版本", "同一事件的哈萨克语、俄语、英语和中文媒体版本。"],
      ["转变分析", "语料库识别措辞、确定性、责任归因、行动主体和框架的变化。"],
      ["解释", "每个案例按失真类型和证据强度进行分类。"],
    ],
    revealTitle: "语料库有助于揭示什么",
    reveal: [
      ["意义转变", "显示外交措辞在另一种语言中如何变得更强、更弱、更狭窄或更具指控性。"],
      ["框架差异", "显示同一事件如何被呈现为警告、威胁、指控、否认或地缘政治行动。"],
      ["证据与归因", "追踪媒体版本是否将某一说法呈现为已确认事实、指称、官方立场或有争议信息。"],
      ["虚假信息潜势", "识别翻译、省略、夸大或来源框架可能误导读者的案例。"],
    ],
    descriptionTitle: "关于 Diplomatic Corpus",
    description: [
      "Diplomatic Corpus 是一个多语种研究数据库，用于比较英语、哈萨克语、俄语和中文媒体如何报道外交及外交危机事件。语料库重点关注官方声明、国际事件或国家层面说法的意义如何通过翻译、省略、添加、归因、情态或媒体框架发生变化。",
      "每个案例围绕一个外交事件或一个明确定义的外交叙事建立。控制来源被用作比较基线，其他语言版本则用于分析该事件如何被不同地呈现。目标不仅是发现直接误译，也包括展示措辞选择、标题框架、证据确定性和政治语境如何影响公众理解。",
      "语料库按照若干分析类别对变化进行分类，包括词汇误译、情态转变、行动主体转变、省略、添加、证据性转变、法律术语失真、意识形态框架、错误归因和虚假信息潜势。这种结构使用户不仅能看到措辞发生了变化，也能看到变化的类型以及它为什么重要。",
      "本网站既是研究工具，也是教育资源。它帮助学生、研究者、译者和读者比较多语种媒体文本，核验来源链接，并理解外交话语如何在国际新闻报道中被重新塑造。",
    ],
    whyTitle: "为什么这很重要",
    why: "外交语言通常谨慎、间接，并具有政治敏感性。翻译或媒体框架中的细微变化可能造成重大的解释差异。像“可能”“可以”或“不能排除”这样的情态表达可能变成直接指控。法律申诉可能被重新框定为军事威胁。一项指称可能被呈现为已证实证据。这些转变会影响读者如何理解国际冲突、国家责任、谈判和外交政策决定。本语料库通过并列展示多语种来源，并解释每个案例中的具体语言或话语转变，使这些变化变得可见。",
    note: "注：本语料库并不声称每个案例都代表有意的虚假信息。有些案例显示直接误译，另一些则显示框架转变、省略、证据性变化或虚假信息潜势。分析重点是来源措辞与媒体呈现之间可观察到的差异。",
  },
};

function storedValue(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function storeValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The site still works if the browser blocks local storage.
  }
}

const state = {
  rows: [],
  filtered: [],
  topicValues: [],
  countryValues: [],
  selectedTopic: "",
  selectedCountry: "",
  lang: storedValue("uiLanguage", "EN"),
  theme: storedValue("theme", "light"),
  page: "search",
  sortMode: storedValue("sortMode", "strength_desc"),
  sidebarHidden: false,
  mobileViewport: false,
  globeRotation: { lon: -35, lat: -8 },
  globeModalOpen: false,
  hoveredCountry: "",
};

const dataTableColumns = [
  { label: "ID", className: "table-id-cell", render: (row) => escapeHtml(row["Event ID"]) },
  { label: "Event", className: "table-event-cell", render: (row) => escapeHtml(row["Event Title"]) },
  { label: "Date", render: (row) => escapeHtml(row.Date) },
  { label: "Topic", render: (row) => escapeHtml(row["Main Diplomatic Topic"]) },
  { label: "Shift", className: "table-shift-cell", render: (row) => escapeHtml(shiftSummary(row)) },
  { label: "Strength", render: (row) => renderTableStrength(row) },
  { label: "Control", render: (row) => escapeHtml(row["Control Language"]) },
  { label: "Sources", className: "table-sources-cell", render: (row) => compactTableSourceLinks(row) },
];

function text(value) {
  return value == null ? "" : String(value).trim();
}

function displayCaseType(row) {
  return text(row["Case Type"]);
}

function shiftSummary(row) {
  return [displayCaseType(row), text(row["Shift Types"])].filter(Boolean).join(" - ");
}

function escapeHtml(value) {
  return text(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  })[char]);
}

function debounce(callback, delay = 150) {
  let timeoutId;
  return (...args) => {
    window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => callback(...args), delay);
  };
}

function t(key) {
  return UI_TEXT[state.lang]?.[key] ?? UI_TEXT.EN[key] ?? key;
}

function parseCsv(raw) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < raw.length; i += 1) {
    const char = raw[i];
    const next = raw[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }

  const cleanHeader = (value) => text(value).replace(/^\uFEFF/, "");
  const headerIndex = rows.findIndex((candidate) => cleanHeader(candidate[0]) === "Event ID");
  if (headerIndex < 0) {
    throw new Error("Corpus data could not be read.");
  }
  const headers = rows[headerIndex].map(cleanHeader);
  return rows.slice(headerIndex + 1).filter((candidate) => candidate.some(text)).map((candidate) => {
    const item = {};
    headers.forEach((header, index) => {
      item[header] = text(candidate[index]);
    });
    return item;
  });
}

function isGenericUrl(url) {
  const clean = text(url).toLowerCase();
  return clean.includes("/search") || clean.includes("search_results");
}

function languageUrlIsCredible(code, url) {
  const clean = text(url).toLowerCase();
  return /^https?:\/\/[^\s<>"']+$/i.test(clean) && !isGenericUrl(clean);
}

function normalizedText(value) {
  return text(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function strengthValue(row) {
  const value = Number.parseFloat(row["Strength 1-10"]);
  if (!Number.isFinite(value)) return 0;
  return clamp(value, 0, 10);
}

function dateValue(value) {
  const time = Date.parse(text(value));
  return Number.isFinite(time) ? time : 0;
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 640px)").matches;
}

function rowHaystack(row) {
  return normalizedText(Object.values(row).join(" "));
}

function tokenMatchesHaystack(token, haystack) {
  if (!token) return true;
  if (haystack.includes(token)) return true;
  if (token.length < 4) return false;
  return haystack.split(/\s+/).some((word) => word.length >= 4 && (
    word.includes(token) || token.includes(word)
  ));
}

function rowMatchesSearch(row, query) {
  const tokens = normalizedText(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const haystack = rowHaystack(row);
  return tokens.every((token) => tokenMatchesHaystack(token, haystack));
}

function uniqueList(values) {
  const seen = new Set();
  return values.map(text).filter(Boolean).filter((value) => {
    const key = value.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function parseIssueNote(raw) {
  const note = text(raw).replace(/\s*\|\s*Effect on reader:\s*.*?(?=\s*\|\s*(?:What changed|Type|Keywords):|$)/gi, "").trim();
  const matches = [...note.matchAll(/(?:^|\s*\|\s*)(Type|What changed|Keywords):\s*/gi)];
  if (!matches.length) return { type: "", changed: note, keywords: [] };

  const parsed = { type: "", changed: "", keywords: [] };
  matches.forEach((match, index) => {
    const label = match[1].toLowerCase();
    const start = match.index + match[0].length;
    const end = index + 1 < matches.length ? matches[index + 1].index : note.length;
    const value = note.slice(start, end).replace(/\s*\|\s*$/, "").trim();
    if (label === "type") parsed.type = value;
    if (label === "what changed") parsed.changed = value;
    if (label === "keywords") parsed.keywords = value.split(/[;+]/).map(text).filter(Boolean);
  });
  return parsed;
}

function splitChangeItems(value) {
  return text(value)
    .split(/(?<=[.!?。！？])\s+(?=[A-ZА-ЯӘҒҚҢӨҰҮҺІа-яәғқңөұүһі\u4e00-\u9fff])/u)
    .map((item) => item.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function issueKeywordsForRow(row, parsed = parseIssueNote(row["Mistranslation / Disinformation Issue"])) {
  const explicit = text(row.Keywords).split(/[;+]/).map(text).filter(Boolean);
  const fromType = text(parsed.type).split(/[;+]/).map(text).filter(Boolean);
  const fromTopic = text(row["Main Diplomatic Topic"]).split(/[;+]/).map(text).filter(Boolean);
  const fromShiftTypes = text(row["Shift Types"]).split(/[;+]/).map(text).filter(Boolean);
  const fromCaseType = displayCaseType(row).split(/[;+]/).map(text).filter(Boolean);
  return uniqueList([...explicit, ...fromType, ...fromTopic, ...fromShiftTypes, ...fromCaseType]).slice(0, 10);
}

function countryHaystack(row) {
  return COUNTRY_SEARCH_FIELDS.map((field) => text(row[field])).join(" ").toLowerCase();
}

function countryMatchesRow(row, country) {
  if (!country) return true;
  const item = COUNTRY_INDEX.find((candidate) => candidate.name === country);
  if (!item) return true;
  const haystack = ` ${countryHaystack(row)} `;
  return item.aliases.some((alias) => haystack.includes(alias.toLowerCase()));
}

function countriesForRow(row) {
  return COUNTRY_INDEX
    .filter((country) => countryMatchesRow(row, country.name))
    .map((country) => country.name);
}

function countedValues(column) {
  const counts = new Map();
  state.rows.forEach((row) => {
    const value = text(row[column]);
    if (!value) return;
    counts.set(value, (counts.get(value) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function countedCountries() {
  return COUNTRY_INDEX
    .map((country) => ({
      ...country,
      count: state.rows.filter((row) => countryMatchesRow(row, country.name)).length,
    }))
    .filter((country) => country.count > 0)
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function countCountryRows(countryName) {
  return state.rows.filter((row) => countryMatchesRow(row, countryName)).length;
}

function globeCountries() {
  if (state.countryValues.length) return state.countryValues;
  return COUNTRY_INDEX.map((country) => ({
    ...country,
    count: countCountryRows(country.name),
  })).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function localizedValue(row, field) {
  const config = LANGUAGES[state.lang] || LANGUAGES.EN;
  return text(row[config[field]]) || text(row[LANGUAGES.EN[field]]) || text(row["Event Title"]);
}

function sourceLinks(row) {
  const order = [state.lang, ...Object.keys(LANGUAGES).filter((code) => code !== state.lang)];
  const links = order.map((code) => languageSourceLink(row, code)).filter(Boolean);

  return links.length ? links.join("") : `<span class="missing-source">${escapeHtml(t("no_sources"))}</span>`;
}

function languageSourceLink(row, code) {
  const config = LANGUAGES[code];
  const url = text(row[config.url]);
  if (!languageUrlIsCredible(code, url)) return "";
  let outlet = text(row[config.outlet]);
  if (outlet.toLowerCase().includes("source / equivalent")) outlet = "";
  const label = outlet ? `${LANGUAGE_LABELS[code]} - ${outlet}` : LANGUAGE_LABELS[code];
  return `<a class="source-link ${code.toLowerCase()}-source" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(label)}</a>`;
}

function languageEvidenceCard(row, code, config) {
  const headline = text(row[config.title]) || "-";
  const excerpt = text(row[config.text]) || t("source_unavailable");
  const published = text(row[config.publicationDate]);
  const role = text(row[config.sourceRole]);
  const sourceType = text(row[config.sourceType]);
  const sourceLink = languageSourceLink(row, code);
  return `
    <div class="language-version" style="border-top-color: ${config.accent};">
      <div class="language-version-head">
        <h4 style="color: ${config.accent};">${escapeHtml(LANGUAGE_LABELS[code])}</h4>
        <div class="source-meta-pills">
          ${role ? renderSourcePill(role, "role") : ""}
          ${sourceType ? renderSourcePill(sourceType, "type") : ""}
        </div>
      </div>
      <p class="evidence-label">${escapeHtml(t("headline"))}</p>
      <p class="language-headline">${escapeHtml(headline)}</p>
      ${published ? `<p class="evidence-label">${escapeHtml(t("publication_date"))}</p><p class="language-date">${escapeHtml(published)}</p>` : ""}
      <p class="evidence-label">${escapeHtml(t("source_excerpt"))}</p>
      <p class="language-excerpt">${escapeHtml(excerpt)}</p>
      ${sourceLink ? `<div class="language-source-row">${sourceLink}</div>` : ""}
    </div>
  `;
}

function renderStructuredShiftNote(row) {
  const control = text(row["Control Language"]) || "EN";
  const baseline = text(row["Baseline Wording"]);
  const baselineLabel = text(row["Baseline Source Label"]) || `${LANGUAGE_LABELS[control] || control} ${t("control_label")}`;
  const shifts = Object.entries(LANGUAGES).map(([code]) => {
    const wording = text(row[`${code} Shift Wording`]) || text(row[LANGUAGES[code].text]);
    const isControl = code === control;
    return `
      <div class="shift-item${isControl ? " control" : ""}">
        <span>${escapeHtml(LANGUAGE_LABELS[code])}${isControl ? ` (${escapeHtml(t("control_label"))})` : ""}</span>
        <p>${escapeHtml(wording || t("source_unavailable"))}</p>
      </div>
    `;
  }).join("");
  return `
    <div class="shift-evidence">
      <div class="shift-block baseline">
        <span>${escapeHtml(t("baseline_wording"))}</span>
        <p><strong>${escapeHtml(baselineLabel)}:</strong> ${escapeHtml(baseline || t("source_unavailable"))}</p>
      </div>
      <div class="shift-block">
        <span>${escapeHtml(t("language_shifts"))}</span>
        <div class="shift-grid">${shifts}</div>
      </div>
      <div class="shift-block compact">
        <span>${escapeHtml(t("main_change"))}</span>
        <p>${escapeHtml(text(row["Main Change"]) || text(row["Shift Types"]))}</p>
      </div>
      <div class="shift-block compact">
        <span>${escapeHtml(t("effect"))}</span>
        <p>${escapeHtml(text(row["Analytical Effect"]) || text(row["Case Type"]))}</p>
      </div>
    </div>
  `;
}

function renderIssueNote(row) {
  const parsed = parseIssueNote(row["Mistranslation / Disinformation Issue"]);
  const changed = splitChangeItems(parsed.changed || row["Mistranslation / Disinformation Issue"]);
  const changeHtml = changed.length
    ? `<ul class="issue-change-list">${changed.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : `<p>-</p>`;
  const keywords = issueKeywordsForRow(row, parsed);
  const keywordHtml = keywords.length
    ? `<div class="issue-keywords"><span>${escapeHtml(t("issue_keywords"))}</span><div>${keywords.map((keyword) => `<mark>${escapeHtml(keyword)}</mark>`).join("")}</div></div>`
    : "";

  return `
    <div class="issue-note">
      <div class="issue-note-heading">${escapeHtml(t("issue"))}</div>
      ${renderStructuredShiftNote(row)}
      <div class="issue-note-row issue-note-change"><span>${escapeHtml(t("issue_changed"))}</span>${changeHtml}</div>
      ${keywordHtml}
    </div>
  `;
}

function renderCaseBadge(row) {
  const value = displayCaseType(row);
  if (!value) return "";
  return `<span class="case-badge">${escapeHtml(value)}</span>`;
}

function currentStrengthRange() {
  const min = Number(document.getElementById("strengthMin").value || 0);
  const max = Number(document.getElementById("strengthMax").value || 10);
  return [Math.min(min, max), Math.max(min, max)];
}

function setStrengthRange(min, max) {
  document.getElementById("strengthMin").value = String(min);
  document.getElementById("strengthMax").value = String(max);
  updateStrengthControls();
  applyFilters();
}

function updateStrengthControls() {
  const [min, max] = currentStrengthRange();
  const label = document.getElementById("strengthRangeText");
  if (label) label.textContent = `${min}-${max}`;
  document.querySelectorAll(".strength-chip").forEach((button) => {
    button.textContent = t(button.dataset.i18n || "");
    button.classList.toggle(
      "active",
      Number(button.dataset.strengthMin) === min && Number(button.dataset.strengthMax) === max,
    );
  });
}

function normalizeCorpusRows(rows) {
  if (!Array.isArray(rows)) return [];
  return rows.map((row) => {
    const item = {};
    Object.entries(row || {}).forEach(([key, value]) => {
      item[text(key).replace(/^\uFEFF/, "")] = text(value);
    });
    item.Keywords = issueKeywordsForRow(item).join("; ");
    return item;
  }).filter((row) => text(row["Event ID"]) || text(row["Event Title"]));
}

function renderTopicOptions() {
  const container = document.getElementById("topicOptions");
  const query = text(document.getElementById("topicSearch").value).toLowerCase();
  const visibleTopics = state.topicValues.filter(([value]) => value.toLowerCase().includes(query));
  const allButton = `
    <button class="topic-option${state.selectedTopic ? "" : " active"}" type="button" data-topic="">
      <span>All topics</span>
      <span class="option-count">${state.rows.length}</span>
    </button>
  `;
  container.innerHTML = allButton + visibleTopics.map(([value, count]) => `
    <button class="topic-option${state.selectedTopic === value ? " active" : ""}" type="button" data-topic="${escapeHtml(value)}">
      <span>${escapeHtml(value)}</span>
      <span class="option-count">${count}</span>
    </button>
  `).join("");
  container.querySelectorAll(".topic-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedTopic = button.dataset.topic || "";
      closeTopicPopover();
      updateTopicSummary();
      applyFilters();
    });
  });
}

function updateTopicSummary() {
  document.getElementById("topicToggleText").textContent = state.selectedTopic || "All topics";
}

function openTopicPopover() {
  document.getElementById("topicPopover").hidden = false;
  document.getElementById("topicToggle").setAttribute("aria-expanded", "true");
  document.getElementById("topicSearch").focus();
}

function closeTopicPopover() {
  document.getElementById("topicPopover").hidden = true;
  document.getElementById("topicToggle").setAttribute("aria-expanded", "false");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function toRad(value) {
  return (value * Math.PI) / 180;
}

function countryCoordinates(country) {
  const coordinates = COUNTRY_COORDINATES[country.name];
  if (coordinates) return coordinates;
  const x = Number.parseFloat(country.x);
  const y = Number.parseFloat(country.y);
  return {
    lat: Number.isFinite(y) ? 90 - (y / 100) * 180 : 0,
    lon: Number.isFinite(x) ? (x / 100) * 360 - 180 : 0,
  };
}

function focusGlobeCountry(countryName) {
  const country = COUNTRY_INDEX.find((candidate) => candidate.name === countryName);
  if (!country) return;
  const coordinates = countryCoordinates(country);
  state.globeRotation.lon = -coordinates.lon;
  state.globeRotation.lat = clamp(coordinates.lat, -58, 58);
}

function prepareGlobeCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const size = Math.min(rect.width || canvas.width, rect.height || rect.width || canvas.height);
  if (!size || size < 40) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const pixelSize = Math.round(size * dpr);
  if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
    canvas.width = pixelSize;
    canvas.height = pixelSize;
  }
  const context = canvas.getContext("2d");
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  return {
    context,
    size,
    cx: size / 2,
    cy: size / 2,
    radius: size * 0.465,
  };
}

function projectPoint(lat, lon, bounds, radiusScale = 0.94) {
  const phi = toRad(lat);
  const lambda = toRad(lon + state.globeRotation.lon);
  const cosPhi = Math.cos(phi);
  const x = cosPhi * Math.sin(lambda);
  const y = Math.sin(phi);
  const z = cosPhi * Math.cos(lambda);
  const tilt = toRad(state.globeRotation.lat);
  const rotatedY = y * Math.cos(tilt) - z * Math.sin(tilt);
  const rotatedZ = y * Math.sin(tilt) + z * Math.cos(tilt);
  const scale = bounds.radius * radiusScale;
  return {
    x: bounds.cx + x * scale,
    y: bounds.cy - rotatedY * scale,
    z: rotatedZ,
  };
}

function drawProjectedPolyline(context, bounds, points, color, width) {
  let drawing = false;
  context.beginPath();
  points.forEach(([lat, lon]) => {
    const point = projectPoint(lat, lon, bounds);
    if (point.z < -0.03) {
      drawing = false;
      return;
    }
    if (!drawing) {
      context.moveTo(point.x, point.y);
      drawing = true;
    } else {
      context.lineTo(point.x, point.y);
    }
  });
  context.strokeStyle = color;
  context.lineWidth = width;
  context.stroke();
}

function drawGlobeGrid(context, bounds, key) {
  const color = key === "large" ? "rgba(255, 255, 255, 0.2)" : "rgba(255, 255, 255, 0.16)";
  for (let lat = -60; lat <= 60; lat += 30) {
    const points = [];
    for (let lon = -180; lon <= 180; lon += 4) points.push([lat, lon]);
    drawProjectedPolyline(context, bounds, points, color, key === "large" ? 1.1 : 0.8);
  }
  for (let lon = -150; lon <= 180; lon += 30) {
    const points = [];
    for (let lat = -80; lat <= 80; lat += 4) points.push([lat, lon]);
    drawProjectedPolyline(context, bounds, points, color, key === "large" ? 1.1 : 0.8);
  }
}

function drawCountryShape(context, bounds, country, polygon, key) {
  const coordinates = countryCoordinates(country);
  const center = projectPoint(coordinates.lat, coordinates.lon, bounds, 0.92);
  if (center.z < -0.12) return;

  const points = polygon.map(([lat, lon]) => projectPoint(lat, lon, bounds, 0.92));
  const visiblePoints = points.filter((point) => point.z > -0.14);
  if (visiblePoints.length < Math.max(3, Math.floor(points.length * 0.45))) return;

  const isActive = state.selectedCountry === country.name;
  const isLarge = key === "large";
  context.beginPath();
  let started = false;
  points.forEach((point) => {
    if (point.z < -0.14) return;
    if (!started) {
      context.moveTo(point.x, point.y);
      started = true;
    } else {
      context.lineTo(point.x, point.y);
    }
  });
  if (!started) return;
  context.closePath();
  context.fillStyle = isActive ? "rgba(248, 113, 113, 0.74)" : "rgba(250, 204, 21, 0.62)";
  context.strokeStyle = isActive ? "#fee2e2" : "#fef3c7";
  context.lineWidth = isLarge ? 1.65 : 1.1;
  context.shadowColor = isActive ? "rgba(248, 113, 113, 0.45)" : "rgba(250, 204, 21, 0.34)";
  context.shadowBlur = isLarge ? 13 : 8;
  context.fill();
  context.shadowBlur = 0;
  context.stroke();
}

function countryBoundaryPolygons(country) {
  return window.COUNTRY_BOUNDARIES?.[country.name] || COUNTRY_SHAPES[country.name] || [];
}

function drawCountryShapes(context, bounds, key) {
  context.save();
  context.beginPath();
  context.arc(bounds.cx, bounds.cy, bounds.radius, 0, Math.PI * 2);
  context.clip();
  globeCountries().forEach((country) => {
    const polygons = countryBoundaryPolygons(country);
    if (!polygons.length) return;
    polygons.forEach((polygon) => drawCountryShape(context, bounds, country, polygon, key));
  });
  context.restore();
}

function drawGlobeBase(context, bounds, key) {
  context.clearRect(0, 0, bounds.size, bounds.size);
  const shadow = context.createRadialGradient(
    bounds.cx - bounds.radius * 0.45,
    bounds.cy - bounds.radius * 0.5,
    bounds.radius * 0.08,
    bounds.cx,
    bounds.cy,
    bounds.radius * 1.16,
  );
  shadow.addColorStop(0, "#7dd3fc");
  shadow.addColorStop(0.36, "#2563eb");
  shadow.addColorStop(0.72, "#0f766e");
  shadow.addColorStop(1, "#020617");

  context.beginPath();
  context.arc(bounds.cx, bounds.cy, bounds.radius, 0, Math.PI * 2);
  context.fillStyle = shadow;
  context.fill();

  context.save();
  context.beginPath();
  context.arc(bounds.cx, bounds.cy, bounds.radius, 0, Math.PI * 2);
  context.clip();
  drawGlobeGrid(context, bounds, key);
  context.restore();

  const glow = context.createRadialGradient(
    bounds.cx - bounds.radius * 0.4,
    bounds.cy - bounds.radius * 0.52,
    0,
    bounds.cx,
    bounds.cy,
    bounds.radius,
  );
  glow.addColorStop(0, "rgba(255, 255, 255, 0.38)");
  glow.addColorStop(0.36, "rgba(255, 255, 255, 0.08)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  context.beginPath();
  context.arc(bounds.cx, bounds.cy, bounds.radius, 0, Math.PI * 2);
  context.fillStyle = glow;
  context.fill();

  context.beginPath();
  context.arc(bounds.cx, bounds.cy, bounds.radius, 0, Math.PI * 2);
  context.strokeStyle = "rgba(255, 255, 255, 0.5)";
  context.lineWidth = key === "large" ? 2 : 1.35;
  context.stroke();
}

function roundRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.lineTo(x + width - radius, y);
  context.quadraticCurveTo(x + width, y, x + width, y + radius);
  context.lineTo(x + width, y + height - radius);
  context.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  context.lineTo(x + radius, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - radius);
  context.lineTo(x, y + radius);
  context.quadraticCurveTo(x, y, x + radius, y);
  context.closePath();
}

function spreadProjectedPins(entries, key) {
  const minDistance = key === "large" ? 34 : 22;
  const spreadAmount = key === "large" ? 17 : 9;
  const adjusted = entries.map((entry) => ({
    ...entry,
    drawX: entry.point.x,
    drawY: entry.point.y,
  }));

  for (let pass = 0; pass < 5; pass += 1) {
    for (let i = 0; i < adjusted.length; i += 1) {
      for (let j = i + 1; j < adjusted.length; j += 1) {
        const first = adjusted[i];
        const second = adjusted[j];
        const dx = second.drawX - first.drawX;
        const dy = second.drawY - first.drawY;
        const distance = Math.hypot(dx, dy) || 1;
        if (distance >= minDistance) continue;
        const push = (minDistance - distance) / 2;
        const ux = dx / distance;
        const uy = dy / distance;
        first.drawX -= ux * push;
        first.drawY -= uy * push;
        second.drawX += ux * push;
        second.drawY += uy * push;
      }
    }
  }

  return adjusted.map((entry) => {
    const maxOffset = spreadAmount * 2.6;
    const dx = clamp(entry.drawX - entry.point.x, -maxOffset, maxOffset);
    const dy = clamp(entry.drawY - entry.point.y, -maxOffset, maxOffset);
    return {
      ...entry,
      drawX: entry.point.x + dx,
      drawY: entry.point.y + dy,
    };
  });
}

function drawGlobeTooltip(context, bounds, entry, key) {
  const label = `${entry.country.name} (${entry.country.count})`;
  context.font = `${key === "large" ? 14 : 11}px Inter, system-ui, sans-serif`;
  const metrics = context.measureText(label);
  const labelWidth = metrics.width + 16;
  const labelHeight = key === "large" ? 27 : 21;
  const labelX = clamp(entry.drawX + 14, 8, bounds.size - labelWidth - 8);
  const labelY = clamp(entry.drawY - labelHeight - 10, 8, bounds.size - labelHeight - 8);
  roundRect(context, labelX, labelY, labelWidth, labelHeight, 9);
  context.fillStyle = "rgba(15, 23, 42, 0.88)";
  context.fill();
  context.fillStyle = "#ffffff";
  context.fillText(label, labelX + 8, labelY + labelHeight - 8);
}

function drawCountryPins(context, bounds, key) {
  globePins[key] = [];
  const projected = spreadProjectedPins(globeCountries()
    .map((country, rank) => {
      const coordinates = countryCoordinates(country);
      return { country, rank, point: projectPoint(coordinates.lat, coordinates.lon, bounds) };
    })
    .filter((entry) => entry.point.z > -0.05)
    .sort((a, b) => a.point.z - b.point.z), key);

  let tooltipEntry = null;

  projected.forEach((entry) => {
    const isActive = state.selectedCountry === entry.country.name;
    const isHovered = state.hoveredCountry === entry.country.name;
    const depth = clamp((entry.point.z + 1) / 2, 0.36, 1);
    const pinRadius = (key === "large" ? 6.2 : 4.8) * depth + (isActive || isHovered ? 2.2 : 0);
    const drawX = entry.drawX;
    const drawY = entry.drawY;
    globePins[key].push({
      country: entry.country,
      x: drawX,
      y: drawY,
      radius: Math.max(key === "large" ? 20 : 16, pinRadius * 3),
    });

    const hasOffset = Math.hypot(drawX - entry.point.x, drawY - entry.point.y) > 2;
    if (hasOffset) {
      context.beginPath();
      context.moveTo(entry.point.x, entry.point.y);
      context.lineTo(drawX, drawY);
      context.strokeStyle = "rgba(255, 255, 255, 0.52)";
      context.lineWidth = 1;
      context.stroke();
    }

    context.beginPath();
    context.arc(drawX, drawY, pinRadius + (key === "large" ? 6 : 4), 0, Math.PI * 2);
    context.fillStyle = isActive ? "rgba(248, 113, 113, 0.34)" : "rgba(251, 191, 36, 0.22)";
    context.fill();

    context.beginPath();
    context.arc(drawX, drawY, pinRadius, 0, Math.PI * 2);
    context.fillStyle = isActive ? "#ef4444" : isHovered ? "#22c55e" : "#fbbf24";
    context.fill();
    context.lineWidth = key === "large" ? 2.2 : 1.7;
    context.strokeStyle = "#ffffff";
    context.stroke();

    context.beginPath();
    context.arc(drawX, drawY, Math.max(1.6, pinRadius * 0.34), 0, Math.PI * 2);
    context.fillStyle = "#111827";
    context.fill();

    if (isHovered || isActive) {
      tooltipEntry = { ...entry, drawX, drawY };
    }
  });

  if (tooltipEntry) drawGlobeTooltip(context, bounds, tooltipEntry, key);
}

function drawGlobe(key) {
  const canvas = document.getElementById(GLOBE_CANVASES[key]);
  if (!canvas) return;
  const bounds = prepareGlobeCanvas(canvas);
  if (!bounds) return;
  drawGlobeBase(bounds.context, bounds, key);
  drawCountryShapes(bounds.context, bounds, key);
  drawCountryPins(bounds.context, bounds, key);
}

function renderGlobe() {
  drawGlobe("small");
  if (state.globeModalOpen) drawGlobe("large");
}

function selectCountry(country) {
  state.selectedCountry = state.selectedCountry === country ? "" : country;
  if (state.selectedCountry) focusGlobeCountry(state.selectedCountry);
  renderCountryOptions();
  renderGlobe();
  renderGlobeLegend();
  updateRegionSummary();
  setPage("search");
  applyFilters();
}

function renderCountryOptions() {
  const container = document.getElementById("countryOptions");
  const query = text(document.getElementById("countrySearch").value).toLowerCase();
  const countries = globeCountries().filter((country) => country.name.toLowerCase().includes(query));
  const allButton = `
    <button class="country-option${state.selectedCountry ? "" : " active"}" type="button" data-country="">
      <span>All countries</span>
      <span class="option-count">${state.rows.length}</span>
    </button>
  `;
  container.innerHTML = allButton + countries.map((country) => `
    <button class="country-option${state.selectedCountry === country.name ? " active" : ""}" type="button" data-country="${escapeHtml(country.name)}">
      <span>${escapeHtml(country.name)}</span>
      <span class="option-count">${country.count}</span>
    </button>
  `).join("");
  container.querySelectorAll(".country-option").forEach((button) => {
    button.addEventListener("click", () => {
      selectCountry(button.dataset.country || "");
    });
  });
}

function renderGlobeLegend() {
  const container = document.getElementById("globeCountryLegend");
  if (!container) return;
  container.innerHTML = globeCountries().map((country) => `
    <button class="globe-country-button${state.selectedCountry === country.name ? " active" : ""}" type="button" data-country="${escapeHtml(country.name)}">
      <span>${escapeHtml(country.name)}</span>
      <span>${country.count} article${country.count === 1 ? "" : "s"}</span>
    </button>
  `).join("");
  container.querySelectorAll(".globe-country-button").forEach((button) => {
    button.addEventListener("click", () => {
      selectCountry(button.dataset.country || "");
      closeGlobeModal();
    });
  });
}

function updateRegionSummary() {
  const label = state.selectedCountry || "All countries";
  const count = state.selectedCountry
    ? state.rows.filter((row) => countryMatchesRow(row, state.selectedCountry)).length
    : state.rows.length;
  const summary = state.rows.length
    ? `${label} - ${count} related article${count === 1 ? "" : "s"}`
    : "Corpus data is loading. Country markers are ready.";
  document.getElementById("selectedRegion").textContent = summary;
  const largeSummary = document.getElementById("selectedRegionLarge");
  if (largeSummary) largeSummary.textContent = summary;
}

function fillFilterOptions() {
  state.topicValues = countedValues("Main Diplomatic Topic");
  state.countryValues = countedCountries();
  if (state.selectedTopic && !state.topicValues.some(([value]) => value === state.selectedTopic)) {
    state.selectedTopic = "";
  }
  if (state.selectedCountry && !state.countryValues.some((country) => country.name === state.selectedCountry)) {
    state.selectedCountry = "";
  }
  renderTopicOptions();
  updateTopicSummary();
  renderCountryOptions();
  renderGlobe();
  renderGlobeLegend();
  updateRegionSummary();
}

function updateSortButtons() {
  const labels = t("sort_options");
  document.querySelectorAll(".sort-chip").forEach((button) => {
    const mode = button.dataset.sort || "strength_desc";
    button.textContent = labels[mode] || mode;
    button.classList.toggle("active", state.sortMode === mode);
  });
}

function setSortMode(mode) {
  state.sortMode = mode || "strength_desc";
  storeValue("sortMode", state.sortMode);
  updateSortButtons();
  applyFilters();
}

function applyFilters() {
  const query = text(document.getElementById("searchInput").value);
  const [minStrength, maxStrength] = currentStrengthRange();

  state.filtered = state.rows.filter((row) => {
    const strength = strengthValue(row);
    return rowMatchesSearch(row, query)
      && (!state.selectedTopic || state.selectedTopic === row["Main Diplomatic Topic"])
      && countryMatchesRow(row, state.selectedCountry)
      && strength >= minStrength
      && strength <= maxStrength;
  });

  sortRows();
  updateStrengthControls();
  renderCurrentView();
}

function sortRows() {
  const sortMode = state.sortMode || "strength_desc";
  state.filtered.sort((a, b) => {
    if (sortMode === "strength_desc") {
      return strengthValue(b) - strengthValue(a)
        || dateValue(b.Date) - dateValue(a.Date);
    }
    if (sortMode === "date_desc") return dateValue(b.Date) - dateValue(a.Date);
    if (sortMode === "date_asc") return dateValue(a.Date) - dateValue(b.Date);
    return text(a["Event ID"]).localeCompare(text(b["Event ID"]));
  });
}

function suggestionValues() {
  const seeds = ["Ukraine", "Kazakhstan", "biolabs", "Crimea", "NATO", "disinformation"];
  const counts = new Map();
  const add = (value, weight = 1) => {
    const clean = text(value);
    if (!clean || clean.length > 34) return;
    const key = clean.toLowerCase();
    counts.set(key, { label: clean, count: (counts.get(key)?.count || 0) + weight });
  };
  seeds.forEach((seed) => add(seed, 10));
  state.rows.forEach((row) => {
    countriesForRow(row).forEach((country) => add(country, 3));
    text(row.Keywords).split(/[;+]/).forEach((keyword) => add(keyword, 2));
    Object.values(LANGUAGES).forEach((config) => add(row[config.outlet], 1));
  });
  return [...counts.values()]
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    .map((item) => item.label)
    .slice(0, 18);
}

function searchSuggestionButtons(values) {
  return values.map((value) => `
    <button type="button" class="search-chip" data-query="${escapeHtml(value)}">${escapeHtml(value)}</button>
  `).join("");
}

function applySuggestedSearch(query) {
  const input = document.getElementById("searchInput");
  input.value = query;
  input.focus();
  applyFilters();
}

function bindSuggestionButtons(scope = document) {
  scope.querySelectorAll(".search-chip").forEach((button) => {
    button.addEventListener("click", () => applySuggestedSearch(button.dataset.query || button.textContent));
  });
}

function renderSearchSuggestions() {
  const container = document.getElementById("suggestedSearches");
  if (!container || !state.rows.length) return;
  container.innerHTML = `
    <span>${escapeHtml(t("suggested_searches"))}</span>
    <div>${searchSuggestionButtons(suggestionValues().slice(0, 10))}</div>
  `;
  bindSuggestionButtons(container);
}

function renderResults() {
  const list = document.getElementById("resultsList");
  if (!state.filtered.length) {
    list.innerHTML = `
      <div class="empty-card">
        <p>${escapeHtml(t("no_results"))}</p>
        <div class="suggested-searches inline">${searchSuggestionButtons(suggestionValues().slice(0, 8))}</div>
      </div>
    `;
    bindSuggestionButtons(list);
    return;
  }

  list.innerHTML = state.filtered.map((row) => {
    const languageCards = Object.entries(LANGUAGES)
      .map(([code, config]) => languageEvidenceCard(row, code, config))
      .join("");
    const caseType = displayCaseType(row);

    return `
      <article class="result-card">
        <div class="result-card-head">
          <h3>${escapeHtml(localizedValue(row, "title"))}</h3>
          ${renderStrengthBadge(row)}
        </div>
        <div class="case-row">
          ${renderCaseBadge(row)}
          <span>${escapeHtml(t("date"))}: ${escapeHtml(row.Date)}</span>
          <span>${escapeHtml(t("topic"))}: ${escapeHtml(row["Main Diplomatic Topic"])}</span>
        </div>
        <p class="result-meta"><strong>${escapeHtml(t("actors"))}:</strong> ${escapeHtml(row["Countries/Actors Involved"])}</p>
        <p class="result-text">${escapeHtml(localizedValue(row, "text"))}</p>
        <div class="source-links">${sourceLinks(row)}</div>
        <details>
          <summary>${escapeHtml(t("details"))}</summary>
          <div class="detail-meta-grid">
            ${caseType ? `<p class="result-meta"><strong>${escapeHtml(t("case_type"))}:</strong> ${escapeHtml(caseType)}</p>` : ""}
            <p class="result-meta"><strong>${escapeHtml(t("shift_types"))}:</strong> ${escapeHtml(row["Shift Types"])}</p>
            <p class="result-meta"><strong>${escapeHtml(t("control_source"))}:</strong> ${escapeHtml(row["Control Language"])}</p>
          </div>
          ${renderIssueNote(row)}
          <p class="result-meta"><strong>${escapeHtml(t("language_versions"))}</strong></p>
          <div class="language-grid">${languageCards}</div>
        </details>
      </article>
    `;
  }).join("");
}

function countValues(values) {
  const counts = new Map();
  values.map(text).filter(Boolean).forEach((value) => {
    counts.set(value, (counts.get(value) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function splitSemicolonValues(value) {
  return text(value).split(/[;+]/).map(text).filter(Boolean);
}

function corpusStatistics() {
  const rows = state.rows;
  const sourceCount = rows.reduce((count, row) => {
    return count + Object.entries(LANGUAGES).filter(([code, config]) => {
      return languageUrlIsCredible(code, row[config.url]);
    }).length;
  }, 0);
  const highStrengthCount = rows.filter((row) => strengthValue(row) >= 8).length;
  const shiftCounts = countValues(rows.flatMap((row) => splitSemicolonValues(row["Shift Types"])));
  const topicCounts = countValues(rows.map((row) => row["Main Diplomatic Topic"]));
  return {
    totalCases: rows.length,
    totalSources: sourceCount,
    languages: "EN / KZ / RU / CN",
    highStrength: highStrengthCount,
    commonShift: shiftCounts.length ? `${shiftCounts[0][0]} (${shiftCounts[0][1]})` : "-",
    frequentTopics: topicCounts.slice(0, 3).map(([topic, count]) => `${topic} (${count})`).join(", ") || "-",
  };
}

function renderCorpusStatistics() {
  const labels = CORPUS_STATS_TEXT[state.lang] || CORPUS_STATS_TEXT.EN;
  const stats = corpusStatistics();
  const cards = [
    [labels.totalCases, stats.totalCases],
    [labels.totalSources, stats.totalSources],
    [labels.languages, stats.languages],
    [labels.highStrength, `${stats.highStrength} ${labels.cases}`],
    [labels.commonShift, stats.commonShift],
    [labels.frequentTopics, stats.frequentTopics],
  ];
  return `
    <section class="corpus-stats" aria-label="${escapeHtml(labels.title)}">
      <div class="stats-heading">
        <h3>${escapeHtml(labels.title)}</h3>
      </div>
      <div class="stats-grid">
        ${cards.map(([label, value]) => `
          <article class="stat-card">
            <span>${escapeHtml(label)}</span>
            <strong>${escapeHtml(String(value))}</strong>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function aboutContent() {
  return ABOUT_PAGE_CONTENT[state.lang] || ABOUT_PAGE_CONTENT.EN;
}

function renderAboutHero(content) {
  return `
    <section class="about-hero-card">
      <p>${escapeHtml(content.subtitle)}</p>
    </section>
  `;
}

function renderAboutFlow(content) {
  return `
    <section class="about-panel">
      <div class="about-panel-heading">
        <h3>${escapeHtml(content.flowTitle)}</h3>
      </div>
      <div class="process-flow">
        ${content.flow.map(([title, body], index) => `
          <article class="flow-card">
            <span>${String(index + 1).padStart(2, "0")}</span>
            <h4>${escapeHtml(title)}</h4>
            <p>${escapeHtml(body)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderResearchCards(content) {
  return `
    <section class="about-panel">
      <div class="about-panel-heading">
        <h3>${escapeHtml(content.revealTitle)}</h3>
      </div>
      <div class="research-card-grid">
        ${content.reveal.map(([title, body]) => `
          <article class="research-card">
            <h4>${escapeHtml(title)}</h4>
            <p>${escapeHtml(body)}</p>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function renderAboutDescription(content) {
  return `
    <section class="about-prose">
      <h3>${escapeHtml(content.descriptionTitle)}</h3>
      ${content.description.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
    </section>
  `;
}

function renderWhyBlock(content) {
  return `
    <section class="why-block">
      <h3>${escapeHtml(content.whyTitle)}</h3>
      <p>${escapeHtml(content.why)}</p>
    </section>
  `;
}

function renderMethodNote(content) {
  return `
    <section class="method-note">
      <p>${escapeHtml(content.note)}</p>
    </section>
  `;
}

function renderAbout() {
  const content = aboutContent();
  const heading = document.querySelector("#aboutView .section-heading h2");
  if (heading) heading.textContent = content.title;
  document.getElementById("aboutBlock").innerHTML = `
    ${renderAboutHero(content)}
    ${renderAboutFlow(content)}
    ${renderResearchCards(content)}
    ${renderAboutDescription(content)}
    ${renderWhyBlock(content)}
    ${renderMethodNote(content)}
    ${renderCorpusStatistics()}
  `;
}

function renderStrengthBadge(row) {
  const value = strengthValue(row);
  return `
    <div class="strength-badge" aria-label="${escapeHtml(t("strength"))}: ${value}/10">
      <span>${value}/10</span>
      <div class="strength-meter"><i style="width: ${value * 10}%"></i></div>
    </div>
  `;
}

function renderSourcePill(value, kind) {
  const label = kind === "type" ? t("source_type") : t("source_role");
  return `<span class="source-pill ${kind}"><span>${escapeHtml(label)}</span>${escapeHtml(value)}</span>`;
}

function renderTableStrength(row) {
  const value = strengthValue(row);
  return `
    <span class="table-strength-mini">
      <strong>${value}/10</strong>
      <i><b style="width: ${value * 10}%"></b></i>
    </span>
  `;
}

function compactTableSourceLinks(row) {
  const links = Object.entries(LANGUAGES).map(([code, config]) => {
    const url = text(row[config.url]);
    if (!languageUrlIsCredible(code, url)) return "";
    return `<a class="table-source-pill" href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(code)}</a>`;
  }).filter(Boolean);
  return links.length ? `<div class="table-source-list">${links.join("")}</div>` : `<span class="missing-source">-</span>`;
}

function renderDataTable() {
  const table = document.getElementById("dataTable");
  const headers = dataTableColumns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join("");
  const rows = state.filtered.map((row) => {
    const cells = dataTableColumns.map((column) => {
      const className = column.className ? ` class="${column.className}"` : "";
      return `<td${className} data-label="${escapeHtml(column.label)}">${column.render(row)}</td>`;
    }).join("");
    return `<tr>${cells}</tr>`;
  }).join("");
  table.innerHTML = `<thead><tr>${headers}</tr></thead><tbody>${rows}</tbody>`;
}

function applySidebarState() {
  const hidden = isMobileViewport() ? state.sidebarHidden : false;
  document.getElementById("appShell").classList.toggle("sidebar-hidden", hidden);
  document.body.classList.toggle("drawer-open", !hidden && isMobileViewport());
  const menuButton = document.getElementById("menuButton");
  if (menuButton) menuButton.setAttribute("aria-expanded", String(!hidden));
}

function handleResize() {
  const mobile = isMobileViewport();
  if (mobile !== state.mobileViewport) {
    state.mobileViewport = mobile;
    state.sidebarHidden = mobile;
    applySidebarState();
  }
  renderGlobe();
}

function renderCurrentView() {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
  document.getElementById(`${state.page}View`).classList.add("active");
  document.getElementById("searchStrip").style.display = state.page === "about" ? "none" : "block";
  document.getElementById("filterPanel").style.display = state.page === "about" ? "none" : "grid";

  if (state.page === "search") renderResults();
  if (state.page === "about") renderAbout();
  if (state.page === "data") renderDataTable();
}

function applyTranslations() {
  document.documentElement.lang = state.lang.toLowerCase();
  document.title = t("page_title");
  document.getElementById("pageTitle").textContent = t("page_title");
  document.getElementById("searchInput").placeholder = t("search_placeholder");
  document.getElementById("menuButton").setAttribute("aria-label", t("menu"));
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  });
  if (state.rows.length) {
    fillFilterOptions();
    renderSearchSuggestions();
  }
  updateSortButtons();
  updateStrengthControls();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelectorAll(".theme-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === state.theme);
  });
}

function setPage(page) {
  state.page = page;
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.page === page);
  });
  renderCurrentView();
  if (isMobileViewport()) {
    state.sidebarHidden = true;
    applySidebarState();
    document.querySelector(".main-panel")?.scrollIntoView({ block: "start" });
  }
}

function setLanguage(lang) {
  state.lang = lang;
  storeValue("uiLanguage", lang);
  applyTranslations();
  renderCurrentView();
}

function setTheme(theme) {
  state.theme = theme;
  storeValue("theme", theme);
  applyTheme();
}

function exportCsv() {
  const headers = Object.keys(state.rows[0] || {});
  const csvRows = [headers, ...state.filtered.map((row) => headers.map((header) => row[header] || ""))];
  const csv = csvRows.map((row) => row.map((value) => {
    const clean = String(value).replace(/"/g, '""');
    return /[",\n]/.test(clean) ? `"${clean}"` : clean;
  }).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "filtered_diplomatic_corpus.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function embeddedCorpusRows() {
  return normalizeCorpusRows(window.CORPUS_ROWS);
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function loadCorpusRows() {
  try {
    const response = await fetch("./corpus.csv", { cache: "no-store" });
    if (response.ok) {
      const rows = normalizeCorpusRows(parseCsv(await response.text()));
      if (rows.length) return rows;
    }
  } catch {
    // Local file previews can block fetch; the embedded JS corpus is the fallback.
  }

  let rows = embeddedCorpusRows();
  if (rows.length) return rows;

  await new Promise((resolve) => setTimeout(resolve, 250));
  rows = embeddedCorpusRows();
  if (rows.length) return rows;

  for (const source of ["corpus-data.js", `corpus-data.js?fallback=${Date.now()}`]) {
    try {
      await loadScript(source);
      rows = embeddedCorpusRows();
      if (rows.length) return rows;
    } catch {
      // Try the next local/static fallback source.
    }
  }

  throw new Error("Could not load corpus.csv or corpus-data.js");
}

function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

function pinAt(key, point) {
  return [...globePins[key]]
    .reverse()
    .find((pin) => Math.hypot(pin.x - point.x, pin.y - point.y) <= pin.radius);
}

function openGlobeModal() {
  const modal = document.getElementById("globeModal");
  if (!modal) return;
  state.globeModalOpen = true;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  updateRegionSummary();
  renderGlobeLegend();
  requestAnimationFrame(() => {
    drawGlobe("large");
    document.getElementById("closeGlobeModal")?.focus();
  });
}

function closeGlobeModal() {
  const modal = document.getElementById("globeModal");
  if (!modal) return;
  state.globeModalOpen = false;
  state.hoveredCountry = "";
  modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function bindGlobeCanvas(key) {
  const canvas = document.getElementById(GLOBE_CANVASES[key]);
  if (!canvas || canvas.dataset.globeBound) return;
  canvas.dataset.globeBound = "true";
  let isDragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let startLon = 0;
  let startLat = 0;

  canvas.addEventListener("pointerdown", (event) => {
    if (event.button != null && event.button !== 0) return;
    isDragging = true;
    moved = false;
    startX = event.clientX;
    startY = event.clientY;
    startLon = state.globeRotation.lon;
    startLat = state.globeRotation.lat;
    canvas.classList.add("dragging");
    canvas.setPointerCapture?.(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (!isDragging) {
      const pin = pinAt(key, canvasPoint(canvas, event));
      const nextHover = pin ? pin.country.name : "";
      if (state.hoveredCountry !== nextHover) {
        state.hoveredCountry = nextHover;
        canvas.style.cursor = pin ? "pointer" : "grab";
        renderGlobe();
      }
      return;
    }
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
    state.globeRotation.lon = startLon + dx * 0.34;
    state.globeRotation.lat = clamp(startLat + dy * 0.22, -66, 66);
    renderGlobe();
  });

  canvas.addEventListener("pointerleave", () => {
    if (isDragging || !state.hoveredCountry) return;
    state.hoveredCountry = "";
    canvas.style.cursor = "";
    renderGlobe();
  });

  canvas.addEventListener("pointerup", (event) => {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove("dragging");
    canvas.releasePointerCapture?.(event.pointerId);
    if (moved) return;
    if (key === "small") {
      openGlobeModal();
      return;
    }
    const pin = pinAt(key, canvasPoint(canvas, event));
    if (pin) {
      selectCountry(pin.country.name);
      closeGlobeModal();
    }
  });

  canvas.addEventListener("pointercancel", (event) => {
    isDragging = false;
    canvas.classList.remove("dragging");
    canvas.releasePointerCapture?.(event.pointerId);
  });

  canvas.addEventListener("keydown", (event) => {
    if (key !== "small") return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openGlobeModal();
    }
  });
}

function bindEvents() {
  ["searchInput", "strengthMin", "strengthMax"].forEach((id) => {
    document.getElementById(id).addEventListener("input", applyFilters);
    document.getElementById(id).addEventListener("change", applyFilters);
  });
  document.querySelectorAll(".strength-chip").forEach((button) => {
    button.addEventListener("click", () => {
      setStrengthRange(Number(button.dataset.strengthMin), Number(button.dataset.strengthMax));
    });
  });
  document.querySelectorAll(".sort-chip").forEach((button) => {
    button.addEventListener("click", () => setSortMode(button.dataset.sort));
  });
  document.getElementById("topicToggle").addEventListener("click", () => {
    const isOpen = !document.getElementById("topicPopover").hidden;
    if (isOpen) {
      closeTopicPopover();
    } else {
      openTopicPopover();
    }
  });
  document.getElementById("topicSearch").addEventListener("input", renderTopicOptions);
  document.addEventListener("click", (event) => {
    if (!event.target.closest("#topicFilter")) closeTopicPopover();
  });
  document.getElementById("regionToggle").addEventListener("click", () => {
    const panel = document.getElementById("regionPanel");
    const willOpen = panel.hidden;
    panel.hidden = !willOpen;
    document.getElementById("regionToggle").setAttribute("aria-expanded", String(willOpen));
    document.getElementById("regionToggle").textContent = willOpen ? "Close globe" : "Open globe";
    if (willOpen) requestAnimationFrame(renderGlobe);
  });
  document.getElementById("countrySearch").addEventListener("input", renderCountryOptions);
  bindGlobeCanvas("small");
  bindGlobeCanvas("large");
  document.getElementById("closeGlobeModal")?.addEventListener("click", closeGlobeModal);
  document.getElementById("globeBackdrop")?.addEventListener("click", closeGlobeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.globeModalOpen) closeGlobeModal();
  });
  window.addEventListener("resize", debounce(handleResize, 120));
  document.querySelectorAll(".nav-button").forEach((button) => {
    button.addEventListener("click", () => setPage(button.dataset.page));
  });
  document.querySelectorAll(".language-button").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
  document.querySelectorAll(".theme-button").forEach((button) => {
    button.addEventListener("click", () => setTheme(button.dataset.theme));
  });
  document.getElementById("menuButton").addEventListener("click", () => {
    state.sidebarHidden = false;
    applySidebarState();
  });
  document.getElementById("sidebarBackdrop").addEventListener("click", () => {
    state.sidebarHidden = true;
    applySidebarState();
  });
  document.getElementById("downloadButton").addEventListener("click", exportCsv);
}

async function init() {
  bindEvents();
  state.mobileViewport = isMobileViewport();
  state.sidebarHidden = state.mobileViewport;
  applySidebarState();
  applyTheme();
  applyTranslations();
  state.rows = await loadCorpusRows();
  if (!state.rows.length) {
    throw new Error("Corpus data loaded, but no records were found.");
  }
  fillFilterOptions();
  renderSearchSuggestions();
  state.filtered = [...state.rows];
  applyFilters();
}

init().catch((error) => {
  document.getElementById("resultsList").innerHTML = `<div class="empty-card">${escapeHtml(error.message)}</div>`;
});
