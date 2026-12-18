const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const AUDIO_EXT = new Set(['.mp3', '.flac', '.m4a', '.aac', '.ogg', '.oga', '.opus', '.wav', '.wma']);
const IMG_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.bmp', '.avif']);

const collator = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

function extOf(name) {
  return path.extname(name).toLowerCase();
}
function isAudio(name) {
  return AUDIO_EXT.has(extOf(name));
}
function isImage(name) {
  return IMG_EXT.has(extOf(name));
}
function isHidden(name) {
  return name.startsWith('.');
}
function toUrl(fullPath) {
  return pathToFileURL(fullPath).href;
}

function prettyArtist(name) {
  return name
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/(^|\s)(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
}

function prettyAlbum(name) {
  return name
    .replace(/^[ÁA]lbum\s*-\s*/iu, '')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseTrack(fileName, fallbackIndex) {
  let base = fileName.slice(0, fileName.length - path.extname(fileName).length);
  let num = fallbackIndex + 1;
  const m = base.match(/^(\d{1,3})\s*[-._)]?\s+(.*)$/);
  if (m) {
    num = parseInt(m[1], 10);
    base = m[2];
  }
  const parts = base.split(/\s+-\s+/);
  let title = parts.length > 1 ? parts.slice(1).join(' - ') : parts[0];
  title = title.trim();
  return { num, title: title || base };
}

function walkAudio(dir) {
  const out = [];
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (isHidden(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      out.push(...walkAudio(full));
    } else if (e.isFile() && isAudio(e.name)) {
      out.push({ name: e.name, full });
    }
  }
  return out;
}

function scanAlbum(albumDir, dirName) {
  let entries;
  try {
    entries = fs.readdirSync(albumDir, { withFileTypes: true });
  } catch {
    return null;
  }
  const files = entries.filter((e) => e.isFile()).map((e) => e.name);
  const imgFiles = files.filter(isImage).sort(collator.compare);

  let coverName =
    imgFiles.find((n) => /^cover(\.[a-z0-9]+)?$/i.test(n)) ||
    imgFiles.find((n) => /^cover\b/i.test(n)) ||
    imgFiles.find((n) => /^(front|folder)\b/i.test(n)) ||
    null;
  let coverIdx = coverName ? imgFiles.indexOf(coverName) : -1;
  if (coverIdx < 0 && imgFiles.length > 0) {
    coverIdx = 0;
    coverName = imgFiles[0];
  }

  // The cover is always the first image shown in the insert viewer
  const imageNames = coverName
    ? [coverName, ...imgFiles.filter((n) => n !== coverName)].map((n) => ({ name: n, url: toUrl(path.join(albumDir, n)) }))
    : imgFiles.map((n) => ({ name: n, url: toUrl(path.join(albumDir, n)) }));

  const audios = walkAudio(albumDir).sort((a, b) => collator.compare(a.name, b.name));
  const tracks = audios.map((a, i) => {
    const parsed = parseTrack(a.name, i);
    return {
      id: a.full,
      url: toUrl(a.full),
      num: parsed.num,
      title: parsed.title,
      fileName: a.name,
    };
  });

  if (tracks.length === 0) return null;

  return {
    id: albumDir,
    name: prettyAlbum(dirName),
    folder: dirName,
    coverUrl: coverName ? toUrl(path.join(albumDir, coverName)) : null,
    images: imageNames,
    tracks,
  };
}

function scanLibrary(root) {
  if (!root || !fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
    throw new Error('INVALID_ROOT');
  }
  const artists = [];
  let entries;
  try {
    entries = fs.readdirSync(root, { withFileTypes: true });
  } catch (err) {
    throw new Error('READ_FAILED: ' + err.message);
  }

  const artistDirs = entries
    .filter((e) => e.isDirectory() && !isHidden(e.name))
    .map((e) => e.name)
    .sort(collator.compare);

  for (const dirName of artistDirs) {
    const artistDir = path.join(root, dirName);
    let sub;
    try {
      sub = fs.readdirSync(artistDir, { withFileTypes: true });
    } catch {
      continue;
    }
    const files = sub.filter((e) => e.isFile()).map((e) => e.name);
    const imgFiles = files.filter(isImage).sort(collator.compare);
    const profileName = imgFiles.find((n) => /^profile\b/i.test(n)) || imgFiles[0] || null;

    const albums = [];
    const albumDirs = sub
      .filter((e) => e.isDirectory() && !isHidden(e.name))
      .map((e) => e.name)
      .sort(collator.compare);
    for (const albumDirName of albumDirs) {
      const album = scanAlbum(path.join(artistDir, albumDirName), albumDirName);
      if (album) albums.push(album);
    }
    if (albums.length === 0) continue;

    artists.push({
      id: artistDir,
      name: prettyArtist(dirName),
      folder: dirName,
      profileUrl: profileName ? toUrl(path.join(artistDir, profileName)) : null,
      albumCount: albums.length,
      trackCount: albums.reduce((n, a) => n + a.tracks.length, 0),
      albums,
    });
  }

  artists.sort((a, b) => collator.compare(a.name, b.name));

  return {
    root,
    scannedAt: Date.now(),
    artists,
    totalAlbums: artists.reduce((n, a) => n + a.albums.length, 0),
    totalTracks: artists.reduce((n, a) => n + a.trackCount, 0),
  };
}

// ---------- LRCLIB ----------
async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'RetroHifiPlayer/1.0.0 (Electron desktop player)' },
    signal: AbortSignal.timeout(9000),
  });
  if (!res.ok) return null;
  return res.json();
}

