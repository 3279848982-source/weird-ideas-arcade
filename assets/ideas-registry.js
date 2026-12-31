/* ==========================================================================
   已上线的脑洞互动小网页清单 (Playable Weird Ideas Registry)
   --------------------------------------------------------------------------
   以后每让 AI 做好一个新脑洞网页（放在 ideas/<代号>/index.html），
   只需要在下面这个数组最前面加一项，主页就会自动展示出来！
   ========================================================================== */
window.ARCADE_IDEAS = [
  {
    id: 'countdown', num: '08', path: 'ideas/countdown/index.html',
    accent: '#E5D9FF', tag: '🎆 限时突围', tagEn: '🎆 Crowd Rush',
    title: '跨年', titleEn: 'Midnight Rush',
    desc: '离零点还剩 10 秒。左一肘，右一肘，挤进广场看烟花。慢一步，就只能看前排的后脑勺。',
    descEn: 'Ten seconds till midnight. Elbow through twelve rows to see the fireworks or enjoy the back of someone’s head.',
    duration: '10 秒 · 12 排人墙', durationEn: '10 sec · 12 rows', illustration: 'countdown'
  },
  {
    id: 'lie', num: '07', path: 'ideas/lie/index.html',
    accent: '#BDEBDC', tag: '🩺 诊室反击', tagEn: '🩺 Clinic Chase',
    title: '撒谎', titleEn: 'Liar!',
    desc: '“大夫，我今天没拉屎。” 那这坨绿色的是什么？举起托盘，接住，追上去，还给他！',
    descEn: '“Doc, I didn’t poop today!” Catch the evidence on your tray, chase him down and throw it back.',
    duration: '30 秒 · 命中 3 次', durationEn: '30 sec · 3 hits', illustration: 'lie'
  },
  {
    id: 'siddhartha',
    num: '06',
    path: 'ideas/siddhartha/index.html',
    accent: '#E2F2E8',
    tag: '🌿 哲思跑酷',
    tagEn: '🌿 Label Runner',
    title: '悉达多',
    titleEn: 'Siddhartha',
    desc: '在他人眼光里选标签往前跑，一旦后面不符合已贴的标签就会被拦在下一关门外……但听说往左或往右滑有个通关 Bug？',
    descEn: 'Pick societal labels to pass gates—mismatch your persona and the next gate locks you out. Unless you glitch off the track...',
    duration: '双结局 · 藏着Bug',
    durationEn: '2 Endings · Secret',
    illustration: 'siddhartha'
  },
  {
    id: 'tarot-draw',
    num: '05',
    path: 'ideas/tarot-draw/index.html',
    accent: '#E9E5FF',
    tag: '🔮 直觉占卜',
    tagEn: '🔮 Weird Tarot',
    title: '直觉塔罗抽牌机',
    titleEn: 'Dreamy 78-Card Tarot',
    desc: '换上了整套 78 张梦幻水彩韦特全牌组与双月眠猫统一卡背（22 大阿卡纳 + 56 小阿卡纳正逆位），附全牌图鉴与大白话解读。',
    descEn: 'Full 78-card dreamy watercolor Rider-Waite deck with a unified cat-and-moon back, gallery view & deadpan readings.',
    duration: '78张全牌 · 含图鉴',
    durationEn: '78 Cards · Gallery',
    illustration: 'tarot'
  },
  {
    id: 'love-duel',
    num: '04',
    path: 'ideas/love-duel/index.html',
    accent: '#FFE4EC',
    tag: '💕 恋爱比大小',
    tagEn: '💕 Couple High-Low',
    title: '恋爱怪题比大小',
    titleEn: 'Love & Weirdness High-Low',
    desc: '谁暗恋时间更长？谁手更大？谁好想来积分更高？谁为省 AI 额度熬夜更晚？支持同屏盲填翻牌 & 异地链接挑战！',
    descEn: 'Compare crushes, palm size, snack loyalty points & late-night AI endurance! Play face-to-face or via secret link.',
    duration: '17+6 题 · 双人对战',
    durationEn: '17+6 Qs · 2P Duel',
    illustration: 'loveduel'
  }
];
