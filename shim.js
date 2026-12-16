/* shim.js — emula Apps Script en el navegador (progreso guardado en localStorage).
   Debe cargarse ANTES de Codigos.js */
var _mem = null;
function _load() { try { return JSON.parse(localStorage.getItem('jp_data') || '{}'); } catch (e) { return _mem || {}; } }
function _save(o) { _mem = o; try { localStorage.setItem('jp_data', JSON.stringify(o)); } catch (e) {} }

var PropertiesService = { getUserProperties: function () { return {
  getProperty: function (k) { var o = _load(); return k in o ? o[k] : null; },
  getProperties: function () { return Object.assign({}, _load()); },
  setProperty: function (k, v) { var o = _load(); o[k] = String(v); _save(o); },
  setProperties: function (p, d) { var o = d ? {} : _load(); for (var k in p) o[k] = String(p[k]); _save(o); },
  deleteProperty: function (k) { var o = _load(); delete o[k]; _save(o); }
}; } };
var LockService = { getUserLock: function () { return { waitLock: function () {}, releaseLock: function () {} }; } };
var Session = { getScriptTimeZone: function () { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } };
var Utilities = { formatDate: function (d, tz, f) {
  var p = {}; new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
  return f === 'yyyy' ? p.year : p.year + '-' + p.month + '-' + p.day;
} };
window.ROWH = 'あかさたなはまやらわ';   // columnas del hiragana (usada en la bienvenida)
var ScriptApp = { getProjectTriggers: function () { return []; } };

// Al cargar la página: quitar avisos de Google y añadir copia en archivo
window.addEventListener('load', function () {
  renderAvisos = function () {};
  var _rb = renderBackup;
  renderBackup = function (R) {
    _rb(R);
    var B = R.lastChild, ta = B.querySelector('textarea'), ms = B.querySelector('.mut:last-child');
    var row = document.createElement('div'); row.className = 'row';
    var d = document.createElement('button'); d.textContent = '⬇ Descargar archivo';
    d.onclick = function () {
      var blob = new Blob([exportarDatos()], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'japones-progreso-' + hoy_() + '.json'; document.body.append(a); a.click(); a.remove();
    };
    var u = document.createElement('button'); u.textContent = '⬆ Cargar archivo';
    var f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.style.display = 'none';
    u.onclick = function () { f.click(); };
    f.onchange = function () {
      var r = new FileReader();
      r.onload = function () { ta.value = r.result; if (ms) ms.textContent = 'Archivo cargado. Pulsa «Restaurar».'; };
      if (f.files[0]) r.readAsText(f.files[0]);
    };
    row.append(d, u, f); B.insertBefore(row, ta.nextSibling);
  };
});
