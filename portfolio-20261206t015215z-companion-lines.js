window.ZOZ_VOICE_CONFIG = {
  characterName: 'Mohamed Elsayed',
  characterNameAr: 'محمد السيد',
  /* Egyptian Arabic audio active; English TTS paused */
  forceArabicAudio: true,
  allowEnglishAudio: false,
  autoplayDefault: true,
  /* Keep floating speech bubble hidden right now */
  showCaption: false,
  /* Brisk, youthful speech pacing */
  playbackRate: 1.16
};

window.COMPANION_LINES = [
  {
    id: 'hello',
    scene: 'hero_arrive',
    pose: 'hello',
    /* Disabled until re-recorded saying "محمد السيد" in a faster youthful Egyptian tone */
    audioReady: false,
    ar: 'يا هلا! أنا محمد السيد، هلفّك في الشغل الحقيقي على السريع!',
    en: "Hey! I'm Mohamed Elsayed — let me give you a quick tour of the real work!"
  },
  {
    id: 'intro_quip',
    scene: 'hero_peek',
    pose: 'cheeky',
    audioReady: false,
    ar: 'نطّيتلك من ورا الصورة عشان ما تتوهش… كل سيستم هنا اتبنى على مشكلة حقيقية في الشغل!',
    en: 'Popped out from behind the portrait so you do not miss a thing — every tool here solves a real ops problem!'
  },
  {
    id: 'project',
    scene: 'work_intro',
    pose: 'point',
    audioReady: true,
    action: 'project',
    ar: 'تعالى شوف الشغل الحقيقي، مش كلام.',
    en: 'Come see the real systems — shipped in production, not just slides.'
  },
  {
    id: 'work_quip',
    scene: 'work_perch',
    pose: 'sit',
    audioReady: false,
    action: 'next',
    ar: 'كل سيستم من دول بدأ بـ«دي حاجة بسيطة ع الماشي»… وقلب مشروع كامل شغال في الشارع!',
    en: 'Every project here started as "just a quick tweak"… and turned into full-scale production machinery!'
  },
  {
    id: 'workflow_quip',
    scene: 'workflow_steps',
    pose: 'point',
    audioReady: false,
    action: 'next',
    ar: 'شيت الإكسيل اللي كان بياكل نص اليوم؟ شيلناه بـ بايثون وSQL بقى يخلص في ثواني!',
    en: 'That half-day spreadsheet grind? Replaced by Python & SQL pipelines that wrap up in seconds.'
  },
  {
    id: 'idle',
    scene: 'journey_timeline',
    pose: 'waiting',
    audioReady: true,
    action: 'next',
    ar: 'تسع سنين شغل… من الكاشير للتحليل.',
    en: 'Nine years on the clock — from storefront ops straight to analytics & automation.'
  },
  {
    id: 'journey_quip',
    scene: 'journey_laugh',
    pose: 'cheeky',
    audioReady: false,
    ar: 'يعني عارف وجع اليوزر في المحل والورديات قبل ما يفتح تيكيت الدعم أصلاً!',
    en: 'Which means solving frontline friction comes naturally before a support ticket is ever filed!'
  },
  {
    id: 'rest',
    scene: 'learning_certs',
    pose: 'rest',
    audioReady: true,
    action: 'next',
    ar: 'ولسه بتعلم. الشهادات دي أصلية، افتحها.',
    en: 'Still leveling up! These certificates are verified — open any of them.'
  },
  {
    id: 'poke',
    scene: 'poke_default',
    pose: 'cheeky',
    audioReady: true,
    action: 'next',
    ar: 'لو عندك مشكلة محيّراك، كلمني.',
    en: 'Got an ops bottleneck slowing things down? Reach out!'
  },
  {
    id: 'poke_fun',
    scene: 'poke_laugh',
    pose: 'cheeky',
    audioReady: false,
    ar: 'بالراحة يا معلم! دوس كمان وهبدأ أحسبها بالكوبونات والقهوة!',
    en: 'Easy on the taps, boss! One more click and I start invoicing in espressos.'
  },
  {
    id: 'poke_dizzy',
    scene: 'poke_spin',
    pose: 'slip',
    audioReady: false,
    ar: 'كفاية دوّختني! خلينا نكمل جولة المشاريع تحت أحسن!',
    en: 'Whoa, dizzy! Let us head down to check out the rest of the builds!'
  },
  {
    id: 'scroll_fast',
    scene: 'scroll_sprint',
    pose: 'slip',
    audioReady: false,
    ar: 'على مهلك يا باشا! أنا بجري وراك بالعافية!',
    en: 'Slow down, turbo! Trying to sprint right behind you here!'
  },
  {
    id: 'idle_coffee',
    scene: 'idle_break',
    pose: 'rest',
    audioReady: false,
    ar: 'لو محتاج تلخص السيستم ده لمشروعك، اضغط على زرار التواصل تحت وهنظبطه!',
    en: 'Thinking of how this fits your workflow? Hit contact below and let us build it.'
  },
  {
    id: 'theme_paper',
    scene: 'theme_switch',
    pose: 'hello',
    audioReady: false,
    ar: 'المود الفاتح رايق جداً في النهار… كمل فرجة!',
    en: 'Paper mode unlocked — super crisp in daylight!'
  },
  {
    id: 'theme_blueprint',
    scene: 'theme_switch',
    pose: 'point',
    audioReady: false,
    ar: 'وضع البلوبرينت! كده بقينا شغالين هندسة على أصوله.',
    en: 'Blueprint mode! Proper engineering schematics mood.'
  },
  {
    id: 'theme_carbon',
    scene: 'theme_switch',
    pose: 'cheeky',
    audioReady: false,
    ar: 'الكربون الغامق… وضع السهر والشغل الثقيل.',
    en: 'Carbon dark — built for deep focus.'
  },
  {
    id: 'empty',
    scene: 'search_empty',
    pose: 'cheeky',
    audioReady: false,
    ar: 'مش موجود في الجاهز؟ عادي، بنبني المطلوب من الصفر حسب شغلك!',
    en: 'Not in the list? Good thing everything here is custom-engineered from scratch.'
  },
  {
    id: 'copy',
    scene: 'contact_copy',
    pose: 'hello',
    audioReady: false,
    ar: 'الإيميل اتنسخ يا بطل! ابعت رسالتك وهرد عليك على طول.',
    en: 'Email copied! Drop a note anytime.'
  },
  {
    id: 'contact_orb',
    scene: 'contact_section',
    pose: 'point',
    audioReady: false,
    action: 'contact',
    ar: 'لو عندك شغل متكعبل أو داتا مش راضية تتظبط، الكورة المنورة دي بتوصلك بمحمد السيد عدل!',
    en: 'Got tangled workflows or messy data? That glowing orb connects straight to Mohamed Elsayed!'
  }
];
