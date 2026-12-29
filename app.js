/* =========================================================================
   Kilau 2027 — Generator Kartu Ucapan Tahun Baru
   Canvas Engine, Particle Physics, Web Audio Synth, PWA & Cross-OS Export
   ========================================================================= */

(() => {
  'use strict';

  // ---------------- Templates & Presets ----------------
  const TEMPLATES = [
    {
      id: 'midnight',
      name: 'Midnight Gold',
      bgTop: '#070d1c',
      bgBottom: '#131f3b',
      accent: '#edd07b',
      text: '#faf4e6',
      muted: '#cbd2e2',
      image: './assets/midnight-fireworks.jpg',
      isLight: false
    },
    {
      id: 'crimson',
      name: 'Ruby Festive',
      bgTop: '#4a0e1b',
      bgBottom: '#1b050a',
      accent: '#f0cf7a',
      text: '#fff6eb',
      muted: '#e6c9c9',
      image: './assets/crimson-festive.jpg',
      isLight: false
    },
    {
      id: 'emerald',
      name: 'Emerald Gala',
      bgTop: '#0a332a',
      bgBottom: '#041612',
      accent: '#e2c168',
      text: '#f5f2e6',
      muted: '#b8cfc7',
      image: './assets/emerald-gala.jpg',
      isLight: false
    },
    {
      id: 'rose',
      name: 'Rose Champagne',
      bgTop: '#161116',
      bgBottom: '#0b080b',
      accent: '#e7b09d',
      text: '#fdf2ee',
      muted: '#d6bdb4',
      image: './assets/rose-champagne.jpg',
      isLight: false
    },
    {
      id: 'ivory',
      name: 'Ivory Botanical',
      bgTop: '#faf5eb',
      bgBottom: '#eee5d3',
      accent: '#9c7822',
      text: '#231c10',
      muted: '#5e523d',
      image: './assets/ivory-editorial.jpg',
      isLight: true
    },
    {
      id: 'sapphire',
      name: 'Starlight Sapphire',
      bgTop: '#071936',
      bgBottom: '#040b18',
      accent: '#d8e4f5',
      text: '#f4f8ff',
      muted: '#a9bddb',
      image: null,
      isLight: false
    }
  ];

  const RATIOS = {
    '1:1': { w: 1080, h: 1080 },
    '9:16': { w: 1080, h: 1920 },
    '4:5': { w: 1080, h: 1350 },
    '16:9': { w: 1600, h: 900 }
  };

  const PRESET_QUOTES = [
    {
      label: 'Keluarga',
      title: 'Selamat Tahun Baru 2027',
      recipient: 'Keluarga Tercinta',
      message: 'Terima kasih telah menjadi rumah paling hangat di setiap musim. Semoga di tahun 2027 kesehatan, tawa, dan keberkahan selalu mengelilingi keluarga kita.'
    },
    {
      label: 'Sahabat',
      title: 'Happy New Year 2027!',
      recipient: 'Sahabat Terbaikku',
      message: 'Satu tahun lagi penuh cerita kita lewati bersama. Mari sambut 2027 dengan mimpi lebih besar, petualangan baru, dan persahabatan yang tak pernah pudar.'
    },
    {
      label: 'Pasangan',
      title: 'Untuk Kamu di 2027',
      recipient: 'Kesayanganku',
      message: 'Dari semua resolusi di tahun baru ini, menggenggam tanganmu di setiap langkah tetap menjadi harapanku yang paling indah. Selamat Tahun Baru, cintaku.'
    },
    {
      label: 'Doa & Berkah',
      title: 'Selamat Tahun Baru 2027',
      recipient: 'Saudara & Kerabat',
      message: 'Semoga Allah SWT senantiasa melimpahkan kesehatan, kelapangan rezeki, ketenangan hati, dan keberkahan di setiap langkah kita sepanjang tahun 2027.'
    },
    {
      label: 'Rekan Kerja',
      title: 'Salam Tahun Baru 2027',
      recipient: 'Rekan & Mitra Terhormat',
      message: 'Terima kasih atas kolaborasi dan dedikasi luar biasa sepanjang tahun lalu. Semoga tahun 2027 membawa pertumbuhan, inovasi, dan kesuksesan gemilang bagi kita semua.'
    },
    {
      label: 'Estetik Singkat',
      title: 'Selamat Datang 2027',
      recipient: '',
      message: 'Tinggalkan penat di tahun yang lalu. Buka lembaran baru dengan hati yang ringan, harapan yang terang, dan langkah penuh keyakinan.'
    },
    {
      label: 'Santai / Lucu',
      title: 'Level 2027 Dimulai!',
      recipient: 'Tim Begadang & Kopi',
      message: 'Selamat Tahun Baru! Semoga saldo makin tebel, cicilan makin tipis, kopi tetap enak, dan resolusi tahun ini nggak cuma bertahan sampai tanggal 3 Januari.'
    },
    {
      label: 'Formal',
      title: 'Selamat Tahun Baru 2027',
      recipient: 'Bapak / Ibu / Saudara',
      message: 'Dengan penuh rasa hormat, kami mengucapkan Selamat Tahun Baru 2027. Semoga kedamaian, kemakmuran, dan kesehatan menyertai Anda beserta keluarga sepanjang tahun.'
    }
  ];

  const OS_GUIDES = {
    windows: {
      title: 'Cara Install di Windows (10 / 11)',
      steps: [
        'Buka aplikasi ini di browser <strong>Microsoft Edge</strong> atau <strong>Google Chrome</strong>.',
        'Klik ikon <strong>Install / Aplikasi</strong> di sisi kanan kolom alamat browser (atau klik tombol <em>Install Sekarang</em> di atas).',
        'Konfirmasi klik <strong>Install</strong>. Kilau 2027 akan muncul di Desktop &amp; Start Menu seperti aplikasi Windows asli.'
      ]
    },
    android: {
      title: 'Cara Install di Android',
      steps: [
        'Buka tautan aplikasi ini di <strong>Google Chrome</strong> atau <strong>Samsung Internet</strong>.',
        'Ketuk tombol menu titik tiga (<strong>⋮</strong>) di pojok kanan atas browser.',
        'Pilih <strong>Tambahkan ke layar utama</strong> atau <strong>Install aplikasi</strong>, lalu tekan <strong>Install</strong>.'
      ]
    },
    ios: {
      title: 'Cara Install di iPhone & iPad (iOS)',
      steps: [
        'Pastikan kamu membuka aplikasi ini melalui browser <strong>Safari</strong>.',
        'Ketuk ikon <strong>Bagikan</strong> (kotak dengan panah ke atas) di bagian bawah atau atas layar.',
        'Gulir ke bawah dan pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>, lalu ketuk <strong>Tambah</strong>.'
      ]
    },
    harmonyos: {
      title: 'Cara Install di HarmonyOS (Huawei)',
      steps: [
        'Buka aplikasi ini menggunakan <strong>Huawei Browser</strong> (atau Chrome / Petal Search browser).',
        'Ketuk menu titik empat / garis tiga (<strong>≡</strong>) di sudut bawah browser.',
        'Pilih <strong>Tambahkan ke layar utama</strong> (<em>Add to home screen</em>), lalu konfirmasi <strong>Tambahkan</strong> agar ikon tampil di layar utama perangkat HarmonyOS.'
      ]
    }
  };

  const FONT_PRESETS = {
    classic: { title: '"Cormorant Garamond", Georgia, serif', body: '"Plus Jakarta Sans", system-ui, sans-serif', titleWeight: '700' },
    royal: { title: '"Cinzel", Georgia, serif', body: '"Cormorant Garamond", Georgia, serif', titleWeight: '700' },
    script: { title: '"Great Vibes", cursive', body: '"Plus Jakarta Sans", system-ui, sans-serif', titleWeight: '400' },
    modern: { title: '"Plus Jakarta Sans", system-ui, sans-serif', body: '"Plus Jakarta Sans", system-ui, sans-serif', titleWeight: '700' }
  };

  const DEFAULT_STATE = {
    templateId: 'midnight',
    layout: 'artdeco',
    ratio: '1:1',
    customBg: false,
    bgTop: '#070d1c',
    bgBottom: '#131f3b',
    accent: '#edd07b',
    text: '#faf4e6',
    badge: 'EDISI TAHUN BARU',
    title: 'Selamat Tahun Baru 2027',
    recipient: 'Keluarga & Sahabat Tercinta',
    message: 'Semoga di tahun 2027 setiap langkah kita dipenuhi kesehatan, kedamaian, keberkahan, serta kebahagiaan yang berlimpah bersama orang-orang tersayang.',
    sender: 'Dengan hangat, Keluarga Besar',
    font: 'classic',
    align: 'center',
    fontScale: 100,
    photoShape: 'arch',
    photoFilter: 'none',
    photoZoom: 100,
    photoY: 0,
    photoDim: 55,
    anim: 'fireworks',
    animIntensity: 2,
    fireworkSfx: true,
    track: 'auld',
    volume: 75
  };

  const DRAFT_KEY = 'kilau2027_draft_v1';

  let state = { ...DEFAULT_STATE };
  let isAnimPlaying = true;
  let isRecording = false;
  let isEnvelopeOpen = false;
  let deferredInstallPrompt = null;

  // Media assets
  const bgImages = {};
  let userPhotoImg = null;
  let userPhotoName = '';
  let customAudioFileUrl = null;
  let customAudioName = '';

  // Canvas & Animation state
  const cardCanvas = document.getElementById('cardCanvas');
  const cardCtx = cardCanvas.getContext('2d');
  const openedCanvas = document.getElementById('openedCanvas');
  const openedCtx = openedCanvas.getContext('2d');
  const vizCanvas = document.getElementById('audioViz');
  const vizCtx = vizCanvas.getContext('2d');

  let particles = [];
  let rockets = [];
  let ambientBits = [];
  let lastFrameTime = performance.now();
  let spawnTimer = 0;

  // Web Audio Engine
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let recordDest = null;
  let synthTimer = null;
  let synthStep = 0;
  let isMusicPlaying = false;
  let customAudioEl = null;
  let customMediaNode = null;

  // ---------------- Helper Utilities ----------------
  const $ = (id) => document.getElementById(id);

  function showToast(msg, ms = 2800) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), ms);
  }

  function getTemplate(id = state.templateId) {
    return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
  }

  function hexToRgba(hex, alpha = 1) {
    const clean = (hex || '#ffffff').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function isColorLight(hex) {
    const clean = (hex || '#000000').replace('#', '');
    const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 > 155;
  }

  // ---------------- Image Preloading ----------------
  function preloadTemplates() {
    TEMPLATES.forEach((tpl) => {
      if (!tpl.image) return;
      const img = new Image();
      img.onload = () => {
        bgImages[tpl.id] = img;
      };
      img.src = tpl.image;
    });
  }

  // ---------------- Audio Engine (Web Audio + User Upload) ----------------
  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      recordDest = audioCtx.createMediaStreamDestination();

      masterGain.gain.value = state.volume / 100;
      masterGain.connect(analyser);
      analyser.connect(audioCtx.destination);
      masterGain.connect(recordDest);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function midiToFreq(m) {
    return 440 * Math.pow(2, (m - 69) / 12);
  }

  function playChimeNote(freq, duration = 0.9, gainLevel = 0.16, wave = 'sine', when = 0) {
    if (!audioCtx || !masterGain || !freq) return;
    const t = audioCtx.currentTime + when;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const env = audioCtx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const g2 = audioCtx.createGain();
    g2.gain.value = 0.18;

    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(gainLevel, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);

    osc.connect(env);
    osc2.connect(g2);
    g2.connect(env);
    env.connect(masterGain);

    osc.start(t);
    osc2.start(t);
    osc.stop(t + duration + 0.05);
    osc2.stop(t + duration + 0.05);
  }

  function playSoftFireworkSfx() {
    if (!state.fireworkSfx || !isMusicPlaying || !audioCtx || !masterGain) return;
    const t = audioCtx.currentTime;
    const bufferSize = Math.floor(audioCtx.sampleRate * 0.35);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, t);
    filter.frequency.exponentialRampToValueAtTime(110, t + 0.32);

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

    noise.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    noise.start(t);
  }

  // Original / public-domain melodic sequences
  const TRACKS = {
    auld: {
      tempoMs: 420,
      // Auld Lang Syne (public domain traditional New Year melody)
      notes: [
        [60, 48], [65, 53], [65, 53], [65, 53], [69, 57], [67, 55], [65, 53], [67, 55],
        [69, 57], [65, 53], [65, 53], [69, 57], [72, 60], [74, 62], [74, 62], [0, 50],
        [74, 62], [72, 60], [69, 57], [69, 57], [65, 53], [67, 55], [65, 53], [67, 55],
        [69, 57], [65, 53], [62, 50], [62, 50], [60, 48], [65, 53], [65, 53], [0, 53]
      ]
    },
    ambient: {
      tempoMs: 650,
      notes: [
        [62, 50], [69, 57], [74, 62], [76, 64],
        [67, 55], [71, 59], [74, 62], [79, 67],
        [64, 52], [67, 55], [71, 59], [76, 64],
        [61, 49], [64, 52], [69, 57], [73, 61]
      ]
    },
    waltz: {
      tempoMs: 300,
      notes: [
        [67, 55], [71, 59], [74, 62], [79, 67], [74, 62], [71, 59],
        [69, 57], [72, 60], [76, 64], [79, 67], [76, 64], [72, 60],
        [67, 55], [71, 59], [74, 62], [78, 66], [74, 62], [69, 57],
        [71, 59], [74, 62], [79, 67], [0, 55], [0, 0], [0, 0]
      ]
    }
  };

  function startMusic() {
    ensureAudioContext();
    if (!audioCtx) {
      showToast('Browser tidak mendukung pemutar audio.');
      return;
    }

    stopMusic(false);

    if (state.track === 'custom' && customAudioFileUrl) {
      if (!customAudioEl) {
        customAudioEl = new Audio();
        customAudioEl.loop = true;
        customAudioEl.crossOrigin = 'anonymous';
        customMediaNode = audioCtx.createMediaElementSource(customAudioEl);
        customMediaNode.connect(masterGain);
      }
      if (customAudioEl.src !== customAudioFileUrl) {
        customAudioEl.src = customAudioFileUrl;
      }
      customAudioEl.play().then(() => {
        isMusicPlaying = true;
        updateMusicUI();
      }).catch(() => {
        showToast('Ketuk tombol Putar untuk memulai lagumu.');
      });
      return;
    }

    if (state.track === 'none') {
      isMusicPlaying = false;
      updateMusicUI();
      return;
    }

    const track = TRACKS[state.track] || TRACKS.auld;
    synthStep = 0;
    isMusicPlaying = true;
    updateMusicUI();

    const tick = () => {
      if (!isMusicPlaying || state.track === 'none' || state.track === 'custom') return;
      const pair = track.notes[synthStep % track.notes.length];
      if (pair[0]) playChimeNote(midiToFreq(pair[0]), track.tempoMs / 380, 0.14, 'sine', 0);
      if (pair[1]) playChimeNote(midiToFreq(pair[1]), track.tempoMs / 240, 0.08, 'triangle', 0);
      synthStep++;
    };

    tick();
    synthTimer = setInterval(tick, track.tempoMs);
  }

  function stopMusic(updateUi = true) {
    isMusicPlaying = false;
    if (synthTimer) {
      clearInterval(synthTimer);
      synthTimer = null;
    }
    if (customAudioEl) {
      customAudioEl.pause();
    }
    if (updateUi) updateMusicUI();
  }

  function toggleMusic() {
    if (isMusicPlaying) {
      stopMusic();
    } else {
      if (state.track === 'none') {
        state.track = 'auld';
        syncTrackSelectionUI();
      }
      startMusic();
    }
  }

  function updateMusicUI() {
    const pill = $('btnQuickMusic');
    const lbl = $('quickMusicLabel');
    const playBtn = $('btnMusicPlay');
    const openBtn = $('btnOpenedMusic');

    pill.classList.toggle('playing', isMusicPlaying);
    lbl.textContent = isMusicPlaying ? 'Musik Aktif' : 'Putar Musik';
    playBtn.textContent = isMusicPlaying ? 'Hentikan Musik' : 'Putar Pratinjau Musik';
    if (openBtn) openBtn.textContent = isMusicPlaying ? 'Hentikan Musik' : 'Putar Musik';
  }

  function drawAudioVisualizer() {
    const w = vizCanvas.width;
    const h = vizCanvas.height;
    vizCtx.clearRect(0, 0, w, h);

    const barCount = 24;
    const gap = 4;
    const barW = (w - gap * (barCount + 1)) / barCount;

    if (analyser && isMusicPlaying) {
      const bins = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
      for (let i = 0; i < barCount; i++) {
        const val = bins[Math.min(i, bins.length - 1)] / 255;
        const barH = Math.max(4, val * (h - 10));
        const x = gap + i * (barW + gap);
        const y = (h - barH) / 2;
        vizCtx.fillStyle = i % 2 === 0 ? '#f2d98b' : '#dfc065';
        vizCtx.beginPath();
        vizCtx.roundRect(x, y, barW, barH, 3);
        vizCtx.fill();
      }
    } else {
      for (let i = 0; i < barCount; i++) {
        const x = gap + i * (barW + gap);
        vizCtx.fillStyle = 'rgba(223, 192, 101, 0.28)';
        vizCtx.beginPath();
        vizCtx.roundRect(x, h / 2 - 2, barW, 4, 2);
        vizCtx.fill();
      }
    }
  }

  // ---------------- Particle & Animation Engine ----------------
  function initAmbientBits(w, h) {
    ambientBits = [];
    const count = 42;
    for (let i = 0; i < count; i++) {
      ambientBits.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.5 + Math.random() * 4.5,
        vy: 18 + Math.random() * 42,
        vx: -14 + Math.random() * 28,
        rot: Math.random() * Math.PI * 2,
        vrot: -2 + Math.random() * 4,
        phase: Math.random() * Math.PI * 2,
        kind: i % 3
      });
    }
  }

  function launchFirework(x, y, w, h, colorPalette) {
    const targetX = x !== undefined ? x : w * (0.14 + Math.random() * 0.72);
    const targetY = y !== undefined ? y : h * (0.14 + Math.random() * 0.42);
    const palette = colorPalette || ['#f5dc8c', '#e6b84c', '#ffffff', '#e8687c', '#f5b8a4'];
    const baseColor = palette[Math.floor(Math.random() * palette.length)];

    if (x !== undefined && y !== undefined) {
      explodeFirework(targetX, targetY, baseColor, palette);
    } else {
      rockets.push({
        x: targetX + (Math.random() - 0.5) * 80,
        y: h + 12,
        vx: (targetX - (targetX + (Math.random() - 0.5) * 40)) * 0.02,
        vy: -(520 + Math.random() * 240),
        targetY,
        color: baseColor,
        palette
      });
    }
  }

  function explodeFirework(x, y, mainColor, palette) {
    const count = 34 + state.animIntensity * 14;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const speed = 75 + Math.random() * 210;
      const color = Math.random() < 0.72 ? mainColor : palette[Math.floor(Math.random() * palette.length)];
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: 0.55 + Math.random() * 0.45,
        size: 2.2 + Math.random() * 3.2,
        color
      });
    }
    playSoftFireworkSfx();
  }

  function stepParticles(dt, w, h) {
    if (!isAnimPlaying || state.anim === 'none') return;

    const rate = [2.2, 1.25, 0.72][state.animIntensity - 1] || 1.25;
    if (state.anim === 'fireworks' || state.anim === 'mix') {
      spawnTimer += dt;
      if (spawnTimer >= rate) {
        spawnTimer = 0;
        const tpl = getTemplate();
        const pal = tpl.isLight
          ? ['#b8891d', '#d4a63f', '#c04457', '#356b5e']
          : [state.accent, '#f8e6a6', '#ffffff', '#e66c7e', '#f0b89e'];
        launchFirework(undefined, undefined, w, h, pal);
      }
    }

    // Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const rk = rockets[i];
      rk.x += rk.vx;
      rk.y += rk.vy * dt;
      rk.vy += 240 * dt;
      if (rk.y <= rk.targetY || rk.vy >= 0) {
        explodeFirework(rk.x, rk.y, rk.color, rk.palette);
        rockets.splice(i, 1);
      }
    }

    // Burst sparks
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.98;
      p.vy = p.vy * 0.98 + 135 * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) particles.splice(i, 1);
    }

    // Ambient bits (confetti / snow / lanterns)
    for (let i = 0; i < ambientBits.length; i++) {
      const b = ambientBits[i];
      b.phase += dt * 2.1;
      if (state.anim === 'lanterns') {
        b.y -= (b.vy * 0.65) * dt;
        b.x += Math.sin(b.phase) * 18 * dt;
        if (b.y < -30) {
          b.y = h + 24;
          b.x = Math.random() * w;
        }
      } else {
        b.y += b.vy * (0.65 + state.animIntensity * 0.25) * dt;
        b.x += (b.vx + Math.sin(b.phase) * 16) * dt;
        b.rot += b.vrot * dt;
        if (b.y > h + 20) {
          b.y = -18;
          b.x = Math.random() * w;
        }
        if (b.x < -20) b.x = w + 16;
        if (b.x > w + 20) b.x = -16;
      }
    }
  }

  function renderParticles(ctx, w, h) {
    if (state.anim === 'none') return;

    // Draw ambient layer
    const maxAmbient = Math.floor(ambientBits.length * (0.45 + state.animIntensity * 0.22));
    if (state.anim === 'confetti' || state.anim === 'mix') {
      const colors = ['#f2d98b', '#d4a63a', '#e8687c', '#f8f3e6', '#e6b299'];
      for (let i = 0; i < maxAmbient; i++) {
        const b = ambientBits[i];
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = colors[i % colors.length];
        ctx.globalAlpha = 0.78;
        ctx.fillRect(-b.r * 1.4, -b.r * 0.7, b.r * 2.8, b.r * 1.2);
        ctx.restore();
      }
    }

    if (state.anim === 'snow' || state.anim === 'mix') {
      const tpl = getTemplate();
      ctx.save();
      for (let i = 0; i < maxAmbient; i++) {
        const b = ambientBits[i];
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(b.phase));
        ctx.globalAlpha = twinkle * 0.85;
        ctx.fillStyle = i % 2 === 0 ? state.accent : (tpl.isLight ? '#c9a13b' : '#ffffff');
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (state.anim === 'lanterns') {
      for (let i = 0; i < Math.min(18, maxAmbient); i++) {
        const b = ambientBits[i];
        const scale = 0.9 + b.r * 0.28;
        const lw = 16 * scale;
        const lh = 22 * scale;
        ctx.save();
        ctx.translate(b.x, b.y);
        const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, lh * 1.7);
        glow.addColorStop(0, 'rgba(255, 200, 102, 0.42)');
        glow.addColorStop(1, 'rgba(255, 160, 60, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, lh * 1.7, 0, Math.PI * 2);
        ctx.fill();

        const bodyGrad = ctx.createLinearGradient(0, -lh / 2, 0, lh / 2);
        bodyGrad.addColorStop(0, '#ffd88a');
        bodyGrad.addColorStop(1, '#d96b27');
        ctx.fillStyle = bodyGrad;
        ctx.beginPath();
        ctx.roundRect(-lw / 2, -lh / 2, lw, lh, 6 * scale);
        ctx.fill();
        ctx.restore();
      }
    }

    // Rockets
    ctx.save();
    for (const rk of rockets) {
      ctx.fillStyle = '#fff5d4';
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    // Firework sparks
    for (const p of particles) {
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.4 + p.life * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ---------------- Card Canvas Renderer ----------------
  function drawCoverImage(ctx, img, w, h, zoom = 1, offsetY = 0) {
    const imgRatio = img.width / img.height;
    const canvasRatio = w / h;
    let dw, dh;
    if (imgRatio > canvasRatio) {
      dh = h * zoom;
      dw = dh * imgRatio;
    } else {
      dw = w * zoom;
      dh = dw / imgRatio;
    }
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2 + (offsetY / 100) * h * 0.35;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function applyPhotoFilter(ctx) {
    switch (state.photoFilter) {
      case 'warm':
        ctx.filter = 'sepia(0.28) saturate(1.22) contrast(1.04)';
        break;
      case 'bw':
        ctx.filter = 'grayscale(1) contrast(1.12)';
        break;
      case 'vintage':
        ctx.filter = 'sepia(0.45) contrast(0.95) brightness(1.03)';
        break;
      default:
        ctx.filter = 'none';
    }
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      if (!para.trim()) {
        lines.push('');
        continue;
      }
      const words = para.split(/\s+/);
      let line = '';
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
    }
    return lines;
  }

  function drawArtDecoBorder(ctx, w, h, accent, lightMode) {
    const m = Math.min(w, h) * 0.048;
    const corner = Math.min(w, h) * 0.065;
    ctx.save();
    ctx.strokeStyle = hexToRgba(accent, lightMode ? 0.65 : 0.72);
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.0028);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);

    ctx.strokeStyle = hexToRgba(accent, lightMode ? 0.35 : 0.38);
    ctx.lineWidth = Math.max(1.2, Math.min(w, h) * 0.0014);
    const m2 = m + Math.min(w, h) * 0.012;
    ctx.strokeRect(m2, m2, w - m2 * 2, h - m2 * 2);

    // Corner diamonds
    const pts = [
      [m, m], [w - m, m], [m, h - m], [w - m, h - m]
    ];
    ctx.fillStyle = accent;
    pts.forEach(([px, py]) => {
      ctx.beginPath();
      ctx.moveTo(px, py - 7);
      ctx.lineTo(px + 7, py);
      ctx.lineTo(px, py + 7);
      ctx.lineTo(px - 7, py);
      ctx.closePath();
      ctx.fill();
    });

    // Subtle corner brackets
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2, Math.min(w, h) * 0.003);
    const c = corner;
    ctx.beginPath();
    ctx.moveTo(m + c, m); ctx.lineTo(m, m); ctx.lineTo(m, m + c);
    ctx.moveTo(w - m - c, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + c);
    ctx.moveTo(m + c, h - m); ctx.lineTo(m, h - m); ctx.lineTo(m, h - m - c);
    ctx.moveTo(w - m - c, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - c);
    ctx.stroke();
    ctx.restore();
  }

  function drawCardScene(ctx, w, h) {
    const tpl = getTemplate();
    const bgTop = state.customBg ? state.bgTop : tpl.bgTop;
    const bgBottom = state.customBg ? state.bgBottom : tpl.bgBottom;
    const lightBg = isColorLight(bgTop);
    const accent = state.accent;
    const textCol = state.text;
    const mutedCol = lightBg ? hexToRgba(textCol, 0.72) : hexToRgba(textCol, 0.8);
    const minSide = Math.min(w, h);
    const isLandscape = w > h * 1.15;

    // 1. Background gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w * 0.35, h);
    bgGrad.addColorStop(0, bgTop);
    bgGrad.addColorStop(1, bgBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Template artwork image (when not custom gradient)
    if (!state.customBg && bgImages[tpl.id]) {
      ctx.save();
      drawCoverImage(ctx, bgImages[tpl.id], w, h, 1.0, 0);
      ctx.restore();
    } else if (tpl.id === 'sapphire' && !state.customBg) {
      // Bespoke starlight glow for Sapphire
      const g = ctx.createRadialGradient(w * 0.5, h * 0.25, 10, w * 0.5, h * 0.25, Math.max(w, h) * 0.65);
      g.addColorStop(0, 'rgba(130, 175, 240, 0.22)');
      g.addColorStop(1, 'rgba(4, 11, 24, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // 3. Full-bleed user photo if chosen
    if (userPhotoImg && state.photoShape === 'background') {
      ctx.save();
      applyPhotoFilter(ctx);
      drawCoverImage(ctx, userPhotoImg, w, h, state.photoZoom / 100, state.photoY);
      ctx.filter = 'none';
      ctx.fillStyle = `rgba(6, 10, 20, ${state.photoDim / 100})`;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Subtle legibility veil behind center text for dark/rich backgrounds
    if (!lightBg) {
      const veil = ctx.createRadialGradient(w / 2, h / 2, minSide * 0.08, w / 2, h / 2, minSide * 0.68);
      veil.addColorStop(0, 'rgba(0, 0, 0, 0.28)');
      veil.addColorStop(1, 'rgba(0, 0, 0, 0.42)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, w, h);
    }

    // 4. Particles BEHIND typography so greeting stays sharp & readable
    renderParticles(ctx, w, h);

    // 5. Layout decorative elements
    if (state.layout === 'artdeco') {
      drawArtDecoBorder(ctx, w, h, accent, lightBg);
    } else if (state.layout === 'framed') {
      const m = minSide * 0.055;
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(3, minSide * 0.005);
      ctx.beginPath();
      ctx.roundRect(m, m, w - m * 2, h - m * 2, minSide * 0.032);
      ctx.stroke();
      ctx.restore();
    } else if (state.layout === 'poster') {
      ctx.save();
      ctx.font = `700 ${Math.round(minSide * 0.34)}px "Cinzel", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = hexToRgba(accent, lightBg ? 0.12 : 0.1);
      ctx.fillText('2027', w / 2, h * (isLandscape ? 0.5 : 0.27));
      ctx.restore();
    }

    // 6. Embedded User Photo (arch / circle / rounded polaroid)
    const hasFramedPhoto = userPhotoImg && state.photoShape !== 'background';
    let textAreaTop = h * 0.18;
    let textAreaBottom = h * 0.86;
    let textCenterX = w / 2;
    let maxTextW = w * 0.78;

    if (hasFramedPhoto) {
      if (isLandscape) {
        // Side-by-side layout on 16:9
        const pSize = h * 0.56;
        const px = w * 0.27;
        const py = h * 0.5;
        drawFramedPhoto(ctx, userPhotoImg, px, py, pSize * 0.88, pSize, accent, lightBg);
        textCenterX = w * 0.67;
        maxTextW = w * 0.48;
        textAreaTop = h * 0.16;
        textAreaBottom = h * 0.86;
      } else {
        const pH = h * (h > w * 1.3 ? 0.3 : 0.33);
        const pW = state.photoShape === 'circle' ? pH : pH * 0.86;
        const py = h * (h > w * 1.3 ? 0.27 : 0.295);
        drawFramedPhoto(ctx, userPhotoImg, w / 2, py, pW, pH, accent, lightBg);
        textAreaTop = py + pH / 2 + minSide * 0.055;
        textAreaBottom = h * 0.89;
      }
    } else if (state.layout === 'editorial') {
      textAreaTop = h * 0.22;
      textAreaBottom = h * 0.82;
    }

    // 7. Typography Calculation
    const fontSet = FONT_PRESETS[state.font] || FONT_PRESETS.classic;
    const scale = state.fontScale / 100;
    const align = state.align;

    let anchorX = textCenterX;
    if (align === 'left') anchorX = textCenterX - maxTextW / 2;
    if (align === 'right') anchorX = textCenterX + maxTextW / 2;

    const availH = textAreaBottom - textAreaTop;

    const badgeSize = Math.round(minSide * 0.023 * scale);
    const titleBase = state.font === 'script' ? 0.088 : (hasFramedPhoto ? 0.058 : 0.072);
    const titleSize = Math.round(minSide * titleBase * scale);
    const recSize = Math.round(minSide * 0.03 * scale);
    const msgSize = Math.round(minSide * (hasFramedPhoto ? 0.028 : 0.031) * scale);
    const senderSize = Math.round(minSide * 0.026 * scale);

    ctx.textAlign = align;
    ctx.textBaseline = 'top';

    // Measure wrapped title & message
    ctx.font = `${fontSet.titleWeight} ${titleSize}px ${fontSet.title}`;
    const titleLines = wrapLines(ctx, state.title, maxTextW);

    ctx.font = `400 ${msgSize}px ${fontSet.body}`;
    const msgLines = wrapLines(ctx, state.message, maxTextW);

    const badgeBlock = state.badge.trim() ? badgeSize + minSide * 0.028 : 0;
    const titleLineH = titleSize * (state.font === 'script' ? 1.12 : 1.16);
    const titleBlock = titleLines.length * titleLineH + minSide * 0.02;
    const dividerBlock = minSide * 0.032;
    const recBlock = state.recipient.trim() ? recSize + minSide * 0.024 : 0;
    const msgLineH = msgSize * 1.56;
    const msgBlock = msgLines.length * msgLineH + minSide * 0.03;
    const senderBlock = state.sender.trim() ? senderSize + 10 : 0;

    const totalH = badgeBlock + titleBlock + dividerBlock + recBlock + msgBlock + senderBlock;
    let y = textAreaTop + Math.max(0, (availH - totalH) / 2);

    // Badge
    if (state.badge.trim()) {
      ctx.font = `600 ${badgeSize}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = accent;
      drawSpacedText(ctx, state.badge.toUpperCase(), anchorX, y, badgeSize * 0.24, align);
      y += badgeBlock;
    }

    // Title
    ctx.save();
    ctx.font = `${fontSet.titleWeight} ${titleSize}px ${fontSet.title}`;
    ctx.fillStyle = accent;
    if (!lightBg) {
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 3;
    }
    for (const ln of titleLines) {
      ctx.fillText(ln, anchorX, y);
      y += titleLineH;
    }
    ctx.restore();
    y += minSide * 0.015;

    // Gold ornament divider
    ctx.save();
    const divW = Math.min(maxTextW * 0.36, 180);
    let dxCenter = textCenterX;
    if (align === 'left') dxCenter = anchorX + divW / 2;
    if (align === 'right') dxCenter = anchorX - divW / 2;
    const divY = y + dividerBlock * 0.35;
    ctx.strokeStyle = hexToRgba(accent, 0.65);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(dxCenter - divW / 2, divY);
    ctx.lineTo(dxCenter - 12, divY);
    ctx.moveTo(dxCenter + 12, divY);
    ctx.lineTo(dxCenter + divW / 2, divY);
    ctx.stroke();

    // Small 4-point star
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(dxCenter, divY - 7);
    ctx.lineTo(dxCenter + 3, divY - 3);
    ctx.lineTo(dxCenter + 7, divY);
    ctx.lineTo(dxCenter + 3, divY + 3);
    ctx.lineTo(dxCenter, divY + 7);
    ctx.lineTo(dxCenter - 3, divY + 3);
    ctx.lineTo(dxCenter - 7, divY);
    ctx.lineTo(dxCenter - 3, divY - 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    y += dividerBlock;

    // Recipient
    if (state.recipient.trim()) {
      ctx.font = `italic 600 ${recSize}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = textCol;
      ctx.fillText(`Untuk: ${state.recipient}`, anchorX, y);
      y += recBlock;
    }

    // Message body
    ctx.font = `400 ${msgSize}px ${fontSet.body}`;
    ctx.fillStyle = mutedCol;
    for (const ln of msgLines) {
      ctx.fillText(ln, anchorX, y);
      y += msgLineH;
    }
    y += minSide * 0.028;

    // Sender
    if (state.sender.trim()) {
      ctx.font = `600 ${senderSize}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = accent;
      ctx.fillText(`— ${state.sender}`, anchorX, y);
    }
  }

  function drawSpacedText(ctx, text, x, y, spacing, align) {
    const chars = Array.from(text);
    const widths = chars.map((c) => ctx.measureText(c).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
    let cx = x;
    if (align === 'center') cx = x - totalW / 2;
    if (align === 'right') cx = x - totalW;
    ctx.save();
    ctx.textAlign = 'left';
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, cx, y);
      cx += widths[idx] + spacing;
    });
    ctx.restore();
  }

  function drawFramedPhoto(ctx, img, cx, cy, pw, ph, accent, lightBg) {
    ctx.save();

    const makePath = (pad = 0) => {
      const x = cx - (pw + pad * 2) / 2;
      const y = cy - (ph + pad * 2) / 2;
      const rw = pw + pad * 2;
      const rh = ph + pad * 2;
      ctx.beginPath();
      if (state.photoShape === 'circle') {
        ctx.arc(cx, cy, rw / 2, 0, Math.PI * 2);
      } else if (state.photoShape === 'arch') {
        const rad = rw / 2;
        ctx.moveTo(x, y + rh);
        ctx.lineTo(x, y + rad);
        ctx.arc(cx, y + rad, rad, Math.PI, 0, false);
        ctx.lineTo(x + rw, y + rh);
        ctx.closePath();
      } else {
        ctx.roundRect(x, y, rw, rh, 14);
      }
    };

    // Polaroid matte border
    if (state.photoShape === 'rounded') {
      const pad = 16;
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 24;
      ctx.fillStyle = lightBg ? '#fffdf8' : '#f8f3e6';
      ctx.beginPath();
      ctx.roundRect(cx - pw / 2 - pad, cy - ph / 2 - pad, pw + pad * 2, ph + pad * 3.1, 10);
      ctx.fill();
      ctx.restore();
    } else {
      // Gold halo border
      ctx.save();
      makePath(7);
      ctx.strokeStyle = hexToRgba(accent, 0.78);
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();
    }

    // Clip and draw photo
    makePath(0);
    ctx.clip();
    applyPhotoFilter(ctx);

    const x = cx - pw / 2;
    const y = cy - ph / 2;
    const zoom = state.photoZoom / 100;
    const imgRatio = img.width / img.height;
    const boxRatio = pw / ph;
    let dw, dh;
    if (imgRatio > boxRatio) {
      dh = ph * zoom;
      dw = dh * imgRatio;
    } else {
      dw = pw * zoom;
      dh = dw / imgRatio;
    }
    const dx = cx - dw / 2;
    const dy = cy - dh / 2 + (state.photoY / 100) * ph * 0.45;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.filter = 'none';
    ctx.restore();
  }

  function resizeCanvases() {
    const dim = RATIOS[state.ratio] || RATIOS['1:1'];
    cardCanvas.width = dim.w;
    cardCanvas.height = dim.h;
    openedCanvas.width = dim.w;
    openedCanvas.height = dim.h;
    initAmbientBits(dim.w, dim.h);
  }

  // ---------------- Animation Loop ----------------
  function loop(now) {
    const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;

    stepParticles(dt, cardCanvas.width, cardCanvas.height);
    drawCardScene(cardCtx, cardCanvas.width, cardCanvas.height);

    if (isEnvelopeOpen) {
      drawCardScene(openedCtx, openedCanvas.width, openedCanvas.height);
    }

    drawAudioVisualizer();
    requestAnimationFrame(loop);
  }

  // ---------------- UI Population & Binding ----------------
  function buildTemplateGrid() {
    const grid = $('templateGrid');
    grid.innerHTML = '';
    TEMPLATES.forEach((tpl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `template-card ${tpl.id === state.templateId ? 'active' : ''}`;
      btn.dataset.template = tpl.id;
      const bgStyle = tpl.image
        ? `background-image: linear-gradient(rgba(0,0,0,0.22), rgba(0,0,0,0.28)), url('${tpl.image}');`
        : `background: linear-gradient(145deg, ${tpl.bgTop}, ${tpl.bgBottom});`;
      btn.innerHTML = `
        <div class="template-thumb" style="${bgStyle}">
          <span style="color:${tpl.accent}">2027</span>
        </div>
        <div class="template-meta">
          <strong>${tpl.name}</strong>
          <span class="template-swatch" style="background:${tpl.accent}"></span>
        </div>
      `;
      btn.addEventListener('click', () => {
        state.templateId = tpl.id;
        state.customBg = false;
        state.bgTop = tpl.bgTop;
        state.bgBottom = tpl.bgBottom;
        state.accent = tpl.accent;
        state.text = tpl.text;
        syncFormFromState();
        saveDraftSilent();
      });
      grid.appendChild(btn);
    });
  }

  function buildPresetQuotes() {
    const container = $('presetQuotes');
    container.innerHTML = '';
    PRESET_QUOTES.forEach((q) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quote-chip';
      btn.textContent = q.label;
      btn.addEventListener('click', () => {
        state.title = q.title;
        state.recipient = q.recipient;
        state.message = q.message;
        syncFormFromState();
        saveDraftSilent();
        showToast(`Ucapan "${q.label}" diterapkan`);
      });
      container.appendChild(btn);
    });
  }

  function syncTrackSelectionUI() {
    document.querySelectorAll('.track-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.track === state.track);
    });
  }

  function syncFormFromState() {
    document.querySelectorAll('.template-card').forEach((el) => {
      el.classList.toggle('active', el.dataset.template === state.templateId);
    });
    document.querySelectorAll('.ratio-btn').forEach((el) => {
      el.classList.toggle('active', el.dataset.ratio === state.ratio);
    });
    document.querySelectorAll('#layoutGrid .choice-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.layout === state.layout);
    });
    document.querySelectorAll('#fontGrid .choice-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.font === state.font);
    });
    document.querySelectorAll('.seg-btn').forEach((el) => {
      el.classList.toggle('active', el.dataset.align === state.align);
    });
    document.querySelectorAll('#photoShapeGrid .choice-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.shape === state.photoShape);
    });
    document.querySelectorAll('#photoFilterGrid .choice-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.filter === state.photoFilter);
    });
    document.querySelectorAll('#animGrid .choice-chip').forEach((el) => {
      el.classList.toggle('active', el.dataset.anim === state.anim);
    });
    syncTrackSelectionUI();

    $('chkCustomBg').checked = state.customBg;
    $('customBgControls').classList.toggle('disabled', !state.customBg);
    $('bgColorTop').value = state.bgTop;
    $('bgColorBottom').value = state.bgBottom;
    $('accentColor').value = state.accent;
    $('textColor').value = state.text;

    $('inputBadge').value = state.badge;
    $('inputTitle').value = state.title;
    $('inputRecipient').value = state.recipient;
    $('inputMessage').value = state.message;
    $('inputSender').value = state.sender;
    $('rangeFontScale').value = state.fontScale;
    $('fontScaleReadout').textContent = `${state.fontScale}%`;

    $('rangePhotoZoom').value = state.photoZoom;
    $('photoZoomReadout').textContent = `${state.photoZoom}%`;
    $('rangePhotoY').value = state.photoY;
    $('photoYReadout').textContent = `${state.photoY}`;
    $('rangePhotoDim').value = state.photoDim;
    $('photoDimReadout').textContent = `${state.photoDim}%`;

    $('rangeAnimIntensity').value = state.animIntensity;
    $('animIntensityReadout').textContent = ['Halus', 'Sedang', 'Meriah'][state.animIntensity - 1] || 'Sedang';
    $('chkFireworkSfx').checked = state.fireworkSfx;

    $('rangeVolume').value = state.volume;
    $('volumeReadout').textContent = `${state.volume}%`;
    if (masterGain) masterGain.gain.value = state.volume / 100;
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll('.editor-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.editor-tab').forEach((t) => {
          const active = t.dataset.tab === target;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('.tab-panel').forEach((p) => {
          p.classList.toggle('active', p.id === `panel-${target}`);
        });
      });
    });

    // Ratio buttons
    document.querySelectorAll('.ratio-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.ratio = btn.dataset.ratio;
        resizeCanvases();
        syncFormFromState();
        saveDraftSilent();
      });
    });

    // Layout buttons
    document.querySelectorAll('#layoutGrid .choice-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.layout = btn.dataset.layout;
        syncFormFromState();
        saveDraftSilent();
      });
    });

    // Color controls
    $('chkCustomBg').addEventListener('change', (e) => {
      state.customBg = e.target.checked;
      $('customBgControls').classList.toggle('disabled', !state.customBg);
      saveDraftSilent();
    });
    $('bgColorTop').addEventListener('input', (e) => { state.bgTop = e.target.value; saveDraftSilent(); });
    $('bgColorBottom').addEventListener('input', (e) => { state.bgBottom = e.target.value; saveDraftSilent(); });
    $('accentColor').addEventListener('input', (e) => { state.accent = e.target.value; saveDraftSilent(); });
    $('textColor').addEventListener('input', (e) => { state.text = e.target.value; saveDraftSilent(); });
    $('btnResetTheme').addEventListener('click', () => {
      const tpl = getTemplate();
      state.customBg = false;
      state.bgTop = tpl.bgTop;
      state.bgBottom = tpl.bgBottom;
      state.accent = tpl.accent;
      state.text = tpl.text;
      syncFormFromState();
      saveDraftSilent();
      showToast('Warna template dikembalikan');
    });

    // Text inputs
    ['inputBadge', 'inputTitle', 'inputRecipient', 'inputMessage', 'inputSender'].forEach((id) => {
      const key = id.replace('input', '').toLowerCase();
      $(id).addEventListener('input', (e) => {
        state[key] = e.target.value;
        saveDraftSilent();
      });
    });

    // Font & align
    document.querySelectorAll('#fontGrid .choice-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.font = btn.dataset.font;
        syncFormFromState();
        saveDraftSilent();
      });
    });
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.align = btn.dataset.align;
        syncFormFromState();
        saveDraftSilent();
      });
    });
    $('rangeFontScale').addEventListener('input', (e) => {
      state.fontScale = Number(e.target.value);
      $('fontScaleReadout').textContent = `${state.fontScale}%`;
      saveDraftSilent();
    });

    // Photo upload & drag-drop
    const handlePhotoFile = (file) => {
      if (!file || !file.type.startsWith('image/')) {
        showToast('Mohon pilih file gambar (JPG, PNG, atau WebP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          userPhotoImg = img;
          userPhotoName = file.name;
          $('photoFileName').textContent = file.name;
          $('photoUploadLabel').textContent = 'Ganti foto pribadi';
          $('photoControls').classList.remove('hidden');
          showToast('Foto berhasil dimasukkan ke kartu!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };

    $('photoInput').addEventListener('change', (e) => handlePhotoFile(e.target.files[0]));
    setupDropzone($('photoDropzone'), handlePhotoFile);

    $('btnRemovePhoto').addEventListener('click', () => {
      userPhotoImg = null;
      userPhotoName = '';
      $('photoInput').value = '';
      $('photoUploadLabel').textContent = 'Pilih atau seret foto ke sini';
      $('photoControls').classList.add('hidden');
      showToast('Foto dihapus dari kartu');
    });

    document.querySelectorAll('#photoShapeGrid .choice-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoShape = btn.dataset.shape;
        syncFormFromState();
        saveDraftSilent();
      });
    });
    document.querySelectorAll('#photoFilterGrid .choice-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoFilter = btn.dataset.filter;
        syncFormFromState();
        saveDraftSilent();
      });
    });
    $('rangePhotoZoom').addEventListener('input', (e) => {
      state.photoZoom = Number(e.target.value);
      $('photoZoomReadout').textContent = `${state.photoZoom}%`;
    });
    $('rangePhotoY').addEventListener('input', (e) => {
      state.photoY = Number(e.target.value);
      $('photoYReadout').textContent = `${state.photoY}`;
    });
    $('rangePhotoDim').addEventListener('input', (e) => {
      state.photoDim = Number(e.target.value);
      $('photoDimReadout').textContent = `${state.photoDim}%`;
    });

    // Animation controls
    document.querySelectorAll('#animGrid .choice-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.anim = btn.dataset.anim;
        if (state.anim === 'fireworks' || state.anim === 'mix') {
          launchFirework(cardCanvas.width * 0.35, cardCanvas.height * 0.25, cardCanvas.width, cardCanvas.height);
          launchFirework(cardCanvas.width * 0.68, cardCanvas.height * 0.32, cardCanvas.width, cardCanvas.height);
        }
        syncFormFromState();
        saveDraftSilent();
      });
    });
    $('rangeAnimIntensity').addEventListener('input', (e) => {
      state.animIntensity = Number(e.target.value);
      $('animIntensityReadout').textContent = ['Halus', 'Sedang', 'Meriah'][state.animIntensity - 1];
      saveDraftSilent();
    });
    $('chkFireworkSfx').addEventListener('change', (e) => {
      state.fireworkSfx = e.target.checked;
      saveDraftSilent();
    });

    $('btnToggleAnim').addEventListener('click', () => {
      isAnimPlaying = !isAnimPlaying;
      $('iconAnimPause').classList.toggle('hidden', !isAnimPlaying);
      $('iconAnimPlay').classList.toggle('hidden', isAnimPlaying);
    });

    const triggerCelebrationBurst = (canvasEl) => {
      const w = canvasEl.width;
      const h = canvasEl.height;
      launchFirework(w * 0.25, h * 0.28, w, h);
      setTimeout(() => launchFirework(w * 0.72, h * 0.24, w, h), 140);
      setTimeout(() => launchFirework(w * 0.5, h * 0.18, w, h), 280);
    };

    $('btnBurstFirework').addEventListener('click', () => {
      ensureAudioContext();
      triggerCelebrationBurst(cardCanvas);
    });

    // Click on canvas to launch firework
    const onCanvasTap = (e, targetCanvas) => {
      const rect = targetCanvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * targetCanvas.width;
      const y = ((e.clientY - rect.top) / rect.height) * targetCanvas.height;
      launchFirework(x, y, targetCanvas.width, targetCanvas.height);
    };
    cardCanvas.addEventListener('click', (e) => onCanvasTap(e, cardCanvas));
    openedCanvas.addEventListener('click', (e) => onCanvasTap(e, openedCanvas));

    // Audio upload & tracks
    const handleAudioFile = (file) => {
      if (!file || !file.type.startsWith('audio/')) {
        showToast('Mohon pilih file musik (MP3, WAV, M4A, atau OGG).');
        return;
      }
      if (customAudioFileUrl) URL.revokeObjectURL(customAudioFileUrl);
      customAudioFileUrl = URL.createObjectURL(file);
      customAudioName = file.name;
      state.track = 'custom';
      $('customAudioName').textContent = file.name;
      $('customAudioBadge').classList.remove('hidden');
      $('audioUploadLabel').textContent = 'Ganti file lagu';
      syncTrackSelectionUI();
      startMusic();
      showToast(`Memutar: ${file.name}`);
    };
    $('audioInput').addEventListener('change', (e) => handleAudioFile(e.target.files[0]));
    setupDropzone($('audioDropzone'), handleAudioFile);

    $('btnRemoveAudio').addEventListener('click', () => {
      if (customAudioFileUrl) {
        URL.revokeObjectURL(customAudioFileUrl);
        customAudioFileUrl = null;
      }
      customAudioName = '';
      $('audioInput').value = '';
      $('customAudioBadge').classList.add('hidden');
      $('audioUploadLabel').textContent = 'Pilih file MP3, WAV, M4A, atau OGG';
      state.track = 'auld';
      syncTrackSelectionUI();
      if (isMusicPlaying) startMusic();
      showToast('Lagu kustom dihapus');
    });

    document.querySelectorAll('.track-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.track = btn.dataset.track;
        syncTrackSelectionUI();
        if (state.track === 'none') {
          stopMusic();
        } else {
          startMusic();
        }
        saveDraftSilent();
      });
    });

    $('btnQuickMusic').addEventListener('click', toggleMusic);
    $('btnMusicPlay').addEventListener('click', toggleMusic);
    $('rangeVolume').addEventListener('input', (e) => {
      state.volume = Number(e.target.value);
      $('volumeReadout').textContent = `${state.volume}%`;
      if (masterGain) masterGain.gain.value = state.volume / 100;
    });

    // Modals open/close
    $('btnExportOpen').addEventListener('click', () => $('modalExport').classList.remove('hidden'));
    $('btnInstallOpen').addEventListener('click', () => {
      updateInstallModalOS(detectOS());
      $('modalInstall').classList.remove('hidden');
    });
    document.querySelectorAll('.close-modal').forEach((btn) => {
      btn.addEventListener('click', () => $(btn.dataset.close).classList.add('hidden'));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });

    // Install OS tabs & prompt
    document.querySelectorAll('.os-tab').forEach((tab) => {
      tab.addEventListener('click', () => updateInstallModalOS(tab.dataset.os));
    });
    $('btnPromptInstall').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        showToast('Terima kasih! Kilau 2027 sedang diinstall.');
        $('btnPromptInstall').classList.add('hidden');
      }
      deferredInstallPrompt = null;
    });

    // Export actions
    $('btnDownloadPng').addEventListener('click', downloadPng);
    $('btnRecordVideo').addEventListener('click', recordCardVideo);
    $('btnNativeShare').addEventListener('click', nativeShare);
    $('btnCopyLink').addEventListener('click', copyShareLink);
    $('btnSaveDraft').addEventListener('click', () => {
      saveDraftSilent();
      showToast('Draf tersimpan di perangkat ini!');
    });
    $('btnResetDraft').addEventListener('click', () => {
      state = { ...DEFAULT_STATE };
      userPhotoImg = null;
      $('photoControls').classList.add('hidden');
      $('photoUploadLabel').textContent = 'Pilih atau seret foto ke sini';
      localStorage.removeItem(DRAFT_KEY);
      resizeCanvases();
      syncFormFromState();
      showToast('Kartu dikembalikan ke awal');
    });

    // Envelope preview overlay
    $('btnPreviewEnvelope').addEventListener('click', () => openEnvelopeOverlay(false));
    $('btnCloseEnvelope').addEventListener('click', closeEnvelopeOverlay);
    $('btnOpenedEdit').addEventListener('click', closeEnvelopeOverlay);
    $('btnOpenedMusic').addEventListener('click', toggleMusic);
    $('btnOpenedBurst').addEventListener('click', () => {
      ensureAudioContext();
      triggerCelebrationBurst(openedCanvas);
    });
    $('btnOpenSeal').addEventListener('click', () => {
      const env = $('sealedEnvelope');
      env.classList.add('opening');
      ensureAudioContext();
      if (state.track !== 'none') startMusic();
      setTimeout(() => {
        $('envelopeStage').classList.add('hidden');
        $('openedCardStage').classList.remove('hidden');
        isEnvelopeOpen = true;
        triggerCelebrationBurst(openedCanvas);
      }, 480);
    });
  }

  function setupDropzone(el, onFile) {
    ['dragenter', 'dragover'].forEach((ev) => {
      el.addEventListener(ev, (e) => {
        e.preventDefault();
        el.classList.add('dragover');
      });
    });
    ['dragleave', 'drop'].forEach((ev) => {
      el.addEventListener(ev, (e) => {
        e.preventDefault();
        el.classList.remove('dragover');
      });
    });
    el.addEventListener('drop', (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) onFile(file);
    });
  }

  // ---------------- Envelope Preview ----------------
  function openEnvelopeOverlay(autoShared = false) {
    $('envRecipient').textContent = state.recipient.trim() || 'Orang Tersayang';
    $('sealedEnvelope').classList.remove('opening');
    $('envelopeStage').classList.remove('hidden');
    $('openedCardStage').classList.add('hidden');
    $('btnCloseEnvelope').classList.toggle('hidden', autoShared);
    $('envelopeOverlay').classList.remove('hidden');
    isEnvelopeOpen = false;
  }

  function closeEnvelopeOverlay() {
    isEnvelopeOpen = false;
    $('envelopeOverlay').classList.add('hidden');
    $('btnCloseEnvelope').classList.remove('hidden');
  }

  // ---------------- Export & Share ----------------
  function downloadPng() {
    drawCardScene(cardCtx, cardCanvas.width, cardCanvas.height);
    const link = document.createElement('a');
    link.download = `kartu-tahun-baru-2027-${state.ratio.replace(':', 'x')}.png`;
    link.href = cardCanvas.toDataURL('image/png');
    link.click();
    showToast('Gambar PNG HD berhasil diunduh!');
  }

  function pickVideoMimeType() {
    if (typeof MediaRecorder === 'undefined') return null;
    const candidates = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
      'video/mp4'
    ];
    return candidates.find((c) => MediaRecorder.isTypeSupported(c)) || '';
  }

  async function recordCardVideo() {
    if (isRecording) return;
    const mime = pickVideoMimeType();
    if (mime === null || !cardCanvas.captureStream) {
      showToast('Browser ini belum mendukung rekam video otomatis. Gunakan Unduh Gambar HD.');
      return;
    }

    isRecording = true;
    const durationMs = 6000;
    const progWrap = $('recordProgressWrap');
    const progBar = $('recordProgressBar');
    const progText = $('recordProgressText');
    progWrap.classList.remove('hidden');
    $('recordBtnTitle').textContent = 'Sedang merekam...';

    // Ensure music runs into recordDest if chosen
    const wasPlaying = isMusicPlaying;
    ensureAudioContext();
    if (state.track !== 'none' && !isMusicPlaying) {
      startMusic();
    }

    // Trigger celebratory fireworks right at start
    launchFirework(cardCanvas.width * 0.3, cardCanvas.height * 0.25, cardCanvas.width, cardCanvas.height);
    setTimeout(() => launchFirework(cardCanvas.width * 0.72, cardCanvas.height * 0.28, cardCanvas.width, cardCanvas.height), 900);
    setTimeout(() => launchFirework(cardCanvas.width * 0.5, cardCanvas.height * 0.22, cardCanvas.width, cardCanvas.height), 2300);

    const stream = cardCanvas.captureStream(30);
    if (recordDest && state.track !== 'none') {
      recordDest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    }

    const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 3500000 } : undefined);
    const chunks = [];
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };
    recorder.onstop = () => {
      const ext = mime.includes('mp4') ? 'mp4' : 'webm';
      const blob = new Blob(chunks, { type: mime || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `kartu-tahun-baru-2027.${ext}`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      isRecording = false;
      progWrap.classList.add('hidden');
      progBar.style.width = '0%';
      $('recordBtnTitle').textContent = 'Rekam Video Animasi (6 dtk)';
      if (!wasPlaying) stopMusic();
      showToast(`Video .${ext.toUpperCase()} selesai diunduh!`);
    };

    recorder.start();
    const startT = performance.now();
    const timer = setInterval(() => {
      const elapsed = performance.now() - startT;
      const pct = Math.min(100, (elapsed / durationMs) * 100);
      progBar.style.width = `${pct}%`;
      progText.textContent = `Merekam animasi & musik... ${Math.round(pct)}%`;
      if (elapsed >= durationMs) {
        clearInterval(timer);
        if (recorder.state !== 'inactive') recorder.stop();
      }
    }, 100);
  }

  function buildShareUrl() {
    const payload = {
      t: state.templateId,
      l: state.layout,
      r: state.ratio,
      cb: state.customBg ? 1 : 0,
      bt: state.bgTop,
      bb: state.bgBottom,
      ac: state.accent,
      tx: state.text,
      b: state.badge,
      ti: state.title,
      re: state.recipient,
      m: state.message,
      s: state.sender,
      f: state.font,
      al: state.align,
      fs: state.fontScale,
      an: state.anim,
      ai: state.animIntensity,
      tr: state.track === 'custom' ? 'auld' : state.track
    };
    const json = JSON.stringify(payload);
    const encoded = btoa(unescape(encodeURIComponent(json)))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = window.location.href.split('#')[0];
    return `${base}#kartu=${encoded}`;
  }

  function loadSharedCardFromHash() {
    const hash = window.location.hash;
    if (!hash || !hash.startsWith('#kartu=')) return false;
    try {
      let encoded = hash.slice('#kartu='.length).replace(/-/g, '+').replace(/_/g, '/');
      while (encoded.length % 4) encoded += '=';
      const json = decodeURIComponent(escape(atob(encoded)));
      const p = JSON.parse(json);
      state = {
        ...DEFAULT_STATE,
        templateId: p.t || 'midnight',
        layout: p.l || 'artdeco',
        ratio: p.r || '1:1',
        customBg: p.cb === 1,
        bgTop: p.bt || DEFAULT_STATE.bgTop,
        bgBottom: p.bb || DEFAULT_STATE.bgBottom,
        accent: p.ac || DEFAULT_STATE.accent,
        text: p.tx || DEFAULT_STATE.text,
        badge: p.b ?? DEFAULT_STATE.badge,
        title: p.ti ?? DEFAULT_STATE.title,
        recipient: p.re ?? DEFAULT_STATE.recipient,
        message: p.m ?? DEFAULT_STATE.message,
        sender: p.s ?? DEFAULT_STATE.sender,
        font: p.f || 'classic',
        align: p.al || 'center',
        fontScale: p.fs || 100,
        anim: p.an || 'fireworks',
        animIntensity: p.ai || 2,
        track: p.tr || 'auld'
      };
      return true;
    } catch {
      return false;
    }
  }

  async function copyShareLink() {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast('Tautan amplop interaktif disalin!');
    } catch {
      prompt('Salin tautan kartu di bawah ini:', url);
    }
  }

  async function nativeShare() {
    const url = buildShareUrl();
    if (navigator.share) {
      try {
        const blob = await new Promise((res) => cardCanvas.toBlob(res, 'image/png'));
        const file = new File([blob], 'kartu-tahun-baru-2027.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: state.title || 'Kartu Tahun Baru 2027',
            text: `${state.message}\n\nBuka amplop interaktifnya:`,
            files: [file]
          });
        } else {
          await navigator.share({
            title: state.title || 'Kartu Tahun Baru 2027',
            text: state.message,
            url
          });
        }
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyShareLink();
  }

  // ---------------- Draft Persistence ----------------
  function saveDraftSilent() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        state = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore
    }

    // Apply URL query shortcuts from manifest.json
    const params = new URLSearchParams(window.location.search);
    if (params.get('tema') && TEMPLATES.some((t) => t.id === params.get('tema'))) {
      const tpl = getTemplate(params.get('tema'));
      state.templateId = tpl.id;
      state.customBg = false;
      state.accent = tpl.accent;
      state.text = tpl.text;
    }
    if (params.get('rasio') && RATIOS[params.get('rasio')]) {
      state.ratio = params.get('rasio');
    }
  }

  // ---------------- Cross-Platform OS Detection & PWA ----------------
  function detectOS() {
    const ua = navigator.userAgent || '';
    if (/HarmonyOS|HMSCore|HuaweiBrowser|ArkWeb/i.test(ua)) return 'harmonyos';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    if (/Windows/i.test(ua)) return 'windows';
    return 'desktop';
  }

  function updateInstallModalOS(os) {
    const detected = detectOS();
    const names = {
      windows: 'Terdeteksi: Perangkat Windows',
      android: 'Terdeteksi: Perangkat Android',
      ios: 'Terdeteksi: iPhone / iPad (iOS)',
      harmonyos: 'Terdeteksi: Perangkat HarmonyOS',
      desktop: 'Terdeteksi: Browser Desktop (Siap Diinstall)'
    };
    const activeTab = os === 'desktop' ? 'windows' : os;
    $('detectedOsLabel').textContent = names[detected] || 'Siap diinstall di semua perangkat';
    document.querySelectorAll('.os-tab').forEach((t) => {
      const isAct = t.dataset.os === activeTab;
      t.classList.toggle('active', isAct);
      t.setAttribute('aria-selected', String(isAct));
    });
    const guide = OS_GUIDES[activeTab] || OS_GUIDES.windows;
    $('osGuideBody').innerHTML = `
      <strong>${guide.title}</strong>
      <ol>${guide.steps.map((s) => `<li>${s}</li>`).join('')}</ol>
    `;
  }

  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      $('btnPromptInstall').classList.remove('hidden');
    });

    window.addEventListener('appinstalled', () => {
      deferredInstallPrompt = null;
      $('btnPromptInstall').classList.add('hidden');
      showToast('Kilau 2027 berhasil terinstall di perangkatmu!');
    });
  }

  // ---------------- Init ----------------
  function init() {
    const openedFromShare = loadSharedCardFromHash();
    if (!openedFromShare) loadDraft();

    preloadTemplates();
    buildTemplateGrid();
    buildPresetQuotes();
    resizeCanvases();
    syncFormFromState();
    bindEvents();
    initPWA();

    // Launch one subtle opening burst
    setTimeout(() => {
      if (state.anim === 'fireworks' || state.anim === 'mix') {
        launchFirework(cardCanvas.width * 0.28, cardCanvas.height * 0.24, cardCanvas.width, cardCanvas.height);
        launchFirework(cardCanvas.width * 0.72, cardCanvas.height * 0.26, cardCanvas.width, cardCanvas.height);
      }
    }, 350);

    if (openedFromShare) {
      openEnvelopeOverlay(true);
    }

    requestAnimationFrame(loop);
  }

  init();
})();
