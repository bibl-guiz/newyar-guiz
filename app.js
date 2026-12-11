(function () {
  'use strict';

  var STORAGE_SETTINGS_KEY = 'newyear_quiz_settings_v1';
  var STORAGE_BEST_KEY = 'newyear_quiz_best_v1';
  var STORAGE_PLAYER_NAME_KEY = 'newyear_quiz_player_name_v1';
  var TIMER_SECONDS = 30;
  var RING_CIRCUMFERENCE = 2 * Math.PI * 58;

  var SOURCE_QUESTIONS = Array.isArray(window.QUIZ_QUESTIONS) ? window.QUIZ_QUESTIONS : [];

  var I18N = {
    ru: {
      docTitle: 'Новогодний калейдоскоп — Праздничная викторина',
      heroBadge: 'С Новым годом! · Саҥа дьылынан! · Праздничная викторина для семьи и школы',
      appTitle: 'Новогодний калейдоскоп',
      appSubtitle: 'Праздничная викторина об истории Нового года, зимних чудесах Якутии и Чысхаане, любимых сказках, песнях и традициях народов мира.',
      chipCount: '30 вопросов · 3 уровня',
      bestScoreFmt: function (c, t, p) {
        return 'Лучший результат (30): ' + c + ' из ' + t + ' (' + p + '%)';
      },
      labelMode: 'Режим и сложность',
      modes: {
        all30: 'Все 30 (от простого к глубокому)',
        quick15: 'Быстрая игра (15)',
        easy: 'Снежинка (10)',
        medium: 'Знаток зимы (10)',
        hard: 'Хранитель традиций (10)'
      },
      labelShuffle: 'Порядок вопросов',
      shuffleOff: 'По нарастающей',
      shuffleOn: 'Вперемешку',
      labelTimer: 'Таймер',
      timerOff: 'Без таймера',
      timerOn: '30 сек / вопрос',
      labelSound: 'Звук',
      soundOn: 'Вкл',
      soundOff: 'Выкл',
      btnStart: 'Начать викторину',
      btnHome: '← На главную',
      counterFmt: function (idx, total) {
        return 'Вопрос ' + idx + ' из ' + total;
      },
      scoreFmt: function (s) {
        return 'Верно: ' + s;
      },
      streakFmt: function (s) {
        return 'Серия: ' + s;
      },
      timerFmt: function (s) {
        return s + ' с';
      },
      soundToggleOn: 'Выключить звук',
      soundToggleOff: 'Включить звук',
      langBtnLabel: 'САХ',
      langToggleTitle: 'Переключить на якутский язык',
      modeReviewPill: 'Работа над ошибками',
      questionIndexFmt: function (idx) {
        return 'Вопрос ' + idx;
      },
      difficulties: {
        easy: 'Снежинка',
        medium: 'Знаток зимы',
        hard: 'Магистр'
      },
      letters: ['А', 'Б', 'В', 'Г'],
      keyboardHint: 'Клавиши 1–4 для выбора, Enter — далее',
      statusCorrect: 'Верно! 🎄',
      statusWrong: 'Неверно',
      statusTimeout: 'Время вышло',
      sourcePrefix: 'Интересный источник: ',
      btnNext: 'Следующий вопрос →',
      btnFinish: 'Посмотреть результаты',
      confirmExit: 'Выйти на главную? Текущий прогресс викторины не сохранится.',
      newRecord: 'Новый праздничный рекорд!',
      statCorrect: 'Верных ответов',
      statWrong: 'Ошибок',
      statStreak: 'Лучшая серия',
      statTime: 'Время',
      btnRestart: 'Пройти ещё раз',
      btnReviewMistakes: 'Работа над ошибками',
      btnResultsHome: 'На главную',
      diplomaHeading: 'Новогодний диплом',
      diplomaSubtitle: 'Сохраните праздничную грамоту или отправьте в чат',
      diplomaNameLabel: 'Ваше имя или команда для диплома (необязательно)',
      diplomaNamePlaceholder: 'Например: Сардаана Алексеева, 7 «А» класс',
      btnShareDiploma: 'Поделиться дипломом',
      btnShareText: 'Поделиться результатом',
      btnDownloadDiploma: 'Сохранить PNG',
      diplomaHeaderTag: 'НОВОГОДНИЙ ДИПЛОМ',
      diplomaIssuedTo: 'Награждается',
      diplomaModePrefix: 'Режим: ',
      diplomaFooterLabel: 'Праздничная интеллектуальная игра',
      diplomaFooterUrl: 'Счастливого Нового года и светлых чудес!',
      diplomaFooterQrHint: 'Кэлэн иһэр Саҥа дьылынан! С Новым годом!',
      diplomaSavedHint: 'Диплом сохранён! Теперь картинку можно отправить в чат.',
      diplomaSharedHint: 'Диплом отправлен!',
      diplomaTextCopiedHint: 'Результат скопирован! Вставьте его в чат.',
      diplomaTextSharedHint: 'Результат отправлен!',
      diplomaShareTitle: 'Новогодний калейдоскоп — диплом викторины',
      diplomaShareTextFmt: function (c, total, pct, timeStr, rankTitle, name) {
        var lead = name
          ? ('🎄 ' + name + ' — результат в новогодней викторине «Новогодний калейдоскоп»:')
          : '🎄 Мой результат в новогодней викторине «Новогодний калейдоскоп»:';
        var linkLine = (location.protocol === 'http:' || location.protocol === 'https:')
          ? ('\n\nСыграть в викторину: ' + location.href.split('#')[0])
          : '';
        return lead + ' ' + c + ' из ' + total + ' (' + pct + '%), время ' + timeStr + '.\nЗвание: «' + rankTitle + '».' + linkLine;
      },
      reviewHeading: 'Разбор ответов',
      filterAllFmt: function (n) { return 'Все (' + n + ')'; },
      filterWrongFmt: function (n) { return 'Ошибки (' + n + ')'; },
      filterCorrectFmt: function (n) { return 'Верные (' + n + ')'; },
      reviewEmptyWrong: 'Ошибок нет — все ответы верные! Настоящее новогоднее чудо!',
      reviewEmptyOther: 'В этой категории нет вопросов.',
      badgeCorrect: 'Верно',
      badgeWrong: 'Ошибка',
      badgeTimeout: 'Время вышло',
      yourAnswerTimeout: 'Ваш ответ: время истекло',
      yourAnswerFmt: function (a) { return 'Ваш ответ: ' + a; },
      correctAnswerFmt: function (a) { return 'Правильный ответ: ' + a; },
      ranks: [
        {
          min: 90,
          title: 'Главный Хранитель новогодних традиций и зимних чудес',
          message: 'Блестящий результат! Вы великолепно знаете историю Нового года, традиции Якутии, сказки и обычаи народов мира!'
        },
        {
          min: 70,
          title: 'Знаток зимних сказок и праздников',
          message: 'Отличный праздничный результат! Осталось узнать лишь несколько редких исторических фактов.'
        },
        {
          min: 45,
          title: 'Друг Деда Мороза и Чысхаана',
          message: 'Хороший результат! Загляните в разбор ответов ниже — там собрано много удивительных новогодних историй.'
        },
        {
          min: 0,
          title: 'Юный путешественник в новогоднюю сказку',
          message: 'Прекрасное начало праздника! Прочитайте интересные факты к вопросам и попробуйте сыграть ещё раз!'
        }
      ]
    },
    sah: {
      docTitle: 'Саҥа дьыллааҕы калейдоскоп — Бырааһынньыктааҕы биктэриинэ',
      heroBadge: 'Саҥа дьылынан! · С Новым годом! · Дьиэ кэргэҥҥэ уонна оскуолаҕа биктэриинэ',
      appTitle: 'Саҥа дьыллааҕы калейдоскоп',
      appSubtitle: 'Саҥа дьыл устуоруйатын, Саха сирин кыһынын уонна Чысхаан, сөбүлүүр остуоруйаларбыт уонна аан дойду үгэстэрин туһунан бырааһынньыктааҕы биктэриинэ.',
      chipCount: '30 ыйытыы · 3 таһым',
      bestScoreFmt: function (c, t, p) {
        return 'Бастыҥ көрдөрүү (30): ' + t + ' ыйытыыттан ' + c + ' (' + p + '%)';
      },
      labelMode: 'Эрэсиим уонна таһым',
      modes: {
        all30: 'Барыта 30 (чэпчэкиттэн дириҥҥэ)',
        quick15: 'Түргэн оонньуу (15)',
        easy: 'Хаар кыырпаҕа (10)',
        medium: 'Кыһыны билээччи (10)',
        hard: 'Үгэһи харыстааччы (10)'
      },
      labelShuffle: 'Ыйытыы бэрээдэгэ',
      shuffleOff: 'Утуу-субуу',
      shuffleOn: 'Булкуйа',
      labelTimer: 'Бириэмэ',
      timerOff: 'Бириэмэтэ суох',
      timerOn: '30 сөк / ыйытыы',
      labelSound: 'Тыас',
      soundOn: 'Баар',
      soundOff: 'Суох',
      btnStart: 'Биктэриинэни саҕалааһын',
      btnHome: '← Сүрүн сирэйгэ',
      counterFmt: function (idx, total) {
        return idx + ' / ' + total + ' ыйытыы';
      },
      scoreFmt: function (s) {
        return 'Сөп: ' + s;
      },
      streakFmt: function (s) {
        return 'Субуруччу: ' + s;
      },
      timerFmt: function (s) {
        return s + ' с';
      },
      soundToggleOn: 'Тыаһы араар',
      soundToggleOff: 'Тыаһы холбоо',
      langBtnLabel: 'РУС',
      langToggleTitle: 'Нууччалыы тылга көһөрүү',
      modeReviewPill: 'Сыыһалары көннөрүү',
      questionIndexFmt: function (idx) {
        return idx + '-с ыйытыы';
      },
      difficulties: {
        easy: 'Хаарчаан',
        medium: 'Билээччи',
        hard: 'Дириҥ'
      },
      letters: ['А', 'Б', 'В', 'Г'],
      keyboardHint: 'Тал — 1–4 тимэхтэр, салгыы — Enter',
      statusCorrect: 'Сөп! 🎄',
      statusWrong: 'Сыыһа',
      statusTimeout: 'Бириэмэ бүттэ',
      sourcePrefix: 'Төрүтэ: ',
      btnNext: 'Аныгыскы ыйытыы →',
      btnFinish: 'Түмүгү көрүү',
      confirmExit: 'Сүрүн сирэйгэ тахсаҕын дуо? Билиҥҥи түмүгүҥ харыстаммат.',
      newRecord: 'Саҥа бырааһынньыктааҕы рекорд!',
      statCorrect: 'Сөптөөх хоруй',
      statWrong: 'Сыыһа',
      statStreak: 'Уһун ситим',
      statTime: 'Бириэмэ',
      btnRestart: 'Өссө төгүл ааһыы',
      btnReviewMistakes: 'Сыыһалары көннөрүү',
      btnResultsHome: 'Сүрүн сирэйгэ',
      diplomaHeading: 'Саҥа дьыллааҕы туоһу сурук',
      diplomaSubtitle: 'Бырааһынньыктааҕы туоһу суругу харыстаа эбэтэр чакка ыыт',
      diplomaNameLabel: 'Аатыҥ эбэтэр хамаандаҥ аата (баҕа өттүнэн)',
      diplomaNamePlaceholder: 'Холобур: Сардаана Алексеева, 7 «А» кылаас',
      btnShareDiploma: 'Туоһу суругу үллэстэр',
      btnShareText: 'Түмүгү ыыт',
      btnDownloadDiploma: 'PNG харыстаа',
      diplomaHeaderTag: 'САҤА ДЬЫЛЛААҔЫ ТУОҺУ СУРУК',
      diplomaIssuedTo: 'Туттарыллар',
      diplomaModePrefix: 'Эрэсиим: ',
      diplomaFooterLabel: 'Бырааһынньыктааҕы өй-билии оонньуута',
      diplomaFooterUrl: 'Саҥа дьылынан! Дьолу-соргуну, ситиһиилэри!',
      diplomaFooterQrHint: 'Кэлэн иһэр Саҥа дьылынан! С Новым годом!',
      diplomaSavedHint: 'Туоһу сурук харыстанна! Билигин хартыынаны чакка ыытыахха сөп.',
      diplomaSharedHint: 'Туоһу сурук ыытылынна!',
      diplomaTextCopiedHint: 'Түмүк куоппуйаланна! Чакка туруор.',
      diplomaTextSharedHint: 'Түмүк ыытылынна!',
      diplomaShareTitle: 'Саҥа дьыллааҕы калейдоскоп — туоһу сурук',
      diplomaShareTextFmt: function (c, total, pct, timeStr, rankTitle, name) {
        var lead = name
          ? ('🎄 ' + name + ' — «Саҥа дьыллааҕы калейдоскоп» биктэриинэ түмүгэ:')
          : '🎄 «Саҥа дьыллааҕы калейдоскоп» биктэриинэҕэ мин түмүгүм:';
        var linkLine = (location.protocol === 'http:' || location.protocol === 'https:')
          ? ('\n\nБиктэриинэни ааһыы: ' + location.href.split('#')[0])
          : '';
        return lead + ' ' + total + ' ыйытыыттан ' + c + ' (' + pct + '%), бириэмэ ' + timeStr + '.\nАат: «' + rankTitle + '».' + linkLine;
      },
      reviewHeading: 'Хоруйдары ырытыы',
      filterAllFmt: function (n) { return 'Барыта (' + n + ')'; },
      filterWrongFmt: function (n) { return 'Сыыһалар (' + n + ')'; },
      filterCorrectFmt: function (n) { return 'Сөптөөхтөр (' + n + ')'; },
      reviewEmptyWrong: 'Сыыһа суох — барыта сөп! Дьиҥнээх Саҥа дьыллааҕы аптаах түмүк!',
      reviewEmptyOther: 'Бу салааҕа ыйытыы суох.',
      badgeCorrect: 'Сөп',
      badgeWrong: 'Сыыһа',
      badgeTimeout: 'Бириэмэ бүттэ',
      yourAnswerTimeout: 'Эн хоруйуҥ: бириэмэ бүттэ',
      yourAnswerFmt: function (a) { return 'Эн хоруйуҥ: ' + a; },
      correctAnswerFmt: function (a) { return 'Сөптөөх хоруй: ' + a; },
      ranks: [
        {
          min: 90,
          title: 'Саҥа дьыл үгэстэрин уонна кыһыҥҥы аптаах эйгэ чулуу билээччитэ',
          message: 'Бэртээхэй түмүк! Саҥа дьыл устуоруйатын, Саха сирин кыһынын, остуоруйалары уонна аан дойду үгэстэрин дириҥник билэҕин!'
        },
        {
          min: 70,
          title: 'Кыһыҥҥы остуоруйалар уонна бырааһынньыктар знатоктара',
          message: 'Олус үчүгэй көрдөрүү! Аҕыйах эрэ сэдэх устуоруйа чахчыта хаалла.'
        },
        {
          min: 45,
          title: 'Тымныы Оҕонньор уонна Чысхаан эрэллээх доҕоро',
          message: 'Үчүгэй түмүк! Аллара баар хоруйдар быһаарыыларын аах — онно элбэх сэргэх чахчы сурулунна.'
        },
        {
          min: 0,
          title: 'Саҥа дьыллааҕы остуоруйа айанньыта',
          message: 'Бырааһынньыгы үчүгэй саҕалааһын! Быһаарыылары көр уонна өссө төгүл оонньоон көр!'
        }
      ]
    }
  };

  var settings = {
    lang: 'ru',
    mode: 'all30',
    shuffle: false,
    timed: false,
    sound: true
  };

  var bestScores = {
    ru: null,
    sah: null
  };

  var currentScreen = 'start';
  var currentReviewFilter = 'all';
  var audioCtx = null;
  var playerName = '';
  var latestDiplomaBlob = null;
  var diplomaRenderTimer = null;
  var diplomaStatusTimer = null;

  var session = {
    questions: [],
    isReviewMode: false,
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    answers: [],
    answered: false,
    startTime: 0,
    elapsedMs: 0,
    timerId: null,
    timeLeft: TIMER_SECONDS
  };

  // DOM references
  var screenStart = document.getElementById('screen-start');
  var screenQuiz = document.getElementById('screen-quiz');
  var screenResults = document.getElementById('screen-results');

  var settingLangEl = document.getElementById('setting-lang');
  var heroBadge = document.getElementById('hero-badge');
  var appTitle = document.getElementById('app-title');
  var appSubtitle = document.getElementById('app-subtitle');
  var chipCount = document.getElementById('chip-count');

  var bestScoreBanner = document.getElementById('best-score-banner');
  var bestScoreText = document.getElementById('best-score-text');
  var labelMode = document.getElementById('label-mode');
  var settingModeEl = document.getElementById('setting-mode');
  var labelShuffle = document.getElementById('label-shuffle');
  var settingShuffleEl = document.getElementById('setting-shuffle');
  var labelTimer = document.getElementById('label-timer');
  var settingTimerEl = document.getElementById('setting-timer');
  var labelSound = document.getElementById('label-sound');
  var settingSoundEl = document.getElementById('setting-sound');
  var btnStart = document.getElementById('btn-start');

  var btnHome = document.getElementById('btn-home');
  var questionCounter = document.getElementById('question-counter');
  var scoreBadge = document.getElementById('score-badge');
  var streakBadge = document.getElementById('streak-badge');
  var timerBadge = document.getElementById('timer-badge');
  var btnLangQuiz = document.getElementById('btn-lang-quiz');
  var btnSoundToggle = document.getElementById('btn-sound-toggle');
  var iconSoundOn = btnSoundToggle.querySelector('.icon-sound-on');
  var iconSoundOff = btnSoundToggle.querySelector('.icon-sound-off');
  var progressSegments = document.getElementById('progress-segments');

  var questionCategory = document.getElementById('question-category');
  var questionDifficulty = document.getElementById('question-difficulty');
  var quizModePill = document.getElementById('quiz-mode-pill');
  var questionIndexLabel = document.getElementById('question-index-label');
  var questionText = document.getElementById('question-text');
  var questionMedia = document.getElementById('question-media');
  var questionImage = document.getElementById('question-image');
  var questionMediaCaptionWrap = questionMedia ? questionMedia.querySelector('.media-caption-wrap') : null;
  var questionMediaCaption = document.getElementById('question-media-caption');
  var questionMediaCredit = document.getElementById('question-media-credit');
  var optionsList = document.getElementById('options-list');
  var keyboardHint = document.getElementById('keyboard-hint');
  var explanationBox = document.getElementById('explanation-box');
  var explanationStatus = document.getElementById('explanation-status');
  var explanationText = document.getElementById('explanation-text');
  var explanationSource = document.getElementById('explanation-source');
  var btnNext = document.getElementById('btn-next');

  var scoreRingProgress = document.getElementById('score-ring-progress');
  var scoreRingValue = document.getElementById('score-ring-value');
  var scoreRingPercent = document.getElementById('score-ring-percent');
  var newRecordPill = document.getElementById('new-record-pill');
  var resultRank = document.getElementById('result-rank');
  var resultMessage = document.getElementById('result-message');
  var statLabelCorrect = document.getElementById('stat-label-correct');
  var statLabelWrong = document.getElementById('stat-label-wrong');
  var statLabelStreak = document.getElementById('stat-label-streak');
  var statLabelTime = document.getElementById('stat-label-time');
  var statCorrect = document.getElementById('stat-correct');
  var statWrong = document.getElementById('stat-wrong');
  var statStreak = document.getElementById('stat-streak');
  var statTime = document.getElementById('stat-time');
  var btnRestart = document.getElementById('btn-restart');
  var btnReviewMistakes = document.getElementById('btn-review-mistakes');
  var btnResultsHome = document.getElementById('btn-results-home');
  var diplomaHeading = document.getElementById('diploma-heading');
  var diplomaSubtitle = document.getElementById('diploma-subtitle');
  var diplomaNameLabel = document.getElementById('diploma-name-label');
  var diplomaNameInput = document.getElementById('diploma-name-input');
  var diplomaCanvas = document.getElementById('diploma-canvas');
  var btnShareDiploma = document.getElementById('btn-share-diploma');
  var btnShareText = document.getElementById('btn-share-text');
  var btnDownloadDiploma = document.getElementById('btn-download-diploma');
  var diplomaStatus = document.getElementById('diploma-status');
  var reviewHeading = document.getElementById('review-heading');
  var filterButtons = document.querySelectorAll('.filter-btn');
  var reviewList = document.getElementById('review-list');

  function t() {
    return I18N[settings.lang] || I18N.ru;
  }

  function loadStorage() {
    try {
      var savedSettings = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (savedSettings) {
        var parsed = JSON.parse(savedSettings);
        if (parsed.lang === 'ru' || parsed.lang === 'sah') settings.lang = parsed.lang;
        if (parsed.mode && I18N.ru.modes[parsed.mode]) settings.mode = parsed.mode;
        if (typeof parsed.shuffle === 'boolean') settings.shuffle = parsed.shuffle;
        if (typeof parsed.timed === 'boolean') settings.timed = parsed.timed;
        if (typeof parsed.sound === 'boolean') settings.sound = parsed.sound;
      }
    } catch (e) {}

    try {
      var savedBest = localStorage.getItem(STORAGE_BEST_KEY);
      if (savedBest) {
        var parsedBest = JSON.parse(savedBest);
        if (parsedBest && typeof parsedBest === 'object') {
          if (parsedBest.ru && typeof parsedBest.ru.correct === 'number') bestScores.ru = parsedBest.ru;
          if (parsedBest.sah && typeof parsedBest.sah.correct === 'number') bestScores.sah = parsedBest.sah;
        }
      }
    } catch (e) {}

    try {
      var savedName = localStorage.getItem(STORAGE_PLAYER_NAME_KEY);
      if (typeof savedName === 'string') {
        playerName = savedName.slice(0, 42);
        if (diplomaNameInput) diplomaNameInput.value = playerName;
      }
    } catch (e) {}
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {}
  }

  function saveBestScore(lang, record) {
    bestScores[lang] = record;
    try {
      localStorage.setItem(STORAGE_BEST_KEY, JSON.stringify(bestScores));
    } catch (e) {}
  }

  function getAudioContext() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(ctx, freq, startOffset, duration, type, peakGain) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var now = ctx.currentTime + startOffset;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSound(kind) {
    if (!settings.sound) return;
    try {
      var ctx = getAudioContext();
      if (!ctx) return;

      if (kind === 'correct') {
        playTone(ctx, 587.33, 0, 0.13, 'sine', 0.09);
        playTone(ctx, 783.99, 0.09, 0.22, 'sine', 0.1);
      } else if (kind === 'wrong') {
        playTone(ctx, 310, 0, 0.14, 'triangle', 0.08);
        playTone(ctx, 240, 0.1, 0.22, 'triangle', 0.07);
      } else if (kind === 'complete') {
        // Festive chime arpeggio
        playTone(ctx, 523.25, 0, 0.14, 'sine', 0.09);
        playTone(ctx, 659.25, 0.1, 0.14, 'sine', 0.09);
        playTone(ctx, 783.99, 0.2, 0.16, 'sine', 0.1);
        playTone(ctx, 1046.5, 0.32, 0.32, 'sine', 0.11);
      }
    } catch (e) {}
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function selectQuestionsForMode(mode) {
    if (mode === 'easy' || mode === 'medium' || mode === 'hard') {
      return SOURCE_QUESTIONS.filter(function (q) { return q.difficulty === mode; });
    }
    if (mode === 'quick15') {
      var easy = shuffleArray(SOURCE_QUESTIONS.filter(function (q) { return q.difficulty === 'easy'; })).slice(0, 5);
      var medium = shuffleArray(SOURCE_QUESTIONS.filter(function (q) { return q.difficulty === 'medium'; })).slice(0, 5);
      var hard = shuffleArray(SOURCE_QUESTIONS.filter(function (q) { return q.difficulty === 'hard'; })).slice(0, 5);
      return easy.concat(medium, hard);
    }
    return SOURCE_QUESTIONS.slice();
  }

  function prepareQuestion(q, shouldShuffleOptions) {
    var perm = [0, 1, 2, 3];
    if (shouldShuffleOptions) {
      perm = shuffleArray(perm);
    }
    var newCorrectIndex = perm.indexOf(q.correctIndex);

    return {
      id: q.id,
      difficulty: q.difficulty,
      topic: q.topic,
      image: q.image,
      correctIndex: newCorrectIndex,
      ru: {
        category: q.ru.category,
        question: q.ru.question,
        options: perm.map(function (i) { return q.ru.options[i]; }),
        explanation: q.ru.explanation,
        source: q.ru.source
      },
      sah: {
        category: q.sah.category,
        question: q.sah.question,
        options: perm.map(function (i) { return q.sah.options[i]; }),
        explanation: q.sah.explanation,
        source: q.sah.source
      }
    };
  }

  function applyLocalization() {
    var d = t();
    document.documentElement.lang = settings.lang === 'sah' ? 'sah' : 'ru';
    document.title = d.docTitle;

    heroBadge.textContent = d.heroBadge;
    appTitle.textContent = d.appTitle;
    appSubtitle.textContent = d.appSubtitle;
    chipCount.textContent = d.chipCount;

    labelMode.textContent = d.labelMode;
    settingModeEl.querySelectorAll('.mode-btn').forEach(function (btn) {
      var m = btn.getAttribute('data-mode');
      if (d.modes[m]) btn.textContent = d.modes[m];
    });

    labelShuffle.textContent = d.labelShuffle;
    settingShuffleEl.querySelector('[data-value="false"]').textContent = d.shuffleOff;
    settingShuffleEl.querySelector('[data-value="true"]').textContent = d.shuffleOn;

    labelTimer.textContent = d.labelTimer;
    settingTimerEl.querySelector('[data-value="false"]').textContent = d.timerOff;
    settingTimerEl.querySelector('[data-value="true"]').textContent = d.timerOn;

    labelSound.textContent = d.labelSound;
    settingSoundEl.querySelector('[data-value="true"]').textContent = d.soundOn;
    settingSoundEl.querySelector('[data-value="false"]').textContent = d.soundOff;

    btnStart.textContent = d.btnStart;
    btnHome.textContent = d.btnHome;
    quizModePill.textContent = d.modeReviewPill;
    keyboardHint.textContent = d.keyboardHint;
    btnLangQuiz.textContent = d.langBtnLabel;
    btnLangQuiz.title = d.langToggleTitle;

    newRecordPill.textContent = d.newRecord;
    statLabelCorrect.textContent = d.statCorrect;
    statLabelWrong.textContent = d.statWrong;
    statLabelStreak.textContent = d.statStreak;
    statLabelTime.textContent = d.statTime;
    btnRestart.textContent = d.btnRestart;
    btnReviewMistakes.textContent = d.btnReviewMistakes;
    btnResultsHome.textContent = d.btnResultsHome;
    diplomaHeading.textContent = d.diplomaHeading;
    diplomaSubtitle.textContent = d.diplomaSubtitle;
    diplomaNameLabel.textContent = d.diplomaNameLabel;
    diplomaNameInput.placeholder = d.diplomaNamePlaceholder;
    btnShareDiploma.textContent = d.btnShareDiploma;
    if (btnShareText) btnShareText.textContent = d.btnShareText;
    btnDownloadDiploma.textContent = d.btnDownloadDiploma;
    reviewHeading.textContent = d.reviewHeading;

    syncSettingsUI();
    renderBestScoreBanner();

    if (currentScreen === 'quiz' && session.questions.length > 0) {
      refreshActiveQuizTexts();
    } else if (currentScreen === 'results' && session.questions.length > 0) {
      refreshResultsTexts();
    }
  }

  function syncSegmentedControl(container, boolValue) {
    var target = String(boolValue);
    container.querySelectorAll('.seg-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-value') === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function syncSettingsUI() {
    var d = t();
    settingLangEl.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === settings.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    settingModeEl.querySelectorAll('.mode-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-mode') === settings.mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    syncSegmentedControl(settingShuffleEl, settings.shuffle);
    syncSegmentedControl(settingTimerEl, settings.timed);
    syncSegmentedControl(settingSoundEl, settings.sound);

    iconSoundOn.hidden = !settings.sound;
    iconSoundOff.hidden = settings.sound;
    btnSoundToggle.setAttribute('aria-pressed', settings.sound ? 'true' : 'false');
    btnSoundToggle.setAttribute('aria-label', settings.sound ? d.soundToggleOn : d.soundToggleOff);
  }

  function renderBestScoreBanner() {
    var record = bestScores[settings.lang];
    if (record) {
      bestScoreText.textContent = t().bestScoreFmt(record.correct, record.total, record.percent);
      bestScoreBanner.hidden = false;
    } else {
      bestScoreBanner.hidden = true;
    }
  }

  function showScreen(name) {
    currentScreen = name;
    screenStart.hidden = name !== 'start';
    screenQuiz.hidden = name !== 'quiz';
    screenResults.hidden = name !== 'results';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function stopTimer() {
    if (session.timerId !== null) {
      clearInterval(session.timerId);
      session.timerId = null;
    }
  }

  function updateTimerUI() {
    timerBadge.textContent = t().timerFmt(session.timeLeft);
    timerBadge.classList.toggle('is-warning', session.timeLeft <= 7);
  }

  function startTimer() {
    stopTimer();
    if (!settings.timed) {
      timerBadge.hidden = true;
      return;
    }
    session.timeLeft = TIMER_SECONDS;
    timerBadge.hidden = false;
    updateTimerUI();

    session.timerId = setInterval(function () {
      session.timeLeft -= 1;
      if (session.timeLeft <= 0) {
        session.timeLeft = 0;
        updateTimerUI();
        stopTimer();
        handleTimeout();
      } else {
        updateTimerUI();
      }
    }, 1000);
  }

  function buildProgressSegments(count) {
    progressSegments.textContent = '';
    progressSegments.classList.toggle('is-dense', count > 15);
    for (var i = 0; i < count; i++) {
      var seg = document.createElement('div');
      seg.className = 'progress-seg';
      seg.setAttribute('data-index', String(i));
      progressSegments.appendChild(seg);
    }
  }

  function updateProgressSegments() {
    progressSegments.querySelectorAll('.progress-seg').forEach(function (seg, idx) {
      seg.classList.remove('is-current', 'is-correct', 'is-wrong');
      if (idx < session.answers.length) {
        seg.classList.add(session.answers[idx].isCorrect ? 'is-correct' : 'is-wrong');
      } else if (idx === session.currentIndex) {
        seg.classList.add('is-current');
      }
    });
  }

  function startQuiz(customQuestions, isReviewMode) {
    stopTimer();
    var baseList = customQuestions ? customQuestions.slice() : selectQuestionsForMode(settings.mode);
    if (settings.shuffle) {
      baseList = shuffleArray(baseList);
    }

    session.questions = baseList.map(function (q) {
      return prepareQuestion(q, settings.shuffle);
    });
    session.isReviewMode = Boolean(isReviewMode);
    session.currentIndex = 0;
    session.score = 0;
    session.streak = 0;
    session.maxStreak = 0;
    session.answers = [];
    session.answered = false;
    session.startTime = Date.now();
    session.elapsedMs = 0;
    session.timeLeft = TIMER_SECONDS;

    quizModePill.hidden = !session.isReviewMode;
    buildProgressSegments(session.questions.length);
    showScreen('quiz');
    renderCurrentQuestion();
  }

  function updateQuizTopbar() {
    var d = t();
    var total = session.questions.length;
    questionCounter.textContent = d.counterFmt(session.currentIndex + 1, total);
    scoreBadge.textContent = d.scoreFmt(session.score);

    if (session.streak >= 2) {
      streakBadge.textContent = d.streakFmt(session.streak);
      streakBadge.hidden = false;
    } else {
      streakBadge.hidden = true;
    }

    if (settings.timed) {
      updateTimerUI();
    }
  }

  function renderQuestionMedia(q, langData, showCaption) {
    if (!q.image || !q.image.src) {
      questionMedia.hidden = true;
      if (questionMediaCaptionWrap) {
        questionMediaCaptionWrap.hidden = true;
      }
      questionImage.removeAttribute('src');
      return;
    }

    var reveal = Boolean(showCaption);

    questionMedia.classList.remove('is-portrait', 'is-landscape', 'is-contain');
    questionMedia.classList.add('is-' + (q.image.fit || 'landscape'));

    questionImage.onload = function () {
      questionMedia.hidden = false;
    };
    questionImage.onerror = function () {
      questionMedia.hidden = true;
    };

    var caption = (q.image.caption && q.image.caption[settings.lang]) || '';
    questionImage.alt = reveal ? (caption || langData.question) : langData.category;
    questionMediaCaption.textContent = reveal ? caption : '';
    questionMediaCredit.textContent = reveal ? (q.image.credit || '') : '';
    if (questionMediaCaptionWrap) {
      questionMediaCaptionWrap.hidden = !reveal;
    }
    questionMedia.hidden = false;
    if (questionImage.getAttribute('src') !== q.image.src) {
      questionImage.src = q.image.src;
    }
  }

  function renderCurrentQuestion() {
    var d = t();
    var q = session.questions[session.currentIndex];
    var langData = q[settings.lang];
    session.answered = false;

    updateQuizTopbar();
    updateProgressSegments();

    questionCategory.textContent = langData.category;
    questionDifficulty.className = 'diff-badge is-' + q.difficulty;
    questionDifficulty.textContent = d.difficulties[q.difficulty] || '';
    questionIndexLabel.textContent = d.questionIndexFmt(session.currentIndex + 1);
    questionText.textContent = langData.question;

    renderQuestionMedia(q, langData, false);

    explanationBox.hidden = true;
    explanationBox.classList.remove('is-correct', 'is-wrong');
    btnNext.hidden = true;

    optionsList.textContent = '';
    langData.options.forEach(function (optText, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn';
      btn.setAttribute('data-index', String(idx));

      var letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = d.letters[idx] || String(idx + 1);

      var text = document.createElement('span');
      text.className = 'option-text';
      text.textContent = optText;

      var icon = document.createElement('span');
      icon.className = 'option-status-icon';
      icon.setAttribute('aria-hidden', 'true');

      btn.appendChild(letter);
      btn.appendChild(text);
      btn.appendChild(icon);

      btn.addEventListener('click', function () {
        handleAnswer(idx);
      });

      optionsList.appendChild(btn);
    });

    startTimer();
  }

  function refreshActiveQuizTexts() {
    var d = t();
    var q = session.questions[session.currentIndex];
    if (!q) return;
    var langData = q[settings.lang];

    updateQuizTopbar();
    questionCategory.textContent = langData.category;
    questionDifficulty.textContent = d.difficulties[q.difficulty] || '';
    questionIndexLabel.textContent = d.questionIndexFmt(session.currentIndex + 1);
    questionText.textContent = langData.question;
    renderQuestionMedia(q, langData, session.answered);

    optionsList.querySelectorAll('.option-btn').forEach(function (btn, idx) {
      var letterEl = btn.querySelector('.option-letter');
      var textEl = btn.querySelector('.option-text');
      if (letterEl) letterEl.textContent = d.letters[idx] || String(idx + 1);
      if (textEl) textEl.textContent = langData.options[idx] || '';
    });

    if (session.answered) {
      var lastEntry = session.answers[session.answers.length - 1];
      if (lastEntry) {
        if (lastEntry.timedOut) {
          explanationStatus.textContent = d.statusTimeout;
        } else if (lastEntry.isCorrect) {
          explanationStatus.textContent = d.statusCorrect;
        } else {
          explanationStatus.textContent = d.statusWrong;
        }
        explanationText.textContent = langData.explanation;
        explanationSource.textContent = d.sourcePrefix + langData.source;
      }
      var isLast = session.currentIndex >= session.questions.length - 1;
      btnNext.textContent = isLast ? d.btnFinish : d.btnNext;
    }
  }

  function revealOutcome(selectedIndex, timedOut) {
    var d = t();
    var q = session.questions[session.currentIndex];
    var langData = q[settings.lang];
    var isCorrect = !timedOut && selectedIndex === q.correctIndex;

    if (isCorrect) {
      session.score += 1;
      session.streak += 1;
      if (session.streak > session.maxStreak) {
        session.maxStreak = session.streak;
      }
      playSound('correct');
    } else {
      session.streak = 0;
      playSound('wrong');
    }

    session.answers.push({
      questionObj: q,
      selectedIndex: timedOut ? null : selectedIndex,
      correctIndex: q.correctIndex,
      isCorrect: isCorrect,
      timedOut: Boolean(timedOut)
    });

    optionsList.querySelectorAll('.option-btn').forEach(function (btn, idx) {
      btn.disabled = true;
      var icon = btn.querySelector('.option-status-icon');
      if (idx === q.correctIndex) {
        btn.classList.add('is-correct');
        icon.textContent = '✓';
      } else if (!timedOut && idx === selectedIndex) {
        btn.classList.add('is-wrong');
        icon.textContent = '✕';
      } else {
        btn.classList.add('is-dimmed');
      }
    });

    explanationBox.classList.remove('is-correct', 'is-wrong');
    explanationBox.classList.add(isCorrect ? 'is-correct' : 'is-wrong');

    if (timedOut) {
      explanationStatus.textContent = d.statusTimeout;
    } else if (isCorrect) {
      explanationStatus.textContent = d.statusCorrect;
    } else {
      explanationStatus.textContent = d.statusWrong;
    }

    explanationText.textContent = langData.explanation;
    explanationSource.textContent = d.sourcePrefix + langData.source;
    explanationBox.hidden = false;
    renderQuestionMedia(q, langData, true);

    var isLast = session.currentIndex >= session.questions.length - 1;
    btnNext.textContent = isLast ? d.btnFinish : d.btnNext;
    btnNext.hidden = false;

    updateQuizTopbar();
    updateProgressSegments();
  }

  function handleAnswer(selectedIndex) {
    if (session.answered) return;
    session.answered = true;
    stopTimer();
    revealOutcome(selectedIndex, false);
  }

  function handleTimeout() {
    if (session.answered) return;
    session.answered = true;
    revealOutcome(null, true);
  }

  function goToNextQuestion() {
    if (!session.answered) return;
    if (session.currentIndex < session.questions.length - 1) {
      session.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  function formatDuration(ms) {
    var totalSeconds = Math.max(1, Math.round(ms / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    return minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  }

  function getRankInfo(percent) {
    var ranks = t().ranks;
    for (var i = 0; i < ranks.length; i++) {
      if (percent >= ranks[i].min) {
        return ranks[i];
      }
    }
    return ranks[ranks.length - 1];
  }

  function refreshResultsTexts() {
    var d = t();
    var total = session.questions.length;
    var correct = session.score;
    var wrong = total - correct;
    var percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    var rank = getRankInfo(percent);
    resultRank.textContent = rank.title;
    resultMessage.textContent = rank.message;

    filterButtons.forEach(function (btn) {
      var filter = btn.getAttribute('data-filter');
      if (filter === 'all') btn.textContent = d.filterAllFmt(total);
      if (filter === 'wrong') btn.textContent = d.filterWrongFmt(wrong);
      if (filter === 'correct') btn.textContent = d.filterCorrectFmt(correct);
    });

    renderReviewList(currentReviewFilter);
    renderDiplomaCard();
  }

  function savePlayerName(val) {
    playerName = String(val || '').slice(0, 42);
    try {
      localStorage.setItem(STORAGE_PLAYER_NAME_KEY, playerName);
    } catch (e) {}
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawWrappedCenteredText(ctx, text, centerX, startY, maxWidth, lineHeight, maxLines) {
    var words = String(text || '').trim().split(/\s+/);
    var lines = [];
    var current = '';

    for (var i = 0; i < words.length; i++) {
      var testLine = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(testLine).width <= maxWidth || !current) {
        current = testLine;
      } else {
        lines.push(current);
        current = words[i];
      }
    }
    if (current) lines.push(current);

    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      var last = lines[maxLines - 1];
      while (last.length > 3 && ctx.measureText(last + '…').width > maxWidth) {
        last = last.slice(0, -1).trim();
      }
      lines[maxLines - 1] = last + '…';
    }

    for (var li = 0; li < lines.length; li++) {
      ctx.fillText(lines[li], centerX, startY + li * lineHeight);
    }

    return startY + Math.max(0, lines.length - 1) * lineHeight;
  }

  function formatDiplomaDate() {
    var now = new Date();
    try {
      return new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).format(now);
    } catch (e) {
      var dd = String(now.getDate()).padStart(2, '0');
      var mm = String(now.getMonth() + 1).padStart(2, '0');
      return dd + '.' + mm + '.' + now.getFullYear();
    }
  }

  function showDiplomaStatus(message) {
    if (!diplomaStatus) return;
    if (diplomaStatusTimer !== null) {
      clearTimeout(diplomaStatusTimer);
    }
    diplomaStatus.textContent = message;
    diplomaStatus.hidden = false;
    diplomaStatusTimer = setTimeout(function () {
      diplomaStatus.hidden = true;
    }, 4500);
  }

  function renderDiplomaCard() {
    if (!diplomaCanvas || session.questions.length === 0) return;
    var ctx = diplomaCanvas.getContext('2d');
    if (!ctx) return;

    var W = 1080;
    var H = 1350;
    var d = t();
    var total = session.questions.length;
    var correct = session.score;
    var percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    var rank = getRankInfo(percent);
    var timeStr = formatDuration(session.elapsedMs);
    var trimmedName = playerName.trim();
    var modeLabel = session.isReviewMode ? d.modeReviewPill : (d.modes[settings.mode] || '');

    ctx.clearRect(0, 0, W, H);

    // Outer deep-blue winter frame
    var outerGrad = ctx.createLinearGradient(0, 0, W, H);
    outerGrad.addColorStop(0, '#07162C');
    outerGrad.addColorStop(1, '#153F6B');
    ctx.fillStyle = outerGrad;
    ctx.fillRect(0, 0, W, H);

    // Inner diploma card fill
    ctx.save();
    traceRoundedRect(ctx, 36, 36, 1008, 1278, 28);
    ctx.fillStyle = '#FAFBFD';
    ctx.fill();
    ctx.clip();

    // 1. Top winter New Year illustration (y: 36..300)
    var heroX = 36;
    var heroY = 36;
    var heroW = 1008;
    var heroH = 264;

    var skyGrad = ctx.createLinearGradient(0, heroY, 0, heroY + heroH);
    skyGrad.addColorStop(0, '#07162C');
    skyGrad.addColorStop(0.58, '#12365F');
    skyGrad.addColorStop(1, '#1E5888');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(heroX, heroY, heroW, heroH);

    // Aurora borealis wave
    var aurGrad = ctx.createLinearGradient(heroX, 0, heroX + heroW, 0);
    aurGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
    aurGrad.addColorStop(0.32, 'rgba(52, 211, 153, 0.38)');
    aurGrad.addColorStop(0.68, 'rgba(56, 189, 248, 0.35)');
    aurGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
    ctx.fillStyle = aurGrad;
    ctx.beginPath();
    ctx.moveTo(heroX + 40, heroY + 92);
    ctx.quadraticCurveTo(heroX + 280, heroY + 34, heroX + 520, heroY + 88);
    ctx.quadraticCurveTo(heroX + 760, heroY + 138, heroX + 980, heroY + 62);
    ctx.lineTo(heroX + 980, heroY + 132);
    ctx.quadraticCurveTo(heroX + 750, heroY + 182, heroX + 510, heroY + 124);
    ctx.quadraticCurveTo(heroX + 270, heroY + 72, heroX + 40, heroY + 138);
    ctx.closePath();
    ctx.fill();

    // Snowflakes
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    [
      [130, 88, 3], [215, 135, 2.2], [310, 96, 2.6],
      [760, 92, 2.8], [860, 128, 2.2], [935, 86, 3]
    ].forEach(function (sf) {
      ctx.beginPath();
      ctx.arc(sf[0], sf[1], sf[2], 0, Math.PI * 2);
      ctx.fill();
    });

    // Snowy hills
    ctx.fillStyle = '#DCEAF7';
    ctx.beginPath();
    ctx.moveTo(heroX, heroY + 216);
    ctx.quadraticCurveTo(heroX + 280, heroY + 194, heroX + 560, heroY + 214);
    ctx.quadraticCurveTo(heroX + 820, heroY + 230, heroX + heroW, heroY + 206);
    ctx.lineTo(heroX + heroW, heroY + heroH);
    ctx.lineTo(heroX, heroY + heroH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#F1F7FD';
    ctx.beginPath();
    ctx.moveTo(heroX, heroY + 238);
    ctx.quadraticCurveTo(heroX + 340, heroY + 220, heroX + 680, heroY + 240);
    ctx.quadraticCurveTo(heroX + 860, heroY + 248, heroX + heroW, heroY + 232);
    ctx.lineTo(heroX + heroW, heroY + heroH);
    ctx.lineTo(heroX, heroY + heroH);
    ctx.closePath();
    ctx.fill();

    // Centerpiece Festive Tree (below header pill)
    var tx = W / 2;
    var ty = heroY + 78;
    ctx.fillStyle = '#6E4726';
    ctx.fillRect(tx - 11, ty + 148, 22, 26);

    function drawTreeTier(topY, botY, halfW, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(tx, ty + topY);
      ctx.lineTo(tx - halfW, ty + botY);
      ctx.lineTo(tx + halfW, ty + botY);
      ctx.closePath();
      ctx.fill();
    }
    drawTreeTier(84, 156, 78, '#14532D');
    drawTreeTier(50, 118, 60, '#166534');
    drawTreeTier(18, 78, 42, '#15803D');

    // Baubles on tree
    [
      [-18, 64, '#EF4444'], [16, 70, '#F59E0B'],
      [-30, 104, '#38BDF8'], [6, 98, '#FDE047'], [28, 108, '#EF4444'],
      [-42, 142, '#F59E0B'], [-4, 138, '#EC4899'], [38, 144, '#38BDF8']
    ].forEach(function (b) {
      ctx.fillStyle = b[2];
      ctx.beginPath();
      ctx.arc(tx + b[0], ty + b[1], 5.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top Gold/Red Star
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(tx, ty + 14, 9, 0, Math.PI * 2);
    ctx.fill();

    // Snowman on left
    var smX = heroX + 165;
    var smY = heroY + 172;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(smX, smY + 46, 22, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(smX, smY + 18, 15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(smX, smY - 4, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(smX - 10, smY + 4, 20, 5);

    // Frosty Serge on right
    var sx = heroX + 858;
    var sy = heroY + 124;
    ctx.fillStyle = '#7A4F2B';
    ctx.fillRect(sx, sy + 18, 18, 112);
    ctx.fillStyle = '#E0F2FE';
    ctx.fillRect(sx - 3, sy + 40, 24, 6);
    ctx.fillStyle = '#4E3119';
    ctx.fillRect(sx - 3, sy + 58, 24, 6);
    ctx.fillRect(sx - 3, sy + 76, 24, 6);
    ctx.fillStyle = '#E2E8F0';
    ctx.beginPath();
    ctx.moveTo(sx - 4, sy + 18);
    ctx.lineTo(sx + 9, sy);
    ctx.lineTo(sx + 22, sy + 18);
    ctx.closePath();
    ctx.fill();

    // Header tag pill
    ctx.font = '700 20px "PT Sans", "Segoe UI", sans-serif';
    var tagW = Math.max(310, ctx.measureText(d.diplomaHeaderTag).width + 56);
    var tagX = (W - tagW) / 2;
    traceRoundedRect(ctx, tagX, 52, tagW, 40, 20);
    ctx.fillStyle = 'rgba(7, 22, 44, 0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#FEF08A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.diplomaHeaderTag, W / 2, 73);

    // 2. Heritage strip (y: 300..352)
    ctx.fillStyle = '#0F2D4A';
    ctx.fillRect(heroX, 300, heroW, 52);
    ctx.strokeStyle = 'rgba(243, 196, 99, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(heroX, 300);
    ctx.lineTo(heroX + heroW, 300);
    ctx.moveTo(heroX, 352);
    ctx.lineTo(heroX + heroW, 352);
    ctx.stroke();
    ctx.font = '700 20px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillStyle = '#F9E6B8';
    ctx.fillText(d.heroBadge, W / 2, 327, 940);

    // 3. Ivory body diamond ornament (y: 392)
    ctx.strokeStyle = 'rgba(212, 148, 42, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(310, 392);
    ctx.lineTo(474, 392);
    ctx.moveTo(606, 392);
    ctx.lineTo(770, 392);
    ctx.stroke();

    function drawDiamond(cx, cy, rx, ry, filled) {
      ctx.beginPath();
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx + rx, cy);
      ctx.lineTo(cx, cy + ry);
      ctx.lineTo(cx - rx, cy);
      ctx.closePath();
      if (filled) {
        ctx.fillStyle = 'rgba(212, 148, 42, 0.22)';
        ctx.fill();
      }
      ctx.strokeStyle = '#D4942A';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }
    drawDiamond(508, 392, 16, 11, false);
    drawDiamond(540, 392, 18, 14, true);
    drawDiamond(572, 392, 16, 11, false);
    ctx.fillStyle = '#D4942A';
    ctx.beginPath();
    ctx.arc(540, 392, 4, 0, Math.PI * 2);
    ctx.fill();

    // 4. Quiz Title
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#0F2D4A';
    ctx.font = '700 36px "PT Serif", Georgia, serif';
    ctx.fillText(d.appTitle, W / 2, 452, 900);

    // 5. Optional player name & adaptive ring placement
    var ringY = 606;
    var ringR = 96;
    var ringStroke = 18;
    var rankStartY = 758;
    var rankFontSize = 32;
    var rankLineHeight = 40;

    if (trimmedName) {
      ctx.fillStyle = '#52657A';
      ctx.font = '700 20px "PT Sans", "Segoe UI", sans-serif';
      ctx.fillText(d.diplomaIssuedTo, W / 2, 496);

      var nameFontSize = 38;
      ctx.font = '700 ' + nameFontSize + 'px "PT Serif", Georgia, serif';
      while (nameFontSize > 24 && ctx.measureText(trimmedName).width > 860) {
        nameFontSize -= 2;
        ctx.font = '700 ' + nameFontSize + 'px "PT Serif", Georgia, serif';
      }
      ctx.fillStyle = '#174870';
      ctx.fillText(trimmedName, W / 2, 542, 880);

      var lineHalf = Math.min(240, Math.max(90, ctx.measureText(trimmedName).width / 2 + 28));
      ctx.strokeStyle = 'rgba(212, 148, 42, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(W / 2 - lineHalf, 558);
      ctx.lineTo(W / 2 + lineHalf, 558);
      ctx.stroke();

      ringY = 674;
      ringR = 86;
      ringStroke = 16;
      rankStartY = 808;
      rankFontSize = 29;
      rankLineHeight = 37;
    }

    // 6. Score Ring
    ctx.beginPath();
    ctx.arc(W / 2, ringY, ringR, 0, Math.PI * 2);
    ctx.strokeStyle = '#E4ECF4';
    ctx.lineWidth = ringStroke;
    ctx.stroke();

    var ringColor = percent >= 70 ? '#1B7A54' : (percent >= 45 ? '#D4942A' : '#1F6388');
    if (percent > 0) {
      var startAng = -Math.PI / 2;
      var endAng = startAng + Math.PI * 2 * (percent / 100);
      ctx.beginPath();
      ctx.arc(W / 2, ringY, ringR, startAng, endAng);
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = ringStroke;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#0F2D4A';
    ctx.font = '700 ' + (trimmedName ? 46 : 52) + 'px "PT Serif", Georgia, serif';
    ctx.fillText(correct + ' / ' + total, W / 2, ringY - 12);

    ctx.fillStyle = '#52657A';
    ctx.font = '700 ' + (trimmedName ? 24 : 26) + 'px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillText(percent + '%', W / 2, ringY + 28);

    // 7. Rank Title + Mode Pill
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#0F2D4A';
    ctx.font = '700 ' + rankFontSize + 'px "PT Serif", Georgia, serif';
    var rankBottomY = drawWrappedCenteredText(ctx, rank.title, W / 2, rankStartY, 860, rankLineHeight, 3);

    ctx.font = '700 20px "PT Sans", "Segoe UI", sans-serif';
    var pillText = d.diplomaModePrefix + modeLabel;
    var pillW = Math.min(820, ctx.measureText(pillText).width + 48);
    var pillY = Math.min(934, rankBottomY + 20);
    traceRoundedRect(ctx, (W - pillW) / 2, pillY, pillW, 42, 21);
    ctx.fillStyle = '#EBF3FA';
    ctx.fill();
    ctx.strokeStyle = '#C6DCEF';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#174870';
    ctx.textBaseline = 'middle';
    ctx.fillText(pillText, W / 2, pillY + 22, 790);

    // 8. Three Stats Boxes (y: 996..1110)
    var statY = 996;
    var statH = 114;
    var boxW = 284;
    var boxGap = 24;
    var startBoxX = (W - (boxW * 3 + boxGap * 2)) / 2;
    var statItems = [
      { label: d.statCorrect, value: correct + ' / ' + total, color: '#1B7A54' },
      { label: d.statTime, value: timeStr, color: '#0F2D4A' },
      { label: d.statStreak, value: String(session.maxStreak), color: '#D4942A' }
    ];

    statItems.forEach(function (item, idx) {
      var bxStat = startBoxX + idx * (boxW + boxGap);
      traceRoundedRect(ctx, bxStat, statY, boxW, statH, 18);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.strokeStyle = '#DCE5EF';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#52657A';
      ctx.font = '700 18px "PT Sans", "Segoe UI", sans-serif';
      ctx.fillText(item.label, bxStat + boxW / 2, statY + 36, boxW - 24);

      ctx.fillStyle = item.color;
      ctx.font = '700 34px "PT Sans", "Segoe UI", sans-serif';
      ctx.fillText(item.value, bxStat + boxW / 2, statY + 80, boxW - 24);
    });

    // 9. Date line
    ctx.fillStyle = '#52657A';
    ctx.font = '400 20px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillText(formatDiplomaDate(), W / 2, 1146);

    // 10. Bottom dark-blue footer with snowflake seal (y: 1176..1314)
    ctx.fillStyle = '#0B1F3A';
    ctx.fillRect(heroX, 1176, heroW, 138);
    ctx.strokeStyle = 'rgba(243, 196, 99, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(heroX, 1176);
    ctx.lineTo(heroX + heroW, 1176);
    ctx.stroke();

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#F9E6B8';
    ctx.font = '700 20px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillText(d.diplomaFooterLabel, 82, 1218, 760);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 27px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillText(d.diplomaFooterUrl, 82, 1254, 760);

    ctx.fillStyle = 'rgba(220, 235, 247, 0.85)';
    ctx.font = '400 17px "PT Sans", "Segoe UI", sans-serif';
    ctx.fillText(d.diplomaFooterQrHint, 82, 1285, 760);
    ctx.restore();

    // Festive snowflake seal on right
    var sealCx = 948;
    var sealCy = 1242;
    ctx.beginPath();
    ctx.arc(sealCx, sealCy, 46, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.fill();
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(sealCx, sealCy);
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    for (var sa = 0; sa < 6; sa++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -28);
      ctx.moveTo(0, -16);
      ctx.lineTo(-7, -23);
      ctx.moveTo(0, -16);
      ctx.lineTo(7, -23);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();

    // Decorative inner double gold border
    traceRoundedRect(ctx, 36, 36, 1008, 1278, 28);
    ctx.strokeStyle = '#D4942A';
    ctx.lineWidth = 4;
    ctx.stroke();

    traceRoundedRect(ctx, 48, 48, 984, 1254, 20);
    ctx.strokeStyle = 'rgba(243, 196, 99, 0.52)';
    ctx.lineWidth = 2;
    ctx.stroke();

    latestDiplomaBlob = null;
    if (diplomaCanvas.toBlob) {
      diplomaCanvas.toBlob(function (blob) {
        latestDiplomaBlob = blob;
      }, 'image/png');
    }
  }

  function triggerBlobDownload(blob, filename) {
    var d = t();
    if (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showDiplomaStatus(d.diplomaSavedHint);
      return;
    }

    if (diplomaCanvas) {
      var dataUrl = diplomaCanvas.toDataURL('image/png');
      var link = document.createElement('a');
      link.href = dataUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showDiplomaStatus(d.diplomaSavedHint);
    }
  }

  function downloadDiplomaPng() {
    var filename = 'diplom-noviy-god-' + settings.lang + '.png';
    if (latestDiplomaBlob) {
      triggerBlobDownload(latestDiplomaBlob, filename);
      return;
    }
    if (diplomaCanvas && diplomaCanvas.toBlob) {
      diplomaCanvas.toBlob(function (blob) {
        latestDiplomaBlob = blob;
        triggerBlobDownload(blob, filename);
      }, 'image/png');
    } else {
      triggerBlobDownload(null, filename);
    }
  }

  function buildShareMessage() {
    var d = t();
    var total = session.questions.length;
    var correct = session.score;
    var percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    var rank = getRankInfo(percent);
    var timeStr = formatDuration(session.elapsedMs);
    return d.diplomaShareTextFmt(correct, total, percent, timeStr, rank.title, playerName.trim());
  }

  function copyTextFallback(text) {
    var d = t();
    function execFallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
      showDiplomaStatus(d.diplomaTextCopiedHint);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showDiplomaStatus(d.diplomaTextCopiedHint);
      }).catch(execFallback);
    } else {
      execFallback();
    }
  }

  function shareResultText() {
    var d = t();
    var shareText = buildShareMessage();
    if (navigator.share) {
      navigator.share({
        title: d.diplomaShareTitle,
        text: shareText
      }).then(function () {
        showDiplomaStatus(d.diplomaTextSharedHint);
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copyTextFallback(shareText);
      });
      return;
    }
    copyTextFallback(shareText);
  }

  function shareDiplomaPng() {
    var d = t();
    var shareText = buildShareMessage();
    var filename = 'diplom-noviy-god-' + settings.lang + '.png';

    function runShareWithBlob(blob) {
      if (blob && typeof File === 'function' && navigator.share && navigator.canShare) {
        try {
          var file = new File([blob], filename, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            navigator.share({
              files: [file],
              title: d.diplomaShareTitle,
              text: shareText
            }).then(function () {
              showDiplomaStatus(d.diplomaSharedHint);
            }).catch(function (err) {
              if (err && err.name === 'AbortError') return;
              triggerBlobDownload(blob, filename);
            });
            return;
          }
        } catch (e) {}
      }
      triggerBlobDownload(blob, filename);
    }

    if (latestDiplomaBlob) {
      runShareWithBlob(latestDiplomaBlob);
      return;
    }

    if (diplomaCanvas && diplomaCanvas.toBlob) {
      diplomaCanvas.toBlob(function (blob) {
        latestDiplomaBlob = blob;
        runShareWithBlob(blob);
      }, 'image/png');
    } else {
      triggerBlobDownload(null, filename);
    }
  }

  function finishQuiz() {
    stopTimer();
    playSound('complete');

    var total = session.questions.length;
    var correct = session.score;
    var wrong = total - correct;
    var percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    session.elapsedMs = Date.now() - session.startTime;

    var isNewRecord = false;
    if (!session.isReviewMode && total === SOURCE_QUESTIONS.length) {
      var currentBest = bestScores[settings.lang];
      if (!currentBest || correct > currentBest.correct) {
        saveBestScore(settings.lang, { correct: correct, total: total, percent: percent });
        isNewRecord = true;
      }
      renderBestScoreBanner();
    }

    scoreRingValue.textContent = correct + ' / ' + total;
    scoreRingPercent.textContent = percent + '%';

    scoreRingProgress.classList.remove('is-high', 'is-mid');
    if (percent >= 70) {
      scoreRingProgress.classList.add('is-high');
    } else if (percent >= 45) {
      scoreRingProgress.classList.add('is-mid');
    }

    scoreRingProgress.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    scoreRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);

    newRecordPill.hidden = !isNewRecord;
    statCorrect.textContent = String(correct);
    statWrong.textContent = String(wrong);
    statStreak.textContent = String(session.maxStreak);
    statTime.textContent = formatDuration(session.elapsedMs);

    btnReviewMistakes.hidden = wrong === 0;

    currentReviewFilter = 'all';
    refreshResultsTexts();
    setActiveReviewFilter('all');
    showScreen('results');

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var offset = RING_CIRCUMFERENCE * (1 - percent / 100);
        scoreRingProgress.style.strokeDashoffset = String(offset);
      });
    });
  }

  function setActiveReviewFilter(filter) {
    currentReviewFilter = filter;
    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderReviewList(filter);
  }

  function renderReviewList(filter) {
    var d = t();
    reviewList.textContent = '';

    var items = session.answers.filter(function (entry) {
      if (filter === 'correct') return entry.isCorrect;
      if (filter === 'wrong') return !entry.isCorrect;
      return true;
    });

    if (items.length === 0) {
      var empty = document.createElement('div');
      empty.className = 'review-empty';
      empty.textContent = filter === 'wrong' ? d.reviewEmptyWrong : d.reviewEmptyOther;
      reviewList.appendChild(empty);
      return;
    }

    items.forEach(function (entry) {
      var origIdx = session.answers.indexOf(entry) + 1;
      var q = entry.questionObj;
      var langData = q[settings.lang];

      var card = document.createElement('div');
      card.className = 'review-item ' + (entry.isCorrect ? 'is-correct' : 'is-wrong');

      var head = document.createElement('div');
      head.className = 'review-item-head';

      var qTitle = document.createElement('p');
      qTitle.className = 'review-item-q';
      qTitle.textContent = origIdx + '. ' + langData.question;

      var badge = document.createElement('span');
      badge.className = 'review-badge ' + (entry.isCorrect ? 'is-correct' : 'is-wrong');
      if (entry.isCorrect) {
        badge.textContent = d.badgeCorrect;
      } else if (entry.timedOut) {
        badge.textContent = d.badgeTimeout;
      } else {
        badge.textContent = d.badgeWrong;
      }

      head.appendChild(qTitle);
      head.appendChild(badge);
      card.appendChild(head);

      var bodyRow = document.createElement('div');
      bodyRow.className = 'review-body-row';

      if (q.image && q.image.src) {
        var thumb = document.createElement('img');
        thumb.className = 'review-thumb' + (q.image.fit === 'contain' ? ' is-contain' : '');
        thumb.src = q.image.src;
        thumb.alt = (q.image.caption && q.image.caption[settings.lang]) || '';
        thumb.onerror = function () { thumb.hidden = true; };
        bodyRow.appendChild(thumb);
      }

      var textCol = document.createElement('div');
      textCol.className = 'review-text-col';

      var answersWrap = document.createElement('div');
      answersWrap.className = 'review-answers';

      if (!entry.isCorrect) {
        var userLine = document.createElement('div');
        userLine.className = 'review-ans-line is-user-wrong';
        userLine.textContent = entry.timedOut
          ? d.yourAnswerTimeout
          : d.yourAnswerFmt(langData.options[entry.selectedIndex]);
        answersWrap.appendChild(userLine);
      }

      var correctLine = document.createElement('div');
      correctLine.className = 'review-ans-line is-correct-ans';
      correctLine.textContent = d.correctAnswerFmt(langData.options[entry.correctIndex]);
      answersWrap.appendChild(correctLine);

      textCol.appendChild(answersWrap);

      var exp = document.createElement('p');
      exp.className = 'review-explanation';
      exp.textContent = langData.explanation;
      textCol.appendChild(exp);

      var src = document.createElement('p');
      src.className = 'review-source';
      src.textContent = d.sourcePrefix + langData.source;
      textCol.appendChild(src);

      bodyRow.appendChild(textCol);
      card.appendChild(bodyRow);
      reviewList.appendChild(card);
    });
  }

  // Event listeners
  settingLangEl.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.lang-btn');
    if (!btn) return;
    var nextLang = btn.getAttribute('data-lang');
    if (nextLang === 'ru' || nextLang === 'sah') {
      settings.lang = nextLang;
      saveSettings();
      applyLocalization();
    }
  });

  btnLangQuiz.addEventListener('click', function () {
    settings.lang = settings.lang === 'ru' ? 'sah' : 'ru';
    saveSettings();
    applyLocalization();
  });

  settingModeEl.addEventListener('click', function (ev) {
    var btn = ev.target.closest('.mode-btn');
    if (!btn) return;
    var nextMode = btn.getAttribute('data-mode');
    if (I18N.ru.modes[nextMode]) {
      settings.mode = nextMode;
      saveSettings();
      syncSettingsUI();
    }
  });

  function bindSegmented(container, key) {
    container.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.seg-btn');
      if (!btn) return;
      settings[key] = btn.getAttribute('data-value') === 'true';
      saveSettings();
      syncSettingsUI();
    });
  }

  bindSegmented(settingShuffleEl, 'shuffle');
  bindSegmented(settingTimerEl, 'timed');
  bindSegmented(settingSoundEl, 'sound');

  btnSoundToggle.addEventListener('click', function () {
    settings.sound = !settings.sound;
    saveSettings();
    syncSettingsUI();
  });

  btnStart.addEventListener('click', function () {
    startQuiz(null, false);
  });

  btnHome.addEventListener('click', function () {
    var inProgress = session.answers.length > 0 && session.answers.length < session.questions.length;
    if (inProgress) {
      var confirmed = window.confirm(t().confirmExit);
      if (!confirmed) return;
    }
    stopTimer();
    renderBestScoreBanner();
    showScreen('start');
  });

  btnNext.addEventListener('click', goToNextQuestion);

  btnRestart.addEventListener('click', function () {
    startQuiz(null, false);
  });

  btnReviewMistakes.addEventListener('click', function () {
    var missed = session.answers
      .filter(function (entry) { return !entry.isCorrect; })
      .map(function (entry) { return entry.questionObj; });
    if (missed.length > 0) {
      startQuiz(missed, true);
    }
  });

  btnResultsHome.addEventListener('click', function () {
    stopTimer();
    renderBestScoreBanner();
    showScreen('start');
  });

  if (diplomaNameInput) {
    diplomaNameInput.addEventListener('input', function () {
      savePlayerName(diplomaNameInput.value);
      if (diplomaRenderTimer !== null) {
        clearTimeout(diplomaRenderTimer);
      }
      diplomaRenderTimer = setTimeout(function () {
        if (currentScreen === 'results') {
          renderDiplomaCard();
        }
      }, 180);
    });
  }

  if (btnShareDiploma) {
    btnShareDiploma.addEventListener('click', shareDiplomaPng);
  }

  if (btnShareText) {
    btnShareText.addEventListener('click', shareResultText);
  }

  if (btnDownloadDiploma) {
    btnDownloadDiploma.addEventListener('click', downloadDiplomaPng);
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setActiveReviewFilter(btn.getAttribute('data-filter'));
    });
  });

  document.addEventListener('keydown', function (ev) {
    if (currentScreen !== 'quiz') return;

    var key = ev.key;
    if (!session.answered && (key === '1' || key === '2' || key === '3' || key === '4')) {
      var idx = Number(key) - 1;
      var q = session.questions[session.currentIndex];
      if (q && idx < q[settings.lang].options.length) {
        ev.preventDefault();
        handleAnswer(idx);
      }
      return;
    }

    if (session.answered && key === 'Enter') {
      var activeEl = document.activeElement;
      if (activeEl === btnHome || activeEl === btnSoundToggle || activeEl === btnLangQuiz) return;
      ev.preventDefault();
      goToNextQuestion();
    }
  });

  window.addEventListener('beforeunload', function () {
    stopTimer();
  });

  // Init
  loadStorage();
  applyLocalization();
  showScreen('start');

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      if (currentScreen === 'results' && session.questions.length > 0) {
        renderDiplomaCard();
      }
    });
  }
})();
