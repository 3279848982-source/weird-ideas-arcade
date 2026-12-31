/* ==========================================================================
   Weird Idea Arcade — Main Hub & Incubator Controller
   ========================================================================== */
(function () {
  const INCUBATOR_KEY = 'weird_arcade_incubator_v1';
  const SITE_NAME_KEY = 'weird_arcade_sitename_v1';
  const LANG_KEY = 'weird_arcade_lang_v1';

  const DEFAULT_SEEDS = [
    {
      id: 'seed-alarm',
      title: '必须听完三句彩虹屁才肯停的傲娇闹钟',
      desc: '早上闹钟响的时候黑着脸，按贪睡键没用，必须从词库里拼出三句真心实意的夸奖哄它开心才肯闭嘴；如果敷衍它，音量还会翻倍。',
      tag: '🌚 冷幽默模拟',
      iconType: 'mood',
      mood: 'rage',
      doodleData: '',
      createdAt: '随手记示例 #1'
    },
    {
      id: 'seed-elevator',
      title: '电梯里假装看手机防尴尬模拟器',
      desc: '和半熟不熟的同事困在超慢电梯里，其实手机根本没信号。你必须疯狂切换计算器、日历和备忘录假装很忙，一旦眼神不小心对视超过 0.5 秒就算社死。',
      tag: '🕹️ 脑洞小游戏',
      iconType: 'mood',
      mood: 'sweat',
      doodleData: '',
      createdAt: '随手记示例 #2'
    }
  ];

  let currentFilter = 'all';
  let lang = localStorage.getItem(LANG_KEY) || 'zh';
  let selectedMood = 'sweat';
  let iconMode = 'mood'; // 'mood' | 'doodle'
  let hasDrawnDoodle = false;

  const I18N = {
    zh: {
      eyebrow: '脑洞标本陈列室 · ARCADE & INCUBATOR',
      heroTitle: '收集脑子里奇奇怪怪的念头，<br/>做成一个个能戳的小网页。',
      heroDesc: '每个卡片都是一个独立可玩的微型网页；突然冒出来但还没空做的怪点子，可以先塞进右上角的「随手记孵化箱」，随时一键生成 AI 施工指令。',
      newBtn: '+ 记一个怪想法',
      tabAll: '全部脑洞',
      tabPlay: '🕹️ 可玩小网页',
      tabInc: '🥚 随手记孵化箱',
      randomBtn: '🎲 随机抽一个玩',
      mascotHint: '（戳我一下试试）',
      playablePill: '点开即玩',
      incPill: '🥚 待孵化',
      playNow: '进去玩玩',
      openNewTab: '独立网页打开 ↗',
      copyAiBtn: '✨ 复制 AI 指令',
      addSlotTitle: '又冒出什么怪念头了？',
      addSlotSub: '先随手记进孵化箱，以后随时让 AI 做成小网页',
      footerNote: '纯静态网页架构 · 可直接免费托管至 GitHub Pages (xxx.github.io)',
      mascotLines: [
        '欢迎光临，这里不存放正经想法。',
        '别戳了，刚才那个绝妙点子被你戳跑了。',
        '有些想法做出来之前很伟大，做出来之后很奇怪。',
        '放不进格子的积木，剪一刀就好了……大概吧？',
        '右上角可以把凌晨三点的胡思乱想先关进孵化箱。',
        '你已经戳了我好几下了，看来今天真的很闲。'
      ]
    },
    en: {
      eyebrow: 'WEIRD IDEA SPECIMENS · ARCADE & INCUBATOR',
      heroTitle: 'Turn weird passing thoughts<br/>into tiny playable webpages.',
      heroDesc: 'Every card opens a standalone interactive web toy. Jot raw unbuilt ideas into the Incubator anytime and generate a 1-click AI build prompt.',
      newBtn: '+ Jot Weird Idea',
      tabAll: 'All Ideas',
      tabPlay: '🕹️ Playable Toys',
      tabInc: '🥚 Idea Incubator',
      randomBtn: '🎲 Surprise Me',
      mascotHint: '(poke me)',
      playablePill: 'Playable',
      incPill: '🥚 Unhatched',
      playNow: 'Play Now',
      openNewTab: 'Open standalone ↗',
      copyAiBtn: '✨ Copy AI Prompt',
      addSlotTitle: 'Got another weird thought?',
      addSlotSub: 'Stash it in the incubator now, turn it into a web toy later',
      footerNote: 'Zero-build static site · Ready for free GitHub Pages hosting (xxx.github.io)',
      mascotLines: [
        'Welcome. No serious or productive thoughts allowed here.',
        'Stop poking! You just scared away a great bad idea.',
        'Some ideas sound genius at 3 AM and deeply weird at noon.',
        'If a block does not fit the tray... snip it with scissors.',
        'Use the top-right button to trap passing brainwaves.'
      ]
    }
  };

  function loadIncubator() {
    try {
      const raw = localStorage.getItem(INCUBATOR_KEY);
      if (!raw) {
        localStorage.setItem(INCUBATOR_KEY, JSON.stringify(DEFAULT_SEEDS));
        return [...DEFAULT_SEEDS];
      }
      return JSON.parse(raw);
    } catch (_) {
      return [...DEFAULT_SEEDS];
    }
  }

  function saveIncubator(list) {
    localStorage.setItem(INCUBATOR_KEY, JSON.stringify(list));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- Hand-drawn SVG Illustrations for Playable Cards ---------- */
  function getCardIllustration(kind) {
    if (kind === 'countdown') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true" stroke="#241538" stroke-width="3" stroke-linejoin="round">
        <rect x="24" y="9" width="162" height="105" rx="17" fill="#30205b"/>
        <path d="M76 18v14m0 15v14M54 40h14m16 0h14M60 24l10 10m12 12 10 10M60 56l10-10m12-12 10-10" stroke="#ffdc63" stroke-width="5"/>
        <path d="M131 30v12m0 13v12m-19-19h12m14 0h12m-32-13 8 8m10 10 8 8m-26 0 8-8m10-10 8-8" stroke="#ff759e" stroke-width="4"/>
        <path fill="#58cfd6" d="M30 110V86h10V74h21v12h10v24zm109 0V86h10V74h21v12h10v24z"/>
        <path fill="#ff6689" d="M71 114V81h9V69h13V57h24v12h13v12h9v33z"/>
        <path fill="#ffd46a" d="M68 87h74v15H68z"/>
      </svg>`;
    }
    if (kind === 'lie') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true" stroke="#213449" stroke-width="4" stroke-linejoin="round">
        <path fill="#88d442" d="M104 12h12v10h8v15h10v12h10v13h10v20H56V62h10V49h12V37h16V24h10Z"/>
        <path d="M90 52v10m29-10v10M99 66h12" stroke-width="7"/>
        <path fill="#b1cfe1" d="M37 89h136l-10 17H47Z"/><path fill="white" d="M32 83h146v10H32Z"/>
        <path stroke="#fc695b" stroke-width="7" d="M42 21v24M30 33h24M166 40v20m-10-10h20"/>
      </svg>`;
    }
    if (kind === 'siddhartha') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
        <!-- Narrow road & cracked right guardrail -->
        <rect x="64" y="12" width="82" height="102" fill="#FFFDF9"/>
        <line x1="64" y1="12" x2="64" y2="114" stroke="#1E1D1B" stroke-width="2.6"/>
        <line x1="105" y1="16" x2="105" y2="110" stroke="#DFDAD0" stroke-width="2" stroke-dasharray="6 6"/>
        <line x1="146" y1="12" x2="146" y2="56" stroke="#1E1D1B" stroke-width="2.6"/>
        <line x1="146" y1="92" x2="146" y2="114" stroke="#1E1D1B" stroke-width="2.6"/>
        <!-- Label gate ahead -->
        <rect x="70" y="24" width="68" height="22" rx="5" fill="#FFF1B8" stroke="#1E1D1B" stroke-width="2.2"/>
        <text x="104" y="39" text-anchor="middle" font-size="10" font-weight="900" fill="#1E1D1B">🏷️ 标准标签</text>
        <!-- Little runner sneaking out sideways on hover! -->
        <g class="illo-sid-runner">
          <circle cx="122" cy="76" r="13" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.6"/>
          <circle cx="118" cy="75" r="1.8" fill="#1E1D1B"/><circle cx="126" cy="75" r="1.8" fill="#1E1D1B"/>
          <path d="M119 81 Q122 84 126 81" stroke="#1E1D1B" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
        <!-- River ripple on right meadow -->
        <path d="M164 46 Q178 42 190 46 M168 62 Q182 58 194 62" stroke="#38BDF8" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      </svg>`;
    }
    if (kind === 'tarot') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
        <!-- Left & right fanned cards -->
        <rect x="48" y="34" width="48" height="72" rx="7" transform="rotate(-14 72 70)" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.5"/>
        <rect x="114" y="34" width="48" height="72" rx="7" transform="rotate(14 138 70)" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.5"/>
        <!-- Center lifted tarot card -->
        <g class="illo-tarot-center">
          <rect x="80" y="24" width="50" height="76" rx="8" fill="#FFF1B8" stroke="#1E1D1B" stroke-width="2.8"/>
          <circle cx="105" cy="56" r="13" fill="#FDE047" stroke="#1E1D1B" stroke-width="2.2"/>
          <circle cx="101" cy="55" r="1.7" fill="#1E1D1B"/><circle cx="109" cy="55" r="1.7" fill="#1E1D1B"/>
          <path d="M102 61 Q105 63 108 61" stroke="#1E1D1B" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          <path d="M105 34 L107 38 L111 39 L107 40 L105 44 L103 40 L99 39 L103 38 Z" fill="#1E1D1B"/>
        </g>
      </svg>`;
    }
    if (kind === 'loveduel') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
        <!-- Left card -->
        <g transform="rotate(-7 58 72)">
          <rect x="36" y="42" width="46" height="62" rx="8" fill="#FFF1B8" stroke="#1E1D1B" stroke-width="2.6"/>
          <text x="59" y="75" text-anchor="middle" font-size="20" font-weight="900" fill="#1E1D1B">?</text>
          <circle cx="51" cy="92" r="1.8" fill="#1E1D1B"/><circle cx="67" cy="92" r="1.8" fill="#1E1D1B"/>
        </g>
        <!-- Floating Heart VS -->
        <g class="illo-duel-heart">
          <path d="M105 48 C105 48, 89 37, 89 27 C89 21, 95 18, 100 21 C103 23, 105 26, 105 26 C105 26, 107 23, 110 21 C115 18, 121 21, 121 27 C121 37, 105 48, 105 48 Z"
                fill="#FF8FA3" stroke="#1E1D1B" stroke-width="2.4" stroke-linejoin="round"/>
        </g>
        <text x="105" y="78" text-anchor="middle" font-family="monospace" font-size="13" font-weight="900" fill="#1E1D1B">VS</text>
        <!-- Right card -->
        <g class="illo-duel-card-r" transform="rotate(6 152 72)">
          <rect x="128" y="42" width="46" height="62" rx="8" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.6"/>
          <text x="151" y="74" text-anchor="middle" font-size="18" font-weight="900" fill="#E11D48">99</text>
          <path d="M144 91 Q151 96 158 91" stroke="#1E1D1B" stroke-width="2.2" fill="none" stroke-linecap="round"/>
        </g>
      </svg>`;
    }
    if (kind === 'blocks') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
        <!-- Wooden tray hint -->
        <rect x="28" y="34" width="96" height="68" rx="6" fill="#EFE4CC" stroke="#1E1D1B" stroke-width="2.4"/>
        <!-- Cute nervous L-block -->
        <path d="M44 22 H82 V56 H112 V88 H44 Z" fill="#FFB4A2" stroke="#1E1D1B" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Dashed cut line -->
        <line x1="82" y1="48" x2="82" y2="94" stroke="#1E1D1B" stroke-width="2.2" stroke-dasharray="4 4"/>
        <!-- Block face -->
        <circle cx="57" cy="48" r="2.6" fill="#1E1D1B"/>
        <circle cx="71" cy="48" r="2.6" fill="#1E1D1B"/>
        <path d="M58 60 Q64 55 70 60" stroke="#1E1D1B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <!-- Sweat on hover -->
        <path class="illo-sweat" d="M49 32 C52 37, 52 40, 49 40 C46 40, 46 37, 49 32 Z" fill="#93C5FD" stroke="#1E1D1B" stroke-width="1.8"/>
        <!-- Scissors -->
        <g class="illo-scissors">
          <line x1="120" y1="56" x2="152" y2="42" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round"/>
          <line x1="120" y1="50" x2="152" y2="64" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round"/>
          <circle cx="158" cy="39" r="7.5" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.6"/>
          <circle cx="158" cy="67" r="7.5" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.6"/>
        </g>
      </svg>`;
    }
    if (kind === 'weeds') {
      return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
        <text x="24" y="34" font-family="monospace" font-size="12" font-weight="bold" fill="#57534E">03:14 AM</text>
        <!-- Sprouts -->
        <g class="illo-sprout">
          <path d="M105 62 C105 44, 100 34, 106 24" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <ellipse cx="99" cy="24" rx="7" ry="4" transform="rotate(-25 99 24)" fill="#86EFAC" stroke="#1E1D1B" stroke-width="2.2"/>
          <ellipse cx="112" cy="22" rx="7" ry="4" transform="rotate(20 112 22)" fill="#86EFAC" stroke="#1E1D1B" stroke-width="2.2"/>
        </g>
        <path d="M80 68 C76 55, 70 50, 68 44" stroke="#1E1D1B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <circle cx="67" cy="42" r="4" fill="#FDE047" stroke="#1E1D1B" stroke-width="2"/>
        <path d="M130 68 C135 56, 140 52, 143 45" stroke="#1E1D1B" stroke-width="2.4" stroke-linecap="round" fill="none"/>
        <!-- Sleepy head peeking from bottom -->
        <path d="M52 124 C54 78, 156 78, 158 124 Z" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="3"/>
        <path d="M80 100 Q87 105 94 100 M116 100 Q123 105 130 100" stroke="#1E1D1B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
        <circle cx="75" cy="91" r="8" fill="none" stroke="#D6D3D1" stroke-width="1.8"/>
        <circle cx="135" cy="91" r="8" fill="none" stroke="#D6D3D1" stroke-width="1.8"/>
      </svg>`;
    }
    return `<svg width="210" height="126" viewBox="0 0 210 126" aria-hidden="true">
      <!-- Dashed trajectory arc -->
      <path d="M68 72 Q108 22 146 66" stroke="#1E1D1B" stroke-width="2" stroke-dasharray="4 4" fill="none"/>
      <!-- Crumpled paper ball -->
      <g class="illo-paperball">
        <polygon points="48,66 58,54 74,57 80,71 71,84 54,82" fill="#FFFDF9" stroke="#1E1D1B" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M56 64 L63 69 M71 63 L66 70" stroke="#1E1D1B" stroke-width="2"/>
        <circle cx="59" cy="73" r="1.8" fill="#1E1D1B"/>
        <circle cx="69" cy="73" r="1.8" fill="#1E1D1B"/>
      </g>
      <!-- Silver trash bin with eyes -->
      <path d="M132 58 H174 L168 106 H138 Z" fill="#E6E8EC" stroke="#1E1D1B" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="153" cy="58" rx="21" ry="5" fill="#CBD5E1" stroke="#1E1D1B" stroke-width="2.4"/>
      <circle cx="147" cy="78" r="2.3" fill="#1E1D1B"/>
      <circle cx="159" cy="78" r="2.3" fill="#1E1D1B"/>
      <line x1="148" y1="88" x2="158" y2="88" stroke="#1E1D1B" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`;
  }

  function slugifyIdea(title) {
    const ascii = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (ascii && ascii.length >= 3) return ascii.slice(0, 24);
    return 'idea-' + Math.random().toString(36).slice(2, 7);
  }

  function buildAiPrompt(item) {
    const slug = slugifyIdea(item.title);
    return `请帮我在当前「怪想法游乐场 (weird-ideas-arcade)」项目里，把下面这个孵化箱里的奇怪想法做成一个独立可玩的互动小网页！

【想法标题】：${item.title}
【分类标签】：${item.tag}
【脑洞玩法与设定】：
${item.desc}

【项目结构与风格规范】：
1. 请新建独立可玩页面：ideas/${slug}/index.html（纯 HTML/CSS/JS 单文件或同目录静态资源，方便直接部署到 GitHub Pages）。
2. 视觉风格保持与游乐场一致：暖白纸感背景 (#FAF8F3)、炭黑手绘感描边 (#1E1D1B)、柔和低饱和点缀色、带搞怪小表情的角色/道具和冷幽默文案反馈。
3. 引入公共声效与顶部返回栏：<script src="../../assets/shared-kit.js"></script>，并在页面加载后调用 WeirdKit.mountMiniNav({ title: '${item.title}', num: 'NEW', onReset: ... }) 和 WeirdKit.sfx 声效。
4. 最后在 assets/ideas-registry.js 的 window.ARCADE_IDEAS 数组顶部登记这个新作品，让主页可以直接点击游玩！`;
  }

  /* ---------- Render Main Grid ---------- */
  function render() {
    const t = I18N[lang];
    const playables = window.ARCADE_IDEAS || [];
    const incubators = loadIncubator();

    // Sync localized UI text
    document.getElementById('hero-eyebrow').textContent = t.eyebrow;
    document.getElementById('hero-title').innerHTML = t.heroTitle;
    document.getElementById('hero-desc').textContent = t.heroDesc;
    document.getElementById('btn-new-idea').textContent = t.newBtn;
    document.getElementById('tab-all-label').textContent = t.tabAll;
    document.getElementById('tab-play-label').textContent = t.tabPlay;
    document.getElementById('tab-inc-label').textContent = t.tabInc;
    document.getElementById('btn-random').textContent = t.randomBtn;
    document.getElementById('mascot-hint').textContent = t.mascotHint;
    document.getElementById('footer-note').textContent = t.footerNote;
    document.getElementById('btn-lang').textContent = lang === 'zh' ? 'EN' : '中文';

    // Counts
    document.getElementById('count-all').textContent = playables.length + incubators.length;
    document.getElementById('count-playable').textContent = playables.length;
    document.getElementById('count-incubator').textContent = incubators.length;

    const grid = document.getElementById('arcade-grid');
    grid.innerHTML = '';

    // 1. Render Playable Arcade Cards
    if (currentFilter === 'all' || currentFilter === 'playable') {
      playables.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'idea-card playable';
        const title = lang === 'en' && item.titleEn ? item.titleEn : item.title;
        const desc = lang === 'en' && item.descEn ? item.descEn : item.desc;
        const tag = lang === 'en' && item.tagEn ? item.tagEn : item.tag;
        const dur = lang === 'en' && item.durationEn ? item.durationEn : item.duration;

        card.innerHTML = `
          <div class="card-thumb" style="background:${item.accent || '#FFF1B8'}">
            <span class="card-num">#${item.num}</span>
            <span class="card-status-pill">🕹️ ${t.playablePill}</span>
            ${getCardIllustration(item.illustration)}
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-tag">${escapeHtml(tag)}</span>
              <span>${escapeHtml(dur)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(title)}</h3>
            <p class="card-desc">${escapeHtml(desc)}</p>
            <div class="card-footer">
              <span class="play-cta">${t.playNow} <span class="play-cta-arrow">→</span></span>
              <a class="mini-action-btn" href="${item.path}" target="_blank" rel="noopener" title="${t.openNewTab}" onclick="event.stopPropagation()">↗</a>
            </div>
          </div>
        `;
        card.addEventListener('click', () => {
          WeirdKit.sfx.tok(1.15);
          window.location.href = item.path;
        });
        grid.appendChild(card);
      });
    }

    // 2. Render Incubator (Unhatched Quick Notes) Cards
    if (currentFilter === 'all' || currentFilter === 'incubator') {
      incubators.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'idea-card incubator';
        const thumbVisual = item.iconType === 'doodle' && item.doodleData
          ? `<img class="doodle-preview-img" src="${item.doodleData}" alt="手绘涂鸦" />`
          : WeirdKit.faceSVG(item.mood || 'calm', '#FFFDF9', 82);

        card.innerHTML = `
          <div class="card-thumb">
            <span class="card-num">IDEA</span>
            <span class="card-status-pill">${t.incPill}</span>
            ${thumbVisual}
          </div>
          <div class="card-body">
            <div class="card-meta">
              <span class="card-tag">${escapeHtml(item.tag || '🧠 突发奇想')}</span>
              <span>${escapeHtml(item.createdAt || '')}</span>
            </div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="card-desc">${escapeHtml(item.desc)}</p>
            <div class="card-footer">
              <button type="button" class="mini-action-btn js-copy-ai">${t.copyAiBtn}</button>
              <div class="icon-actions">
                <button type="button" class="mini-action-btn js-edit" title="编辑">✎</button>
                <button type="button" class="mini-action-btn danger js-del" title="揉成纸团丢掉">🗑️</button>
              </div>
            </div>
          </div>
        `;

        card.querySelector('.js-copy-ai').addEventListener('click', () => {
          WeirdKit.sfx.pop(1.1);
          openPromptModal(item);
        });
        card.querySelector('.js-edit').addEventListener('click', () => {
          WeirdKit.sfx.tok();
          openIdeaModal(item);
        });
        card.querySelector('.js-del').addEventListener('click', () => {
          WeirdKit.sfx.crumple();
          const next = loadIncubator().filter((x) => x.id !== item.id);
          saveIncubator(next);
          render();
          showToast('🗑️ 已把这个念头揉成纸团扔掉了');
        });

        grid.appendChild(card);
      });
    }

    // 3. Always show quick "+ Add Slot" card at the end
    const addSlot = document.createElement('button');
    addSlot.type = 'button';
    addSlot.className = 'add-slot-card';
    addSlot.innerHTML = `
      <div class="add-slot-plus">+</div>
      <strong style="font-size:15px;margin-bottom:4px;">${t.addSlotTitle}</strong>
      <span style="font-size:12.5px;max-width:210px;line-height:1.5;">${t.addSlotSub}</span>
    `;
    addSlot.addEventListener('click', () => {
      WeirdKit.sfx.pop();
      openIdeaModal(null);
    });
    grid.appendChild(addSlot);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---------- Interactive Mascot (Eye Tracking + Poking) ---------- */
  function initMascot() {
    const pupilL = document.getElementById('pupil-l');
    const pupilR = document.getElementById('pupil-r');
    const mascotBtn = document.getElementById('mascot-btn');
    const bubble = document.getElementById('mascot-bubble');
    const sweat = document.getElementById('mascot-sweat');
    const mouth = document.getElementById('mascot-mouth');
    let pokeCount = 0;

    window.addEventListener('mousemove', (e) => {
      const rect = mascotBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const dist = Math.min(3.4, Math.hypot(e.clientX - cx, e.clientY - cy) / 55);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      pupilL.setAttribute('cx', (44 + dx).toFixed(2));
      pupilL.setAttribute('cy', (57 + dy).toFixed(2));
      pupilR.setAttribute('cx', (76 + dx).toFixed(2));
      pupilR.setAttribute('cy', (57 + dy).toFixed(2));
    });

    const mouths = [
      'M51 76 Q60 80 69 76',
      'M52 79 Q60 72 68 79',
      'M50 77 L56 74 L62 78 L69 75',
      'M55 77 A5 5 0 1 0 65 77 A5 5 0 1 0 55 77'
    ];

    mascotBtn.addEventListener('click', () => {
      pokeCount++;
      WeirdKit.sfx.pop(0.9 + (pokeCount % 4) * 0.12);
      const lines = I18N[lang].mascotLines;
      bubble.textContent = lines[pokeCount % lines.length];
      bubble.classList.remove('pop');
      void bubble.offsetWidth;
      bubble.classList.add('pop');

      mascotBtn.classList.add('squish');
      setTimeout(() => mascotBtn.classList.remove('squish'), 160);

      sweat.setAttribute('opacity', pokeCount % 2 === 1 ? '1' : '0');
      mouth.setAttribute('d', mouths[pokeCount % mouths.length]);
    });
  }

  /* ---------- Mini Doodle Canvas & Idea Modal ---------- */
  function initIdeaModal() {
    const modal = document.getElementById('idea-modal');
    const moodGrid = document.getElementById('mood-grid');
    const canvas = document.getElementById('doodle-canvas');
    const ctx = canvas.getContext('2d');
    let drawing = false;

    // Build Mood Options
    Object.keys(WeirdKit.MOODS).forEach((key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mood-option' + (key === selectedMood ? ' selected' : '');
      btn.dataset.mood = key;
      btn.innerHTML = `${WeirdKit.faceSVG(key, '#FFFDF9', 42)}<span>${WeirdKit.MOODS[key].label}</span>`;
      btn.addEventListener('click', () => {
        WeirdKit.sfx.tok();
        selectedMood = key;
        moodGrid.querySelectorAll('.mood-option').forEach((b) => b.classList.toggle('selected', b.dataset.mood === key));
      });
      moodGrid.appendChild(btn);
    });

    // Clear Doodle Pad
    function clearCanvas() {
      ctx.fillStyle = '#FFFDF9';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      hasDrawnDoodle = false;
    }
    clearCanvas();

    function getPos(e) {
      const r = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - r.left) / r.width) * canvas.width,
        y: ((clientY - r.top) / r.height) * canvas.height
      };
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      hasDrawnDoodle = true;
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }

    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#1E1D1B';
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }

    function endDraw() {
      drawing = false;
    }

    canvas.addEventListener('mousedown', startDraw);
    canvas.addEventListener('mousemove', moveDraw);
    window.addEventListener('mouseup', endDraw);
    canvas.addEventListener('touchstart', startDraw, { passive: false });
    canvas.addEventListener('touchmove', moveDraw, { passive: false });
    window.addEventListener('touchend', endDraw);

    document.getElementById('btn-clear-doodle').addEventListener('click', () => {
      WeirdKit.sfx.crumple();
      clearCanvas();
    });

    // Switch Mood vs Doodle
    const btnMood = document.getElementById('mode-btn-mood');
    const btnDoodle = document.getElementById('mode-btn-doodle');
    const doodleBox = document.getElementById('doodle-box');

    function setIconMode(mode) {
      iconMode = mode;
      btnMood.classList.toggle('active', mode === 'mood');
      btnDoodle.classList.toggle('active', mode === 'doodle');
      moodGrid.style.display = mode === 'mood' ? 'grid' : 'none';
      doodleBox.classList.toggle('active', mode === 'doodle');
    }

    btnMood.addEventListener('click', () => setIconMode('mood'));
    btnDoodle.addEventListener('click', () => setIconMode('doodle'));

    // Preset Tags
    document.querySelectorAll('#preset-tags .tag-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        WeirdKit.sfx.tok(1.2);
        document.getElementById('idea-tag-input').value = chip.dataset.tag;
      });
    });

    window.openIdeaModal = function (editItem) {
      document.getElementById('idea-edit-id').value = editItem ? editItem.id : '';
      document.getElementById('modal-form-title').textContent = editItem
        ? '✎ 修改孵化箱里的怪想法'
        : '🥚 塞一个怪想法进孵化箱';
      document.getElementById('idea-title-input').value = editItem ? editItem.title : '';
      document.getElementById('idea-desc-input').value = editItem ? editItem.desc : '';
      document.getElementById('idea-tag-input').value = editItem ? editItem.tag : '🧠 突发奇想';

      selectedMood = (editItem && editItem.mood) || 'sweat';
      moodGrid.querySelectorAll('.mood-option').forEach((b) => {
        b.classList.toggle('selected', b.dataset.mood === selectedMood);
      });

      clearCanvas();
      if (editItem && editItem.iconType === 'doodle' && editItem.doodleData) {
        setIconMode('doodle');
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          hasDrawnDoodle = true;
        };
        img.src = editItem.doodleData;
      } else {
        setIconMode('mood');
      }

      modal.classList.add('open');
      setTimeout(() => document.getElementById('idea-title-input').focus(), 60);
    };

    function closeModal() {
      modal.classList.remove('open');
    }

    document.getElementById('close-idea-modal').addEventListener('click', closeModal);
    document.getElementById('cancel-idea-btn').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.getElementById('idea-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const editId = document.getElementById('idea-edit-id').value;
      const title = document.getElementById('idea-title-input').value.trim();
      const desc = document.getElementById('idea-desc-input').value.trim();
      const tag = document.getElementById('idea-tag-input').value.trim() || '🧠 突发奇想';
      if (!title || !desc) return;

      const now = new Date();
      const dateStr = `${now.getMonth() + 1}/${now.getDate()} 记录`;
      const useDoodle = iconMode === 'doodle' && hasDrawnDoodle;

      const list = loadIncubator();
      const record = {
        id: editId || 'idea-' + Date.now(),
        title,
        desc,
        tag,
        iconType: useDoodle ? 'doodle' : 'mood',
        mood: selectedMood,
        doodleData: useDoodle ? canvas.toDataURL('image/png') : '',
        createdAt: dateStr
      };

      if (editId) {
        const idx = list.findIndex((x) => x.id === editId);
        if (idx >= 0) list[idx] = record;
        else list.unshift(record);
      } else {
        list.unshift(record);
      }

      saveIncubator(list);
      WeirdKit.sfx.win();
      closeModal();
      render();
      showToast('🥚 已存进脑洞孵化箱！随时可复制 AI 指令生成网页');
    });
  }

  /* ---------- AI Prompt Modal ---------- */
  function openPromptModal(item) {
    const modal = document.getElementById('prompt-modal');
    const text = buildAiPrompt(item);
    document.getElementById('prompt-preview-text').textContent = text;
    modal.classList.add('open');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('✨ AI 施工指令已复制到剪贴板！');
      }).catch(() => {});
    }

    document.getElementById('btn-copy-prompt-again').onclick = () => {
      WeirdKit.sfx.tok();
      navigator.clipboard.writeText(text).then(() => {
        showToast('📋 已再次复制到剪贴板！');
      });
    };
  }

  /* ---------- Global Controls & Backup ---------- */
  function initControls() {
    // Custom site name
    const savedName = localStorage.getItem(SITE_NAME_KEY);
    if (savedName) document.getElementById('site-name-text').textContent = savedName;

    document.getElementById('btn-rename-site').addEventListener('click', () => {
      WeirdKit.sfx.tok();
      const cur = document.getElementById('site-name-text').textContent;
      const next = window.prompt('给你的怪想法游乐场起个名字吧：', cur);
      if (next && next.trim()) {
        localStorage.setItem(SITE_NAME_KEY, next.trim());
        document.getElementById('site-name-text').textContent = next.trim();
        document.title = `${next.trim()} · Weird Idea Arcade`;
      }
    });

    // Mute toggle
    const muteBtn = document.getElementById('btn-mute');
    const syncMute = () => {
      muteBtn.textContent = WeirdKit.isMuted() ? '🔇 静音' : '🔊 音效';
    };
    syncMute();
    muteBtn.addEventListener('click', () => {
      WeirdKit.toggleMute();
      syncMute();
    });

    // Language toggle
    document.getElementById('btn-lang').addEventListener('click', () => {
      WeirdKit.sfx.tok(1.1);
      lang = lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem(LANG_KEY, lang);
      render();
    });

    // New Idea CTA
    document.getElementById('btn-new-idea').addEventListener('click', () => {
      WeirdKit.sfx.pop();
      window.openIdeaModal(null);
    });

    // Filter tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        WeirdKit.sfx.tok();
        currentFilter = btn.dataset.filter;
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
        render();
      });
    });

    // Random Playable Toy
    document.getElementById('btn-random').addEventListener('click', () => {
      const list = window.ARCADE_IDEAS || [];
      if (!list.length) return;
      WeirdKit.sfx.pop(1.25);
      const pick = list[Math.floor(Math.random() * list.length)];
      window.location.href = pick.path;
    });

    // Close modals
    const promptModal = document.getElementById('prompt-modal');
    document.getElementById('close-prompt-modal').addEventListener('click', () => promptModal.classList.remove('open'));
    promptModal.addEventListener('click', (e) => {
      if (e.target === promptModal) promptModal.classList.remove('open');
    });

    const guideModal = document.getElementById('guide-modal');
    document.getElementById('btn-guide').addEventListener('click', () => {
      WeirdKit.sfx.tok();
      guideModal.classList.add('open');
    });
    document.getElementById('close-guide-modal').addEventListener('click', () => guideModal.classList.remove('open'));
    guideModal.addEventListener('click', (e) => {
      if (e.target === guideModal) guideModal.classList.remove('open');
    });

    // Export JSON
    document.getElementById('btn-export').addEventListener('click', () => {
      WeirdKit.sfx.tok();
      const data = {
        siteName: document.getElementById('site-name-text').textContent,
        exportedAt: new Date().toISOString(),
        incubator: loadIncubator()
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'weird-ideas-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('📦 已导出随手记备份文件');
    });

    // Import JSON
    const fileInput = document.getElementById('import-file-input');
    document.getElementById('btn-import').addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (Array.isArray(parsed.incubator)) {
            saveIncubator(parsed.incubator);
            if (parsed.siteName) {
              localStorage.setItem(SITE_NAME_KEY, parsed.siteName);
              document.getElementById('site-name-text').textContent = parsed.siteName;
            }
            WeirdKit.sfx.win();
            render();
            showToast('📥 随手记备份已恢复！');
          }
        } catch (_) {
          showToast('文件格式不对哦');
        }
      };
      reader.readAsText(file);
      fileInput.value = '';
    });
  }

  initMascot();
  initIdeaModal();
  initControls();
  render();
})();
