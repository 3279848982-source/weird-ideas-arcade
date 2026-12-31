/* ==========================================================================
   WeirdKit: Shared Sound Engine, Hand-Drawn Faces & Mini-Page Top Bar
   Zero external dependencies · Offline & GitHub Pages ready
   ========================================================================== */
(function () {
  const MUTE_KEY = 'weird_arcade_muted';
  let audioCtx = null;

  function getCtx() {
    if (isMuted()) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function isMuted() {
    return localStorage.getItem(MUTE_KEY) === '1';
  }

  function toggleMute() {
    const next = !isMuted();
    localStorage.setItem(MUTE_KEY, next ? '1' : '0');
    if (!next) sfx.tok();
    return next;
  }

  const sfx = {
    tok(pitch = 1) {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(110 * pitch, now + 0.055);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.065);
    },

    pop(pitch = 1) {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(620 * pitch, now + 0.07);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.095);
    },

    snip() {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const bufferSize = Math.floor(ctx.sampleRate * 0.075);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3200, now);
      filter.Q.setValueAtTime(2.5, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      noise.connect(filter).connect(gain).connect(ctx.destination);
      noise.start(now);

      // Metallic click
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(520, now + 0.03);
      og.gain.setValueAtTime(0.08, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
      osc.connect(og).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.035);
    },

    crumple() {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      [0, 0.045, 0.095].forEach((offset, idx) => {
        const len = Math.floor(ctx.sampleRate * 0.05);
        const buf = ctx.createBuffer(1, len, ctx.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * (1 - i / len);
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        const f = ctx.createBiquadFilter();
        f.type = 'highpass';
        f.frequency.value = 1400 + idx * 450;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.16, now + offset);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.05);
        src.connect(f).connect(g).connect(ctx.destination);
        src.start(now + offset);
      });
    },

    trash() {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.14);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.16);
    },

    sigh() {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.linearRampToValueAtTime(190, now + 0.22);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain).connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    },

    win() {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = now + i * 0.085;
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
        osc.connect(gain).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    }
  };

  const MOODS = {
    calm: {
      label: '呆滞',
      svg: `<circle cx="34" cy="40" r="3.2" fill="#1E1D1B"/><circle cx="66" cy="40" r="3.2" fill="#1E1D1B"/><path d="M41 58 Q50 56 59 58" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round" fill="none"/>`
    },
    sweat: {
      label: '流汗',
      svg: `<circle cx="34" cy="42" r="3.2" fill="#1E1D1B"/><circle cx="66" cy="42" r="3.2" fill="#1E1D1B"/><path d="M27 33 L39 36 M73 33 L61 36" stroke="#1E1D1B" stroke-width="2.6" stroke-linecap="round"/><path d="M40 60 Q45 55 50 60 T60 60" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M77 24 C81 31 81 36 77 36 C73 36 73 31 77 24 Z" fill="#93C5FD" stroke="#1E1D1B" stroke-width="2"/>`
    },
    aggrieved: {
      label: '委屈',
      svg: `<path d="M28 36 L39 40 M72 36 L61 40" stroke="#1E1D1B" stroke-width="2.6" stroke-linecap="round"/><circle cx="35" cy="44" r="3.2" fill="#1E1D1B"/><circle cx="65" cy="44" r="3.2" fill="#1E1D1B"/><path d="M40 62 Q50 53 60 62" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round" fill="none"/>`
    },
    smug: {
      label: '暗爽',
      svg: `<path d="M28 40 Q34 36 40 40 M60 40 Q66 36 72 40" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M39 56 Q52 65 64 53" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round" fill="none"/>`
    },
    shock: {
      label: '震惊',
      svg: `<circle cx="34" cy="39" r="5.5" fill="#FFF" stroke="#1E1D1B" stroke-width="2.6"/><circle cx="34" cy="39" r="2" fill="#1E1D1B"/><circle cx="66" cy="39" r="5.5" fill="#FFF" stroke="#1E1D1B" stroke-width="2.6"/><circle cx="66" cy="39" r="2" fill="#1E1D1B"/><ellipse cx="50" cy="60" rx="6.5" ry="8.5" fill="#FFF" stroke="#1E1D1B" stroke-width="2.8"/>`
    },
    sleepy: {
      label: '躺平',
      svg: `<path d="M28 42 Q34 47 40 42 M60 42 Q66 47 72 42" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" fill="none"/><path d="M45 58 Q50 61 55 58" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" fill="none"/><text x="73" y="28" font-size="13" font-family="monospace" fill="#1E1D1B">z</text>`
    },
    rage: {
      label: '抓狂',
      svg: `<path d="M27 33 L41 40 M73 33 L59 40" stroke="#1E1D1B" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="44" r="3" fill="#1E1D1B"/><circle cx="65" cy="44" r="3" fill="#1E1D1B"/><path d="M37 61 L43 56 L49 61 L55 56 L62 61" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    },
    zen: {
      label: '顿悟',
      svg: `<circle cx="34" cy="42" r="2.6" fill="#1E1D1B"/><circle cx="66" cy="42" r="2.6" fill="#1E1D1B"/><circle cx="50" cy="27" r="3.5" fill="#FFF1B8" stroke="#1E1D1B" stroke-width="2"/><path d="M42 57 Q50 63 58 57" stroke="#1E1D1B" stroke-width="2.8" stroke-linecap="round" fill="none"/>`
    }
  };

  function faceSVG(moodKey = 'calm', bg = '#FFFDF9', size = 64) {
    const mood = MOODS[moodKey] || MOODS.calm;
    return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true" style="display:block;overflow:visible">
      <path d="M18 22 C35 13, 68 13, 82 22 C91 36, 90 67, 81 80 C66 89, 33 88, 19 79 C10 65, 11 35, 18 22 Z"
            fill="${bg}" stroke="#1E1D1B" stroke-width="3.2" stroke-linejoin="round"/>
      ${mood.svg}
    </svg>`;
  }

  function mountMiniNav(opts = {}) {
    const backHref = opts.backHref || '../../index.html';
    const num = opts.num || '00';
    const title = opts.title || '怪想法实验';
    const onReset = opts.onReset || null;

    const style = document.createElement('style');
    style.textContent = `
      .wk-mininav {
        position: fixed;
        top: 12px;
        left: 12px;
        right: 12px;
        z-index: 999;
        display: flex;
        align-items: center;
        justify-content: space-between;
        pointer-events: none;
        font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif;
      }
      .wk-mininav-group {
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
      }
      .wk-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: #FFFDF9;
        color: #1E1D1B;
        border: 2px solid #1E1D1B;
        border-radius: 255px 18px 225px 18px / 18px 225px 18px 255px;
        box-shadow: 2px 2px 0 #1E1D1B;
        padding: 6px 13px;
        font-size: 13px;
        font-weight: 600;
        text-decoration: none;
        cursor: pointer;
        user-select: none;
        transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.15s ease;
      }
      .wk-pill:hover {
        background: #FFF1B8;
        transform: translate(-1px, -1px);
        box-shadow: 3px 3px 0 #1E1D1B;
      }
      .wk-pill:active {
        transform: translate(1px, 1px);
        box-shadow: 1px 1px 0 #1E1D1B;
      }
      .wk-badge-title {
        background: rgba(250, 248, 243, 0.92);
        backdrop-filter: blur(4px);
        border: 1.8px dashed #A39E93;
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 12.5px;
        color: #57534E;
        font-weight: 600;
      }
      @media (max-width: 560px) {
        .wk-badge-title { display: none; }
      }
    `;
    document.head.appendChild(style);

    const nav = document.createElement('header');
    nav.className = 'wk-mininav';
    nav.innerHTML = `
      <div class="wk-mininav-group">
        <a class="wk-pill" href="${backHref}" id="wk-back-btn">← 返回游乐场</a>
        <span class="wk-badge-title">#${num} · ${title}</span>
      </div>
      <div class="wk-mininav-group">
        ${onReset ? `<button type="button" class="wk-pill" id="wk-reset-btn">↻ 重来</button>` : ''}
        <button type="button" class="wk-pill" id="wk-mute-btn" aria-label="切换音效"></button>
      </div>
    `;
    document.body.appendChild(nav);

    const muteBtn = nav.querySelector('#wk-mute-btn');
    const syncMuteLabel = () => {
      muteBtn.textContent = isMuted() ? '🔇 静音' : '🔊 音效';
    };
    syncMuteLabel();
    muteBtn.addEventListener('click', () => {
      toggleMute();
      syncMuteLabel();
    });

    const resetBtn = nav.querySelector('#wk-reset-btn');
    if (resetBtn && onReset) {
      resetBtn.addEventListener('click', () => {
        sfx.tok(1.1);
        onReset();
      });
    }
  }

  window.WeirdKit = {
    sfx,
    MOODS,
    faceSVG,
    isMuted,
    toggleMute,
    mountMiniNav
  };
})();
