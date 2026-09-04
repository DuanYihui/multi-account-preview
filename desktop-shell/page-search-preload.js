const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('pageSearchOverlay', {
  query: (text) => ipcRenderer.send('page-search-query', text),
  navigate: (forward) => ipcRenderer.send('page-search-navigate', forward),
  close: () => ipcRenderer.send('page-search-close'),
  onFocus: (callback) => ipcRenderer.on('page-search-focus', () => callback()),
  onReset: (callback) => ipcRenderer.on('page-search-reset', () => callback()),
  onResult: (callback) => ipcRenderer.on('page-search-result', (_event, result) => callback(result))
});
