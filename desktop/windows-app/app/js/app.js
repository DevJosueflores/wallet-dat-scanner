const { ipcRenderer } = require('electron');
let lastResults = [];

const $ = (id) => document.getElementById(id);
const fmtSize = (n) => n >= 1073741824 ? (n / 1073741824).toFixed(2) + ' GB'
  : n >= 1048576 ? (n / 1048576).toFixed(2) + ' MB'
  : n >= 1024 ? (n / 1024).toFixed(1) + ' KB' : n + ' B';

function render(rows) {
  $('count').textContent = rows.length;
  $('save').disabled = rows.length === 0;
  $('results').innerHTML = rows.length ? rows.map(r =>
    `<tr><td>${r.path}</td><td>${fmtSize(r.size)}</td><td>${new Date(r.modified).toLocaleString('pt-BR')}</td></tr>`
  ).join('') : '<tr><td colspan="3" class="muted">Nenhum wallet.dat encontrado.</td></tr>';
}

$('pick').onclick = async () => {
  const folder = await ipcRenderer.invoke('choose-folder');
  if (folder) $('roots').value += ( $('roots').value.trim() ? '\n' : '') + folder;
};
$('scan').onclick = async () => {
  const roots = $('roots').value.split('\n').map(s => s.trim()).filter(Boolean);
  if (!roots.length) return;
  $('status').textContent = 'Escaneando…';
  $('scan').disabled = true;
  try {
    lastResults = await ipcRenderer.invoke('scan', roots);
    render(lastResults);
    $('status').textContent = lastResults.length
      ? `${lastResults.length} arquivo(s) encontrado(s).` : 'Nenhum arquivo encontrado.';
  } finally { $('scan').disabled = false; $('progress').textContent = ''; }
};
$('save').onclick = async () => {
  const p = await ipcRenderer.invoke('save-csv', lastResults);
  if (p) $('status').textContent = 'Salvo em ' + p;
};
ipcRenderer.on('scan-progress', (_e, n) => { $('progress').textContent = `Encontrados até agora: ${n}`; });
