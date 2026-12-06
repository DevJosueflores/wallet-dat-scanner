const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs');
const path = require('path');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 980,
    height: 720,
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

// Varredura local, só lista arquivos chamados wallet.dat.
// Não abre, não lê o conteúdo, não descriptografa e não extrai chaves.
async function scanDir(dir, results, onProgress) {
  let entries;
  try {
    entries = await fs.promises.readdir(dir, { withFileTypes: true });
  } catch { return; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      const lower = entry.name.toLowerCase();
      if (lower === '$recycle.bin' || lower === 'system volume information') continue;
      await scanDir(full, results, onProgress);
    } else if (entry.name.toLowerCase() === 'wallet.dat') {
      try {
        const st = await fs.promises.stat(full);
        results.push({ path: full, size: st.size, modified: st.mtime.toISOString() });
        onProgress(results.length);
      } catch {}
    }
  }
}

ipcMain.handle('choose-folder', async () => {
  const r = await dialog.showOpenDialog(win, { properties: ['openDirectory'] });
  return r.canceled ? null : r.filePaths[0];
});

ipcMain.handle('scan', async (_e, roots) => {
  const results = [];
  for (const root of roots) {
    await scanDir(root, results, (n) => win.webContents.send('scan-progress', n));
  }
  return results;
});

ipcMain.handle('save-csv', async (_e, rows) => {
  const r = await dialog.showSaveDialog(win, { defaultPath: 'wallet-dat-encontrados.csv' });
  if (r.canceled) return null;
  const lines = ['caminho;tamanho_bytes;modificado_em',
    ...rows.map(x => `"${x.path.replace(/"/g, '""')}";${x.size};${x.modified}`)];
  await fs.promises.writeFile(r.filePath, lines.join('\n'), 'utf8');
  return r.filePath;
});
