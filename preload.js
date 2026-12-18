const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('retro', {
  chooseFolder: () => ipcRenderer.invoke('library:choose'),
  scanFolder: (root) => ipcRenderer.invoke('library:scan', root),
  getLyrics: (payload) => ipcRenderer.invoke('lyrics:get', payload),
});
