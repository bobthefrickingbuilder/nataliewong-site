/* Four Strings runtime: governor, sound, persistent player, and every data-fx hook.
   Each hook upgrades a slot that already looks finished without it. */
(function () {
  if (window.FS && window.FS.__v) return;
  const FS = (window.FS = { __v: 1 });
  const D = () => window.FS_DATA;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  FS.clamp = clamp;
  FS.motion = () => !RM.matches;
  FS.photo = f => 'photos/web/' + encodeURIComponent(f);
  FS.ready = cb => { const go = () => (window.FS_DATA ? cb(window.FS_DATA) : setTimeout(go, 20)); go(); };

  /* Smooth text states: every link and button eases its colour and underline instead of snapping.
     Underlines that appear on hover are drawn transparent first, then fade in while lifting into place. */
  (function smoothText() {
    const E = 'cubic-bezier(.22,.61,.36,1)';
    const st = document.createElement('style');
    st.textContent = `
      :where(a,button,summary,[role="button"]){transition:color .35s ${E},background-color .35s ${E},border-color .35s ${E},text-decoration-color .45s ${E},text-decoration-thickness .35s ${E},text-underline-offset .45s ${E}}
      :where(.nw-nav__brand .nw-wordmark,.nw-menu__link span:not(.nw-numeral),.nw-hl__title,.nw-tile__title,.nw-acc__title,.nw-seg__btn span,.nw-btn__label){text-decoration-line:underline;text-decoration-color:transparent;text-decoration-thickness:1px;text-underline-offset:.4em;transition:color .35s ${E},text-decoration-color .45s ${E},text-decoration-thickness .35s ${E},text-underline-offset .45s ${E}}
      .fs-mbtn{display:flex;align-items:center;gap:12px;min-height:44px;padding:0 4px;border:0;background:none;color:#141115;font:inherit;font-size:12px;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .3s ${E}}
      .fs-mbtn:active{opacity:.6}
      .fs-mbtn:focus-visible{outline:2px solid #A33842;outline-offset:4px}
      .fs-mbtn__i{display:grid;gap:6px;width:22px}
      .fs-mbtn__i i{display:block;height:1px;background:#141115;transition:width .5s ${E}}
      .fs-mbtn__i i:last-child{width:14px;justify-self:end;background:#8C6D3F}
      .fs-mbtn:hover .fs-mbtn__i i:last-child,.fs-mbtn:focus-visible .fs-mbtn__i i:last-child{width:22px}
      .fs-mbtn__x{position:relative;width:20px;height:20px}
      .fs-mbtn__x i{position:absolute;left:0;right:0;top:50%;height:1px;background:#141115;transform:rotate(45deg);animation:fs-x1 .65s ${E} .12s backwards}
      .fs-mbtn__x i:last-child{background:#8C6D3F;transform:rotate(-45deg);animation-name:fs-x2}
      @keyframes fs-x1{from{transform:translateY(-3.5px) rotate(0)}}
      @keyframes fs-x2{from{transform:translateY(3.5px) rotate(0)}}
      .fs-mlink__a{transition:transform .45s ${E}}
      .fs-mlink:hover .fs-mlink__a,.fs-mlink:focus-visible .fs-mlink__a{transform:translateX(6px)}
      #fs-menu{animation:fs-m-fade .42s ${E} both}
      #fs-menu>div:first-child{animation:fs-m-down .6s ${E} .06s backwards}
      #fs-menu nav a{animation:fs-m-rise .76s ${E} backwards}
      #fs-menu nav a:nth-child(1){animation-delay:.14s}#fs-menu nav a:nth-child(2){animation-delay:.21s}#fs-menu nav a:nth-child(3){animation-delay:.28s}
      #fs-menu nav a:nth-child(4){animation-delay:.35s}#fs-menu nav a:nth-child(5){animation-delay:.42s}#fs-menu nav a:nth-child(6){animation-delay:.49s}
      #fs-menu>p:last-child{animation:fs-m-fade .7s ${E} .5s backwards}
      @keyframes fs-m-fade{from{opacity:0}}
      @keyframes fs-m-down{from{opacity:0;transform:translateY(-8px)}}
      @keyframes fs-m-rise{from{opacity:0;transform:translateY(26px)}}
      @media (prefers-reduced-motion:reduce){.fs-mbtn__x i,#fs-menu,#fs-menu *{animation:none!important}}
      @media (prefers-reduced-motion:reduce){:where(a,button,summary,[role="button"]),:where(.nw-hl__title,.nw-tile__title,.nw-acc__title,.nw-seg__btn span,.nw-btn__label){transition-duration:.01s}}`;
    document.head.appendChild(st);
  })();

  /* Page entrance: every piece of text eases in the way the titles do.
     Text already on screen rises in a gentle stagger just after the title; text further down
     waits and fades up as it scrolls into view. Blocks that already have their own effect keep it. */
  (function entrance() {
    if (!FS.motion() || !document.animate && !Element.prototype.animate) return;
    if (/Landing/.test(location.pathname)) return;
    const root = document.documentElement;
    const st = document.createElement('style');
    st.textContent = 'html.fs-pre main,html.fs-pre footer{opacity:0}';
    document.head.appendChild(st);
    root.classList.add('fs-pre');
    const E = 'cubic-bezier(.22,.61,.36,1)';
    const SKIP = '[data-fx^="049"],[data-fx^="001"],[data-fx^="143"],[data-fx^="900"],[data-fx^="127"],[data-fx^="130"],[role="dialog"],[aria-hidden="true"],.pg-rv';
    const BLOCK = 'p,h1,h2,h3,h4,h5,h6,li,blockquote,figcaption,dt,dd,label,a,button,input,textarea,select,cite,time';
    const hasText = el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    const K = [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }];
    const io = new IntersectionObserver(es => {
      let n = 0;
      es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target); const a = e.target.__fsIn; if (a) { a.effect.updateTiming({ delay: Math.min(n++, 6) * 80 }); a.play(); } });
    }, { rootMargin: '0px 0px -6% 0px' });
    const run = () => {
      const scope = [...document.querySelectorAll('main, footer')];
      const picked = [];
      scope.forEach(sc => sc.querySelectorAll('*').forEach(el => {
        if (el.closest(SKIP) || el.closest('header')) return;
        if (!(el.matches(BLOCK) || hasText(el))) return;
        if (picked.some(p => p.contains(el))) return;
        if (!el.getClientRects().length) return;
        const pos = getComputedStyle(el).position; if (pos === 'fixed' || pos === 'sticky') return;
        picked.push(el);
      }));
      let i = 0;
      picked.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.94 && r.bottom > 0) {
          el.animate(K, { duration: 1000, delay: 220 + Math.min(i++, 10) * 75, easing: E, fill: 'backwards' });
        } else {
          const a = el.animate(K, { duration: 1000, easing: E, fill: 'backwards' }); a.pause(); a.currentTime = 0;
          el.__fsIn = a; io.observe(el);
        }
      });
      root.classList.remove('fs-pre');
    };
    const start = () => {
      if (root.classList.contains('fs-arrive')) return setTimeout(start, 40);
      if (!document.querySelector('main h1, main h2')) return setTimeout(start, 30);
      FS.mount && FS.mount();
      requestAnimationFrame(run);
    };
    start();
    setTimeout(() => root.classList.remove('fs-pre'), 3000); /* never leave the page hidden */
  })();

  /* Arriving from the opening animation: hold the page back, pause, then let it fade up gently */
  (function arrive() {
    let on = false;
    try { on = sessionStorage.getItem('fs-arrive') === '1'; sessionStorage.removeItem('fs-arrive'); } catch (e) {}
    if (!on) return;
    const root = document.documentElement;
    const st = document.createElement('style');
    st.textContent = 'html.fs-arrive body{opacity:0}';
    document.head.appendChild(st);
    root.classList.add('fs-arrive');
    const E = 'cubic-bezier(.22,.61,.36,1)';
    const reveal = () => {
      if (!root.classList.contains('fs-arrive')) return;
      root.classList.remove('fs-arrive');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.body.animate) return;
      document.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1400, easing: E });
      const hero = document.querySelector('main section');
      const col = hero && hero.querySelector('div > div');
      const pic = hero && hero.querySelector('figure');
      if (pic) pic.animate([{ opacity: 0 }, { opacity: 1 }], { delay: 450, duration: 1500, easing: E, fill: 'backwards' });
    };
    const wait = () => (document.querySelector('main h1') ? requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(reveal, 350))) : setTimeout(wait, 30));
    wait();
    setTimeout(reveal, 4000); /* never leave the page hidden */
  })();
  const loaded = {};
  FS.load = src => loaded[src] || (loaded[src] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }));
  function emitter(o) { o.subs = new Set(); o.sub = f => { o.subs.add(f); return () => o.subs.delete(f); }; o.emit = () => o.subs.forEach(f => f(o)); return o; }

  /* 229 governor */
  const gov = (FS.gov = emitter({ reasons: [], ok: true, lowBattery: false }));
  function evalGov() {
    const r = [], c = navigator.connection || {};
    if (RM.matches) r.push('Reduced motion');
    if (c.saveData) r.push('Save-Data');
    if (/2g/.test(c.effectiveType || '')) r.push('Slow connection');
    if ((navigator.hardwareConcurrency || 8) < 4) r.push('Few CPU cores');
    if ((navigator.deviceMemory || 8) < 4) r.push('Low memory');
    if (gov.lowBattery) r.push('Low battery');
    gov.reasons = r; gov.ok = !r.length;
    document.documentElement.setAttribute('data-fx-gov', gov.ok ? 'full' : 'static');
    gov.emit();
  }
  evalGov();
  RM.addEventListener && RM.addEventListener('change', evalGov);
  if (navigator.getBattery) navigator.getBattery().then(b => { const f = () => { gov.lowBattery = !b.charging && b.level < 0.2; evalGov(); }; f(); b.addEventListener('levelchange', f); b.addEventListener('chargingchange', f); }).catch(() => {});
  FS.heavy = () => gov.ok && innerWidth >= 860 && matchMedia('(pointer: fine)').matches;

  /* Audio context */
  let AC = null;
  FS.ctx = () => { if (!AC) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === 'suspended') AC.resume(); return AC; };

  /* 220 plucked strings (Karplus-Strong), opt-in */
  const sound = (FS.sound = emitter({ enabled: false }));
  sound.set = () => {}; /* sound removed from the site */
  const ksCache = {};
  function ks(ac, f) {
    const k = f + '|' + ac.sampleRate; if (ksCache[k]) return ksCache[k];
    const sr = ac.sampleRate, len = Math.floor(sr * 2.4), buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N);
    for (let i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1;
    for (let pass = 0; pass < 3; pass++) for (let i = 1; i < N; i++) ring[i] = (ring[i] + ring[i - 1]) * 0.5;
    let mx = 0; for (let i = 0; i < N; i++) mx = Math.max(mx, Math.abs(ring[i])); for (let i = 0; i < N; i++) ring[i] /= mx || 1;
    const damp = f < 100 ? 0.4993 : 0.4987; let p = 0;
    for (let i = 0; i < len; i++) { const n = (p + 1) % N, v = ring[p]; d[i] = v * (i < 240 ? i / 240 : 1); ring[p] = damp * (v + ring[n]); p = n; }
    return (ksCache[k] = buf);
  }
  sound.pluck = (f, vol = 1) => {
    return; if (!sound.enabled) return; const ac = FS.ctx(); if (!ac) return;
    const src = ac.createBufferSource(); src.buffer = ks(ac, f);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500;
    const g = ac.createGain(); g.gain.value = 0.28 * vol;
    src.connect(lp); lp.connect(g); g.connect(ac.destination); src.start();
  };

  /* Persistent player + 218 analyser */
  const player = (FS.player = emitter({ track: null, playing: false, level: 0, t: 0 }));
  let audioEl = null, analyser = null, td = null, synthTimer = null, synthGain = null;
  const findTrack = id => ((D() && D().media.audio) || []).find(a => a.id === id);
  function ensureAnalyser(ac) { if (!analyser) { analyser = ac.createAnalyser(); analyser.fftSize = 1024; analyser.connect(ac.destination); td = new Uint8Array(analyser.fftSize); } return analyser; }
  function save() { try { sessionStorage.setItem('fs-player', JSON.stringify({ id: player.track && player.track.id, playing: player.playing, t: audioEl && audioEl.dataset.id ? audioEl.currentTime : player.t })); } catch (e) {} }
  function startSynth(ac, tr) {
    stopSynth();
    synthGain = ac.createGain(); synthGain.gain.setValueAtTime(0.0001, ac.currentTime); synthGain.gain.exponentialRampToValueAtTime(1, ac.currentTime + 0.4); synthGain.connect(analyser);
    const seq = tr.synth || [98, 146.83]; let i = Math.floor(player.t / 1.6) % seq.length, next = ac.currentTime + 0.05;
    const note = (f, t) => {
      const o = ac.createOscillator(), o2 = ac.createOscillator(), lp = ac.createBiquadFilter(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
      o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2.003;
      lfo.frequency.value = 5.2; lg.gain.value = f * 0.004; lfo.connect(lg); lg.connect(o.frequency); lg.connect(o2.frequency);
      lp.type = 'lowpass'; lp.frequency.value = Math.min(2400, f * 5); lp.Q.value = 0.7;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.085, t + 0.3); g.gain.setValueAtTime(0.085, t + 1.3); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.85);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(synthGain);
      [o, o2, lfo].forEach(x => { x.start(t); x.stop(t + 1.9); });
    };
    const tick = () => { while (next < ac.currentTime + 0.5) { note(seq[i % seq.length], next); i++; next += 1.6; player.t += 1.6; } };
    tick(); synthTimer = setInterval(tick, 150);
  }
  function stopSynth() {
    if (synthTimer) { clearInterval(synthTimer); synthTimer = null; }
    if (synthGain && AC) { const g = synthGain; try { g.gain.cancelScheduledValues(AC.currentTime); g.gain.setTargetAtTime(0, AC.currentTime, 0.08); } catch (e) {} setTimeout(() => g.disconnect(), 700); }
    synthGain = null;
  }
  let looping = false;
  function levelLoop() {
    if (looping) return; looping = true;
    const step = () => {
      if (analyser) { analyser.getByteTimeDomainData(td); let s = 0; for (let i = 0; i < td.length; i++) { const v = (td[i] - 128) / 128; s += v * v; } const rms = Math.sqrt(s / td.length); player.level += (Math.min(1, rms * 5) - player.level) * 0.2; }
      if (!player.playing && player.level < 0.002) { player.level = 0; looping = false; return; }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  player.play = track => {
    const ac = FS.ctx(); if (!ac) return;
    if (track && player.track && player.track.id !== track.id) { player.pause(true); player.t = 0; if (audioEl) audioEl.dataset.id = ''; }
    if (track) player.track = track;
    const tr = player.track; if (!tr) return; ensureAnalyser(ac);
    if (tr.src) {
      if (!audioEl) { audioEl = new Audio(); audioEl.crossOrigin = 'anonymous'; ac.createMediaElementSource(audioEl).connect(analyser); audioEl.addEventListener('ended', () => { player.playing = false; player.emit(); save(); }); audioEl.addEventListener('timeupdate', save); }
      if (audioEl.dataset.id !== tr.id) { audioEl.src = tr.src; audioEl.dataset.id = tr.id; audioEl.currentTime = player.t || 0; }
      audioEl.play().catch(() => {});
    } else startSynth(ac, tr);
    player.playing = true; player.emit(); save(); levelLoop(); runStrings();
  };
  player.pause = quiet => { if (audioEl) audioEl.pause(); stopSynth(); player.playing = false; if (!quiet) { player.emit(); save(); } };
  player.toggle = track => { if (player.playing && (!track || (player.track && player.track.id === track.id))) player.pause(); else player.play(track); };
  player.stop = () => { player.pause(true); if (audioEl) { audioEl.removeAttribute('src'); audioEl.dataset.id = ''; } player.t = 0; player.track = null; player.emit(); save(); };
  player.restore = () => { try { const s = JSON.parse(sessionStorage.getItem('fs-player') || 'null'); if (s && s.id) { const tr = findTrack(s.id); if (tr) { player.track = tr; player.t = s.t || 0; player.wasPlaying = !!s.playing; player.emit(); } } } catch (e) {} };

  /* 218 strings move with audio */
  const strEls = new Set(); let strLoop = false;
  function runStrings() {
    if (strLoop || !FS.motion() || !gov.ok) return; strLoop = true; const t0 = performance.now();
    const f = now => {
      const t = (now - t0) / 1000, L = player.level;
      strEls.forEach(el => {
        if (!el.isConnected) { strEls.delete(el); return; }
        el.querySelectorAll('path[data-y]').forEach((p, i) => {
          const y = +p.dataset.y; let d = 'M0 ' + y;
          if (L > 0.003) for (let k = 1; k <= 48; k++) { const u = k / 48; const v = L * (7 - i * 1.2) * (Math.sin(Math.PI * u) * Math.sin(t * (4.2 + i * 1.1) * 6.283) + 0.35 * Math.sin(2 * Math.PI * u) * Math.sin(t * (7.5 + i * 1.7) * 6.283)); d += ' L' + (u * 1000).toFixed(1) + ' ' + (y + v).toFixed(2); }
          else d += ' H1000';
          p.setAttribute('d', d);
        });
      });
      if (player.playing || L > 0.003) requestAnimationFrame(f); else strLoop = false;
    };
    requestAnimationFrame(f);
  }

  /* Shared scroll loop */
  const scrollFns = new Set(); let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; scrollFns.forEach(f => f()); }); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  FS.onScroll = f => { scrollFns.add(f); f(); return () => scrollFns.delete(f); };
  FS.scrollTo = t => window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 100, behavior: RM.matches ? 'auto' : 'smooth' });
  FS.vt = update => { if (!(document.startViewTransition && FS.motion())) return update(); try { const t = document.startViewTransition(update); [t.ready, t.finished, t.updateCallbackDone].forEach(p => p && p.catch(() => {})); return t; } catch (e) { return update(); } };

  /* Helpers */
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const WK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  FS.fmt = (iso, time) => { const d = new Date(iso + 'T' + (time || '12:00')); const h = d.getHours(), m = d.getMinutes(); return { day: String(d.getDate()), mon: MON[d.getMonth()], monShort: MON[d.getMonth()].slice(0, 3), year: String(d.getFullYear()), wk: WK[d.getDay()], wkShort: WK[d.getDay()].slice(0, 3), long: `${WK[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`, time: time ? `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'a.m.' : 'p.m.'}` : '' }; };
  FS.season = iso => { const d = new Date(iso + 'T12:00'), y = d.getFullYear(), m = d.getMonth(); return m >= 8 ? `${y}–${String(y + 1).slice(2)} season` : m >= 5 ? `Summer ${y}` : `${y - 1}–${String(y).slice(2)} season`; };
  FS.perf = () => { const today = new Date(); today.setHours(0, 0, 0, 0); const all = [...D().performances.items].sort((a, b) => (a.date < b.date ? -1 : 1)); const isUp = p => new Date(p.date + 'T23:59') >= today; const up = all.filter(isUp), past = all.filter(p => !isUp(p)).reverse(); return { up, past, next: up[0] || null }; };
  FS.ics = p => {
    const pad = n => String(n).padStart(2, '0'); const [Y, M, Dd] = p.date.split('-'); const [h, mi] = (p.time || '19:30').split(':');
    const end = new Date(+Y, +M - 1, +Dd, +h, +mi + (p.durationMinutes || 120));
    const esc = s => String(s).replace(/([,;\\])/g, '\\$1');
    const prog = (p.programme || []).map(x => (x.composer ? x.composer + ', ' : '') + x.work).join('; ');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Natalie Wong//Four Strings//EN', 'BEGIN:VEVENT', 'UID:' + p.id + '@natalie-wong', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z', `DTSTART;TZID=America/Toronto:${Y}${M}${Dd}T${h}${mi}00`, `DTEND;TZID=America/Toronto:${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}T${pad(end.getHours())}${pad(end.getMinutes())}00`, 'SUMMARY:' + esc('Natalie Wong, cello: ' + p.title), 'LOCATION:' + esc(p.venue + ', ' + p.city), 'DESCRIPTION:' + esc(prog), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'natalie-wong-' + p.id + '.ics'; document.body.appendChild(a); a.click(); a.remove();
  };

  /* 030 vibrato on Roboto Flex axes */
  FS.vibrato = el => {
    return; if (!FS.motion() || !el || !el.animate) return;
    el.querySelectorAll('[data-l]').forEach((s, i) => s.animate([
      { fontVariationSettings: '"wght" 440, "wdth" 100' }, { fontVariationSettings: '"wght" 600, "wdth" 116' }, { fontVariationSettings: '"wght" 360, "wdth" 90' },
      { fontVariationSettings: '"wght" 520, "wdth" 106' }, { fontVariationSettings: '"wght" 440, "wdth" 100' }
    ], { duration: 900, delay: i * 26, easing: 'cubic-bezier(.22,.61,.36,1)' }));
  };

  /* 106 film grain */
  FS.grain = () => {}; /* grain removed */
  FS._grainUnused = el => {
    const frames = [];
    for (let f = 0; f < 4; f++) { const c = document.createElement('canvas'); c.width = c.height = 160; const x = c.getContext('2d'), d = x.createImageData(160, 160); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = Math.random() < 0.5 ? 255 : 0; } x.putImageData(d, 0, 0); frames.push(`url(${c.toDataURL()})`); }
    el.style.backgroundImage = frames[0];
    if (!FS.motion() || !gov.ok) return;
    let i = 0; setInterval(() => { if (document.hidden) return; i = (i + 1) % 4; el.style.backgroundImage = frames[i]; el.style.backgroundPosition = `${(i * 37) % 160}px ${(i * 71) % 160}px`; }, 90);
  };

  /* 115 light beams */
  FS.beams = (cv, opt = {}) => {
    const ctx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1); let W = 0, H = 0, last = 1;
    const size = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const srcs = opt.sources || [[0.06, -0.06], [0.3, -0.1], [0.7, -0.1], [0.94, -0.06]];
    const k = opt.intensity || 1, dur = opt.duration || 1100;
    function draw(p) {
      last = p; ctx.clearRect(0, 0, W, H);
      const t = typeof opt.target === 'function' ? opt.target() : opt.target || [0.5, 0.55]; const tx = t[0] * W, ty = t[1] * H;
      const e = 1 - Math.pow(1 - p, 3); ctx.globalCompositeOperation = 'lighter';
      srcs.forEach(([sx, sy], i) => {
        const x = sx * W, y = sy * H, fin = Math.atan2(ty - y, tx - x), start = fin + (i % 2 ? 1 : -1) * (0.85 - i * 0.08);
        const dist = Math.hypot(tx - x, ty - y), R = dist * 1.12, a = start + (fin - start) * e;
        const spread = Math.atan2(Math.min(W, H) * 0.13, dist) * (1 + (1 - e) * 0.5);
        const g = ctx.createLinearGradient(x, y, x + Math.cos(a) * R, y + Math.sin(a) * R);
        const al = 0.16 * k * Math.min(1, p * 2.4); g.addColorStop(0, `rgba(246,238,222,${al * 0.3})`); g.addColorStop(0.82, `rgba(246,238,222,${al})`); g.addColorStop(1, 'rgba(246,238,222,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a - spread) * R, y + Math.sin(a - spread) * R); ctx.lineTo(x + Math.cos(a + spread) * R, y + Math.sin(a + spread) * R); ctx.closePath(); ctx.fill();
      });
      const pe = Math.max(0, (p - 0.55) / 0.45);
      if (pe > 0) { const rg = ctx.createRadialGradient(tx, ty, 0, tx, ty, Math.min(W, H) * 0.5); rg.addColorStop(0, `rgba(246,238,222,${0.09 * pe * k})`); rg.addColorStop(1, 'rgba(246,238,222,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H); }
      ctx.globalCompositeOperation = 'source-over';
    }
    size(); addEventListener('resize', () => { size(); draw(last); });
    return { draw, play() { return new Promise(res => { if (!FS.motion()) { draw(1); return res(); } const t0 = performance.now(); const f = now => { const p = Math.min(1, (now - t0) / dur); draw(p); p < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); }); } };
  };

  /* 200 point-cloud portrait (canvas 2D projection of the photo's own brightness) */
  FS.pointCloud = (cv, src, dur = 1300) => new Promise((res, rej) => {
    const img = new Image(); img.onerror = rej;
    img.onload = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height; cv.width = W * dpr; cv.height = H * dpr;
      const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = 90, rows = Math.round(cols * H / W), off = document.createElement('canvas'); off.width = cols; off.height = rows;
      const o = off.getContext('2d'), s = Math.max(cols / img.width, rows / img.height); o.drawImage(img, (cols - img.width * s) / 2, (rows - img.height * s) / 2, img.width * s, img.height * s);
      const px = o.getImageData(0, 0, cols, rows).data, pts = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const i = (y * cols + x) * 4, b = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) / 255; if (b < 0.08) continue; pts.push({ x: (x / cols - 0.5) * W, y: (y / rows - 0.5) * H, z: (b - 0.5) * 160, c: `rgb(${px[i]},${px[i + 1]},${px[i + 2]})`, sx: (Math.random() - 0.5) * W * 2, sy: (Math.random() - 0.5) * H * 2, sz: (Math.random() - 0.5) * 900 }); }
      const cell = W / cols + 0.6, t0 = performance.now();
      const f = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3), rot = (1 - e) * 1.1, cs = Math.cos(rot), sn = Math.sin(rot);
        ctx.clearRect(0, 0, W, H);
        for (const q of pts) { const x = q.sx + (q.x - q.sx) * e, y = q.sy + (q.y - q.sy) * e, z = (q.sz + (q.z - q.sz) * e) * (1 - e * 0.85); const rx = x * cs - z * sn, rz = x * sn + z * cs, k = 700 / (700 + rz); ctx.fillStyle = q.c; ctx.fillRect(W / 2 + rx * k, H / 2 + y * k, cell * k, cell * k); }
        p < 1 ? requestAnimationFrame(f) : res();
      };
      requestAnimationFrame(f);
    };
    img.src = src;
  });

  /* 127 infinite canvas */
  FS.wall = (el, items, onOpen) => {
    el.innerHTML = ''; const cols = 6, cw = 330, ch = 320, rows = Math.ceil(items.length / cols), WW = cols * cw, WH = rows * ch;
    const world = document.createElement('div'); world.style.cssText = 'position:absolute;left:0;top:0;will-change:transform'; el.appendChild(world);
    let px = -WW * 0.2, py = -WH * 0.1, vx = 0, vy = 0, down = false, moved = false, lx = 0, ly = 0, sx = 0, sy = 0;
    const mod = (a, n) => ((a % n) + n) % n;
    const apply = () => { world.style.transform = `translate3d(${-mod(-px, WW)}px,${-mod(-py, WH)}px,0)`; };
    const tiles = items.map((it, i) => { const c = i % cols, r = Math.floor(i / cols), w = it.w >= it.h ? 270 : 190, h = Math.round((w * it.h) / it.w); return { it, i, x: c * cw + (cw - w) / 2 + (((i * 37) % 44) - 22), y: r * ch + (ch - h) / 2 + (((i * 53) % 40) - 20) + (c % 2 ? 36 : -10), w, h }; });
    for (let cx = 0; cx < 2; cx++) for (let cy = 0; cy < 2; cy++) tiles.forEach(t => {
      const b = document.createElement('button'); b.type = 'button'; b.dataset.file = t.it.file;
      if (cx || cy) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); } else b.setAttribute('aria-label', 'Open photo: ' + t.it.alt);
      b.style.cssText = `position:absolute;left:${t.x + cx * WW}px;top:${t.y + cy * WH}px;width:${t.w}px;height:${t.h}px;padding:0;border:0;background:#EEE9E1;cursor:inherit;overflow:hidden;outline-offset:3px;transition:transform 320ms cubic-bezier(.22,.61,.36,1)`;
      b.innerHTML = `<span style="position:absolute;inset:8px;border:1px dashed #8A8290;display:grid;place-items:center;text-align:center;font:500 10.5px/1.5 'Roboto Flex',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5C5560;padding:8px">Photo to come<br>${t.it.file}</span><img alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${t.it.focal || '50% 50%'}">`;
      const im = b.querySelector('img'); im.onerror = () => im.remove(); im.src = FS.photo(t.it.file);
      b.addEventListener('click', e => { if (moved) { e.preventDefault(); return; } onOpen && onOpen(t.i, b); });
      b.addEventListener('focus', () => { px = -t.x + el.clientWidth / 2 - t.w / 2; py = -t.y + el.clientHeight / 2 - t.h / 2; apply(); });
      b.addEventListener('mouseenter', () => (b.style.transform = 'translateY(-3px) scale(1.03)')); b.addEventListener('mouseleave', () => (b.style.transform = ''));
      world.appendChild(b);
    });
    el.style.cursor = 'grab'; el.style.userSelect = 'none'; el.style.touchAction = 'none';
    el.addEventListener('pointerdown', e => { down = true; moved = false; lx = sx = e.clientX; ly = sy = e.clientY; vx = vy = 0; el.style.cursor = 'grabbing'; });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; if (Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 6) moved = true; px += dx; py += dy; vx = dx; vy = dy; apply(); });
    addEventListener('pointerup', () => { if (!down) return; down = false; el.style.cursor = 'grab'; const f = () => { vx *= 0.94; vy *= 0.94; px += vx; py += vy; apply(); if (!down && Math.abs(vx) + Math.abs(vy) > 0.2) requestAnimationFrame(f); }; if (FS.motion()) requestAnimationFrame(f); });
    el.addEventListener('wheel', e => { e.preventDefault(); px -= e.deltaX; py -= e.deltaY; apply(); }, { passive: false });
    el.addEventListener('dragstart', e => e.preventDefault());
    apply();
  };

  /* 090 press kit zip */
  FS.pressKit = async onP => {
    const d = D(); onP(0.04);
    await FS.load('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js');
    const zip = new window.JSZip();
    zip.file('Natalie-Wong-biography-short.txt', d.bio.short);
    zip.file('Natalie-Wong-biography-long.txt', d.bio.long.join('\n\n'));
    zip.file('Natalie-Wong-biographies.html', `<!doctype html><meta charset="utf-8"><title>Natalie Wong, cello</title><h1>Natalie Wong, cello</h1><h2>Short biography</h2><p>${d.bio.short}</p><h2>Long biography</h2>${d.bio.long.map(p => `<p>${p}</p>`).join('')}`);
    zip.file('Natalie-Wong-repertoire.txt', d.repertoire.groups.map(g => g.group.toUpperCase() + '\n' + g.items.map(i => `${i.composer}, ${i.work}`).join('\n')).join('\n\n'));
    onP(0.14); const ph = d.photos.press, missing = [];
    for (let i = 0; i < ph.length; i++) { try { const r = await fetch(FS.photo(ph[i].file)); if (!r.ok) throw 0; zip.file('photos/' + ph[i].file, await r.blob()); } catch (e) { missing.push(ph[i].file); } onP(0.14 + (0.6 * (i + 1)) / ph.length); }
    zip.file('photos/CREDITS.txt', ph.map(p => `${p.file}: ${p.title}. Photo: ${p.credit || 'credit to add'}`).join('\n') + (missing.length ? '\n\nNot yet added:\n' + missing.join('\n') : ''));
    const blob = await zip.generateAsync({ type: 'blob' }, m => onP(0.74 + (0.26 * m.percent) / 100));
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'Natalie-Wong-press-kit.zip'; document.body.appendChild(a); a.click(); a.remove(); onP(1);
  };

  /* ---------- data-fx hooks ---------- */
  const H = (FS.hooks = {});
  const revealIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const el = e.target; el.style.opacity = 1; el.style.transform = 'none'; el.style.filter = 'none'; revealIO.unobserve(el); } }), { rootMargin: '0px 0px -8% 0px' });
  H['001'] = el => { if (!FS.motion()) return; el.style.opacity = 0; el.style.transform = 'translateY(10px)'; el.style.transition = 'opacity 900ms cubic-bezier(.22,.61,.36,1), transform 900ms cubic-bezier(.22,.61,.36,1)'; if (el.dataset.fxDelay) el.style.transitionDelay = el.dataset.fxDelay + 'ms'; revealIO.observe(el); };
  H['049'] = el => {
    if (!FS.motion()) return; const words = [];
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) { const frag = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(p => { if (!p) return; if (/^\s+$/.test(p)) frag.appendChild(document.createTextNode(p)); else { const s = document.createElement('span'); s.textContent = p; s.style.cssText = 'display:inline-block;opacity:0;filter:blur(5px);transform:translateY(.14em);transition:opacity 1100ms cubic-bezier(.22,.61,.36,1),transform 1100ms cubic-bezier(.22,.61,.36,1),filter 1100ms cubic-bezier(.22,.61,.36,1)'; words.push(s); frag.appendChild(s); } }); c.replaceWith(frag); }
      else if (c.nodeType === 1) walk(c);
    });
    walk(el);
    const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { words.forEach((w, i) => { w.style.transitionDelay = i * 70 + 'ms'; w.style.opacity = 1; w.style.filter = 'none'; w.style.transform = 'none'; }); o.disconnect(); } }); o.observe(el);
  };
  H['007'] = el => {
    if (!FS.motion()) return; const ws = [...el.querySelectorAll('[data-w]')], lit = el.dataset.lit || '#A33842', dim = 'rgba(20,17,21,.2)';
    ws.forEach(w => (w.style.transition = 'color 320ms cubic-bezier(.22,.61,.36,1)'));
    FS.onScroll(() => { const r = el.getBoundingClientRect(), vh = innerHeight; const p = clamp((vh * 0.8 - r.top) / (r.height + vh * 0.25)); const n = Math.round(p * ws.length * 1.08); ws.forEach((w, i) => (w.style.color = i < n ? lit : dim)); });
  };
  H['008'] = el => {
    const inner = el.querySelector('[data-sticky]'), t = el.querySelector('[data-clip]'); if (!inner || !t || !FS.motion()) return;
    el.style.height = '220vh'; inner.style.position = 'sticky'; inner.style.top = '0'; inner.style.height = '100vh';
    FS.onScroll(() => { const r = el.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, el.offsetHeight - innerHeight)), e = 1 - Math.pow(1 - clamp(p * 1.25), 2); const ix = (1 - e) * 26, iy = (1 - e) * 22; t.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}%)`; });
  };
  H['023'] = el => {
    if (!FS.motion()) return; const fill = el.querySelector('[data-spine-fill]'), items = [...el.querySelectorAll('[data-tl-item]')];
    FS.onScroll(() => { const r = el.getBoundingClientRect(), vh = innerHeight, p = clamp((vh * 0.6 - r.top) / r.height); if (fill) fill.style.transform = `scaleY(${p})`; items.forEach(it => { const on = it.getBoundingClientRect().top < vh * 0.6; it.style.opacity = on ? 1 : 0.4; it.style.transition = 'opacity 700ms'; const m = it.querySelector('[data-tl-marker]'); if (m) { m.style.background = on ? '#8C6D3F' : '#F7F4EE'; m.style.transition = 'background 320ms'; } }); });
  };
  H['011'] = el => {
    const rows = [...el.querySelectorAll('[data-row]')]; if (!FS.motion() || !rows.length) return;
    const periods = rows.map(r => { r.style.flexWrap = 'nowrap'; r.style.width = 'max-content'; const kids = [...r.children]; kids.forEach(k => { const c = k.cloneNode(true); c.setAttribute('aria-hidden', 'true'); r.appendChild(c); }); return () => r.children[kids.length].offsetLeft - r.children[0].offsetLeft; });
    let P = periods.map(f => f()); addEventListener('resize', () => (P = periods.map(f => f())));
    let last = scrollY, vel = 0, dir = 1, vis = true; const x = rows.map((_, i) => -(i * 173) % 400);
    new IntersectionObserver(es => (vis = es[0].isIntersecting)).observe(el);
    const tick = () => { const dy = scrollY - last; last = scrollY; if (dy) dir = dy > 0 ? 1 : -1; vel += (Math.min(40, Math.abs(dy)) * 0.5 - vel) * 0.08; if (vis) rows.forEach((r, i) => { x[i] -= (i % 2 ? -1 : 1) * dir * (0.45 + vel); const w = P[i] || 1; if (x[i] <= -w) x[i] += w; if (x[i] > 0) x[i] -= w; r.style.transform = `translate3d(${x[i]}px,0,0)`; }); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  H['018'] = el => {
    const col = el.querySelector('[data-split-col]'), view = el.querySelector('[data-split-view]'); if (!col || !view || !FS.motion() || innerWidth < 860) return;
    view.style.position = 'sticky'; view.style.top = '0'; view.style.height = '100vh'; view.style.overflow = 'hidden';
    FS.onScroll(() => { const r = el.getBoundingClientRect(), vh = innerHeight, p = clamp(-r.top / Math.max(1, r.height - vh)), travel = Math.max(0, col.scrollHeight - vh); col.style.transform = `translate3d(0,${-(1 - p) * travel}px,0)`; });
  };
  H['005'] = el => {
    const track = el.querySelector('[data-track]'), view = el.querySelector('[data-track-view]'); if (!track || !view || !FS.motion() || innerWidth < 860) return;
    Object.assign(view.style, { position: 'sticky', top: '0', height: '100vh', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '96px 0 40px' });
    Object.assign(track.style, { display: 'flex', flexWrap: 'nowrap', width: 'max-content' });
    const extra = () => Math.max(0, track.scrollWidth - view.clientWidth + 72);
    const setup = () => (el.style.height = innerHeight + extra() + 'px'); setup(); addEventListener('resize', setup);
    FS.onScroll(() => { const r = el.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, el.offsetHeight - innerHeight)); track.style.transform = `translate3d(${-p * extra()}px,0,0)`; });
  };
  H['137'] = el => {
    if (!matchMedia('(pointer: fine)').matches || !el.dataset.photo) return;
    let fl = document.getElementById('fs-float');
    if (!fl) { fl = document.createElement('div'); fl.id = 'fs-float'; fl.setAttribute('aria-hidden', 'true'); fl.style.cssText = 'position:fixed;left:0;top:0;width:280px;aspect-ratio:3/2;z-index:45;pointer-events:none;opacity:0;transition:opacity 320ms cubic-bezier(.22,.61,.36,1);background:#EEE9E1;overflow:hidden;display:grid;place-items:center'; fl.innerHTML = '<span style="position:absolute;inset:8px;border:1px dashed #8A8290;display:grid;place-items:center;font:500 10.5px/1.5 \'Roboto Flex\',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#5C5560;text-align:center;padding:10px"></span><img alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">'; document.body.appendChild(fl); }
    const img = fl.querySelector('img'), lab = fl.querySelector('span'); let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, on = false;
    const anim = () => { cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2; fl.style.transform = `translate(${cx}px,${cy}px)`; raf = on && Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(anim) : 0; };
    const move = e => { tx = e.clientX + 28; ty = e.clientY - 200; if (!raf) raf = requestAnimationFrame(anim); };
    el.addEventListener('mouseenter', e => { on = true; cx = e.clientX + 28; cy = e.clientY - 200; img.style.display = ''; img.onerror = () => (img.style.display = 'none'); img.src = FS.photo(el.dataset.photo); lab.textContent = 'Photo to come · ' + el.dataset.photo; fl.style.opacity = 1; move(e); });
    el.addEventListener('mousemove', move); el.addEventListener('mouseleave', () => { on = false; fl.style.opacity = 0; });
  };
  H['243'] = el => {
    const target = new Date(el.dataset.target).getTime(), cells = [...el.querySelectorAll('[data-flip]')];
    const upd = () => { const s = Math.max(0, Math.floor((target - Date.now()) / 1000)); const v = { d: String(Math.floor(s / 86400)).padStart(3, '0'), h: String(Math.floor((s % 86400) / 3600)).padStart(2, '0'), m: String(Math.floor((s % 3600) / 60)).padStart(2, '0'), s: String(s % 60).padStart(2, '0') }; cells.forEach(c => { const ch = v[c.dataset.flip][+c.dataset.i]; if (c.textContent !== ch) { c.textContent = ch; if (FS.motion() && c.animate) c.animate([{ transform: 'perspective(300px) rotateX(-90deg)', filter: 'brightness(.3)' }, { transform: 'perspective(300px) rotateX(0)', filter: 'none' }], { duration: 360, easing: 'cubic-bezier(.22,.61,.36,1)' }); } }); };
    upd(); setInterval(upd, 1000);
  };
  H['218'] = el => { strEls.add(el); if (player.playing) runStrings(); };
  H['135'] = el => {
    if (!FS.motion() || !matchMedia('(pointer: fine)').matches) return; let z = 20;
    el.querySelectorAll('[data-polaroid]').forEach(p => {
      const rot = p.dataset.rot || 0; let down = false, ox = 0, oy = 0; p.style.cursor = 'grab'; p.style.touchAction = 'none';
      p.addEventListener('pointerdown', e => { down = true; p.setPointerCapture(e.pointerId); const pr = el.getBoundingClientRect(); ox = e.clientX - pr.left - p.offsetLeft; oy = e.clientY - pr.top - p.offsetTop; p.style.zIndex = ++z; p.style.transform = `rotate(${rot * 0.4}deg) scale(1.04)`; p.style.cursor = 'grabbing'; });
      p.addEventListener('pointermove', e => { if (!down) return; const pr = el.getBoundingClientRect(); p.style.left = clamp(e.clientX - pr.left - ox, -40, pr.width - p.offsetWidth + 40) + 'px'; p.style.top = clamp(e.clientY - pr.top - oy, -40, pr.height - p.offsetHeight + 40) + 'px'; });
      const up = () => { if (!down) return; down = false; p.style.transform = `rotate(${rot}deg)`; p.style.cursor = 'grab'; };
      p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up);
      p.addEventListener('keydown', e => { const k = { ArrowLeft: [-16, 0], ArrowRight: [16, 0], ArrowUp: [0, -16], ArrowDown: [0, 16] }[e.key]; if (!k) return; e.preventDefault(); p.style.left = p.offsetLeft + k[0] + 'px'; p.style.top = p.offsetTop + k[1] + 'px'; p.style.zIndex = ++z; });
    });
  };
  H['110'] = async el => {
    const cv = el.querySelector('canvas'); if (!cv) return;
    const b = JSON.parse(el.dataset.bounds), pts = JSON.parse(el.dataset.points), arcs = JSON.parse(el.dataset.arcs), byId = {}; pts.forEach(p => (byId[p.id] = p));
    const ctx = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1); let W = 0, H2 = 0, land = null, dots = [];
    const P = (lon, lat) => [((lon - b[0]) / (b[1] - b[0])) * W, ((b[3] - lat) / (b[3] - b[2])) * H2];
    try { if (!(navigator.connection && navigator.connection.saveData)) { await FS.load('https://cdn.jsdelivr.net/npm/topojson-client@3'); const topo = await (await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json')).json(); land = window.topojson.feature(topo, topo.objects.land); } } catch (e) {}
    const build = () => {
      const r = cv.getBoundingClientRect(); W = r.width; H2 = r.height; cv.width = W * dpr; cv.height = H2 * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); dots = [];
      const step = Math.max(7, W / 120);
      if (land) {
        const off = document.createElement('canvas'); off.width = Math.ceil(W); off.height = Math.ceil(H2); const o = off.getContext('2d'); o.fillStyle = '#fff'; o.beginPath();
        land.features.forEach(f => { const g = f.geometry, polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; polys.forEach(poly => poly.forEach(ring => { ring.forEach(([lo, la], k) => { const [x, y] = P(lo, la); k ? o.lineTo(x, y) : o.moveTo(x, y); }); o.closePath(); })); });
        o.fill('evenodd'); const data = o.getImageData(0, 0, off.width, off.height).data;
        for (let y = step / 2; y < H2; y += step) for (let x = step / 2; x < W; x += step) if (data[((y | 0) * off.width + (x | 0)) * 4 + 3] > 0) dots.push([x, y]);
      }
    };
    build(); addEventListener('resize', build);
    const draw = t => {
      ctx.clearRect(0, 0, W, H2); ctx.fillStyle = 'rgba(169,163,176,.5)';
      dots.forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 1.3, 0, 7); ctx.fill(); });
      arcs.forEach(([a, c], i) => {
        const A = P(byId[a].lon, byId[a].lat), C = P(byId[c].lon, byId[c].lat), mx = (A[0] + C[0]) / 2, my = (A[1] + C[1]) / 2 - Math.hypot(C[0] - A[0], C[1] - A[1]) * 0.3;
        const pr = FS.motion() ? clamp((t - i * 450) / 1400) : 1; ctx.strokeStyle = '#8C6D3F'; ctx.lineWidth = 1.5; ctx.setLineDash(byId[c].kind === 'summer' ? [5, 5] : []); ctx.beginPath(); ctx.moveTo(A[0], A[1]);
        for (let k = 1; k <= 48 * pr; k++) { const u = k / 48; ctx.lineTo((1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mx + u * u * C[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * my + u * u * C[1]); }
        ctx.stroke(); ctx.setLineDash([]);
      });
      if (FS.motion()) pts.forEach((p, i) => { const [x, y] = P(p.lon, p.lat), ph = ((t / 1000 + i * 0.5) % 2) / 2; ctx.strokeStyle = `rgba(236,122,130,${(1 - ph) * 0.8})`; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 7 + ph * 20, 0, 7); ctx.stroke(); });
    };
    el.querySelectorAll('[data-arc-static]').forEach(s => (s.style.display = 'none'));
    let vis = false, t0 = 0; new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !vis) { if (!t0) t0 = performance.now(); vis = true; const f = now => { draw(now - t0); if (vis && FS.motion()) requestAnimationFrame(f); }; requestAnimationFrame(f); } vis = v; }).observe(el);
  };


  /* ---------- Added from the webassets library (mature pass) ---------- */
  (function injectCSS() {
    const css = `
      .fs-skel{background:linear-gradient(100deg,#EEE9E1 30%,#F7F4EE 50%,#EEE9E1 70%) #EEE9E1;background-size:220% 100%;animation:fs-skel 1.6s linear infinite}
      [data-band="dark"] .fs-skel,.fs-skel-dark{background:linear-gradient(100deg,#201B22 30%,#2A242C 50%,#201B22 70%) #201B22;background-size:220% 100%}
      @keyframes fs-skel{from{background-position:120% 0}to{background-position:-120% 0}}
      .fs-detail{position:fixed;inset:0;z-index:85;background:#F7F4EE;color:#141115;display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);overflow:auto}
      .fs-detail__pic{position:relative;min-height:100svh;background:#EEE9E1}
      .fs-detail__pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
      .fs-detail__text{display:grid;align-content:center;gap:20px;padding:clamp(32px,5vw,72px)}
      .fs-detail__text > *{animation:fs-up .5s .2s both cubic-bezier(.22,.61,.36,1)}
      @keyframes fs-up{from{opacity:0;transform:translateY(14px)}}
      ::view-transition-group(fs-photo){animation-duration:.55s;animation-timing-function:cubic-bezier(.22,.61,.36,1)}
      @media (max-width:760px){.fs-detail{grid-template-columns:1fr}.fs-detail__pic{min-height:60svh}}
      @media (prefers-reduced-motion:reduce){.fs-skel{animation:none}.fs-detail__text > *{animation:none}}`;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  })();

  /* 158 skeleton shimmer: every photo frame shimmers until its image has loaded, then the image fades in */
  function skeletons(root) {
    root.querySelectorAll('figure img').forEach(img => {
      if (img.__skel) return; img.__skel = 1;
      const fig = img.closest('figure');
      const done = () => { fig.classList.remove('fs-skel'); img.style.opacity = ''; };
      if (img.complete && img.naturalWidth) return;
      fig.classList.add('fs-skel');
      if (FS.motion()) { img.style.opacity = 0; img.style.transition = 'opacity 600ms cubic-bezier(.22,.61,.36,1)'; }
      img.addEventListener('load', () => requestAnimationFrame(done), { once: true });
      img.addEventListener('error', () => fig.classList.remove('fs-skel'), { once: true });
    });
  }

  /* 131 Ken Burns: a very slow zoom on a still photo, paused when off screen */
  H['131'] = el => {
    const img = el.tagName === 'IMG' ? el : el.querySelector('img'); if (!img || !FS.motion() || !img.animate) return;
    const from = +(el.dataset.kbFrom || 1), to = +(el.dataset.kbTo || 1.07);
    const a = img.animate([{ scale: from }, { scale: to }], { duration: +(el.dataset.kbMs || 26000), iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
    new IntersectionObserver(es => es.forEach(e => (e.isIntersecting ? a.play() : a.pause()))).observe(el);
  };

  /* 003 parallax, kept slight: the photo drifts a few percent inside its frame */
  H['003'] = el => {
    const img = el.querySelector('img'); if (!img || !FS.motion()) return;
    const range = +(el.dataset.parallax || 0.06);
    FS.onScroll(() => {
      const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2 + r.height / 2);
      img.style.translate = `0 ${(-p * range * r.height).toFixed(1)}px`;
    });
  };

  /* 143 shared-element morph: a photo tile grows into a full view, and shrinks back */
  H['143'] = el => {
    el.style.cursor = 'zoom-in';
    const open = () => {
      const img = el.querySelector('img'); if (!img) return;
      const cap = el.dataset.caption || img.alt || '', more = el.dataset.more || '';
      const box = document.createElement('div'); box.className = 'fs-detail'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', cap);
      box.innerHTML = `<div class="fs-detail__pic"><img alt=""></div><div class="fs-detail__text"><p style="font-size:12.5px;letter-spacing:.22em;text-transform:uppercase;color:#8C6D3F">Photograph</p><p style="font-family:var(--font-display);font-size:clamp(32px,3.4vw,48px);line-height:1.1"></p><div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;padding-top:8px"><button type="button" style="display:flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border:1px solid #141115;border-radius:2px;background:none;color:#141115;font:inherit;font-size:15px;cursor:pointer"><span class="nw-icon nw-i-x" aria-hidden="true"></span>Close</button>${more ? `<a href="${more}" style="font-size:15px;color:#A33842;text-underline-offset:5px">See all photos</a>` : ''}</div></div>`;
      const big = box.querySelector('img'); big.src = img.currentSrc || img.src; big.alt = img.alt; big.style.objectPosition = getComputedStyle(img).objectPosition;
      box.querySelector('.fs-detail__text p + p').textContent = cap;
      const close = () => { removeEventListener('keydown', onKey); const t = FS.vt(() => { box.remove(); img.style.viewTransitionName = 'fs-photo'; big.style.viewTransitionName = ''; }); const clear = () => (img.style.viewTransitionName = ''); t && t.finished ? t.finished.then(clear, clear) : clear(); el.focus && el.focus(); };
      box.querySelector('button').addEventListener('click', close);
      const onKey = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', onKey);
      img.style.viewTransitionName = 'fs-photo';
      FS.vt(() => { img.style.viewTransitionName = ''; big.style.viewTransitionName = 'fs-photo'; document.body.appendChild(box); box.querySelector('button').focus(); });
    };
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
    el.setAttribute('role', 'button');
  };

  /* 900 scroll cue: a quiet "Scroll" button that fades in 3 s after load and leaves once the visitor scrolls */
  (function () {
    const st = document.createElement('style');
    st.textContent = `.fs-cue{position:absolute;left:50%;bottom:14px;translate:-50% 10px;display:grid;justify-items:center;gap:6px;min-width:44px;min-height:44px;padding:6px 10px;border:0;background:none;color:#5C5560;font:inherit;font-size:9.5px;letter-spacing:.26em;text-transform:uppercase;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .9s cubic-bezier(.22,.61,.36,1),translate .9s cubic-bezier(.22,.61,.36,1),color .2s}
      .fs-cue.is-on{opacity:1;translate:-50% 0;pointer-events:auto}
      .fs-cue--pin{position:fixed;bottom:18px;z-index:5}
      .fs-cue:hover,.fs-cue:focus-visible{color:#141115}
      .fs-cue__line{position:relative;width:1px;height:24px;background:#D8D1C6;overflow:hidden}
      .fs-cue__line::after{content:"";position:absolute;left:0;top:0;width:1px;height:9px;background:#141115;animation:fs-cue 2.2s cubic-bezier(.65,0,.35,1) infinite}
      @keyframes fs-cue{from{translate:0 -9px}to{translate:0 24px}}
      @media (prefers-reduced-motion:reduce){.fs-cue{transition:opacity .3s}.fs-cue__line::after{animation:none;top:15px}}`;
    document.head.appendChild(st);
  })();
  H['900'] = el => {
    const delay = +(el.dataset.delay || 3000);
    const hide = () => el.classList.remove('is-on');
    /* side-by-side hero: pin the cue to the bottom of the window so it is fully visible */
    const sec = el.closest('section'), h1 = sec && sec.querySelector('h1'), fig = sec && sec.querySelector('figure');
    const place = () => {
      if (!h1 || !fig) return;
      const a = h1.getBoundingClientRect(), b = fig.getBoundingClientRect(), side = b.left > a.left + 40 && Math.abs(b.top - a.top) < b.height;
      el.classList.toggle('fs-cue--pin', side);
    };
    place(); addEventListener('resize', place); setTimeout(place, 600);
    const t = setTimeout(() => { if (scrollY < 40) el.classList.add('is-on'); }, delay);
    FS.onScroll(() => { if (scrollY > 40) { clearTimeout(t); hide(); } });
    el.addEventListener('click', () => {
      const next = el.closest('section') && el.closest('section').nextElementSibling;
      if (next) FS.scrollTo ? FS.scrollTo(next) : next.scrollIntoView({ behavior: FS.motion() ? 'smooth' : 'auto' });
    });
  };

  /* 019 dark-to-light band fades */
  let bandsOn = false;
  function bands() {
    return; /* band morph removed: sections keep their own flat backgrounds */
    if (bandsOn || !FS.motion() || !document.querySelector('[data-band="dark"]')) return; bandsOn = true;
    const body = document.body; body.style.transition = 'background-color 700ms cubic-bezier(.22,.61,.36,1)';
    FS.onScroll(() => { const y = innerHeight * 0.5; let cur = null; document.querySelectorAll('[data-band]').forEach(el => { if (!el.__band) { el.__band = 1; el.style.background = 'transparent'; } const r = el.getBoundingClientRect(); if (r.top <= y && r.bottom > y) cur = el; }); body.style.backgroundColor = cur && cur.dataset.band === 'light' ? '#F7F4EE' : '#141115'; });
  }

  FS.mount = (root = document) => {
    root.querySelectorAll('[data-fx]').forEach(el => { if (el.__fs) return; const h = H[String(el.dataset.fx).slice(0, 3)]; if (!h) return; el.__fs = 1; try { h(el); } catch (e) { console.warn('fx', el.dataset.fx, e); } });
    skeletons(root);
    bands();
  };

  /* Smooth in-page jumps, including arriving hashes */
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href').length < 2) return;
    const t = document.getElementById(decodeURIComponent(a.getAttribute('href').slice(1))); if (!t) return; e.preventDefault(); FS.scrollTo(t);
  });

  FS.ready(() => {
    player.restore();
    let pend = 0; new MutationObserver(() => { if (pend) return; pend = setTimeout(() => { pend = 0; FS.mount(); }, 60); }).observe(document.body, { childList: true, subtree: true });
    setTimeout(() => { FS.mount(); if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) FS.scrollTo(t); } }, 120);
  });
})();