function pickBest(list, album, duration) {
  if (!Array.isArray(list) || list.length === 0) return null;
  let best = null;
  let bestScore = -1;
  for (const item of list) {
    let score = 0;
    if (item.syncedLyrics) score += 5;
    if (item.instrumental) score += 1;
    if (duration && item.duration && Math.abs(item.duration - duration) <= 2) score += 3;
    if (album && item.albumName && item.albumName.toLowerCase() === album.toLowerCase()) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best;
}

function nfc(value) {
  return String(value || '').normalize('NFC');
}

async function fetchLyrics({ artist, title, album, duration }) {
  try {
    const artistName = nfc(artist);
    const trackName = nfc(title);
    const albumName = nfc(album);
    const dur = duration && Number.isFinite(duration) ? Math.round(duration) : null;
    const candidates = [];

    const makeGet = (withAlbum) => {
      const params = new URLSearchParams({ artist_name: artistName, track_name: trackName });
      if (withAlbum && albumName) params.set('album_name', albumName);
      if (dur) params.set('duration', String(dur));
      return 'https://lrclib.net/api/get?' + params.toString();
    };

    // 1) exact lookup (with and without album)
    const exactA = await fetchJson(makeGet(true));
    if (exactA) candidates.push(exactA);
    if (albumName && !(exactA && exactA.syncedLyrics)) {
      const exactB = await fetchJson(makeGet(false));
      if (exactB) candidates.push(exactB);
    }

    // 2) search by track + artist
    let best = pickBest(candidates, albumName, dur);
    if (!best || !best.syncedLyrics) {
      const search = new URLSearchParams({ track_name: trackName, artist_name: artistName });
      const list = await fetchJson('https://lrclib.net/api/search?' + search.toString());
      const fromSearch = pickBest(list, albumName, dur);
      if (fromSearch) candidates.push(fromSearch);
      best = pickBest(candidates, albumName, dur);
    }

    // 3) last resort: search by track only
    if (!best || (!best.syncedLyrics && !best.plainLyrics)) {
      const search = new URLSearchParams({ track_name: trackName });
      const list = await fetchJson('https://lrclib.net/api/search?' + search.toString());
      const fromSearch = pickBest(list, albumName, dur);
      if (fromSearch) candidates.push(fromSearch);
      best = pickBest(candidates, albumName, dur);
    }

    const data = best;
    if (!data) return null;
    return {
      syncedLyrics: data.syncedLyrics || null,
      plainLyrics: data.plainLyrics || null,
      instrumental: !!data.instrumental,
      trackName: data.trackName || title,
      artistName: data.artistName || artist,
      albumName: data.albumName || album,
      duration: data.duration || null,
    };
  } catch (err) {
    return { error: String(err && err.message ? err.message : err) };
  }
}

// ---------- Window ----------
let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 720,
    icon: fs.existsSync(path.join(__dirname, 'build', 'icon.ico'))
      ? path.join(__dirname, 'build', 'icon.ico')
      : undefined,
    backgroundColor: '#140f0a',
    autoHideMenuBar: true,
    title: 'Retro Hi-Fi',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      backgroundThrottling: false,
    },
  });

  const smoke = process.env.RETRO_SMOKE === '1';
  if (smoke) {
    mainWindow.webContents.on('console-message', (event) => {
      console.log('[renderer]', event.message);
    });
    mainWindow.webContents.on('did-fail-load', (_e, code, desc) => {
      console.log('[did-fail-load]', code, desc);
    });
  }

  const query = {};
  if (smoke) {
    query.smoke = '1';
    if (process.env.RETRO_SMOKE_ROOT) query.root = process.env.RETRO_SMOKE_ROOT;
  }
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'), { query });

  if (smoke) {
    setTimeout(async () => {
      try {
        const shot = await mainWindow.webContents.capturePage();
        const file = path.join(require('os').tmpdir(), 'retro-smoke.png');
        fs.writeFileSync(file, shot.toPNG());
        console.log('[smoke] shot=' + file);
      } catch (err) {
        console.log('[smoke] shot failed: ' + err.message);
      }
      console.log('[smoke] done, closing');
      app.quit();
    }, 9000);
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

ipcMain.handle('library:choose', async () => {
  const res = await dialog.showOpenDialog(mainWindow, {
    title: 'Escolha a pasta de músicas',
    properties: ['openDirectory'],
  });
  if (res.canceled || !res.filePaths.length) return { canceled: true };
  const root = res.filePaths[0];
  try {
    const library = scanLibrary(root);
    return { canceled: false, library };
  } catch (err) {
    return { canceled: false, error: String(err.message || err) };
  }
});

ipcMain.handle('library:scan', async (_evt, root) => {
  try {
    return { library: scanLibrary(root) };
  } catch (err) {
    return { error: String(err.message || err) };
  }
});

ipcMain.handle('lyrics:get', async (_evt, payload) => {
  return fetchLyrics(payload || {});
});

app.whenReady().then(() => {
  app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
