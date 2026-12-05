// Copyright (c) 2026 AllAzimuths
// Licensed under the MIT License. See LICENSE file for details.
const { app, BrowserWindow, Menu, shell, ipcMain } = require('electron');
const path = require('path');

const APP_VERSION = '1.0.0';
const APP_NAME = 'AA SCPリアルタイムコンバーター';

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    title: APP_NAME + ' v' + APP_VERSION,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.loadFile(path.join(__dirname, 'index.html'));

  // プレビュー内の target="_blank" リンク等は外部ブラウザで開く
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('mailto:')) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  // 終了確認は画面内モーダルで行う（ネイティブダイアログの警告音を避けるため）
  let closeConfirmed = false;
  let closeAsked = false;
  win.on('close', (e) => {
    if (closeConfirmed) return;
    e.preventDefault();
    if (win.webContents.isLoading() || closeAsked) return;
    closeAsked = true;
    win.webContents.send('confirm-close');
  });
  ipcMain.on('close-response', (ev, ok) => {
    if (ev.sender !== win.webContents) return;
    closeAsked = false;
    if (ok) {
      closeConfirmed = true;
      win.close();
    }
  });

  return win;
}

function buildMenu(win) {
  const template = [
    {
      label: 'ファイル',
      submenu: [
        { role: 'quit', label: '終了' }
      ]
    },
    {
      label: '表示',
      submenu: [
        { role: 'reload', label: '再読み込み' },
        { role: 'toggleDevTools', label: '開発者ツール' },
        { type: 'separator' },
        { role: 'resetZoom', label: 'ズームをリセット' },
        { role: 'zoomIn', label: '拡大' },
        { role: 'zoomOut', label: '縮小' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全画面表示' }
      ]
    },
    {
      label: 'ヘルプ',
      submenu: [
        {
          label: 'このソフトウェアについて',
          click: () => {
            if (!win.isDestroyed()) win.webContents.send('show-about');
          }
        }
      ]
    }
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  const win = createWindow();
  buildMenu(win);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
