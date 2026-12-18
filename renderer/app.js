/* ============================================================
   RETRO HI-FI — renderer
   ============================================================ */
(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const api = window.retro;

  // ============================================================
  // i18n
  // ============================================================
  const I18N = {
    pt: {
      'app.tagline': 'Micro System Retrô',
      'nav.library': 'Biblioteca',
      'nav.player': 'Player',
      'header.language': 'Idioma',
      'header.theme': 'Tema',
      'header.refresh': 'Atualizar biblioteca',
      'header.refreshShort': 'Atualizar',
      'header.help': 'Atalhos do teclado (?)',
      'library.choose': 'Escolher pasta de músicas',
      'library.change': 'Trocar pasta',
      'library.changeTitle': 'Escolher outra pasta de músicas',
      'library.chooseHint': 'Selecione a pasta que contém as pastas dos artistas. Cada artista tem uma imagem de perfil e pastas de álbuns com capa, encartes e faixas.',
      'library.title': 'Sua biblioteca',
      'library.artists': 'Artistas',
      'library.albums': 'Álbuns',
      'library.artistCount': '{n} artistas',
      'library.albumCount': '{n} álbuns',
      'library.trackCount': '{n} faixas',
      'library.stats': '{a} artistas · {b} álbuns · {c} faixas',
      'library.backArtists': 'Todos os artistas',
      'library.empty': 'Nenhum artista encontrado nesta pasta.',
      'library.loading': 'Lendo a biblioteca...',
      'library.error': 'Não foi possível ler a pasta.',
      'library.updated': 'Biblioteca atualizada: {a} artistas, {b} álbuns, {c} faixas.',
      'player.backAlbums': 'Álbuns do artista',
      'player.tracks': 'Faixas',
      'player.encartes': 'Encartes',
      'player.lyrics': 'Letras',
      'player.searchPlaceholder': 'Buscar faixa... (/)',
      'player.noTrack': 'Nenhuma faixa encontrada.',
      'player.stop': 'Parar',
      'player.eq': 'Equalizador',
      'player.eqPreset': 'Predefinição do equalizador',
      'player.eq.custom': 'Personalizado',
      'player.noImages': 'Sem encartes neste álbum.',
      'player.lyrics.pick': 'Toque uma faixa para ver a letra.',
      'player.lyrics.loading': 'Buscando letra no LRCLIB...',
      'player.lyrics.none': 'Letra não encontrada no LRCLIB.',
      'player.lyrics.error': 'Falha ao buscar a letra.',
      'player.lyrics.instrumental': 'Faixa instrumental.',
      'player.lyricsReload': 'Buscar letra novamente',
      'lyrics.synced': 'Sincronizada',
      'lyrics.plain': 'Texto',
      'lyrics.none': 'Sem letra',
      'lyrics.loading': 'Buscando',
      'lyrics.error': 'Offline',
      'lyrics.hiddenToast': 'Letras ocultas',
      'lyrics.shownToast': 'Letras visíveis',
      'viewer.prev': 'Imagem anterior (,)',
      'viewer.next': 'Próxima imagem (.)',
      'viewer.zoomOut': 'Reduzir zoom (-)',
      'viewer.zoomIn': 'Aumentar zoom (+)',
      'viewer.rotate': 'Girar 90° (T)',
      'viewer.reset': 'Posição inicial (0)',
      'viewer.full': 'Tela cheia (F)',
      'viewer.exitFull': 'Sair da tela cheia (Esc)',
      'repeat.off': 'Repetição desligada',
      'repeat.all': 'Repetição: álbum inteiro',
      'repeat.one': 'Repetição: faixa atual',
      'shuffle.on': 'Aleatório ligado',
      'shuffle.off': 'Aleatório desligado',
      'mute.on': 'Som silenciado',
      'mute.off': 'Som ativado',
      'toast.volume': 'Volume {n}%',
      'toast.rate': 'Velocidade {n}x',
      'toast.fit': 'Imagem ajustada à tela',
      'toast.full': 'Tela cheia',
      'toast.noTrack': 'Nenhuma faixa tocando',
      'theme.amber': 'Âmbar Clássico',
      'theme.silver': 'Prata Cromada',
      'theme.green': 'Verde Fósforo',
      'theme.crimson': 'Carmesim',
      'theme.violet': 'Neon Roxo',
      'preset.flat': 'Plano',
      'preset.rock': 'Rock',
      'preset.pop': 'Pop',
      'preset.bass': 'Graves',
      'preset.vocal': 'Voz',
      'preset.retro': 'Retrô',
      'shortcuts.title': 'Atalhos do teclado',
      'shortcut.play': 'Tocar / pausar',
      'shortcut.playKey': 'Espaço',
      'shortcut.next': 'Próxima faixa',
      'shortcut.prev': 'Faixa anterior',
      'shortcut.seek5': 'Voltar / avançar 5s',
      'shortcut.seek30': 'Voltar / avançar 30s',
      'shortcut.volume': 'Volume +5% / −5%',
      'shortcut.mute': 'Silenciar',
      'shortcut.shuffle': 'Embaralhar',
      'shortcut.repeat': 'Modo de repetição',
      'shortcut.rate': 'Velocidade da faixa',
      'shortcut.image': 'Imagem anterior / próxima',
      'shortcut.rotate': 'Girar imagem 90°',
      'shortcut.zoom': 'Zoom da imagem',
      'shortcut.dblclick': 'Ajustar a imagem à tela',
      'shortcut.dblclickKey': 'clique duplo',
      'shortcut.fit': 'Ajustar imagem à tela',
      'shortcut.full': 'Imagem em tela cheia',
      'shortcut.lyrics': 'Letras sincronizadas',
      'shortcut.search': 'Buscar na playlist',
      'shortcut.help': 'Mostrar os atalhos',
      'shortcut.close': 'Fechar janelas',
      'status.ready': 'Escolha uma pasta de músicas para começar.',
      'status.playing': 'Tocando: {t}',
      'status.paused': 'Pausado: {t}',
      'status.noAudio': 'Não foi possível tocar esta faixa.',
    },
    en: {
      'app.tagline': 'Retro Micro System',
      'nav.library': 'Library',
      'nav.player': 'Player',
      'header.language': 'Language',
      'header.theme': 'Theme',
      'header.refresh': 'Refresh library',
      'header.refreshShort': 'Refresh',
      'header.help': 'Keyboard shortcuts (?)',
      'library.choose': 'Choose music folder',
      'library.change': 'Change folder',
      'library.changeTitle': 'Choose another music folder',
      'library.chooseHint': 'Select the folder that contains the artist folders. Each artist has a profile image and album folders with cover, inserts and tracks.',
      'library.title': 'Your library',
      'library.artists': 'Artists',
      'library.albums': 'Albums',
      'library.artistCount': '{n} artists',
      'library.albumCount': '{n} albums',
      'library.trackCount': '{n} tracks',
      'library.stats': '{a} artists · {b} albums · {c} tracks',
      'library.backArtists': 'All artists',
      'library.empty': 'No artist found in this folder.',
      'library.loading': 'Reading library...',
      'library.error': 'Could not read the folder.',
      'library.updated': 'Library updated: {a} artists, {b} albums, {c} tracks.',
      'player.backAlbums': 'Artist albums',
      'player.tracks': 'Tracks',
      'player.encartes': 'Inserts',
      'player.lyrics': 'Lyrics',
      'player.searchPlaceholder': 'Search track... (/)',
      'player.noTrack': 'No track found.',
      'player.stop': 'Stop',
      'player.eq': 'Equalizer',
      'player.eqPreset': 'Equalizer preset',
      'player.eq.custom': 'Custom',
      'player.noImages': 'No inserts in this album.',
      'player.lyrics.pick': 'Play a track to see the lyrics.',
      'player.lyrics.loading': 'Searching lyrics on LRCLIB...',
      'player.lyrics.none': 'Lyrics not found on LRCLIB.',
      'player.lyrics.error': 'Could not fetch the lyrics.',
      'player.lyrics.instrumental': 'Instrumental track.',
      'player.lyricsReload': 'Fetch lyrics again',
      'lyrics.synced': 'Synced',
      'lyrics.plain': 'Plain',
      'lyrics.none': 'No lyrics',
      'lyrics.loading': 'Loading',
      'lyrics.error': 'Offline',
      'lyrics.hiddenToast': 'Lyrics hidden',
      'lyrics.shownToast': 'Lyrics visible',
      'viewer.prev': 'Previous image (,)',
      'viewer.next': 'Next image (.)',
      'viewer.zoomOut': 'Zoom out (-)',
      'viewer.zoomIn': 'Zoom in (+)',
      'viewer.rotate': 'Rotate 90° (T)',
      'viewer.reset': 'Initial position (0)',
      'viewer.full': 'Fullscreen (F)',
      'viewer.exitFull': 'Exit fullscreen (Esc)',
      'repeat.off': 'Repeat off',
      'repeat.all': 'Repeat: whole album',
      'repeat.one': 'Repeat: current track',
      'shuffle.on': 'Shuffle on',
      'shuffle.off': 'Shuffle off',
      'mute.on': 'Sound muted',
      'mute.off': 'Sound on',
      'toast.volume': 'Volume {n}%',
      'toast.rate': 'Speed {n}x',
      'toast.fit': 'Image fitted to screen',
      'toast.full': 'Fullscreen',
      'toast.noTrack': 'No track playing',
      'theme.amber': 'Classic Amber',
      'theme.silver': 'Chrome Silver',
      'theme.green': 'Green Phosphor',
      'theme.crimson': 'Crimson',
      'theme.violet': 'Neon Purple',
      'preset.flat': 'Flat',
      'preset.rock': 'Rock',
      'preset.pop': 'Pop',
      'preset.bass': 'Bass',
      'preset.vocal': 'Vocal',
      'preset.retro': 'Retro',
      'shortcuts.title': 'Keyboard shortcuts',
      'shortcut.play': 'Play / pause',
      'shortcut.playKey': 'Space',
      'shortcut.next': 'Next track',
      'shortcut.prev': 'Previous track',
      'shortcut.seek5': 'Back / forward 5s',
      'shortcut.seek30': 'Back / forward 30s',
      'shortcut.volume': 'Volume +5% / −5%',
      'shortcut.mute': 'Mute',
      'shortcut.shuffle': 'Shuffle',
      'shortcut.repeat': 'Repeat mode',
      'shortcut.rate': 'Track speed',
      'shortcut.image': 'Previous / next image',
      'shortcut.rotate': 'Rotate image 90°',
      'shortcut.zoom': 'Image zoom',
      'shortcut.dblclick': 'Fit image to screen',
      'shortcut.dblclickKey': 'double click',
      'shortcut.fit': 'Fit image to screen',
      'shortcut.full': 'Image fullscreen',
      'shortcut.lyrics': 'Synced lyrics',
      'shortcut.search': 'Search the playlist',
      'shortcut.help': 'Show shortcuts',
      'shortcut.close': 'Close windows',
      'status.ready': 'Choose a music folder to start.',
      'status.playing': 'Playing: {t}',
      'status.paused': 'Paused: {t}',
      'status.noAudio': 'Could not play this track.',
    },
    es: {
      'app.tagline': 'Micro System Retro',
      'nav.library': 'Biblioteca',
      'nav.player': 'Reproductor',
      'header.language': 'Idioma',
      'header.theme': 'Tema',
      'header.refresh': 'Actualizar biblioteca',
      'header.refreshShort': 'Actualizar',
      'header.help': 'Atajos de teclado (?)',
      'library.choose': 'Elegir carpeta de música',
      'library.change': 'Cambiar carpeta',
      'library.changeTitle': 'Elegir otra carpeta de música',
      'library.chooseHint': 'Selecciona la carpeta que contiene las carpetas de los artistas. Cada artista tiene una imagen de perfil y carpetas de álbumes con portada, encartes y pistas.',
      'library.title': 'Tu biblioteca',
      'library.artists': 'Artistas',
      'library.albums': 'Álbumes',
      'library.artistCount': '{n} artistas',
      'library.albumCount': '{n} álbumes',
      'library.trackCount': '{n} pistas',
      'library.stats': '{a} artistas · {b} álbumes · {c} pistas',
      'library.backArtists': 'Todos los artistas',
      'library.empty': 'No se encontró ningún artista en esta carpeta.',
      'library.loading': 'Leyendo la biblioteca...',
      'library.error': 'No se pudo leer la carpeta.',
      'library.updated': 'Biblioteca actualizada: {a} artistas, {b} álbumes, {c} pistas.',
      'player.backAlbums': 'Álbumes del artista',
      'player.tracks': 'Pistas',
      'player.encartes': 'Encartes',
      'player.lyrics': 'Letras',
      'player.searchPlaceholder': 'Buscar pista... (/)',
      'player.noTrack': 'No se encontró ninguna pista.',
      'player.stop': 'Detener',
      'player.eq': 'Ecualizador',
      'player.eqPreset': 'Preajuste del ecualizador',
      'player.eq.custom': 'Personalizado',
      'player.noImages': 'Sin encartes en este álbum.',
      'player.lyrics.pick': 'Reproduce una pista para ver la letra.',
      'player.lyrics.loading': 'Buscando letra en LRCLIB...',
      'player.lyrics.none': 'Letra no encontrada en LRCLIB.',
      'player.lyrics.error': 'No se pudo obtener la letra.',
      'player.lyrics.instrumental': 'Pista instrumental.',
      'player.lyricsReload': 'Buscar la letra de nuevo',
      'lyrics.synced': 'Sincronizada',
      'lyrics.plain': 'Texto',
      'lyrics.none': 'Sin letra',
      'lyrics.loading': 'Buscando',
      'lyrics.error': 'Sin conexión',
      'lyrics.hiddenToast': 'Letras ocultas',
      'lyrics.shownToast': 'Letras visibles',
      'viewer.prev': 'Imagen anterior (,)',
      'viewer.next': 'Imagen siguiente (.)',
      'viewer.zoomOut': 'Reducir zoom (-)',
      'viewer.zoomIn': 'Aumentar zoom (+)',
      'viewer.rotate': 'Girar 90° (T)',
      'viewer.reset': 'Posición inicial (0)',
      'viewer.full': 'Pantalla completa (F)',
      'viewer.exitFull': 'Salir de pantalla completa (Esc)',
      'repeat.off': 'Repetición apagada',
      'repeat.all': 'Repetición: álbum completo',
      'repeat.one': 'Repetición: pista actual',
      'shuffle.on': 'Aleatorio activado',
      'shuffle.off': 'Aleatorio desactivado',
      'mute.on': 'Sonido silenciado',
      'mute.off': 'Sonido activado',
      'toast.volume': 'Volumen {n}%',
      'toast.rate': 'Velocidad {n}x',
      'toast.fit': 'Imagen ajustada a la pantalla',
      'toast.full': 'Pantalla completa',
      'toast.noTrack': 'Ninguna pista sonando',
      'theme.amber': 'Ámbar Clásico',
      'theme.silver': 'Plata Cromada',
      'theme.green': 'Fósforo Verde',
      'theme.crimson': 'Carmesí',
      'theme.violet': 'Neón Morado',
      'preset.flat': 'Plano',
      'preset.rock': 'Rock',
      'preset.pop': 'Pop',
      'preset.bass': 'Graves',
      'preset.vocal': 'Voz',
      'preset.retro': 'Retro',
      'shortcuts.title': 'Atajos de teclado',
      'shortcut.play': 'Reproducir / pausar',
      'shortcut.playKey': 'Espacio',
      'shortcut.next': 'Pista siguiente',
      'shortcut.prev': 'Pista anterior',
      'shortcut.seek5': 'Retroceder / avanzar 5s',
      'shortcut.seek30': 'Retroceder / avanzar 30s',
      'shortcut.volume': 'Volumen +5% / −5%',
      'shortcut.mute': 'Silenciar',
      'shortcut.shuffle': 'Aleatorio',
      'shortcut.repeat': 'Modo de repetición',
      'shortcut.rate': 'Velocidad de la pista',
      'shortcut.image': 'Imagen anterior / siguiente',
      'shortcut.rotate': 'Girar imagen 90°',
      'shortcut.zoom': 'Zoom de la imagen',
      'shortcut.dblclick': 'Ajustar la imagen a la pantalla',
      'shortcut.dblclickKey': 'doble clic',
      'shortcut.fit': 'Ajustar imagen a la pantalla',
      'shortcut.full': 'Imagen en pantalla completa',
      'shortcut.lyrics': 'Letras sincronizadas',
      'shortcut.search': 'Buscar en la lista',
      'shortcut.help': 'Mostrar los atajos',
      'shortcut.close': 'Cerrar ventanas',
      'status.ready': 'Elige una carpeta de música para empezar.',
      'status.playing': 'Sonando: {t}',
      'status.paused': 'En pausa: {t}',
      'status.noAudio': 'No se pudo reproducir esta pista.',
    },
  };

  const SHORTCUT_ROWS = [
    ['shortcut.playKey', 'shortcut.play'],
    ['shortcut.nextKey', 'shortcut.next'],
    ['shortcut.prevKey', 'shortcut.prev'],
    ['shortcut.seek5Key', 'shortcut.seek5'],
    ['shortcut.seek30Key', 'shortcut.seek30'],
    ['shortcut.volumeKey', 'shortcut.volume'],
    ['shortcut.muteKey', 'shortcut.mute'],
    ['shortcut.shuffleKey', 'shortcut.shuffle'],
    ['shortcut.repeatKey', 'shortcut.repeat'],
    ['shortcut.rateKey', 'shortcut.rate'],
    ['shortcut.imageKey', 'shortcut.image'],
    ['shortcut.rotateKey', 'shortcut.rotate'],
    ['shortcut.zoomKey', 'shortcut.zoom'],
    ['shortcut.dblclickKey', 'shortcut.dblclick'],
    ['shortcut.fitKey', 'shortcut.fit'],
    ['shortcut.fullKey', 'shortcut.full'],
    ['shortcut.lyricsKey', 'shortcut.lyrics'],
    ['shortcut.searchKey', 'shortcut.search'],
    ['shortcut.helpKey', 'shortcut.help'],
    ['shortcut.closeKey', 'shortcut.close'],
  ];

  // fixed key glyphs (kept literal, not translated)
  const SHORTCUT_KEYS = {
    'shortcut.playKey': 'Espaço',
    'shortcut.nextKey': 'N',
    'shortcut.prevKey': 'B',
    'shortcut.seek5Key': '← →',
    'shortcut.seek30Key': 'Shift + ← →',
    'shortcut.volumeKey': '↑ ↓',
    'shortcut.muteKey': 'M',
    'shortcut.shuffleKey': 'S',
    'shortcut.repeatKey': 'R',
    'shortcut.rateKey': '[ ]',
    'shortcut.imageKey': '. ,',
    'shortcut.rotateKey': 'T',
    'shortcut.zoomKey': '+ −',
    'shortcut.dblclickKey': null,
    'shortcut.fitKey': '0',
    'shortcut.fullKey': 'F',
    'shortcut.lyricsKey': 'L',
    'shortcut.searchKey': '/',
    'shortcut.helpKey': '?',
    'shortcut.closeKey': 'Esc',
  };

  let lang = 'pt';
  function t(key, vars) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;
    if (vars) {
      for (const k of Object.keys(vars)) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
    }
    return s;
  }

  // ============================================================
  // Constants / state
  // ============================================================
  const THEMES = ['amber', 'silver', 'green', 'crimson', 'violet'];
  const EQ_FREQS = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
  const EQ_LABELS = ['31', '62', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'];
  const EQ_PRESETS = {
    flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    rock: [5, 4, 3, 1, -1, -1, 1, 3, 4, 5],
    pop: [-1, 2, 4, 4, 1, -1, -1, 1, 3, 4],
    bass: [8, 7, 6, 4, 1, 0, 0, 0, 0, 0],
    vocal: [-2, -1, 0, 2, 4, 4, 2, 0, -1, -2],
    retro: [4, 3, 1, 0, -2, -1, 1, 3, 4, 4],
  };

  const settings = {
    lang: 'pt',
    theme: 'amber',
    volume: 0.8,
    muted: false,
    shuffle: false,
    repeat: 'off',
    eqEnabled: true,
    eqGains: EQ_PRESETS.flat.slice(),
    eqPreset: 'flat',
    rate: 1,
  };

  let library = null;
  let libraryLevel = 'artists'; // 'artists' | 'artist'
  let libArtist = null; // artist shown in the library page
  let currentArtist = null; // artist of the album loaded in the player
  let currentAlbum = null;

  let order = []; // queue of track indices
  let orderPos = 0;
  let currentTrackIndex = -1;

  const durCache = new Map(); // url -> seconds (0 = unknown)
  const lyricsCache = new Map(); // artist|title -> result

  // ============================================================
  // Settings persistence
  // ============================================================
  function loadSettings() {
    try {
      const raw = localStorage.getItem('retro.settings');
      if (raw) {
        const s = JSON.parse(raw);
        if (I18N[s.lang]) settings.lang = s.lang;
        if (THEMES.includes(s.theme)) settings.theme = s.theme;
        if (typeof s.volume === 'number' && s.volume >= 0 && s.volume <= 1) settings.volume = s.volume;
        settings.muted = !!s.muted;
        settings.shuffle = !!s.shuffle;
        if (['off', 'all', 'one'].includes(s.repeat)) settings.repeat = s.repeat;
        settings.eqEnabled = s.eqEnabled !== false;
        if (Array.isArray(s.eqGains) && s.eqGains.length === 10 && s.eqGains.every((n) => typeof n === 'number')) {
          settings.eqGains = s.eqGains.slice();
        }
        if (EQ_PRESETS[s.eqPreset]) settings.eqPreset = s.eqPreset;
        if (typeof s.rate === 'number' && s.rate >= 0.5 && s.rate <= 2) settings.rate = s.rate;
      }
    } catch {
      /* ignore corrupted settings */
    }
    lang = settings.lang;
  }

  function saveSettings() {
    try {
      localStorage.setItem('retro.settings', JSON.stringify(settings));
    } catch {
      /* ignore */
    }
  }

  // ============================================================
  // Helpers
  // ============================================================
  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    sec = Math.floor(sec);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const mm = String(m).padStart(2, '0');
    const ss = String(s).padStart(2, '0');
    return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function initials(name) {
    const words = String(name).trim().split(/\s+/).filter(Boolean);
    if (!words.length) return '?';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function setRangeFill(input) {
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = Number(input.value);
    const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--fill', pct + '%');
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 1700);
  }

  function setStatus(text) {
    $('#statusText').textContent = text;
  }

  // ============================================================
  // Audio engine
  // ============================================================
  const audio = new Audio();
  audio.preload = 'metadata';

  let audioCtx = null;
  let sourceNode = null;
  let gainNode = null;
  let analyser = null;
  let eqFilters = [];

  function initAudioGraph() {
    if (audioCtx) return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
    sourceNode = audioCtx.createMediaElementSource(audio);
    eqFilters = EQ_FREQS.map((freq) => {
      const f = audioCtx.createBiquadFilter();
      f.type = 'peaking';
      f.frequency.value = freq;
      f.Q.value = 1.1;
      f.gain.value = 0;
      return f;
    });
    gainNode = audioCtx.createGain();
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.78;

    let node = sourceNode;
    for (const f of eqFilters) {
      node.connect(f);
      node = f;
    }
    node.connect(gainNode);
    gainNode.connect(analyser);
    analyser.connect(audioCtx.destination);

    applyGain();
    applyEq();
  }

  function applyGain() {
    if (!gainNode) return;
    const target = settings.muted ? 0 : settings.volume;
    gainNode.gain.setTargetAtTime(target, audioCtx.currentTime, 0.015);
  }

  function applyEq() {
    if (!audioCtx) return;
    eqFilters.forEach((f, i) => {
      const g = settings.eqEnabled ? settings.eqGains[i] : 0;
      f.gain.setTargetAtTime(g, audioCtx.currentTime, 0.03);
    });
  }

  // ---- tracklist durations (lazy metadata probe) ----
  const probeAudio = new Audio();
  probeAudio.preload = 'metadata';
  let probeQueue = [];
  let probing = false;

  function queueDurations(album) {
    probeQueue = album.tracks.filter((tr) => !durCache.has(tr.url));
    probing = false;
    pumpProbe();
  }

  function pumpProbe() {
    if (probing) return;
    if (!probeQueue.length) {
      updateDurationCells();
      return;
    }
    const tr = probeQueue.shift();
    probing = true;
    let finished = false;
    const finish = (d) => {
      if (finished) return;
      finished = true;
      probeAudio.onloadedmetadata = null;
      probeAudio.onerror = null;
      try {
        probeAudio.removeAttribute('src');
        probeAudio.load();
      } catch {
        /* ignore */
      }
      durCache.set(tr.url, d);
      probing = false;
      updateDurationCells();
      setTimeout(pumpProbe, 10);
    };
    probeAudio.onloadedmetadata = () => {
      const d = probeAudio.duration;
      finish(Number.isFinite(d) && d > 0 ? d : 0);
    };
    probeAudio.onerror = () => finish(0);
    probeAudio.src = tr.url;
  }

  function updateDurationCells() {
    $$('.track-dur').forEach((el) => {
      const url = el.dataset.url;
      const d = durCache.get(url);
      el.textContent = d ? fmtTime(d) : durCache.has(url) ? '--:--' : '';
    });
  }

  // ---- queue helpers ----
  function currentTrack() {
    if (!currentAlbum || currentTrackIndex < 0) return null;
    return currentAlbum.tracks[currentTrackIndex] || null;
  }

  function buildOrder(keepCurrent) {
    const n = currentAlbum.tracks.length;
    const natural = Array.from({ length: n }, (_, i) => i);
    if (!settings.shuffle) {
      order = natural;
      orderPos = Math.max(0, currentTrackIndex);
      return;
    }
    const rest = natural.filter((i) => i !== currentTrackIndex);
    for (let i = rest.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    order = [currentTrackIndex, ...rest];
    orderPos = 0;
    if (!keepCurrent && currentTrackIndex < 0) orderPos = 0;
  }

  // ============================================================
  // Playback
  // ============================================================
  let pendingAutoplay = false;

  function playTrack(index, opts = {}) {
    if (!currentAlbum) return;
    const track = currentAlbum.tracks[index];
    if (!track) return;
    const autoplay = opts.autoplay !== false;

    const sameTrack = index === currentTrackIndex && audio.src === track.url;
    currentTrackIndex = index;
    if (!order.includes(index) || order[orderPos] !== index) {
      const p = order.indexOf(index);
      if (p >= 0) orderPos = p;
      else buildOrder(true);
    }
    highlightTrack();
    updateNowPlaying();

    if (!sameTrack) {
      audio.src = track.url;
      audio.playbackRate = settings.rate;
      audio.load();
      lyricsReset(track);
      pendingAutoplay = autoplay;
    }
    if (autoplay) {
      doPlay();
    } else {
      updatePlayState();
    }
  }

  function doPlay() {
    if (!currentTrack()) {
      toast(t('toast.noTrack'));
      return;
    }
    initAudioGraph();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const p = audio.play();
    if (p && p.catch) {
      p.catch(() => {
        pendingAutoplay = false;
        setStatus(t('status.noAudio'));
      });
    }
  }

  function togglePlay() {
    if (!currentTrack()) return;
    if (audio.paused) doPlay();
    else audio.pause();
  }

  function stopPlayback() {
    audio.pause();
    try {
      audio.currentTime = 0;
    } catch {
      /* ignore */
    }
    updateTimeUI();
    updateLyricsTime();
    updatePlayState();
  }

  function nextTrack(userInitiated) {
    if (!currentAlbum) return;
    if (!order.length) return;
    if (orderPos < order.length - 1) {
      orderPos++;
      playTrack(order[orderPos]);
      return;
    }
    // end of queue
    if (settings.repeat === 'all' || (userInitiated && order.length > 1)) {
      if (settings.shuffle) buildOrder(false);
      orderPos = 0;
      playTrack(order[0]);
      return;
    }
    if (settings.repeat === 'off') {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        /* ignore */
      }
      updatePlayState();
    }
  }

  function prevTrack() {
    if (!currentAlbum) return;
    if (audio.currentTime > 3) {
      try {
        audio.currentTime = 0;
      } catch {
        /* ignore */
      }
      return;
    }
    if (orderPos > 0) {
      orderPos--;
      playTrack(order[orderPos]);
    } else {
      try {
        audio.currentTime = 0;
      } catch {
        /* ignore */
      }
    }
  }

  function seekBy(delta) {
    if (!currentTrack() || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + delta));
  }

  function setVolume(v, announce) {
    settings.volume = Math.max(0, Math.min(1, v));
    if (settings.volume > 0 && settings.muted) settings.muted = false;
    applyGain();
    updateVolumeUI();
    saveSettings();
    if (announce) toast(t('toast.volume', { n: Math.round(settings.volume * 100) }));
  }

  function toggleMute() {
    settings.muted = !settings.muted;
    applyGain();
    updateVolumeUI();
    saveSettings();
    toast(settings.muted ? t('mute.on') : t('mute.off'));
  }

  function setRate(r, announce) {
    settings.rate = Math.round(Math.max(0.5, Math.min(2, r)) * 10) / 10;
    audio.playbackRate = settings.rate;
    $('#rateChip').textContent = settings.rate.toFixed(1) + 'x';
    saveSettings();
    if (announce) toast(t('toast.rate', { n: settings.rate.toFixed(1) }));
  }

  function cycleRepeat() {
    const seq = ['off', 'all', 'one'];
    settings.repeat = seq[(seq.indexOf(settings.repeat) + 1) % seq.length];
    updateRepeatUI();
    saveSettings();
    toast(t('repeat.' + settings.repeat));
  }

  function toggleShuffle() {
    settings.shuffle = !settings.shuffle;
    if (currentAlbum) buildOrder(true);
    updateShuffleUI();
    saveSettings();
    toast(t(settings.shuffle ? 'shuffle.on' : 'shuffle.off'));
  }

  // ============================================================
  // Audio events
  // ============================================================
  audio.addEventListener('loadedmetadata', () => {
    if (!currentTrack()) return;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 0;
    if (dur) {
      durCache.set(currentTrack().url, dur);
      updateDurationCells();
    }
    updateTimeUI();
    ensureLyrics();
    if (pendingAutoplay) {
      pendingAutoplay = false;
      doPlay();
    }
  });

  audio.addEventListener('timeupdate', () => {
    updateTimeUI();
    updateLyricsTime();
  });

  audio.addEventListener('play', () => {
    updatePlayState();
  });

  audio.addEventListener('pause', () => {
    updatePlayState();
  });

  audio.addEventListener('ended', () => {
    if (settings.repeat === 'one') {
      audio.currentTime = 0;
      doPlay();
      return;
    }
    nextTrack(false);
  });

  audio.addEventListener('error', () => {
    setStatus(t('status.noAudio'));
    updatePlayState();
  });

  // ============================================================
  // UI updates: deck, tracks
  // ============================================================
  function updatePlayState() {
    const playing = !audio.paused && !!currentTrack();
    const btn = $('#btnPlay');
    btn.textContent = playing ? '❚❚' : '▶';
    $('#disc').classList.toggle('spinning', playing);
    const badge = $('#deckState');
    badge.textContent = playing ? 'PLAY' : currentTrack() && audio.currentTime > 0 ? 'PAUSE' : 'STOP';
    badge.classList.toggle('playing', playing);
    $('#brandLed').classList.toggle('blink', playing);
    updateMediaSession(playing);
    const tr = currentTrack();
    if (tr) setStatus(t(playing ? 'status.playing' : 'status.paused', { t: tr.title }));
  }

  function updateMediaSession(playing) {
    if (!('mediaSession' in navigator) || !currentAlbum || !currentArtist) return;
    const tr = currentTrack();
    if (!tr) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: tr.title,
        artist: currentArtist.name,
        album: currentAlbum.name,
      });
      navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    } catch {
      /* ignore */
    }
  }

  const mediaActions = {
    play: () => doPlay(),
    pause: () => audio.pause(),
    previoustrack: () => prevTrack(),
    nexttrack: () => nextTrack(true),
    seekbackward: () => seekBy(-5),
    seekforward: () => seekBy(5),
  };
  if ('mediaSession' in navigator) {
    for (const [action, fn] of Object.entries(mediaActions)) {
      try {
        navigator.mediaSession.setActionHandler(action, fn);
      } catch {
        /* ignore unsupported actions */
      }
    }
  }

  function updateNowPlaying() {
    const tr = currentTrack();
    $('#nowTitle').textContent = tr ? tr.title : '—';
    $('#nowArtist').textContent = currentArtist ? currentArtist.name : '';
    $('#nowAlbum').textContent = currentAlbum ? currentAlbum.name : '';
    updateTimeUI();
  }

  function updateTimeUI() {
    const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    $('#curTime').textContent = fmtTime(cur);
    $('#durTime').textContent = fmtTime(dur);
    const seek = $('#seek');
    seek.disabled = !currentTrack();
    seek.value = dur > 0 ? Math.round((cur / dur) * 1000) : 0;
    setRangeFill(seek);
  }

  function updateVolumeUI() {
    const pct = Math.round(settings.volume * 100);
    const vol = $('#vol');
    vol.value = pct;
    setRangeFill(vol);
    $('#volValue').textContent = pct + '%';
    $('#btnMute').textContent = settings.muted || pct === 0 ? '🔇' : pct < 50 ? '🔉' : '🔊';
    $('#btnMute').classList.toggle('active', settings.muted);
  }

  function updateRepeatUI() {
    const btn = $('#btnRepeat');
    btn.classList.toggle('active', settings.repeat !== 'off');
    btn.textContent = settings.repeat === 'one' ? '↻1' : settings.repeat === 'all' ? '↻' : '⟲';
    btn.title = t('repeat.' + settings.repeat) + ' (R)';
  }

  function updateShuffleUI() {
    $('#btnShuffle').classList.toggle('active', settings.shuffle);
  }

  function updateRateUI() {
    $('#rateChip').textContent = settings.rate.toFixed(1) + 'x';
  }

  function highlightTrack() {
    $$('#trackList .track').forEach((el) => {
      el.classList.toggle('active', Number(el.dataset.index) === currentTrackIndex);
    });
    const active = $('#trackList .track.active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
  }

  function renderTracks() {
    const list = $('#trackList');
    if (!currentAlbum) {
      list.innerHTML = '';
      return;
    }
    const filter = ($('#trackSearch').value || '').trim().toLowerCase();
    const rows = [];
    currentAlbum.tracks.forEach((tr, i) => {
      if (filter && !tr.title.toLowerCase().includes(filter) && !String(tr.num).includes(filter)) return;
      const active = i === currentTrackIndex;
      rows.push(
        `<button class="track${active ? ' active' : ''}" type="button" data-index="${i}" data-url="${esc(tr.url)}">` +
          `<span class="track-eq">${active ? '♪' : ''}</span>` +
          `<span class="track-num">${String(tr.num).padStart(2, '0')}</span>` +
          `<span class="track-title">${esc(tr.title)}</span>` +
          `<span class="track-dur" data-url="${esc(tr.url)}">${durCache.get(tr.url) ? fmtTime(durCache.get(tr.url)) : ''}</span>` +
        `</button>`
      );
    });
    list.innerHTML = rows.length ? rows.join('') : `<div class="track-empty">${esc(t('player.noTrack'))}</div>`;
  }

  // ============================================================
  // Visualizer (LED spectrum)
  // ============================================================
  let vizData = null;
  let vizRaf = null;
  let idlePhase = 0;

  function drawViz() {
    const canvas = $('#viz');
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const css = getComputedStyle(document.documentElement);
    const accent = css.getPropertyValue('--accent').trim() || '#ffb347';
    const accent2 = css.getPropertyValue('--accent-2').trim() || '#ff7a1a';
    const dim = css.getPropertyValue('--lcd-dim').trim() || '#8a6a2c';

    const BARS = 32;
    const SEGS = 11;
    const gapX = 3;
    const barW = (W - gapX * (BARS - 1) - 4) / BARS;
    const segH = (H - 8 - (SEGS - 1) * 2) / SEGS;

    let levels = new Array(BARS).fill(0);
    const playing = !audio.paused && !!currentTrack() && analyser;
    if (playing) {
      if (!vizData) vizData = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(vizData);
      idlePhase = 0;
      for (let b = 0; b < BARS; b++) {
        // logarithmic bin mapping
        const start = Math.floor(Math.pow(b / BARS, 1.7) * (vizData.length * 0.75));
        const end = Math.max(start + 1, Math.floor(Math.pow((b + 1) / BARS, 1.7) * (vizData.length * 0.75)));
        let sum = 0;
        for (let i = start; i < end; i++) sum += vizData[i];
        const v = sum / (end - start) / 255;
        levels[b] = Math.min(1, Math.pow(v, 1.25) * 1.35);
      }
    } else {
      idlePhase += 0.06;
      for (let b = 0; b < BARS; b++) {
        const base = 0.05 + 0.04 * Math.sin(idlePhase + b * 0.6);
        levels[b] = currentTrack() ? Math.max(0, base) : 0;
      }
      if (currentTrack()) {
        ctx.fillStyle = dim;
        ctx.font = '11px Consolas, monospace';
        ctx.fillText('■ ■ ■   PAUSED   ■ ■ ■', 10, 16);
      }
    }

    for (let b = 0; b < BARS; b++) {
      const x = 2 + b * (barW + gapX);
      const lit = Math.round(levels[b] * SEGS);
      for (let s = 0; s < SEGS; s++) {
        const y = H - 4 - (s + 1) * segH - s * 2;
        const on = s < lit;
        if (on) {
          const ratio = s / SEGS;
          ctx.fillStyle = ratio > 0.82 ? accent2 : accent;
        } else {
          ctx.globalAlpha = 0.14;
          ctx.fillStyle = dim;
        }
        ctx.fillRect(x, y, barW, segH);
        ctx.globalAlpha = 1;
      }
    }

    if (playing || currentTrack()) {
      vizRaf = requestAnimationFrame(drawViz);
    } else {
      vizRaf = null;
    }
  }

  function kickViz() {
    if (!vizRaf) vizRaf = requestAnimationFrame(drawViz);
  }

  // ============================================================
  // Equalizer UI
  // ============================================================
  function buildEq() {
    const wrap = $('#eqBands');
    wrap.innerHTML = EQ_FREQS.map((freq, i) => {
      const g = settings.eqGains[i];
      return (
        `<div class="eq-band" data-band="${i}">` +
          `<span class="eq-val" id="eqVal${i}">${g > 0 ? '+' : ''}${g}</span>` +
          `<input type="range" min="-12" max="12" step="1" value="${g}" data-band="${i}" aria-label="${EQ_LABELS[i]} Hz" />` +
          `<span class="eq-freq">${EQ_LABELS[i]}</span>` +
        `</div>`
      );
    }).join('');
    wrap.querySelectorAll('input[type="range"]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const i = Number(inp.dataset.band);
        const g = Number(inp.value);
        settings.eqGains[i] = g;
        $('#eqVal' + i).textContent = (g > 0 ? '+' : '') + g;
        settings.eqPreset = 'custom';
        $('#eqPreset').value = 'custom';
        applyEq();
        saveSettings();
      });
    });

    const presetSel = $('#eqPreset');
    const names = ['flat', 'rock', 'pop', 'bass', 'vocal', 'retro'];
    presetSel.innerHTML =
      names.map((n) => `<option value="${n}">${esc(t('preset.' + n))}</option>`).join('') +
      `<option value="custom">${esc(t('player.eq.custom'))}</option>`;
    presetSel.value = settings.eqPreset;

    presetSel.addEventListener('change', () => {
      const p = presetSel.value;
      settings.eqPreset = p;
      if (EQ_PRESETS[p]) {
        settings.eqGains = EQ_PRESETS[p].slice();
        syncEqSliders();
        applyEq();
        saveSettings();
      }
    });

    $('#eqToggle').addEventListener('click', () => {
      settings.eqEnabled = !settings.eqEnabled;
      updateEqToggleUI();
      applyEq();
      saveSettings();
    });
    updateEqToggleUI();
  }

  function syncEqSliders() {
    $$('#eqBands input[type="range"]').forEach((inp) => {
      const i = Number(inp.dataset.band);
      const g = settings.eqGains[i];
      inp.value = g;
      $('#eqVal' + i).textContent = (g > 0 ? '+' : '') + g;
    });
  }

  function updateEqToggleUI() {
    const b = $('#eqToggle');
    b.classList.toggle('on', settings.eqEnabled);
    b.textContent = settings.eqEnabled ? 'EQ ON' : 'EQ OFF';
  }

  // ============================================================
  // Encartes viewer
  // ============================================================
  const viewer = { images: [], index: 0, scale: 1, rot: 0, x: 0, y: 0 };
  let dragging = false;
  let dragStart = { x: 0, y: 0, vx: 0, vy: 0 };

  function resetView() {
    viewer.scale = 1;
    viewer.rot = 0;
    viewer.x = 0;
    viewer.y = 0;
    applyTransform();
  }

  function applyTransform() {
    const img = $('#viewerImg');
    img.style.transform = `translate(${viewer.x}px, ${viewer.y}px) scale(${viewer.scale}) rotate(${viewer.rot}deg)`;
    $('#zoomPct').textContent = Math.round(viewer.scale * 100) + '%';
  }

  function applyViewerImage() {
    const img = $('#viewerImg');
    const view = $('#viewer');
    const has = viewer.images.length > 0;
    view.classList.toggle('noimg', !has);
    img.classList.toggle('visible', has);
    $('#imgCounter').textContent = has ? `${viewer.index + 1} / ${viewer.images.length}` : '0 / 0';
    $('#zoomPct').textContent = Math.round(viewer.scale * 100) + '%';
    const multi = viewer.images.length > 1;
    $('#imgPrev').disabled = !multi;
    $('#imgNext').disabled = !multi;
    $('#zoomIn').disabled = !has;
    $('#zoomOut').disabled = !has;
    $('#imgRotate').disabled = !has;
    $('#imgReset').disabled = !has;
    $('#imgFull').disabled = !has;
    if (has) {
      img.src = viewer.images[viewer.index].url;
    } else {
      img.removeAttribute('src');
    }
    applyTransform();
  }

  function setAlbumImages(album) {
    viewer.images = album && album.images ? album.images.slice() : [];
    viewer.index = 0;
    viewer.scale = 1;
    viewer.rot = 0;
    viewer.x = 0;
    viewer.y = 0;
    applyViewerImage();
  }

  function showImage(idx) {
    if (!viewer.images.length) return;
    const n = viewer.images.length;
    viewer.index = ((idx % n) + n) % n;
    viewer.scale = 1;
    viewer.rot = 0;
    viewer.x = 0;
    viewer.y = 0;
    applyViewerImage();
  }

  function nextImage() {
    if (viewer.images.length > 1) showImage(viewer.index + 1);
  }
  function prevImage() {
    if (viewer.images.length > 1) showImage(viewer.index - 1);
  }

  function zoomImage(factor) {
    if (!viewer.images.length) return;
    viewer.scale = Math.max(0.2, Math.min(8, viewer.scale * factor));
    applyTransform();
  }

  function rotateImage() {
    if (!viewer.images.length) return;
    viewer.rot = (viewer.rot + 90) % 360;
    applyTransform();
  }

  function fitImage() {
    if (!viewer.images.length) return;
    resetView();
    toast(t('toast.fit'));
  }

  function toggleFullscreenViewer(force) {
    if (!viewer.images.length) return;
    const panel = $('#viewerPanel');
    const on = typeof force === 'boolean' ? force : !panel.classList.contains('fullscreen');
    panel.classList.toggle('fullscreen', on);
    if (on) toast(t('toast.full'));
  }

  function initViewer() {
    const view = $('#viewer');
    const img = $('#viewerImg');
    img.addEventListener('error', () => {
      if (viewer.images.length) img.classList.remove('visible');
    });
    img.addEventListener('load', () => {
      if (viewer.images.length) img.classList.add('visible');
    });

    view.addEventListener('wheel', (e) => {
      if (!viewer.images.length) return;
      e.preventDefault();
      zoomImage(e.deltaY < 0 ? 1.12 : 1 / 1.12);
    }, { passive: false });

    view.addEventListener('dblclick', () => fitImage());

    view.addEventListener('pointerdown', (e) => {
      if (!viewer.images.length || e.button !== 0) return;
      dragging = true;
      dragStart = { x: e.clientX, y: e.clientY, vx: viewer.x, vy: viewer.y };
      view.classList.add('dragging');
      try {
        view.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    });
    view.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      viewer.x = dragStart.vx + (e.clientX - dragStart.x);
      viewer.y = dragStart.vy + (e.clientY - dragStart.y);
      applyTransform();
    });
    const endDrag = () => {
      dragging = false;
      view.classList.remove('dragging');
    };
    view.addEventListener('pointerup', endDrag);
    view.addEventListener('pointercancel', endDrag);

    $('#imgPrev').addEventListener('click', prevImage);
    $('#imgNext').addEventListener('click', nextImage);
    $('#zoomIn').addEventListener('click', () => zoomImage(1.25));
    $('#zoomOut').addEventListener('click', () => zoomImage(1 / 1.25));
    $('#imgRotate').addEventListener('click', rotateImage);
    $('#imgReset').addEventListener('click', () => resetView());
    $('#imgFull').addEventListener('click', () => toggleFullscreenViewer());
  }

  // ============================================================
  // Lyrics (LRCLIB)
  // ============================================================
  const lyrics = { trackId: null, token: 0, lines: [], active: -1, status: 'idle' };

  function parseLrc(text) {
    const lines = [];
    const timeRe = /\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g;
    for (const raw of String(text).split(/\r?\n/)) {
      const times = [];
      let m;
      let lastEnd = 0;
      timeRe.lastIndex = 0;
      while ((m = timeRe.exec(raw))) {
        const min = parseInt(m[1], 10);
        const sec = parseInt(m[2], 10);
        let frac = 0;
        if (m[3]) frac = parseInt(m[3].padEnd(3, '0'), 10) / 1000;
        times.push(min * 60 + sec + frac);
        lastEnd = timeRe.lastIndex;
      }
      const txt = raw.slice(lastEnd).trim();
      if (!times.length || !txt) continue;
      for (const tm of times) lines.push({ t: tm, text: txt });
    }
    lines.sort((a, b) => a.t - b.t);
    return lines;
  }

  function setLyricsStatus(text, cls) {
    const el = $('#lyricsStatus');
    el.textContent = text || '';
    el.className = 'lyrics-status' + (cls ? ' ' + cls : '');
  }

  function lyricsReset(track) {
    lyrics.trackId = null;
    lyrics.token++;
    lyrics.lines = [];
    lyrics.active = -1;
    setLyricsStatus('', '');
    $('#lyricsList').innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.loading'))}</div>`;
  }

  async function ensureLyrics() {
    const track = currentTrack();
    if (!track || !currentAlbum || !currentArtist) return;
    if (lyrics.trackId === track.id) return;
    lyrics.trackId = track.id;
    const token = ++lyrics.token;
    lyrics.lines = [];
    lyrics.active = -1;
    setLyricsStatus(t('lyrics.loading'), '');
    $('#lyricsList').innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.loading'))}</div>`;

    const artistName = currentArtist.name;
    const albumName = currentAlbum.name;
    const key = `${artistName}|${track.title}|${albumName}`;
    const duration = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : undefined;

    let res = lyricsCache.get(key);
    if (res === undefined) {
      try {
        res = await api.getLyrics({ artist: artistName, title: track.title, album: albumName, duration });
      } catch (err) {
        res = { error: String(err && err.message ? err.message : err) };
      }
      if (res && !res.error) lyricsCache.set(key, res);
    }
    if (token !== lyrics.token) return;
    renderLyrics(res, track);
  }

  function renderLyrics(res, track) {
    const list = $('#lyricsList');
    if (!res || res.error) {
      lyrics.status = 'error';
      setLyricsStatus(t('lyrics.error'), '');
      list.innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.error'))}</div>`;
      return;
    }
    if (res.instrumental) {
      lyrics.status = 'none';
      setLyricsStatus(t('lyrics.none'), '');
      list.innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.instrumental'))}</div>`;
      return;
    }
    if (res.syncedLyrics) {
      const lines = parseLrc(res.syncedLyrics);
      if (lines.length) {
        lyrics.lines = lines;
        lyrics.active = -1;
        lyrics.status = 'synced';
        setLyricsStatus(t('lyrics.synced'), 'synced');
        list.innerHTML = lines
          .map((ln, i) => `<div class="lyric-line" data-i="${i}" data-t="${ln.t}">${esc(ln.text)}</div>`)
          .join('');
        list.scrollTop = 0;
        updateLyricsTime();
        return;
      }
    }
    if (res.plainLyrics) {
      lyrics.lines = [];
      lyrics.status = 'plain';
      setLyricsStatus(t('lyrics.plain'), '');
      list.innerHTML = `<div class="lyric-plain">${esc(res.plainLyrics)}</div>`;
      list.scrollTop = 0;
      return;
    }
    lyrics.status = 'none';
    setLyricsStatus(t('lyrics.none'), '');
    list.innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.none'))}</div>`;
  }

  function updateLyricsTime() {
    if (!lyrics.lines.length) return;
    const time = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    let idx = -1;
    for (let i = 0; i < lyrics.lines.length; i++) {
      if (lyrics.lines[i].t <= time + 0.12) idx = i;
      else break;
    }
    if (idx === lyrics.active) return;
    lyrics.active = idx;
    const list = $('#lyricsList');
    const nodes = list.children;
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!el.classList) continue;
      el.classList.toggle('active', i === idx);
      el.classList.toggle('past', i < idx);
    }
    if (idx >= 0 && nodes[idx]) {
      const el = nodes[idx];
      const top = el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2;
      list.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }

  function toggleLyricsPanel(force) {
    const panel = $('#lyricsPanel');
    const hidden = typeof force === 'boolean' ? !force : !panel.classList.contains('hidden');
    panel.classList.toggle('hidden', hidden);
    $('#btnLyricsPanel').classList.toggle('active', !hidden);
    toast(t(hidden ? 'lyrics.hiddenToast' : 'lyrics.shownToast'));
  }

  // ============================================================
  // Library rendering
  // ============================================================
  function renderLibrary() {
    const content = $('#libraryContent');
    const crumbs = $('#crumbs');
    const stats = $('#libraryStats');

    if (!library) {
      crumbs.innerHTML = '';
      stats.textContent = '';
      content.innerHTML =
        `<div class="showcase">` +
          `<h2>${esc(t('library.title'))}</h2>` +
          `<p>${esc(t('library.chooseHint'))}</p>` +
          `<button class="big-btn" type="button" id="btnChooseFolder">${esc(t('library.choose'))}</button>` +
        `</div>`;
      const btn = $('#btnChooseFolder');
      if (btn) btn.addEventListener('click', chooseFolder);
      return;
    }

    stats.textContent = t('library.stats', { a: library.artists.length, b: library.totalAlbums, c: library.totalTracks });

    if (libraryLevel === 'artist' && libArtist) {
      crumbs.innerHTML =
        `<button class="crumb" type="button" id="crumbHome">${esc(t('nav.library'))}</button>` +
        `<span class="sep">/</span>` +
        `<span class="crumb current">${esc(libArtist.name)}</span>`;
      const home = $('#crumbHome');
      if (home) home.addEventListener('click', () => goArtists());

      if (!libArtist.albums.length) {
        content.innerHTML = `<div class="showcase"><p>${esc(t('library.empty'))}</p></div>`;
        content.scrollTop = 0;
        return;
      }

      content.innerHTML =
        `<div class="section-title">${esc(t('library.albums'))} · ${esc(libArtist.name)}</div>` +
        `<div class="album-grid">` +
        libArtist.albums
          .map((al) => {
            const cover = al.coverUrl
              ? `<img src="${esc(al.coverUrl)}" alt="" loading="lazy" />`
              : `<span class="noart">♪</span>`;
            return (
              `<button class="album-card" type="button" data-album="${esc(al.id)}">` +
                `<div class="album-cover">${cover}</div>` +
                `<div class="album-name">${esc(al.name)}</div>` +
                `<div class="album-meta">${esc(t('library.trackCount', { n: al.tracks.length }))} · ${esc(t('library.albumCount', { n: al.images.length }))}</div>` +
              `</button>`
            );
          })
          .join('') +
        `</div>`;

      content.querySelectorAll('.album-cover img').forEach((img) => {
        img.addEventListener('error', () => {
          img.style.display = 'none';
          const p = img.parentElement;
          if (p && !p.querySelector('.noart')) p.insertAdjacentHTML('beforeend', '<span class="noart">♪</span>');
        });
      });
      content.querySelectorAll('.album-card').forEach((card) => {
        card.addEventListener('click', () => {
          const al = libArtist.albums.find((a) => a.id === card.dataset.album);
          if (al) openAlbum(libArtist, al);
        });
      });
      content.scrollTop = 0;
      return;
    }

    // artists level
    crumbs.innerHTML = `<span class="crumb current">${esc(t('library.artists'))}</span>`;
    if (!library.artists.length) {
      content.innerHTML = `<div class="showcase"><p>${esc(t('library.empty'))}</p></div>`;
      return;
    }
    content.innerHTML =
      `<div class="section-title">${esc(t('library.artists'))} · ${esc(t('library.artistCount', { n: library.artists.length }))}</div>` +
      `<div class="artist-grid">` +
      library.artists
        .map((ar) => {
          const img = ar.profileUrl
            ? `<img src="${esc(ar.profileUrl)}" alt="" loading="lazy" />`
            : '';
          const meta = `${t('library.albumCount', { n: ar.albums.length })} · ${t('library.trackCount', { n: ar.trackCount })}`;
          return (
            `<button class="artist-card" type="button" data-artist="${esc(ar.id)}">` +
              `<div class="artist-photo"><div class="initials">${esc(initials(ar.name))}</div>${img}</div>` +
              `<div class="artist-name">${esc(ar.name)}</div>` +
              `<div class="artist-meta">${esc(meta)}</div>` +
            `</button>`
          );
        })
        .join('') +
      `</div>`;

    content.querySelectorAll('.artist-photo img').forEach((img) => {
      img.addEventListener('error', () => img.remove());
    });
    content.querySelectorAll('.artist-card').forEach((card) => {
      card.addEventListener('click', () => {
        const ar = library.artists.find((a) => a.id === card.dataset.artist);
        if (ar) openArtist(ar);
      });
    });
    content.scrollTop = 0;
  }

  function goArtists() {
    libraryLevel = 'artists';
    libArtist = null;
    renderLibrary();
    showView('library');
  }

  function openArtist(artist) {
    libArtist = artist;
    libraryLevel = 'artist';
    renderLibrary();
    showView('library');
  }

  // ============================================================
  // Views
  // ============================================================
  function showView(name) {
    const lib = name === 'library';
    $('#viewLibrary').classList.toggle('active', lib);
    $('#viewPlayer').classList.toggle('active', !lib);
    $('#navLibrary').classList.toggle('active', lib);
    $('#navPlayer').classList.toggle('active', !lib);
  }

  function openAlbum(artist, album, opts = {}) {
    currentArtist = artist;
    currentAlbum = album;
    libArtist = artist;
    libraryLevel = 'artist';
    currentTrackIndex = -1;
    order = [];
    orderPos = 0;
    buildOrder(false);

    // deck visuals
    const sleeve = $('#sleeveImg');
    if (album.coverUrl) {
      sleeve.src = album.coverUrl;
      sleeve.classList.remove('empty');
      $('#discLabel').src = album.coverUrl;
    } else {
      sleeve.classList.remove('empty');
      sleeve.removeAttribute('src');
      sleeve.classList.add('empty');
      $('#discLabel').removeAttribute('src');
    }

    $('#crumbArtist').textContent = artist.name;
    $('#crumbAlbum').textContent = album.name;
    $('#trackSearch').value = '';
    renderTracks();
    setAlbumImages(album);
    queueDurations(album);

    // reset player UI
    audio.pause();
    audio.removeAttribute('src');
    try {
      audio.load();
    } catch {
      /* ignore */
    }
    pendingAutoplay = false;
    $('#nowTitle').textContent = '—';
    $('#nowArtist').textContent = artist.name;
    $('#nowAlbum').textContent = album.name;
    updateTimeUI();
    updatePlayState();
    lyrics.trackId = null;
    lyrics.token++;
    lyrics.lines = [];
    lyrics.active = -1;
    setLyricsStatus('', '');
    $('#lyricsList').innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.pick'))}</div>`;

    $('#navPlayer').disabled = false;
    showView('player');

    // start playing the first track when the user opens an album
    if (!opts.smoke && album.tracks.length > 0) {
      playTrack(order.length ? order[0] : 0, { autoplay: true });
    }

    if (opts.smoke) {
      console.log('SMOKE_RESULT ' + JSON.stringify({
        artists: library.artists.length,
        albums: library.totalAlbums,
        tracks: library.totalTracks,
        artist: artist.name,
        album: album.name,
        albumTracks: album.tracks.length,
        albumImages: album.images.length,
        cover: !!album.coverUrl,
        eqBands: $$('#eqBands input').length,
        shortcuts: $$('.shortcut-row').length,
      }));
      const first = album.tracks[0];
      const testAudio = new Audio(first.url);
      testAudio.onloadedmetadata = () => console.log('SMOKE_AUDIO_OK duration=' + testAudio.duration);
      testAudio.onerror = () => console.log('SMOKE_AUDIO_ERR');
      api.getLyrics({ artist: artist.name, title: first.title, album: album.name }).then((r) => {
        console.log('SMOKE_LYRICS ' + JSON.stringify(r ? {
          synced: !!r.syncedLyrics,
          plain: !!r.plainLyrics,
          track: r.trackName || null,
          error: r.error || null,
        } : null));
      });
    }
  }

  // ============================================================
  // Library scan
  // ============================================================
  async function applyLibrary(lib, opts = {}) {
    library = lib;
    try {
      localStorage.setItem('retro.root', lib.root);
    } catch {
      /* ignore */
    }

    // remember the library page the user is on
    const prevLevel = libraryLevel;
    const prevLibArtistId = libArtist ? libArtist.id : null;

    // keep current selection if it still exists
    let keptArtist = null;
    let keptAlbum = null;
    if (currentArtist && currentAlbum) {
      keptArtist = lib.artists.find((a) => a.id === currentArtist.id) || null;
      keptAlbum = keptArtist ? keptArtist.albums.find((al) => al.id === currentAlbum.id) || null : null;
    }

    // restore the library page in place
    if (prevLevel === 'artist' && prevLibArtistId) {
      libArtist = lib.artists.find((a) => a.id === prevLibArtistId) || null;
      libraryLevel = libArtist ? 'artist' : 'artists';
    } else {
      libArtist = null;
      libraryLevel = 'artists';
    }

    if (keptArtist && keptAlbum) {
      currentArtist = keptArtist;
      currentAlbum = keptAlbum;
      renderLibrary();
      // refresh album data in place without stopping playback
      const sleeve = $('#sleeveImg');
      if (keptAlbum.coverUrl) {
        sleeve.src = keptAlbum.coverUrl;
        sleeve.classList.remove('empty');
        $('#discLabel').src = keptAlbum.coverUrl;
      } else {
        sleeve.removeAttribute('src');
        sleeve.classList.add('empty');
        $('#discLabel').removeAttribute('src');
      }
      $('#crumbArtist').textContent = keptArtist.name;
      $('#crumbAlbum').textContent = keptAlbum.name;
      renderTracks();
      highlightTrack();
      setAlbumImages(keptAlbum);
      updateNowPlaying();
      queueDurations(keptAlbum);
      $('#navPlayer').disabled = false;
    } else {
      currentArtist = null;
      currentAlbum = null;
      currentTrackIndex = -1;
      order = [];
      audio.pause();
      audio.removeAttribute('src');
      $('#navPlayer').disabled = true;
      renderLibrary();
      if (!opts.smoke) showView('library');
    }

    setStatus(t('library.stats', { a: lib.artists.length, b: lib.totalAlbums, c: lib.totalTracks }) + ' · ' + lib.root);
    if (opts.announce) {
      toast(t('library.updated', { a: lib.artists.length, b: lib.totalAlbums, c: lib.totalTracks }));
    }
  }

  async function scanRoot(root, opts = {}) {
    setStatus(t('library.loading'));
    try {
      const res = await api.scanFolder(root);
      if (!res || res.error) {
        if (!opts.silent) {
          toast(t('library.error'));
          setStatus(t('library.error'));
        }
        return false;
      }
      await applyLibrary(res.library, opts);
      return true;
    } catch (err) {
      if (!opts.silent) {
        toast(t('library.error'));
        setStatus(t('library.error'));
      }
      return false;
    }
  }

  async function chooseFolder() {
    try {
      const res = await api.chooseFolder();
      if (!res || res.canceled) return;
      if (res.error) {
        toast(t('library.error'));
        setStatus(t('library.error') + ' (' + res.error + ')');
        return;
      }
      await applyLibrary(res.library);
    } catch (err) {
      toast(t('library.error'));
      setStatus(t('library.error'));
    }
  }

  async function refreshLibrary() {
    if (!library || !library.root) {
      chooseFolder();
      return;
    }
    const ok = await scanRoot(library.root, { announce: true });
    if (ok && currentAlbum) {
      // make sure title reflects updated album name
      updateNowPlaying();
    }
  }

  // ============================================================
  // Themes / language
  // ============================================================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', settings.theme);
    const sel = $('#themeSelect');
    if (sel) sel.value = settings.theme;
  }

  function populateThemes() {
    const sel = $('#themeSelect');
    sel.innerHTML = THEMES.map((id) => `<option value="${id}">${esc(t('theme.' + id))}</option>`).join('');
    sel.value = settings.theme;
  }

  function applyI18n() {
    const langAttr = lang === 'pt' ? 'pt-BR' : lang === 'es' ? 'es' : 'en';
    document.documentElement.lang = langAttr;
    $$('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    $$('[data-i18n-title]').forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      el.placeholder = t(el.dataset.i18nPlaceholder);
    });
    // shortcuts modal content
    const langKeys = SHORTCUT_KEYS;
    $('#shortcutsList').innerHTML = SHORTCUT_ROWS.map(([kKey, lKey]) => {
      let k = langKeys[kKey];
      if (k === null) k = t('shortcut.dblclickKey');
      if (k === 'Espaço') k = t('shortcut.playKey');
      return `<div class="shortcut-row"><span class="kbd">${esc(k)}</span><span class="shortcut-label">${esc(t(lKey))}</span></div>`;
    }).join('');
    // dynamic bits
    populateThemes();
    const presetSel = $('#eqPreset');
    if (presetSel) {
      const cur = presetSel.value || settings.eqPreset;
      const names = ['flat', 'rock', 'pop', 'bass', 'vocal', 'retro'];
      presetSel.innerHTML =
        names.map((n) => `<option value="${n}">${esc(t('preset.' + n))}</option>`).join('') +
        `<option value="custom">${esc(t('player.eq.custom'))}</option>`;
      presetSel.value = cur;
    }
    updateRepeatUI();
    renderLibrary();
    renderTracks();
    highlightTrack();
    if (currentAlbum) {
      updateNowPlaying();
      if (lyrics.lines && lyrics.lines.length) {
        // re-render status label only; lines stay
        setLyricsStatus(lyrics.status === 'synced' ? t('lyrics.synced') : t('lyrics.plain'), lyrics.status === 'synced' ? 'synced' : '');
      } else if (currentTrack() && lyrics.trackId === null) {
        $('#lyricsList').innerHTML = `<div class="lyrics-hint">${esc(t('player.lyrics.pick'))}</div>`;
      }
    }
    if (library) {
      setStatus(t('library.stats', { a: library.artists.length, b: library.totalAlbums, c: library.totalTracks }) + ' · ' + library.root);
    } else if (!currentTrack()) {
      setStatus(t('status.ready'));
    }
    $('#btnLyricsPanel').classList.toggle('active', !$('#lyricsPanel').classList.contains('hidden'));
  }

  function setLanguage(newLang) {
    if (!I18N[newLang]) return;
    lang = newLang;
    settings.lang = newLang;
    saveSettings();
    applyI18n();
  }

  // ============================================================
  // Shortcuts modal
  // ============================================================
  function openShortcuts() {
    $('#shortcutsModal').classList.remove('hidden');
  }
  function closeShortcuts() {
    $('#shortcutsModal').classList.add('hidden');
  }

  // ============================================================
  // Keyboard shortcuts
  // ============================================================
  function inPlayer() {
    return $('#viewPlayer').classList.contains('active');
  }

  function onKeyDown(e) {
    const target = e.target;
    const tag = (target && target.tagName ? target.tagName : '').toLowerCase();
    const typing = tag === 'input' || tag === 'select' || tag === 'textarea';

    if (e.key === 'Escape') {
      if (!$('#shortcutsModal').classList.contains('hidden')) {
        closeShortcuts();
        return;
      }
      if ($('#viewerPanel').classList.contains('fullscreen')) {
        toggleFullscreenViewer(false);
        return;
      }
      if (typing && target && target.blur) target.blur();
      return;
    }

    if (typing) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;

    const key = e.key;

    if (key === '?') {
      e.preventDefault();
      openShortcuts();
      return;
    }
    if (key === '/') {
      e.preventDefault();
      if (inPlayer()) {
        const s = $('#trackSearch');
        s.focus();
        s.select();
      }
      return;
    }

    // '?' can also arrive as Shift+/ on some layouts
    if (key === ' ') {
      if (!inPlayer()) return;
      e.preventDefault();
      togglePlay();
      return;
    }

    switch (key) {
      case 'n':
      case 'N':
        if (currentAlbum) nextTrack(true);
        return;
      case 'b':
      case 'B':
        if (currentAlbum) prevTrack();
        return;
      case 'ArrowRight':
        e.preventDefault();
        if (currentAlbum) seekBy(e.shiftKey ? 30 : 5);
        return;
      case 'ArrowLeft':
        e.preventDefault();
        if (currentAlbum) seekBy(e.shiftKey ? -30 : -5);
        return;
      case 'ArrowUp':
        e.preventDefault();
        setVolume(settings.volume + 0.05, true);
        return;
      case 'ArrowDown':
        e.preventDefault();
        setVolume(settings.volume - 0.05, true);
        return;
      case 'm':
      case 'M':
        toggleMute();
        return;
      case 's':
      case 'S':
        toggleShuffle();
        return;
      case 'r':
      case 'R':
        cycleRepeat();
        return;
      case '[':
        setRate(settings.rate - 0.1, true);
        return;
      case ']':
        setRate(settings.rate + 0.1, true);
        return;
      case ',':
        if (inPlayer()) prevImage();
        return;
      case '.':
        if (inPlayer()) nextImage();
        return;
      case '+':
      case '=':
        if (inPlayer()) zoomImage(1.25);
        return;
      case '-':
      case '_':
        if (inPlayer()) zoomImage(1 / 1.25);
        return;
      case 't':
      case 'T':
        if (inPlayer()) rotateImage();
        return;
      case '0':
        if (inPlayer()) fitImage();
        return;
      case 'f':
      case 'F':
        if (inPlayer()) toggleFullscreenViewer();
        return;
      case 'l':
      case 'L':
        if (inPlayer()) toggleLyricsPanel();
        return;
      default:
        break;
    }
  }

  // ============================================================
  // Event binding
  // ============================================================
  function bindEvents() {
    $('#navLibrary').addEventListener('click', () => {
      if (library) renderLibrary();
      showView('library');
    });
    $('#navPlayer').addEventListener('click', () => {
      if (currentAlbum) showView('player');
    });
    $('#btnBackAlbums').addEventListener('click', () => {
      const ar = currentArtist || libArtist;
      if (ar) {
        libArtist = ar;
        libraryLevel = 'artist';
        renderLibrary();
        showView('library');
      }
    });
    $('#btnRefresh').addEventListener('click', refreshLibrary);
    $('#btnChangeFolder').addEventListener('click', chooseFolder);
    $('#btnChangeFolderPlayer').addEventListener('click', chooseFolder);
    $('#btnRefreshAlbum').addEventListener('click', refreshLibrary);
    $('#btnHelp').addEventListener('click', openShortcuts);
    $('#btnCloseShortcuts').addEventListener('click', closeShortcuts);
    $('#shortcutsModal').addEventListener('click', (e) => {
      if (e.target === $('#shortcutsModal')) closeShortcuts();
    });

    $('#langSelect').addEventListener('change', (e) => {
      setLanguage(e.target.value);
      e.target.blur();
    });
    $('#themeSelect').addEventListener('change', (e) => {
      if (THEMES.includes(e.target.value)) {
        settings.theme = e.target.value;
        applyTheme();
        saveSettings();
      }
      e.target.blur();
    });

    // transport
    $('#btnPlay').addEventListener('click', togglePlay);
    $('#btnPrev').addEventListener('click', prevTrack);
    $('#btnNext').addEventListener('click', () => nextTrack(true));
    $('#btnStop').addEventListener('click', stopPlayback);
    $('#btnShuffle').addEventListener('click', toggleShuffle);
    $('#btnRepeat').addEventListener('click', cycleRepeat);
    $('#btnMute').addEventListener('click', toggleMute);

    const vol = $('#vol');
    vol.addEventListener('input', () => {
      setVolume(Number(vol.value) / 100, false);
    });
    vol.addEventListener('change', () => {
      toast(t('toast.volume', { n: Math.round(settings.volume * 100) }));
    });

    const seek = $('#seek');
    seek.addEventListener('input', () => {
      const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
      if (dur > 0) {
        audio.currentTime = (Number(seek.value) / 1000) * dur;
        setRangeFill(seek);
        $('#curTime').textContent = fmtTime(audio.currentTime);
        updateLyricsTime();
      }
    });

    // track list (delegation)
    $('#trackList').addEventListener('click', (e) => {
      const btn = e.target.closest('.track');
      if (!btn) return;
      const idx = Number(btn.dataset.index);
      if (!Number.isFinite(idx)) return;
      if (idx === currentTrackIndex && audio.src) {
        togglePlay();
      } else {
        playTrack(idx, { autoplay: true });
      }
    });

    $('#trackSearch').addEventListener('input', () => {
      renderTracks();
      queueMicrotask(() => {
        const cell = $$('#trackList .track-dur');
        cell.forEach((el) => {
          const d = durCache.get(el.dataset.url);
          if (d) el.textContent = fmtTime(d);
        });
      });
    });
    $('#trackSearch').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = $('#trackList .track');
        if (first) first.click();
      } else if (e.key === 'Escape') {
        $('#trackSearch').blur();
      }
    });

    // lyrics
    $('#btnLyricsPanel').addEventListener('click', () => toggleLyricsPanel());
    $('#btnLyricsReload').addEventListener('click', () => {
      const track = currentTrack();
      if (!track) return;
      const key = `${currentArtist.name}|${track.title}|${currentAlbum.name}`;
      lyricsCache.delete(key);
      lyrics.trackId = null;
      ensureLyrics();
    });
    $('#lyricsList').addEventListener('click', (e) => {
      const line = e.target.closest('.lyric-line');
      if (!line) return;
      const tm = Number(line.dataset.t);
      if (Number.isFinite(tm)) {
        try {
          audio.currentTime = tm;
        } catch {
          /* ignore */
        }
        updateLyricsTime();
      }
    });

    document.addEventListener('keydown', onKeyDown);
  }

  // ============================================================
  // Boot
  // ============================================================
  async function init() {
    loadSettings();
    applyTheme();
    bindEvents();
    buildEq();
    initViewer();

    populateThemes();
    $('#langSelect').value = lang;
    $('#eqPreset').value = settings.eqPreset;
    syncEqSliders();
    updateEqToggleUI();
    $('#vol').value = Math.round(settings.volume * 100);
    updateVolumeUI();
    updateRateUI();
    updateShuffleUI();
    updateRepeatUI();
    updateTimeUI();
    setLyricsStatus('', '');
    applyI18n();
    $('#btnLyricsPanel').classList.add('active');
    kickViz();

    const params = new URLSearchParams(location.search);
    const smoke = params.get('smoke') === '1';

    window.addEventListener('error', (e) => {
      if (smoke) console.log('SMOKE_ERROR ' + (e.message || e.error));
    });
    window.addEventListener('unhandledrejection', (e) => {
      if (smoke) console.log('SMOKE_REJECT ' + (e.reason && e.reason.message ? e.reason.message : e.reason));
    });

    if (smoke) {
      const root = params.get('root') || 'G:\\meus_artistas';
      const ok = await scanRoot(root, { smoke: true, silent: true });
      if (ok && library && library.artists.length) {
        const artist = library.artists[0];
        const album = artist.albums[0];
        openAlbum(artist, album, { smoke: true });
      } else {
        console.log('SMOKE_SCAN_FAILED');
      }
      return;
    }

    let savedRoot = null;
    try {
      savedRoot = localStorage.getItem('retro.root');
    } catch {
      /* ignore */
    }
    if (savedRoot) {
      const ok = await scanRoot(savedRoot, { silent: true });
      if (!ok) {
        renderLibrary();
        setStatus(t('status.ready'));
      }
    } else {
      renderLibrary();
      setStatus(t('status.ready'));
    }
  }

  init();
})();
