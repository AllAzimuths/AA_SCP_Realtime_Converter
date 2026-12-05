// Copyright (c) 2026 AllAzimuths
// Licensed under the MIT License. See LICENSE file for details.
const { contextBridge, ipcRenderer } = require('electron');

// レンダラー側に必要最小限の窓口だけを公開する
contextBridge.exposeInMainWorld('appApi', {
  // メインプロセスからの終了確認要求を受け取る
  onConfirmClose: (cb) => ipcRenderer.on('confirm-close', cb),
  // 終了確認の回答（true: 終了する / false: 続ける）を返す
  closeResponse: (ok) => ipcRenderer.send('close-response', ok),
  // メニュー「このソフトウェアについて」の表示要求を受け取る
  onShowAbout: (cb) => ipcRenderer.on('show-about', cb)
});
