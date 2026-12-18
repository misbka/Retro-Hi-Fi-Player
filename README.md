# Retro Hi-Fi Player

![](https://i.ibb.co/HpPS0mQf/03-player-visao-geral.png)

A retro micro system style music player built with Electron. It plays music from your own folder, shows album inserts (encartes), spins an animated CD, and includes an equalizer, themes, languages, and synced lyrics from [LRCLIB](https://lrclib.net).

![Electron](https://img.shields.io/badge/Electron-37-47848F?logo=electron&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## Features

- **Library from folders** – pick a folder with artist folders; the app reads artists, albums, covers, inserts, and tracks.
- **Album deck** – spinning CD, album cover in a sleeve, seek bar, volume, mute, shuffle, repeat, and playback speed. Opening an album starts playback of its first track automatically.
- **Insert viewer (encartes)** – next/previous image, zoom, rotate 90°, pan by drag, reset, fit to screen, and fullscreen image view.
- **Equalizer** – 10 bands (31 Hz to 16 kHz) with presets (Flat, Rock, Pop, Bass, Vocal, Retro) plus a custom setting.
- **Spectrum analyzer** – LED bar visualizer driven by Web Audio.
- **Synced lyrics** – fetched from LRCLIB and highlighted in time with the music.
- **Languages** – Português (Brasil), English, Español.
- **Themes** – Amber, Silver, Green, Crimson, Violet.
- **Refresh and change folder** – reload the library or pick another music folder at any time. Settings and last folder are saved.
- **Keyboard shortcuts** – full keyboard control and a help panel (press `?`).

## Folder layout

```
music-root/
├── Artist Name/
│   ├── profile.jpg              (artist photo, optional: any profile.* or first image)
│   ├── Album Name/
│   │   ├── cover.jpg            (album cover, optional: cover.*, front.*, folder.*)
│   │   ├── 01 - Track one.mp3
│   │   ├── 02 - Track two.flac
│   │   └── 03 - insert.jpg      (extra images become album inserts)
│   └── Another Album/
│       └── ...
└── Another Artist/
    └── ...
```

Supported audio formats: MP3, FLAC, WAV, M4A, AAC, OGG, OPUS, WMA.

Notes on missing images:

- The album cover is always the first image in the insert viewer. The other images come after it.
- The app looks for the cover in this order: `cover.*`, `front.*`, `folder.*`, then the first image in the album folder.
- If an artist has no `profile` image, the app uses the first image in the artist folder, or shows initials.

## Getting started

### Requirements

- [Node.js](https://nodejs.org) 18 or newer
- npm

### Install and run

```bash
npm install
npm start
```

On first launch, click **Choose music folder** and select the folder that contains your artist folders.

If Electron does not download its binary during `npm install` (for example, when install scripts are blocked), install it manually:

```bash
node node_modules/electron/install.js
```

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / pause |
| `N` | Next track |
| `B` | Previous track |
| `←` / `→` | Seek −5 s / +5 s |
| `Shift` + `←` / `→` | Seek −30 s / +30 s |
| `↑` / `↓` | Volume +5% / −5% |
| `M` | Mute / unmute |
| `S` | Shuffle on / off |
| `R` | Repeat mode (off → all → one) |
| `[` / `]` | Playback speed down / up |
| `,` / `.` | Previous / next insert image |
| `T` | Rotate insert 90° |
| `+` / `-` | Zoom in / out |
| Double-click | Fit image to screen |
| `0` | Fit insert to screen |
| `F` | Fullscreen insert |
| `L` | Show / hide lyrics panel |
| `/` | Search tracks |
| `?` | Show shortcuts |
| `Esc` | Close dialog / exit fullscreen |

## Lyrics

Lyrics come from the free [LRCLIB](https://lrclib.net) API. The app searches by track title, artist, and album. It needs an internet connection to fetch lyrics. The search runs in the main process, so no API key or proxy is needed.

## Build installers

The app uses [electron-builder](https://www.electron.build) to make installers.

```bash
# unpacked app folder, no installer (fast check)
npm run pack

# installers for the current operating system
npm run dist

# installers for one specific operating system
npm run dist:win
npm run dist:linux
npm run dist:mac
```

Output goes to the `dist/` folder:

| OS | Files |
| --- | --- |
| Windows | NSIS installer (`Retro Hi-Fi Setup 1.0.0.exe`) and portable `.exe` |
| Linux | `.AppImage` |
| macOS | `.dmg` |

Notes:

- Build on the target OS. For example, build the Windows installer on Windows.
- The first `npm run dist` downloads the packaging tools (about 100 MB). This needs internet.
- The app icon is `build/icon.ico` (Windows), `build/icon.png` (Linux), and `build/icon.icns` (macOS). To change it, replace these files and rebuild. `build/icon.png` is the 512×512 source image.
- The build only includes `main.js`, `preload.js`, `renderer/`, and `package.json`. Your music, reference images, and `prompt.txt` are not included.

## Project structure

```
main.js              Electron main process: window, library scan, LRCLIB lookup
preload.js           Safe bridge between the renderer and main process
renderer/
  index.html         App markup
  styles.css         Themes and layout
  app.js             Player logic, audio graph, equalizer, viewer, lyrics, i18n
  build/
    icon.ico           Windows application icon
    icon.png           Linux application icon (512×512)
package.json         Scripts, dependencies, and electron-builder config
```

## License

MIT
"# Retro-Hi-Fi-Player" 
