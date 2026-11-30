(function () {
  'use strict';

  // ---------- Данные ----------
  // ЕГЭ-2026: первичный -> тестовый (физика 0–45, информатика 0–29)
  var EGE_PHYS = [0,5,9,14,18,23,27,32,36,39,41,43,44,46,48,49,51,53,54,56,58,59,61,62,64,65,67,68,70,71,73,74,76,77,79,80,82,84,86,88,90,92,94,96,98,100];

  var EGE_INF = [0,7,14,20,27,34,40,43,46,48,51,54,56,59,62,64,67,70,72,75,78,80,83,85,88,90,93,95,98,100];

  var EXAMS = {
    'phys-ege': {
      kind: 'ege', subj: 'phys', name: 'ЕГЭ по физике',
      max: 45, scale: EGE_PHYS, minP: 8, vuzP: 10,
      marks: [[10, '41 · вуз'], [28, '70'], [35, '80'], [40, '90']],
      blocks: [
        { id: 'mech', name: 'Механика', range: '1–6', ease: 1,
          tip: 'Механика (задания 1–6): кинематика, законы Ньютона, законы сохранения. Это фундамент и для задач 22 и 26, начинайте с неё.' },
        { id: 'mkt', name: 'МКТ и термодинамика', range: '7–10', ease: 1,
          tip: 'МКТ и термодинамика (7–10): уравнение Менделеева–Клапейрона, первый закон термодинамики, графики процессов.' },
        { id: 'el', name: 'Электродинамика и оптика', range: '11–15', ease: 1,
          tip: 'Электродинамика и оптика (11–15): закон Ома, магнитное поле, электромагнитная индукция, линзы.' },
        { id: 'q', name: 'Квантовая и ядерная физика', range: '16–17', ease: 1,
          tip: 'Квантовая и ядерная физика (16–17): фотоэффект, радиоактивный распад, ядерные реакции. Темы короткие, баллы добираются быстро.' },
        { id: 'met', name: 'Явления и методология', range: '18–20', ease: 1,
          tip: 'Явления и методология (18–20): верные утверждения, погрешность измерений, выбор установки. Эти задания доводятся до автоматизма.' },
        { id: 'qual', name: 'Качественная задача', range: '21', ease: 0.75,
          tip: 'Качественная задача (21): тренируйте цепочку «явление → закон → вывод». Даже неполное объяснение даёт 1–2 балла.' },
        { id: 'calc', name: 'Расчётные задачи', range: '22–23', ease: 0.8,
          tip: 'Расчётные задачи (22–23): оформляйте решение по критериям ФИПИ — исходные законы, вывод формулы, ответ с единицами.' },
        { id: 'hard', name: 'Задачи высокого уровня', range: '24–26', ease: 0.5,
          tip: 'Задачи высокого уровня (24–26): выбор модели и обоснование. Берите их, когда первая часть стабильна; в задаче 26 обоснование оценивается отдельно.' }
      ],
      tasks: [
        [1,'Кинематика',1,'mech'],[2,'Динамика',1,'mech'],[3,'Законы сохранения',1,'mech'],[4,'Статика, колебания',1,'mech'],
        [5,'Механика: утверждения',2,'mech'],[6,'Механика: изменение величин',2,'mech'],
        [7,'Уравнение состояния газа',1,'mkt'],[8,'Термодинамика: расчёт',1,'mkt'],[9,'МКТ: изменение величин',2,'mkt'],[10,'Термодинамика: соответствие',2,'mkt'],
        [11,'Электрическое поле, ток',1,'el'],[12,'Магнитное поле, индукция',1,'el'],[13,'Колебания, волны, оптика',1,'el'],[14,'Электродинамика: утверждения',2,'el'],[15,'Электродинамика: соответствие',2,'el'],
        [16,'Атомное ядро',1,'q'],[17,'Квантовая физика: изменения',2,'q'],
        [18,'Утверждения о явлениях',2,'met'],[19,'Измерения и погрешность',1,'met'],[20,'Выбор установки',1,'met'],
        [21,'Качественная задача',3,'qual'],
        [22,'Расчётная: механика',2,'calc'],[23,'Расчётная: МКТ, термодинамика',2,'calc'],
        [24,'Сложная: термодинамика',3,'hard'],[25,'Сложная: электродинамика',3,'hard'],[26,'Обоснование модели',4,'hard']
      ],
      goals: [
        { v: 41, label: '41', note: 'вуз' }, { v: 60, label: '60' }, { v: 70, label: '70' },
        { v: 80, label: '80' }, { v: 90, label: '90' }, { v: 100, label: '100' }
      ],
      defaultGoal: 70,
      defaultSum: 20
    },
    'phys-oge': {
      kind: 'oge', subj: 'phys', name: 'ОГЭ по физике',
      max: 39, grades: [10, 20, 30], profile: 26,
      marks: [[10, '«3»'], [20, '«4»'], [30, '«5»']],
      blocks: [
        { id: 'b1', name: 'Понятия, величины, явления', range: '1–4', ease: 1,
          tip: 'Понятия, величины, явления (1–4): единицы, приборы, формулы, распознавание явлений. Учится по карточкам, это самые доступные баллы.' },
        { id: 'b2', name: 'Объяснение явлений и расчёты', range: '5–11', ease: 1,
          tip: 'Объяснение явлений и расчёты (5–11): короткие задачи на одну-две формулы по всем разделам курса.' },
        { id: 'b3', name: 'Процессы, графики, таблицы', range: '12–16', ease: 0.9,
          tip: 'Процессы, графики, таблицы (12–16): изменение величин в процессах, чтение графиков, множественный выбор.' },
        { id: 'b4', name: 'Эксперимент', range: '17', ease: 0.85,
          tip: 'Эксперимент (17): потренируйтесь на лабораторных комплектах — схема, прямые измерения, расчёт, ответ. Всё делается по шаблону.' },
        { id: 'b5', name: 'Качественные задачи', range: '18–19', ease: 0.8,
          tip: 'Качественные задачи (18–19): нужен ответ и объяснение. Ответ без объяснения не оценивается.' },
        { id: 'b6', name: 'Расчётные задачи', range: '20–22', ease: 0.6,
          tip: 'Расчётные задачи (20–22): «Дано», перевод в СИ, законы, решение, ответ. Полное оформление влияет на балл.' }
      ],
      tasks: [
        [1,'Понятия и величины',2,'b1'],[2,'Соответствие',2,'b1'],[3,'Распознавание явлений',1,'b1'],[4,'Текст с пропусками',2,'b1'],
        [5,'Объяснение явления',1,'b2'],[6,'Расчёт величины',1,'b2'],[7,'Расчёт величины',1,'b2'],[8,'Краткий ответ',1,'b2'],[9,'Краткий ответ',1,'b2'],[10,'Краткий ответ',1,'b2'],[11,'Краткий ответ',1,'b2'],
        [12,'Изменение величин',2,'b3'],[13,'Изменение величин',2,'b3'],[14,'Множественный выбор',2,'b3'],[15,'Методология',1,'b3'],[16,'Множественный выбор',2,'b3'],
        [17,'Экспериментальное задание',3,'b4'],
        [18,'Качественная задача',2,'b5'],[19,'Качественная задача',2,'b5'],
        [20,'Расчётная задача',3,'b6'],[21,'Расчётная задача',3,'b6'],[22,'Комбинированная задача',3,'b6']
      ],
      goals: [
        { v: 10, label: '«3»' }, { v: 20, label: '«4»' }, { v: 26, label: '26', note: 'профиль' }, { v: 30, label: '«5»' }
      ],
      defaultGoal: 20,
      defaultSum: 15
    },
    'inf-ege': {
      kind: 'ege', subj: 'inf', name: 'ЕГЭ по информатике',
      max: 29, scale: EGE_INF, minP: 6, vuzP: 8,
      marks: [[8, '46 · вуз'], [17, '70'], [21, '80'], [25, '90']],
      blocks: [
        { id: 'log', name: 'Логика и модели', range: '1, 2, 3, 15', ease: 1,
          tip: 'Логика и модели (1, 2, 3, 15): графы и таблицы, таблицы истинности, базы данных, законы логики. Решаются по алгоритму, баллы стабильные.' },
        { id: 'code', name: 'Кодирование и объём информации', range: '4, 7, 8, 11', ease: 1,
          tip: 'Кодирование и объём информации (4, 7, 8, 11): условие Фано, объём изображений и звука, комбинаторика, объём сообщений. Формул немного, их легко довести до автоматизма.' },
        { id: 'num', name: 'Системы счисления и сети', range: '13, 14', ease: 1,
          tip: 'Системы счисления и сети (13, 14): маска подсети и позиционные системы. Удобно решать программой на Python, чтобы не ошибаться в счёте.' },
        { id: 'alg', name: 'Алгоритмы и исполнители', range: '5, 6, 12, 16, 23', ease: 0.9,
          tip: 'Алгоритмы и исполнители (5, 6, 12, 16, 23): автомат, Черепаха, Редактор, рекурсия, количество программ. Почти все решаются короткой программой.' },
        { id: 'tab', name: 'Таблицы, текст, процессы', range: '9, 10, 18, 22', ease: 0.9,
          tip: 'Таблицы, текст, процессы (9, 10, 18, 22): формулы в электронных таблицах, поиск в тексте, динамика по таблице, параллельные процессы. Нужна практика в Excel или LibreOffice.' },
        { id: 'game', name: 'Теория игр', range: '19–21', ease: 0.9,
          tip: 'Теория игр (19–21): выигрышные стратегии. Три балла за одну идею: разберите метод один раз, и задания пойдут сериями.' },
        { id: 'prog', name: 'Программирование', range: '17, 24, 25', ease: 0.7,
          tip: 'Программирование (17, 24, 25): обработка последовательностей, строк и делителей. Тренируйте шаблоны решений на Python и работу с файлами.' },
        { id: 'hard', name: 'Сложные задачи', range: '26, 27', ease: 0.4,
          tip: 'Сложные задачи (26, 27): сортировка и анализ данных, по 2 балла. Беритесь, когда задания 1–25 решаются стабильно.' }
      ],
      tasks: [
        [1,'Графы и таблицы',1,'log'],[2,'Таблицы истинности',1,'log'],[3,'Базы данных',1,'log'],
        [4,'Кодирование, Фано',1,'code'],[5,'Анализ алгоритма',1,'alg'],[6,'Исполнитель Черепаха',1,'alg'],
        [7,'Графика и звук',1,'code'],[8,'Комбинаторика',1,'code'],[9,'Электронные таблицы',1,'tab'],
        [10,'Поиск в тексте',1,'tab'],[11,'Объём сообщения',1,'code'],[12,'Исполнитель Редактор',1,'alg'],
        [13,'IP-адреса и маски',1,'num'],[14,'Системы счисления',1,'num'],[15,'Законы логики',1,'log'],
        [16,'Рекурсия',1,'alg'],[17,'Обработка последовательности',1,'prog'],[18,'Динамика в таблице',1,'tab'],
        [19,'Теория игр',1,'game'],[20,'Теория игр',1,'game'],[21,'Теория игр',1,'game'],
        [22,'Параллельные процессы',1,'tab'],[23,'Количество программ',1,'alg'],[24,'Обработка строк',1,'prog'],
        [25,'Делители и маски чисел',1,'prog'],[26,'Сортировка данных',2,'hard'],[27,'Анализ данных',2,'hard']
      ],
      goals: [
        { v: 46, label: '46', note: 'вуз' }, { v: 60, label: '60' }, { v: 70, label: '70' },
        { v: 80, label: '80' }, { v: 90, label: '90' }, { v: 100, label: '100' }
      ],
      defaultGoal: 70,
      defaultSum: 12
    },
    'inf-oge': {
      kind: 'oge', subj: 'inf', name: 'ОГЭ по информатике',
      max: 21, grades: [5, 11, 17], profile: 15,
      marks: [[5, '«3»'], [11, '«4»'], [17, '«5»']],
      blocks: [
        { id: 't', name: 'Теория информатики', range: '1–4, 9, 10', ease: 1,
          tip: 'Теория информатики (1–4, 9, 10): объём текста, декодирование, логика, схемы, пути в графе, системы счисления. Самые доступные баллы.' },
        { id: 'a', name: 'Алгоритмы', range: '5, 6', ease: 1,
          tip: 'Алгоритмы (5, 6): исполнитель с командами и анализ программы. Решаются трассировкой по шагам.' },
        { id: 'd', name: 'Цифровая грамотность', range: '7, 8, 11, 12', ease: 1,
          tip: 'Цифровая грамотность (7, 8, 11, 12): адреса в интернете, поисковые запросы, поиск в файлах и папках. Нужна внимательность и пара тренировок на компьютере.' },
        { id: 'doc', name: 'Документ или презентация', range: '13', ease: 0.85,
          tip: 'Документ или презентация (13): выполните задание строго по образцу — шрифты, отступы, таблица, иллюстрации. 2 балла по чек-листу.' },
        { id: 'xls', name: 'Электронная таблица', range: '14', ease: 0.75,
          tip: 'Электронная таблица (14): функции СЧЁТЕСЛИ, СУММЕСЛИ, СРЗНАЧ и диаграмма. 3 балла, каждый пункт оценивается отдельно.' },
        { id: 'prog', name: 'Робот и программирование', range: '15, 16', ease: 0.6,
          tip: 'Робот и программирование (15, 16): циклы для Робота и программа на Python. Достаточно освоить несколько шаблонов задач.' }
      ],
      tasks: [
        [1,'Объём текста',1,'t'],[2,'Декодирование',1,'t'],[3,'Истинность высказывания',1,'t'],[4,'Схемы и таблицы',1,'t'],
        [5,'Исполнитель',1,'a'],[6,'Анализ программы',1,'a'],[7,'Адресация в интернете',1,'d'],[8,'Поисковые запросы',1,'d'],
        [9,'Пути в графе',1,'t'],[10,'Системы счисления',1,'t'],[11,'Поиск в файлах',1,'d'],[12,'Количество файлов',1,'d'],
        [13,'Презентация или текст',2,'doc'],[14,'Электронная таблица',3,'xls'],[15,'Робот',2,'prog'],[16,'Программа',2,'prog']
      ],
      goals: [
        { v: 5, label: '«3»' }, { v: 11, label: '«4»' }, { v: 15, label: '15', note: 'профиль' }, { v: 17, label: '«5»' }
      ],
      defaultGoal: 11,
      defaultSum: 8
    }
  };

  // ---------- Состояние ----------
  function initState(key) {
    var ex = EXAMS[key];
    return { mode: 'sum', sum: ex.defaultSum, tasks: ex.tasks.map(function () { return 0; }), goal: ex.defaultGoal, custom: false };
  }
  var state = { subj: 'phys', kind: 'ege', exam: 'phys-ege', weeks: defaultWeeks() };
  Object.keys(EXAMS).forEach(function (k) { state[k] = initState(k); });

  function defaultWeeks() {
    var now = new Date();
    var y = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
    var target = new Date(y, 5, 1);
    var w = Math.round((target - now) / (7 * 864e5));
    return clamp(w, 1, 52);
  }

  // ---------- Яндекс Метрика: цели ----------
  var sent = {};
  function goal(name, once) {
    if (once && sent[name]) return; sent[name] = 1;
    try { if (window.ymGoal) window.ymGoal(name); } catch (e) {}
  }
  document.addEventListener('input', function () { goal('calc_use', true); });
  document.addEventListener('click', function (ev) { var a = ev.target.closest('a[href*="max.ru"]'); if (a) goal('max_click'); });
  document.addEventListener('click', function (ev) { if (ev.target.closest('button')) goal('calc_use', true); });

  // ---------- Утилиты ----------
  function $(id) { return document.getElementById(id); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function plural(n, one, few, many) {
    var a = Math.abs(n) % 100, b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
  }
  function pts(n) { return n + ' ' + plural(n, 'балл', 'балла', 'баллов'); }
  function wk(n) { return n + ' ' + plural(n, 'неделя', 'недели', 'недель'); }
  function fmt(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }

  function cur() { return state[state.exam]; }
  function ex() { return EXAMS[state.exam]; }
  function primary() {
    var s = cur();
    return s.mode === 'sum' ? s.sum : s.tasks.reduce(function (a, b) { return a + b; }, 0);
  }
  function egeTest(p) { var e = ex(); return e.scale[clamp(p, 0, e.max)]; }
  function ogeGrade(p) { var g = ex().grades; return p >= g[2] ? 5 : p >= g[1] ? 4 : p >= g[0] ? 3 : 2; }
  function neededPrimary() {
    var s = cur();
    var e = ex();
    if (e.kind === 'ege') {
      for (var p = 0; p <= e.max; p++) if (e.scale[p] >= s.goal) return p;
      return e.max;
    }
    return s.goal;
  }
  function goalText() {
    var s = cur();
    if (ex().kind === 'ege') return s.goal + ' тестовых';
    if (s.goal === ex().profile) return s.goal + ' баллов (профильный класс)';
    return 'отметка «' + ogeGrade(s.goal) + '»';
  }

  // Советы для режима «Общая сумма» по уровню
  function sumTips(key, p) {
    var T = {
      'phys-ege': [
        [10, ['Начните с первой части: механика, МКТ и квантовая физика дают быстрые баллы. Цель — стабильно 10–12 первичных и порог вуза.',
              'Выучите базовые формулы по разделам и решайте по 5–10 коротких заданий из банка ФИПИ после каждой темы.']],
        [28, ['Доведите первую часть (задания 1–20, максимум 28 баллов) до 22–25 баллов — это самый быстрый путь к 70.',
              'Подключите расчётные задачи 22–23: за них дают по 2 балла, и они строятся на тех же темах, что первая часть.']],
        [99, ['Первая часть уже хорошая. Основной резерв — вторая часть: задачи 21–26 дают 17 баллов.',
              'Тренируйте оформление по критериям ФИПИ: в задаче 26 обоснование модели оценивается отдельным баллом.']]
      ],
      'phys-oge': [
        [10, ['Начните с заданий 1–11: понятия, единицы, формулы и короткие расчёты. Этого хватит, чтобы уверенно получить «3».',
              'Сделайте карточки с формулами и единицами измерения и повторяйте их по 10 минут в день.']],
        [20, ['Доберите первую часть: задания 12–16 на графики и изменение величин часто приносят 4–6 баллов.',
              'Освойте экспериментальное задание 17: до 3 баллов по шаблону.']],
        [99, ['Основной резерв — развёрнутые ответы: качественные задачи 18–19 и расчётные 20–22 дают 13 баллов.',
              'Отработайте оформление расчётных задач: «Дано», СИ, законы, решение, ответ.']]
      ],
      'inf-ege': [
        [8, ['Начните с заданий без программирования: логика (2, 15), кодирование (4, 8, 11), системы счисления (14). Цель — 8+ первичных и порог вуза 46.',
             'Параллельно освойте основы Python: циклы, условия, перебор. Большая часть ЕГЭ решается короткими программами.']],
        [17, ['Подключите программирование: задания 16, 17, 23–25 и теорию игр 19–21. Это путь к 70.',
              'Решайте задания сериями по одному номеру и сохраняйте шаблоны своих программ.']],
        [99, ['Основной резерв — задания 26 и 27 (4 балла) и стабильность в 1–25: одна ошибка стоит 2–3 тестовых.',
              'Пишите полные варианты на время: на ЕГЭ по информатике решающим часто становится тайм-менеджмент.']]
      ],
      'inf-oge': [
        [5, ['Начните с заданий 1–12: каждое стоит 1 балл, их хватает и на «3», и на «4».',
             'Сделайте шпаргалку по единицам информации, системам счисления и логическим операциям и повторяйте её.']],
        [11, ['Доведите задания 1–12 до 11–12 баллов без ошибок — это уже «4».',
              'Освойте задание 13 (презентация или текст по образцу): 2 балла за аккуратность.']],
        [99, ['Для «5» нужна вторая часть: электронная таблица (14, 3 балла), Робот (15) или программа (16).',
              'Потренируйте задание 14 в той программе, которая будет на экзамене: Excel или LibreOffice Calc.']]
      ]
    }[key];
    for (var i = 0; i < T.length; i++) if (p < T[i][0]) return T[i][1].slice();
    return T[T.length - 1][1].slice();
  }

  // ---------- Рендер ввода ----------
  function renderTabs() {
    document.querySelectorAll('.tab[data-exam]').forEach(function (t) {
      t.setAttribute('aria-selected', String(t.dataset.exam === state.kind));
    });
    document.querySelectorAll('.subj').forEach(function (t) {
      t.setAttribute('aria-selected', String(t.dataset.subj === state.subj));
    });
  }

  function renderMode() {
    var s = cur();
    document.querySelectorAll('.subj').forEach(function (t) {
    t.addEventListener('click', function () {
      goal('calc_' + t.dataset.subj, true);
      state.subj = t.dataset.subj; state.exam = state.subj + '-' + state.kind;
      renderTabs(); renderMode(); renderTasks(); renderGoals(); update();
    });
  });
  document.querySelectorAll('.seg-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === s.mode)); });
    $('sumMode').hidden = s.mode !== 'sum';
    $('tasksMode').hidden = s.mode !== 'tasks';
    var max = ex().max;
    $('sumRange').max = max; $('sumNum').max = max; $('maxLbl').textContent = max;
    $('sumRange').value = s.sum; $('sumNum').value = s.sum;
  }

  function renderTasks() {
    var e = ex(), s = cur(), wrap = $('taskBlocks');
    wrap.innerHTML = '';
    e.blocks.forEach(function (b) {
      var blk = el('div', 'block');
      var got = 0, mx = 0;
      e.tasks.forEach(function (t, i) { if (t[3] === b.id) { got += s.tasks[i]; mx += t[2]; } });
      blk.appendChild(el('div', 'block-h', '<span>' + b.name + ' · ' + b.range + '</span><span data-blk="' + b.id + '">' + got + ' / ' + mx + '</span>'));
      var grid = el('div', 'task-grid');
      e.tasks.forEach(function (t, i) {
        if (t[3] !== b.id) return;
        var card = el('div', 'task');
        card.appendChild(el('div', 'task-t', '<b>№' + t[0] + '</b> · ' + t[1]));
        var row = el('div', 'pts');
        row.setAttribute('role', 'group');
        row.setAttribute('aria-label', 'Задание ' + t[0] + ', максимум ' + t[2]);
        for (var v = 0; v <= t[2]; v++) {
          var btn = el('button', 'pt' + (v === 0 ? ' zero' : ''), String(v));
          btn.type = 'button';
          btn.dataset.i = i; btn.dataset.v = v;
          btn.setAttribute('aria-pressed', String(s.tasks[i] === v));
          btn.setAttribute('aria-label', 'Задание ' + t[0] + ': ' + pts(v));
          row.appendChild(btn);
        }
        card.appendChild(row);
        grid.appendChild(card);
      });
      blk.appendChild(grid);
      wrap.appendChild(blk);
    });
  }

  function renderGoals() {
    var e = ex(), s = cur(), box = $('goalChips');
    box.innerHTML = '';
    e.goals.forEach(function (g) {
      var c = el('button', 'chip', g.label + (g.note ? '<small>' + g.note + '</small>' : ''));
      c.type = 'button';
      c.dataset.v = g.v;
      c.setAttribute('aria-pressed', String(!s.custom && s.goal === g.v));
      box.appendChild(c);
    });
    var isEge = e.kind === 'ege';
    $('goalCustomWrap').hidden = !isEge;
    $('goalCustom').value = isEge && s.custom ? s.goal : '';
  }

  function renderWeeks() {
    $('weeks').value = state.weeks; $('weeksRange').value = state.weeks;
    $('weeksHint').textContent = 'По умолчанию — до начала июня. Точное расписание экзаменов публикуют позже.';
  }

  // ---------- Расчёт и вывод ----------
  function update() {
    var e = ex(), s = cur(), p = primary(), isEge = e.kind === 'ege', g3 = e.grades || [];
    var need = neededPrimary(), diff = need - p;

    // Главный результат
    var status, cls;
    if (isEge) {
      var t = egeTest(p);
      $('resLabel').textContent = 'Прогноз тестового балла';
      $('resValue').textContent = t;
      $('resUnit').textContent = 'из 100 · ' + p + ' из ' + e.max + ' первичных';
      if (p < e.minP) { status = 'Ниже минимального порога (' + e.scale[e.minP] + ')'; cls = 'st-bad'; }
      else if (p < e.vuzP) { status = 'Порог пройден, но для вуза нужно от ' + e.scale[e.vuzP]; cls = 'st-warn'; }
      else if (t < 70) { status = 'Проходит минимум для вуза'; cls = 'st-ok'; }
      else if (t < 85) { status = 'Высокий результат'; cls = 'st-top'; }
      else { status = 'Очень высокий результат'; cls = 'st-top'; }
    } else {
      var g = ogeGrade(p);
      $('resLabel').textContent = 'Прогноз отметки';
      $('resValue').textContent = '«' + g + '»';
      $('resUnit').textContent = p + ' из ' + e.max + ' баллов';
      if (g === 2) { status = 'Экзамен пока не сдан: нужно от ' + g3[0]; cls = 'st-bad'; }
      else if (g === 3) { status = 'Экзамен сдан на «3»'; cls = 'st-warn'; }
      else if (g === 4) { status = p >= e.profile ? 'Проходит в профильный класс' : 'Хорошо; для профильного класса — от ' + e.profile; cls = 'st-ok'; }
      else { status = 'Отлично, профильный класс доступен'; cls = 'st-top'; }
    }
    $('floatTxt').innerHTML = isEge ? 'Прогноз: <b>' + egeTest(p) + '</b> тестовых' : 'Прогноз: <b>«' + ogeGrade(p) + '»</b> · ' + p + ' из ' + e.max;
    var st = $('resStatus'); st.textContent = status; st.className = 'res-status ' + cls;

    // Шкала
    var max = e.max, pct = function (v) { return (v / max * 100) + '%'; };
    $('scaleFill').style.width = pct(p);
    $('scaleYou').style.left = pct(p);
    var marks = e.marks;
    var mh = marks.map(function (m) { return '<div class="mark" style="left:' + pct(m[0]) + '"><span>' + m[1] + '</span></div>'; }).join('');
    mh += '<div class="mark goal" style="left:' + pct(need) + '"><span>цель</span></div>';
    $('scaleMarks').innerHTML = mh;
    $('scaleLegend').innerHTML = '<span>0</span><span>' + max + ' первичных</span>';

    // Цена балла
    var mg = '';
    if (isEge && p < max) {
      var d1 = egeTest(p + 1) - egeTest(p), p3 = Math.min(max, p + 3);
      mg = 'Каждый следующий первичный балл сейчас стоит +' + d1 + ' тестовых. +' + (p3 - p) + ' первичных дадут ' + egeTest(p3) + '.';
    } else if (!isEge && p < g3[2]) {
      var nextT = p < g3[0] ? g3[0] : p < g3[1] ? g3[1] : g3[2];
      mg = 'До отметки «' + ogeGrade(nextT) + '» не хватает ' + pts(nextT - p) + '.';
      if (p >= g3[1] && p < e.profile) mg += ' До профильного класса — ' + pts(e.profile - p) + '.';
    }
    $('marginal').textContent = mg;

    // Разрыв до цели
    var weeks = state.weeks, verdict, vcls;
    if (diff <= 0) {
      verdict = '<b>Цель уже достигнута на пробнике</b>Важно закрепить результат: на экзамене баллы часто теряют из-за волнения и невнимательности. Можно поставить цель выше.';
      vcls = 'st-ok';
    } else {
      var rate = diff / weeks, every = weeks / diff;
      var pace = every >= 1.5 ? 'примерно 1 балл за ' + wk(Math.round(every)) : 'около ' + fmt(rate) + ' ' + plural(Math.ceil(rate), 'балла', 'балла', 'баллов') + ' в неделю';
      if (rate <= 0.4) { verdict = '<b>Спокойный темп</b>Нужно ' + pace + '. Цель достижима при занятиях 1–2 раза в неделю.'; vcls = 'st-ok'; }
      else if (rate <= 0.8) { verdict = '<b>Реально при регулярной работе</b>Нужно ' + pace + '. Важны еженедельные занятия и домашние задания.'; vcls = 'st-ok'; }
      else if (rate <= 1.3) { verdict = '<b>Интенсивно, но возможно</b>Нужно ' + pace + '. Понадобятся 2–3 занятия в неделю и самостоятельная практика.'; vcls = 'st-warn'; }
      else { verdict = '<b>Очень амбициозно</b>Нужно ' + pace + '. Стоит поставить промежуточную цель и пересчитать после следующего пробника.'; vcls = 'st-bad'; }
    }
    $('gap').innerHTML =
      '<div class="gap-nums">' +
        '<div class="gn"><b>' + p + '</b><span>сейчас</span></div>' +
        '<div class="gn"><b>' + need + '</b><span>нужно для цели</span></div>' +
        '<div class="gn"><b>' + (diff > 0 ? '+' + diff : '✓') + '</b><span>' + (diff > 0 ? 'добрать' : 'готово') + '</span></div>' +
      '</div>' +
      '<div class="verdict ' + vcls + '">' + verdict + '</div>';

    // Блоки
    var blocksOut = $('blocksOut'), stats = [];
    if (s.mode === 'tasks') {
      e.blocks.forEach(function (b) {
        var got = 0, mx = 0;
        e.tasks.forEach(function (t, i) { if (t[3] === b.id) { got += s.tasks[i]; mx += t[2]; } });
        stats.push({ b: b, got: got, max: mx, lost: mx - got, pr: (mx - got) * b.ease });
        var lbl = document.querySelector('[data-blk="' + b.id + '"]');
        if (lbl) lbl.textContent = got + ' / ' + mx;
      });
      var html = stats.map(function (x) {
        var pc = x.max ? x.got / x.max : 0;
        return '<div class="bar' + (pc < 0.6 ? ' weak' : '') + '"><div class="bar-h"><span>' + x.b.name + ' · ' + x.b.range + '</span><span>' + x.got + ' / ' + x.max + '</span></div><div class="bar-t"><div class="bar-f" style="width:' + (pc * 100) + '%"></div></div></div>';
      }).join('');
      if (diff > 0) {
        var lost = [];
        e.tasks.forEach(function (t, i) {
          var l = t[2] - s.tasks[i];
          if (l > 0) lost.push({ n: t[0], l: l, ease: e.blocks.filter(function (b) { return b.id === t[3]; })[0].ease });
        });
        lost.sort(function (a, b) { return b.ease - a.ease || a.l - b.l || a.n - b.n; });
        var acc = 0, pick = [];
        for (var k = 0; k < lost.length && acc < diff; k++) { acc += lost[k].l; pick.push(lost[k].n); }
        pick.sort(function (a, b) { return a - b; });
        if (acc >= diff) html += '<p class="hint"><b>Самый короткий путь к цели:</b> добрать баллы в заданиях ' + pick.join(', ') + '. Это задания, где баллы даются проще всего.</p>';
      }
      blocksOut.innerHTML = html;
    } else {
      blocksOut.innerHTML = '<p class="empty">Введите баллы <button type="button" id="toTasks">по заданиям</button>, и калькулятор покажет, в каких темах теряются баллы.</p>';
      $('toTasks').addEventListener('click', function () { setMode('tasks'); });
    }

    // План
    var plan = [];
    if (s.mode === 'tasks') {
      stats.filter(function (x) { return x.lost > 0; })
        .sort(function (a, b) { return b.pr - a.pr; })
        .slice(0, 3)
        .forEach(function (x) { plan.push(x.b.tip + ' Сейчас теряется ' + pts(x.lost) + '.'); });
      if (!plan.length) plan.push('Все задания решены на максимум. Поддерживайте форму: один полный вариант в неделю на время.');
    } else {
      plan = plan.concat(sumTips(state.exam, p));
      plan.push('Введите баллы по заданиям — план станет точнее.');
    }
    plan.push('Пишите пробник раз в 2–3 недели и пересчитывайте прогноз здесь, чтобы видеть динамику.');
    $('plan').innerHTML = plan.map(function (x) { return '<li>' + x + '</li>'; }).join('');

    // Текст для копирования
    var lines = [e.name + ' — результат пробника'];
    lines.push(isEge ? ('Первичные: ' + p + ' из ' + e.max + ' → ' + egeTest(p) + ' тестовых') : ('Баллы: ' + p + ' из ' + e.max + ' → отметка «' + ogeGrade(p) + '»'));
    lines.push('Цель: ' + goalText() + ' (нужно ' + need + ' первичных' + (diff > 0 ? ', добрать +' + diff : ', уже достигнута') + ')');
    lines.push('До экзамена: ' + wk(state.weeks));
    if (s.mode === 'tasks') {
      lines.push('По блокам: ' + stats.map(function (x) { return x.b.name + ' ' + x.got + '/' + x.max; }).join('; '));
    }
    $('copyArea').value = lines.join('\n');
  }

  // ---------- События ----------
  function setMode(m) { if (m === 'tasks') goal('calc_tasks_mode', true); cur().mode = m; if (m === 'tasks') renderTasks(); renderMode(); update(); }

  document.querySelectorAll('.tab[data-exam]').forEach(function (t) {
    t.addEventListener('click', function () {
      state.kind = t.dataset.exam; state.exam = state.subj + '-' + state.kind;
      renderTabs(); renderMode(); renderTasks(); renderGoals(); update();
    });
  });
  document.querySelectorAll('.seg-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var s = cur();
      if (b.dataset.mode === 'sum' && s.mode === 'tasks') s.sum = primary();
      setMode(b.dataset.mode);
    });
  });

  function setSum(v) {
    var n = parseInt(v, 10); if (isNaN(n)) return;
    cur().sum = clamp(n, 0, ex().max);
    $('sumRange').value = cur().sum;
    update();
  }
  $('sumRange').addEventListener('input', function () { $('sumNum').value = this.value; setSum(this.value); });
  $('sumNum').addEventListener('input', function () { setSum(this.value); });
  $('sumNum').addEventListener('blur', function () { this.value = cur().sum; });

  $('taskBlocks').addEventListener('click', function (ev) {
    var b = ev.target.closest('.pt'); if (!b) return;
    var i = +b.dataset.i, v = +b.dataset.v;
    cur().tasks[i] = v;
    b.parentNode.querySelectorAll('.pt').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.dataset.v === v)); });
    update();
  });
  $('fillMax').addEventListener('click', function () { cur().tasks = ex().tasks.map(function (t) { return t[2]; }); renderTasks(); update(); });
  $('fillZero').addEventListener('click', function () { cur().tasks = ex().tasks.map(function () { return 0; }); renderTasks(); update(); });

  $('goalChips').addEventListener('click', function (ev) {
    var c = ev.target.closest('.chip'); if (!c) return;
    cur().goal = +c.dataset.v; cur().custom = false;
    renderGoals(); update();
  });
  $('goalCustom').addEventListener('input', function () {
    var n = parseInt(this.value, 10);
    if (isNaN(n)) return;
    cur().goal = clamp(n, 1, 100); cur().custom = true;
    document.querySelectorAll('#goalChips .chip').forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
    update();
  });

  function setWeeks(v) {
    var n = parseInt(v, 10); if (isNaN(n)) return;
    state.weeks = clamp(n, 1, 52);
    $('weeksRange').value = state.weeks;
    update();
  }
  $('weeksRange').addEventListener('input', function () { $('weeks').value = this.value; setWeeks(this.value); });
  $('weeks').addEventListener('input', function () { setWeeks(this.value); });
  $('weeks').addEventListener('blur', function () { this.value = state.weeks; });

  $('copyBtn').addEventListener('click', function () {
    goal('calc_copy');
    var txt = $('copyArea').value, toast = $('toast');
    function ok() { toast.textContent = 'Скопировано. Вставьте текст в сообщение в Telegram или MAX.'; }
    function fallback() {
      var ta = $('copyArea');
      ta.removeAttribute('aria-hidden');
      ta.select();
      var done = false;
      try { done = document.execCommand('copy'); } catch (e) { done = false; }
      ta.setAttribute('aria-hidden', 'true');
      if (done) ok(); else toast.textContent = 'Не получилось скопировать автоматически. Сделайте скриншот результата.';
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(ok, fallback);
    } else fallback();
  });

  // Плавающая плашка: видна, когда основной результат вне экрана
  var fb = $('floatBar'), rm = document.querySelector('.result-main');
  fb.addEventListener('click', function () { rm.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) {
      var r = en[0];
      var below = r.boundingClientRect.top > 0;
      fb.classList.toggle('show', !r.isIntersecting && below);
    }).observe(rm);
  }

  // ---------- Старт ----------
  Object.keys(EXAMS).forEach(function (k) {
    var e = EXAMS[k], sum = e.tasks.reduce(function (a, t) { return a + t[2]; }, 0);
    if (sum !== e.max || (e.scale && e.scale.length !== e.max + 1)) console.error('Data mismatch: ' + k);
  });
  renderTabs(); renderMode(); renderTasks(); renderGoals(); renderWeeks(); update();
})();
