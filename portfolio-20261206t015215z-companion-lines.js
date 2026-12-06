window.ZOZ_VOICE_CONFIG = {
  characterName: 'Zoz',
  characterNameAr: 'زوز',
  /* Egyptian Arabic voice is active; English TTS/audio is temporarily paused */
  forceArabicAudio: true,
  allowEnglishAudio: false,
  autoplayDefault: true
};

window.COMPANION_LINES = [
  {
    id: 'hello',
    scene: 'hero_arrive',
    pose: 'hello',
    audioReady: true,
    ar: 'أهلاً! أنا زوز، هلفّك في الشغل كله.',
    en: "Hey! I'm Zoz, Mohamed's pocket edition — let me show you around!"
  },
  {
    id: 'intro_quip',
    scene: 'hero_peek',
    pose: 'cheeky',
    audioReady: false,
    ar: 'خرجتلك من ورا الصورة عشان محمد الكبير بيتكسف يمدح في نفسه… القلش والتسويق عليّا!',
    en: 'Snuck out from behind the portrait — Big Mohamed is too modest to brag, so I handle the comedy!'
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
    ar: 'كل سيستم من دول بدأ بـ«ده تعديل بسيط يا هندسة»… وقلب مشروع كامل متسلم شغال!',
    en: 'Every system here started as “just a tiny tweak”… and became full-blown production machinery!'
  },
  {
    id: 'workflow_quip',
    scene: 'workflow_steps',
    pose: 'point',
    audioReady: false,
    action: 'next',
    ar: 'شيت الإكسيل كان بياخد ٤ ساعات… عملناله سكريبت بايثون بقى يخلص قبل ما القهوة تبرد!',
    en: 'That 4-hour Excel marathon? Automated with Python & SQL before your coffee even cools.'
  },
  {
    id: 'idle',
    scene: 'journey_timeline',
    pose: 'waiting',
    audioReady: true,
    action: 'next',
    ar: 'تسع سنين شغل… من الكاشير للتحليل.',
    en: 'Nine years on the clock — from the shop floor straight to operations analytics.'
  },
  {
    id: 'journey_quip',
    scene: 'journey_laugh',
    pose: 'cheeky',
    audioReady: false,
    ar: 'يعني عارف وجع اليوزر في الصيدلية والمحل قبل ما يفتح تيكيت الدعم أصلاً!',
    en: 'That means he knows storefront ops pain before the user even files a ticket!'
  },
  {
    id: 'rest',
    scene: 'learning_certs',
    pose: 'rest',
    audioReady: true,
    action: 'next',
    ar: 'ولسه بتعلم. الشهادات دي أصلية، افتحها.',
    en: 'Still leveling up! These certificates are legit — open one and inspect.'
  },
  {
    id: 'poke',
    scene: 'poke_default',
    pose: 'cheeky',
    audioReady: true,
    action: 'next',
    ar: 'لو عندك مشكلة محيّراك، كلمني.',
    en: 'Got an ops puzzle slowing you down? Talk to us!'
  },
  {
    id: 'poke_fun',
    scene: 'poke_laugh',
    pose: 'cheeky',
    audioReady: false,
    ar: 'بشويش يا هندسة! الكليك ده بتكلفة فنجان قهوة سادة… عاوزني أشتغل ولا أنكت؟',
    en: 'Easy on the clicks, chief! Keep tapping and I start billing in espresso shots.'
  },
  {
    id: 'poke_dizzy',
    scene: 'poke_spin',
    pose: 'slip',
    audioReady: false,
    ar: 'خلاص بقى دوّختني! أنا كائن ثنائي الأبعاد بس عندي كرامة وتوازن برضه!',
    en: 'Whoa, dizzy! I may be 2D, but I still have dignity and inner-ear balance!'
  },
  {
    id: 'scroll_fast',
    scene: 'scroll_sprint',
    pose: 'slip',
    audioReady: false,
    ar: 'على مهلك يا باشا! أنا لسه ما سخّنتش… رجلي دي مش أوبر!',
    en: "Whoa, slow down! My tiny legs didn't sign up for an express sprint!"
  },
  {
    id: 'idle_coffee',
    scene: 'idle_break',
    pose: 'rest',
    audioReady: false,
    ar: 'بتتفرج وساكت كده… ده إعجاب صامت ولا مستني القهوة تفوقك؟',
    en: 'Quietly scanning the screen… silent admiration or waiting for coffee to kick in?'
  },
  {
    id: 'theme_paper',
    scene: 'theme_switch',
    pose: 'hello',
    audioReady: false,
    ar: 'أوه، الوضع الفاتح! الشمس طلعت في الصفحة… خلّي النظارة جنبك!',
    en: 'Paper mode activated! Bright daylight energy — sunglasses optional.'
  },
  {
    id: 'theme_blueprint',
    scene: 'theme_switch',
    pose: 'point',
    audioReady: false,
    ar: 'وضع البلوبرينت! كده بقى شكلنا هندسة رسمي وشغل مساطر ومقاسات.',
    en: 'Blueprint mode! Instant certified-engineering mood unlocked.'
  },
  {
    id: 'theme_carbon',
    scene: 'theme_switch',
    pose: 'cheeky',
    audioReady: false,
    ar: 'كربون غامق… الزي الرسمي للسهر وتصليح الباجز الساعة ٣ الفجر.',
    en: 'Carbon dark — the official 3 AM bug-squashing uniform.'
  },
  {
    id: 'empty',
    scene: 'search_empty',
    pose: 'cheeky',
    audioReady: false,
    ar: 'دوّرنا في كل الداتا والريبوز… مش لاقيين! بس عادي، نقدر نبنيهالك من الصفر.',
    en: 'Searched every table and repo — zero hits! Good news: we build custom tools from scratch.'
  },
  {
    id: 'copy',
    scene: 'contact_copy',
    pose: 'hello',
    audioReady: false,
    ar: 'اتنسخ يا معلم! ابعت الرسالة قبل ما ميتينج جديد يخطفه!',
    en: 'Copied! Send that message before another meeting hijacks his calendar.'
  },
  {
    id: 'contact_orb',
    scene: 'contact_section',
    pose: 'point',
    audioReady: false,
    action: 'contact',
    ar: 'لو عندك شغل متكعبل أو داتا مش راضية تتظبط، الكورة المنورة دي بتوصل لمحمد عدل!',
    en: 'Got tangled ops or messy spreadsheets? That glowing orb connects straight to Mohamed!'
  }
];
