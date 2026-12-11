const { app, BrowserWindow, Menu, dialog } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({ width: 1400, height: 900, show: false, title: 'Print Desk', autoHideMenuBar: true });
  win.maximize();
  win.show();
  win.loadFile(path.join(__dirname, 'index.html'));
}

function setupAutoUpdate() {
  if (!app.isPackaged) return; // only when installed, not during development
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true; // installs quietly when the app is closed
  autoUpdater.on('update-downloaded', (info) => {
    dialog.showMessageBox({
      type: 'info',
      title: 'Update ready',
      message: 'Print Desk ' + info.version + ' has been downloaded.',
      detail: 'Restart now to use the new version, or it will install automatically next time you close the app.',
      buttons: ['Restart now', 'Later'],
      defaultId: 0,
      cancelId: 1
    }).then((r) => { if (r.response === 0) autoUpdater.quitAndInstall(); });
  });
  autoUpdater.on('error', () => {}); // no internet or no new release: stay quiet
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  check();
  setInterval(check, 4 * 60 * 60 * 1000); // and every 4 hours while open
}

Menu.setApplicationMenu(null);
app.whenReady().then(() => { createWindow(); setupAutoUpdate(); });
app.on('window-all-closed', () => app.quit());
