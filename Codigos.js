// かな道場 — versión COMPARTIDA (multiusuario)
// Cada persona guarda sus datos en SU propia cuenta de Google (UserProperties).
// El dueño del proyecto no puede ver los datos de nadie.
//
// Publicar como: Aplicación web → "Ejecutar como: el usuario que accede a la aplicación"
//                               → "Quién tiene acceso: cualquier usuario con una cuenta de Google"

const KANA = [["a","あ"],["i","い"],["u","う"],["e","え"],["o","お"],["ka","か"],["ki","き"],["ku","く"],["ke","け"],["ko","こ"],["sa","さ"],["shi / si","し"],["su","す"],["se","せ"],["so","そ"],["ta","た"],["chi / ti","ち"],["tsu / tu","つ"],["te","て"],["to","と"],["na","な"],["ni","に"],["nu","ぬ"],["ne","ね"],["no","の"],["ha","は"],["hi","ひ"],["fu / hu","ふ"],["he","へ"],["ho","ほ"],["ma","ま"],["mi","み"],["mu","む"],["me","め"],["mo","も"],["ya","や"],["yu","ゆ"],["yo","よ"],["ra","ら"],["ri","り"],["ru","る"],["re","れ"],["ro","ろ"],["wa","わ"],["wo / o","を"],["n","ん"],["ga","が"],["gi","ぎ"],["gu","ぐ"],["ge","げ"],["go","ご"],["za","ざ"],["ji / zi","じ"],["zu","ず"],["ze","ぜ"],["zo","ぞ"],["da","だ"],["ji / di","ぢ"],["zu / du","づ"],["de","で"],["do","ど"],["ba","ば"],["bi","び"],["bu","ぶ"],["be","べ"],["bo","ぼ"],["pa","ぱ"],["pi","ぴ"],["pu","ぷ"],["pe","ぺ"],["po","ぽ"],["kya","きゃ"],["kyu","きゅ"],["kyo","きょ"],["sha / sya","しゃ"],["shu / syu","しゅ"],["sho / syo","しょ"],["cha / tya","ちゃ"],["chu / tyu","ちゅ"],["cho / tyo","ちょ"],["nya","にゃ"],["nyu","にゅ"],["nyo","にょ"],["hya","ひゃ"],["hyu","ひゅ"],["hyo","ひょ"],["mya","みゃ"],["myu","みゅ"],["myo","みょ"],["rya","りゃ"],["ryu","りゅ"],["ryo","りょ"],["gya","ぎゃ"],["gyu","ぎゅ"],["gyo","ぎょ"],["ja / jya / zya","じゃ"],["ju / jyu / zyu","じゅ"],["jo / jyo / zyo","じょ"],["bya","びゃ"],["byu","びゅ"],["byo","びょ"],["pya","ぴゃ"],["pyu","ぴゅ"],["pyo","ぴょ"],["a","ア"],["i","イ"],["u","ウ"],["e","エ"],["o","オ"],["ka","カ"],["ki","キ"],["ku","ク"],["ke","ケ"],["ko","コ"],["sa","サ"],["shi / si","シ"],["su","ス"],["se","セ"],["so","ソ"],["ta","タ"],["chi / ti","チ"],["tsu / tu","ツ"],["te","テ"],["to","ト"],["na","ナ"],["ni","ニ"],["nu","ヌ"],["ne","ネ"],["no","ノ"],["ha","ハ"],["hi","ヒ"],["fu / hu","フ"],["he","ヘ"],["ho","ホ"],["ma","マ"],["mi","ミ"],["mu","ム"],["me","メ"],["mo","モ"],["ya","ヤ"],["yu","ユ"],["yo","ヨ"],["ra","ラ"],["ri","リ"],["ru","ル"],["re","レ"],["ro","ロ"],["wa","ワ"],["wo / o","ヲ"],["n","ン"],["ga","ガ"],["gi","ギ"],["gu","グ"],["ge","ゲ"],["go","ゴ"],["za","ザ"],["ji / zi","ジ"],["zu","ズ"],["ze","ゼ"],["zo","ゾ"],["da","ダ"],["ji / di","ヂ"],["zu / du","ヅ"],["de","デ"],["do","ド"],["ba","バ"],["bi","ビ"],["bu","ブ"],["be","ベ"],["bo","ボ"],["pa","パ"],["pi","ピ"],["pu","プ"],["pe","ペ"],["po","ポ"],["kya","キャ"],["kyu","キュ"],["kyo","キョ"],["sha / sya","シャ"],["shu / syu","シュ"],["sho / syo","ショ"],["cha / tya","チャ"],["chu / tyu","チュ"],["cho / tyo","チョ"],["nya","ニャ"],["nyu","ニュ"],["nyo","ニョ"],["hya","ヒャ"],["hyu","ヒュ"],["hyo","ヒョ"],["mya","ミャ"],["myu","ミュ"],["myo","ミョ"],["rya","リャ"],["ryu","リュ"],["ryo","リョ"],["gya","ギャ"],["gyu","ギュ"],["gyo","ギョ"],["ja / jya / zya","ジャ"],["ju / jyu / zyu","ジュ"],["jo / jyo / zyo","ジョ"],["bya","ビャ"],["byu","ビュ"],["byo","ビョ"],["pya","ピャ"],["pyu","ピュ"],["pyo","ピョ"]];

const METAS_ = [5, 10, 20, 30];
const AVISOS = {
  horaNoche: 20,                  // aviso si aún no cumples la meta y tienes una racha que proteger
  horaManana: 9,                  // aviso por varios días sin practicar
  diasInactivo: [3, 7, 14, 30]    // en qué días de inactividad se avisa (para no saturar)
};
const PREFIJO_ = 'かな道場 · ';

// ---------- etapas de aprendizaje ----------
// Las 208 tarjetas están en este orden: hiragana (básicos 46, dakuten 25, combinados 33) y luego katakana (igual).
// Cada etapa se desbloquea al "dominar" (racha de 3 aciertos o más) el UMBRAL_ de la etapa anterior.
const ETAPAS_ = [46, 71, 104, 150, 175, 208];   // fin (acumulado) de cada etapa
const UMBRAL_ = 0.8;
const VERSION_ = 2;                              // al subir este número se limpia el progreso de todos (una sola vez)

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Japonés')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ---------- almacenamiento por usuario ----------
function up_() { return PropertiesService.getUserProperties(); }
function jget_(k, fb) {
  try { var v = up_().getProperty(k); return v ? JSON.parse(v) : fb; } catch (e) { return fb; }
}
function lock_(fn) {
  var l = LockService.getUserLock();
  l.waitLock(15000);
  try { return fn(); } finally { l.releaseLock(); }
}

// ---------- zona horaria del usuario ----------
function tz_() { return up_().getProperty('tz') || Session.getScriptTimeZone() || 'UTC'; }
function hoy_() {
  try { return Utilities.formatDate(new Date(), tz_(), 'yyyy-MM-dd'); }
  catch (e) { return Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd'); }
}
/** La app lo llama al abrir, con la zona horaria del teléfono. */
function iniciar(tz) {
  if (up_().getProperty('ver') !== String(VERSION_)) {      // primera vez con esta versión: empieza de cero
    lock_(function () { limpiarTodo_(); up_().setProperty('ver', String(VERSION_)); });
  }
  if (typeof tz !== 'string' || !tz || tz.length > 64) return false;
  try { Utilities.formatDate(new Date(), tz, 'yyyy'); } catch (e) { return false; }
  if (up_().getProperty('tz') !== tz) {
    up_().setProperty('tz', tz);
    try { if (estadoAvisos()) activarAvisos(); } catch (e) {}   // reprograma los avisos a la hora local
  }
  return true;
}

// ---------- tarjetas y estadísticas ----------
function getCards() {
  var st = jget_('st', {});
  return KANA.map(function (p, i) {
    var s = st[p[1]] || [0, 0, 0];
    return { row: i + 2, a: p[0], b: p[1], ok: s[0] | 0, f: s[1] | 0, s: s[2] | 0 };
  });
}

function actAdd_(dr, da, dt) {          // devuelve [clave del mes, JSON actualizado]
  var h = hoy_(), mk = 'a:' + h.slice(0, 7), dd = h.slice(8), m = jget_(mk, {}), v = m[dd] || [0, 0, 0];
  m[dd] = [v[0] + dr, v[1] + da, v[2] + dt];
  return [mk, JSON.stringify(m)];
}

function recordResult(row, good) {
  return lock_(function () {
    var i = Number(row) - 2;
    if (!(i >= 0 && i < KANA.length)) return;
    var k = KANA[i][1], st = jget_('st', {}), v = st[k] || [0, 0, 0];
    st[k] = [good ? v[0] + 1 : v[0], good ? v[1] : v[1] + 1, good ? v[2] + 1 : 0];
    var u = actAdd_(1, good ? 1 : 0, 0), o = { st: JSON.stringify(st) };
    o[u[0]] = u[1];
    var lv0 = Number(up_().getProperty('lv')) || 0, lv = nivelCalc_(st, lv0);
    if (lv !== lv0) o.lv = String(lv);
    up_().setProperties(o, false);
    return { lv: lv, up: lv > lv0 };
  });
}

// ---------- niveles ----------
function etapaIdx_(i) { for (var e = 0; e < ETAPAS_.length; e++) if (i < ETAPAS_[e]) return e; return ETAPAS_.length - 1; }
function dominados_(st, e) {
  var ini = e ? ETAPAS_[e - 1] : 0, fin = ETAPAS_[e], n = 0;
  for (var i = ini; i < fin; i++) { var v = st[KANA[i][1]]; if (v && v[2] >= 3) n++; }
  return n;
}
function nivelCalc_(st, ini) {  // desde la etapa 'ini' (la ya desbloqueada), avanza mientras se domine el umbral
  var lv = Math.max(0, Math.min(Number(ini) || 0, ETAPAS_.length - 1));
  while (lv < ETAPAS_.length - 1) {
    var tam = ETAPAS_[lv] - (lv ? ETAPAS_[lv - 1] : 0);
    if (dominados_(st, lv) / tam >= UMBRAL_) lv++; else break;
  }
  return lv;
}
/** Estado de la ruta: nivel desbloqueado y si ya vio la bienvenida. */
function getEstado() {
  var st = jget_('st', {}), lv0 = Number(up_().getProperty('lv')) || 0, lv = nivelCalc_(st, lv0);
  if (lv !== lv0) up_().setProperty('lv', String(lv));
  return { lv: lv, intro: up_().getProperty('intro') === '1', umbral: UMBRAL_ };
}
function marcarIntro() { up_().setProperty('intro', '1'); return true; }

// ---------- empezar de cero ----------
function limpiarTodo_() {
  var P = up_(), all = P.getProperties();
  Object.keys(all).forEach(function (k) {
    if (k === 'st' || k === 'meta' || k === 'lv' || k === 'intro' || k.indexOf('a:') === 0) P.deleteProperty(k);
  });
}
/** Borra todo el progreso del usuario (estadísticas, actividad, meta y etapas). Los avisos y la zona horaria se conservan. */
function resetTodo() { lock_(function () { limpiarTodo_(); }); return true; }

function resetStats() { lock_(function () { up_().deleteProperty('st'); }); }

// ---------- actividad diaria y meta ----------
function registrarTrazo() {
  lock_(function () { var u = actAdd_(0, 0, 1); up_().setProperty(u[0], u[1]); });
}
function metaGuardada_() {
  var m = Number(up_().getProperty('meta'));
  return METAS_.indexOf(m) >= 0 ? m : null;
}
function metaServidor_() { return metaGuardada_() || 10; }
function guardarMeta(m) {
  m = Number(m);
  if (METAS_.indexOf(m) >= 0) up_().setProperty('meta', String(m));
}
function getActividad() {
  var all = up_().getProperties(), dias = [];
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('a:') !== 0) return;
    var ym = k.slice(2), m;
    try { m = JSON.parse(all[k]); } catch (e) { return; }
    Object.keys(m).forEach(function (d) { dias.push([ym + '-' + d, m[d][0] | 0, m[d][1] | 0, m[d][2] | 0]); });
  });
  dias.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  return { hoy: hoy_(), dias: dias.slice(-400), meta: metaGuardada_() };
}

// ---------- copia de seguridad ----------
function exportarDatos() {
  var all = up_().getProperties(), o = { v: 1, exp: new Date().toISOString(), st: jget_('st', {}), meta: metaGuardada_(), lv: Number(up_().getProperty('lv')) || 0, act: {} };
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('a:') === 0) { try { o.act[k.slice(2)] = JSON.parse(all[k]); } catch (e) {} }
  });
  return JSON.stringify(o);
}
function importarDatos(txt) {
  var bad = 'El texto no parece una copia válida de la app.';
  if (typeof txt !== 'string' || txt.length > 300000) throw new Error(bad);
  var o; try { o = JSON.parse(txt); } catch (e) { throw new Error(bad); }
  if (!o || o.v !== 1 || typeof o.st !== 'object' || o.st === null) throw new Error(bad);
  var valid = {}; KANA.forEach(function (p) { valid[p[1]] = 1; });
  var nn = function (x) { return typeof x === 'number' && isFinite(x) && x >= 0 && x < 1e6 ? Math.floor(x) : 0; };
  var st = {}, n = 0, act = {};
  Object.keys(o.st).forEach(function (k) {
    var v = o.st[k];
    if (valid[k] && Array.isArray(v) && v.length === 3) { st[k] = [nn(v[0]), nn(v[1]), nn(v[2])]; n++; }
  });
  if (o.act && typeof o.act === 'object') {
    Object.keys(o.act).forEach(function (ym) {
      var m = o.act[ym], mm = {};
      if (!/^\d{4}-\d{2}$/.test(ym) || !m || typeof m !== 'object') return;
      Object.keys(m).forEach(function (d) {
        var v = m[d];
        if (/^\d{2}$/.test(d) && Array.isArray(v) && v.length === 3) mm[d] = [nn(v[0]), nn(v[1]), nn(v[2])];
      });
      act[ym] = mm;
    });
  }
  var meta = METAS_.indexOf(Number(o.meta)) >= 0 ? Number(o.meta) : null;
  return lock_(function () {
    var P = up_(), all = P.getProperties();
    Object.keys(all).forEach(function (k) { if (k === 'st' || k === 'lv' || k.indexOf('a:') === 0) P.deleteProperty(k); });
    var w = { st: JSON.stringify(st) };
    Object.keys(act).forEach(function (ym) { w['a:' + ym] = JSON.stringify(act[ym]); });
    if (meta) w.meta = String(meta);
    var lvI = nivelCalc_(st, Math.max(0, Math.min(Math.floor(Number(o.lv)) || 0, ETAPAS_.length - 1)));
    w.lv = String(lvI); w.intro = '1';
    P.setProperties(w, false);
    return 'Copia restaurada: ' + n + ' kana y ' + Object.keys(act).length + ' meses de actividad.';
  });
}

// ---------- racha (misma lógica que la app) ----------
function shift_(s, n) { var p = s.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + n)).toISOString().slice(0, 10); }
function diff_(a, b) { var f = function (s) { var p = s.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]); }; return Math.round((f(b) - f(a)) / 86400000); }
function puntos_() {
  var a = getActividad(), pts = {};
  a.dias.forEach(function (r) { pts[r[0]] = (pts[r[0]] || 0) + r[1] + r[3]; });
  return { hoy: a.hoy, pts: pts };
}
function racha_(pts, hoy, meta) {
  var d = hoy, s = 0;
  if ((pts[d] || 0) < meta) d = shift_(d, -1);
  while ((pts[d] || 0) >= meta) { s++; d = shift_(d, -1); }
  return s;
}
function mejor_(pts, meta) {
  var ds = Object.keys(pts).filter(function (d) { return pts[d] >= meta; }).sort(), b = 0, r = 0, prev = null;
  ds.forEach(function (d) { r = prev && shift_(prev, 1) === d ? r + 1 : 1; prev = d; if (r > b) b = r; });
  return b;
}
function sinPracticar_(pts, hoy) {
  var ds = Object.keys(pts).filter(function (d) { return pts[d] > 0; }).sort();
  return ds.length ? diff_(ds[ds.length - 1], hoy) : null;
}

// ---------- avisos: eventos en el Calendar del propio usuario ----------
function notificar_(titulo, detalle, enMin) {
  var cal = CalendarApp.getDefaultCalendar(), ahora = new Date();
  cal.getEvents(new Date(ahora.getTime() - 7 * 864e5), ahora, { search: PREFIJO_ }).forEach(function (ev) {
    if (ev.getTitle().indexOf(PREFIJO_) === 0 && ev.getEndTime() < ahora) ev.deleteEvent();
  });
  var ini = new Date(ahora.getTime() + (enMin || 2) * 60000), fin = new Date(ini.getTime() + 10 * 60000);
  var url = ScriptApp.getService().getUrl();
  var ev = cal.createEvent(PREFIJO_ + titulo, ini, fin, { description: detalle + (url ? '\n\nAbrir la app: ' + url : '') });
  ev.removeAllReminders();
  ev.addPopupReminder(0);
  ev.setTransparency(CalendarApp.EventTransparency.TRANSPARENT);
  ev.setColor(CalendarApp.EventColor.RED);
}
function avisoNoche() {
  var e = puntos_(), meta = metaServidor_(), p = e.pts[e.hoy] || 0;
  if (p >= meta) return;
  var r = racha_(e.pts, e.hoy, meta);
  if (r < 1) return;
  notificar_('🔥 Racha de ' + r + (r === 1 ? ' día' : ' días') + ' en juego · hoy ' + p + '/' + meta,
    'Te faltan ' + (meta - p) + ' prácticas para mantener tu racha de ' + r + (r === 1 ? ' día' : ' días') + ' antes de que termine el día.\n頑張って!');
}
function avisoManana() {
  var e = puntos_(), meta = metaServidor_(), d = sinPracticar_(e.pts, e.hoy);
  if (d === null || AVISOS.diasInactivo.indexOf(d) < 0) return;
  var b = mejor_(e.pts, meta);
  notificar_('🌸 ' + d + ' días sin practicar · ¡vuelve al dōjō!',
    (b > 1 ? 'Tu mejor racha fue de ' + b + ' días. ' : '') + 'Con solo ' + meta + ' prácticas hoy empiezas una racha nueva.\n一歩ずつ。(Paso a paso.)');
}
function quitarActivadores_() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    var f = t.getHandlerFunction();
    if (f === 'avisoNoche' || f === 'avisoManana') ScriptApp.deleteTrigger(t);
  });
}
function estadoAvisos() {
  return ScriptApp.getProjectTriggers().some(function (t) { return ['avisoNoche', 'avisoManana'].indexOf(t.getHandlerFunction()) >= 0; });
}
function activarAvisos() {
  quitarActivadores_();
  var tz = tz_();
  ScriptApp.newTrigger('avisoNoche').timeBased().atHour(AVISOS.horaNoche).everyDays(1).inTimezone(tz).create();
  ScriptApp.newTrigger('avisoManana').timeBased().atHour(AVISOS.horaManana).everyDays(1).inTimezone(tz).create();
  return 'Avisos activados. Llegarán como notificaciones de Calendario: ~' + AVISOS.horaNoche +
    ':00 si aún no cumples la meta y tienes racha, y ~' + AVISOS.horaManana + ':00 tras ' +
    AVISOS.diasInactivo.join(', ') + ' días sin practicar.';
}
function desactivarAvisos() { quitarActivadores_(); return 'Avisos desactivados.'; }
function avisoDePrueba() {
  notificar_('✅ Aviso de prueba', 'Si ves esta notificación en tu teléfono, los avisos funcionan. 🎌', 1);
  return 'Listo: en 1 o 2 minutos debería aparecer una notificación de Calendario en tu teléfono.';
}


// ===== PALABRAS + KANJI (anexar al FINAL de Codigos.gs) =====
// Estas funciones repiten nombres de las de arriba a propósito: en JavaScript la última definición gana.
const PALABRAS_ = [["neko", "ねこ", "gato"], ["inu", "いぬ", "perro"], ["sakana", "さかな", "pescado"], ["sakura", "さくら", "cerezo (flor)"], ["mizu", "みず", "agua"], ["hon", "ほん", "libro"], ["kuruma", "くるま", "coche"], ["yama", "やま", "montaña"], ["umi", "うみ", "mar"], ["sora", "そら", "cielo"], ["hana", "はな", "flor"], ["hito", "ひと", "persona"], ["kitte", "きって", "sello postal"], ["zasshi", "ざっし", "revista"], ["gakkou / gakko", "がっこう", "escuela"], ["nikki", "にっき", "diario"], ["chotto", "ちょっと", "un poco"], ["okaasan / okasan", "おかあさん", "madre"], ["sensei", "せんせい", "maestro/a"], ["arigatou / arigato", "ありがとう", "gracias"], ["konnichiwa / konnichiha", "こんにちは", "hola"], ["shashin", "しゃしん", "foto"], ["ryouri / ryori", "りょうり", "cocina, comida"], ["byouin / byoin", "びょういん", "hospital"], ["terebi", "テレビ", "televisión"], ["rajio", "ラジオ", "radio"], ["kamera", "カメラ", "cámara"], ["hoteru", "ホテル", "hotel"], ["pan", "パン", "pan"], ["naifu", "ナイフ", "cuchillo"], ["piano", "ピアノ", "piano"], ["meron", "メロン", "melón"], ["banana", "バナナ", "banana"], ["nekutai", "ネクタイ", "corbata"], ["tenisu", "テニス", "tenis"], ["doa", "ドア", "puerta"], ["koohii / kohi", "コーヒー", "café"], ["takushii / takushi", "タクシー", "taxi"], ["biiru / biru", "ビール", "cerveza"], ["keeki / keki", "ケーキ", "pastel"], ["suupaa / supa", "スーパー", "supermercado"], ["nooto / noto", "ノート", "cuaderno"], ["sakkaa / sakka", "サッカー", "fútbol"], ["koppu", "コップ", "vaso"], ["beddo", "ベッド", "cama"], ["shatsu", "シャツ", "camisa"], ["juusu / jusu", "ジュース", "jugo"], ["chokoreeto / chokoreto", "チョコレート", "chocolate"]];
const KANJI_ = [["uno", "一", "on: ichi · kun: hito(tsu)"], ["dos", "二", "on: ni · kun: futa(tsu)"], ["tres", "三", "on: san · kun: mi(ttsu)"], ["cuatro", "四", "on: shi · kun: yon / yo(ttsu)"], ["cinco", "五", "on: go · kun: itsu(tsu)"], ["seis", "六", "on: roku · kun: mu(ttsu)"], ["siete", "七", "on: shichi · kun: nana(tsu)"], ["ocho", "八", "on: hachi · kun: ya(ttsu)"], ["nueve", "九", "on: kyuu / ku · kun: kokono(tsu)"], ["diez", "十", "on: juu · kun: too"], ["cien", "百", "on: hyaku · kun: -"], ["mil", "千", "on: sen · kun: chi"], ["sol / día", "日", "on: nichi, jitsu · kun: hi, ka"], ["luna / mes", "月", "on: getsu, gatsu · kun: tsuki"], ["fuego", "火", "on: ka · kun: hi"], ["agua", "水", "on: sui · kun: mizu"], ["árbol", "木", "on: moku · kun: ki"], ["oro / dinero", "金", "on: kin · kun: kane"], ["tierra", "土", "on: do · kun: tsuchi"], ["montaña", "山", "on: san · kun: yama"], ["río", "川", "on: sen · kun: kawa"], ["arrozal", "田", "on: den · kun: ta"], ["lluvia", "雨", "on: u · kun: ame"], ["cielo", "天", "on: ten · kun: ama"], ["persona", "人", "on: jin, nin · kun: hito"], ["boca", "口", "on: kou · kun: kuchi"], ["ojo", "目", "on: moku · kun: me"], ["mano", "手", "on: shu · kun: te"], ["pie / pierna", "足", "on: soku · kun: ashi"], ["oreja", "耳", "on: ji · kun: mimi"], ["fuerza", "力", "on: ryoku · kun: chikara"], ["hombre", "男", "on: dan · kun: otoko"], ["mujer", "女", "on: jo · kun: onna"], ["niño", "子", "on: shi · kun: ko"], ["grande", "大", "on: dai · kun: oo(kii)"], ["pequeño", "小", "on: shou · kun: chii(sai)"]];
const VOCAB_ = [["ohayou / ohayo", "おはよう", "buenos días"], ["konbanwa", "こんばんは", "buenas tardes / noches"], ["oyasumi", "おやすみ", "buenas noches (al dormir)"], ["sayounara / sayonara", "さようなら", "adiós"], ["sumimasen", "すみません", "disculpe / perdón"], ["gomennasai", "ごめんなさい", "lo siento"], ["doumo / domo", "どうも", "gracias (informal)"], ["hai", "はい", "sí"], ["iie / ie", "いいえ", "no"], ["onegaishimasu", "お願いします", "por favor · おねがいします"], ["itadakimasu", "いただきます", "frase antes de comer"], ["gochisousama / gochisosama", "ごちそうさま", "frase al terminar de comer"], ["taberu", "食べる", "comer · たべる"], ["nomu", "飲む", "beber · のむ"], ["miru", "見る", "ver · みる"], ["iku", "行く", "ir · いく"], ["kuru", "来る", "venir · くる"], ["kaeru", "帰る", "volver a casa · かえる"], ["kau", "買う", "comprar · かう"], ["yomu", "読む", "leer · よむ"], ["kaku", "書く", "escribir · かく"], ["hanasu", "話す", "hablar · はなす"], ["kiku", "聞く", "oír / escuchar · きく"], ["neru", "寝る", "dormir · ねる"], ["ookii / oki", "大きい", "grande · おおきい"], ["chiisai / chisai", "小さい", "pequeño · ちいさい"], ["atarashii / atarashi", "新しい", "nuevo · あたらしい"], ["furui", "古い", "viejo · ふるい"], ["takai", "高い", "alto / caro · たかい"], ["yasui", "安い", "barato · やすい"], ["nagai", "長い", "largo · ながい"], ["mijikai", "短い", "corto · みじかい"], ["omoi", "重い", "pesado · おもい"], ["karui", "軽い", "ligero · かるい"], ["oishii / oishi", "美味しい", "delicioso · おいしい"], ["omoshiroi", "面白い", "interesante / divertido · おもしろい"], ["hitotsu", "一つ", "uno (cosas) · ひとつ"], ["futatsu", "二つ", "dos (cosas) · ふたつ"], ["mittsu", "三つ", "tres (cosas) · みっつ"], ["yottsu", "四つ", "cuatro (cosas) · よっつ"], ["itsutsu", "五つ", "cinco (cosas) · いつつ"], ["muttsu", "六つ", "seis (cosas) · むっつ"], ["nanatsu", "七つ", "siete (cosas) · ななつ"], ["yattsu", "八つ", "ocho (cosas) · やっつ"], ["kokonotsu", "九つ", "nueve (cosas) · ここのつ"], ["hitori", "一人", "una persona · ひとり"], ["futari", "二人", "dos personas · ふたり"], ["sannin", "三人", "tres personas · さんにん"], ["kyou / kyo", "今日", "hoy · きょう"], ["ashita", "明日", "mañana · あした"], ["kinou / kino", "昨日", "ayer · きのう"], ["kesa", "今朝", "esta mañana · けさ"], ["konban", "今晩", "esta noche · こんばん"], ["mainichi", "毎日", "todos los días · まいにち"], ["maishuu / maishu", "毎週", "cada semana · まいしゅう"], ["raishuu / raishu", "来週", "la semana próxima · らいしゅう"], ["senshuu / senshu", "先週", "la semana pasada · せんしゅう"], ["kotoshi", "今年", "este año · ことし"], ["rainen", "来年", "el año próximo · らいねん"], ["gogo", "午後", "por la tarde (p. m.) · ごご"], ["kazoku", "家族", "familia · かぞく"], ["ani", "兄", "hermano mayor · あに"], ["ane", "姉", "hermana mayor · あね"], ["otouto / ototo", "弟", "hermano menor · おとうと"], ["imouto / imoto", "妹", "hermana menor · いもうと"], ["kodomo", "子供", "niño / hijo · こども"], ["otona", "大人", "adulto · おとな"], ["otoko no hito / otokonohito", "男の人", "hombre · おとこのひと"], ["onna no hito / onnanohito", "女の人", "mujer · おんなのひと"], ["tomodachi", "友達", "amigo · ともだち"], ["gakusei", "学生", "estudiante · がくせい"], ["watashi", "私", "yo · わたし"], ["gohan", "ご飯", "arroz / comida · ごはん"], ["niku", "肉", "carne · にく"], ["yasai", "野菜", "verdura · やさい"], ["kudamono", "果物", "fruta · くだもの"], ["tamago", "卵", "huevo · たまご"], ["gyuunyuu / gyunyu", "牛乳", "leche · ぎゅうにゅう"], ["ocha", "お茶", "té · おちゃ"], ["asagohan", "朝ご飯", "desayuno · あさごはん"], ["hirugohan", "昼ご飯", "almuerzo · ひるごはん"], ["bangohan", "晩ご飯", "cena · ばんごはん"], ["osake", "お酒", "alcohol / sake · おさけ"], ["tabemono", "食べ物", "comida · たべもの"], ["kaisha", "会社", "empresa · かいしゃ"], ["ginkou / ginko", "銀行", "banco · ぎんこう"], ["yuubinkyoku / yubinkyoku", "郵便局", "correos · ゆうびんきょく"], ["toshokan", "図書館", "biblioteca · としょかん"], ["kouen / koen", "公園", "parque · こうえん"], ["ie", "家", "casa · いえ"], ["heya", "部屋", "habitación · へや"], ["daidokoro", "台所", "cocina · だいどころ"], ["genkan", "玄関", "entrada de la casa · げんかん"], ["niwa", "庭", "jardín · にわ"], ["machi", "町", "pueblo / ciudad · まち"], ["michi", "道", "camino · みち"], ["atama", "頭", "cabeza · あたま"], ["kao", "顔", "cara · かお"], ["kami", "髪", "cabello · かみ"], ["karada", "体", "cuerpo · からだ"], ["ha", "歯", "diente · は"], ["hana", "鼻", "nariz · はな"], ["koe", "声", "voz · こえ"], ["byouki / byoki", "病気", "enfermedad · びょうき"], ["kusuri", "薬", "medicina · くすり"], ["kaze", "風邪", "resfriado · かぜ"], ["netsu", "熱", "fiebre · ねつ"], ["onaka", "お腹", "barriga / estómago · おなか"], ["tsukue", "机", "escritorio · つくえ"], ["isu", "椅子", "silla · いす"], ["kaban", "鞄", "bolso / mochila · かばん"], ["kasa", "傘", "paraguas · かさ"], ["kutsu", "靴", "zapatos · くつ"], ["tokei", "時計", "reloj · とけい"], ["megane", "眼鏡", "gafas · めがね"], ["saifu", "財布", "cartera · さいふ"], ["denwa", "電話", "teléfono · でんわ"], ["shinbun", "新聞", "periódico · しんぶん"], ["tegami", "手紙", "carta · てがみ"], ["kippu", "切符", "billete · きっぷ"], ["tenki", "天気", "tiempo (clima) · てんき"], ["yuki", "雪", "nieve · ゆき"], ["kaze", "風", "viento · かぜ"], ["kumo", "雲", "nube · くも"], ["hoshi", "星", "estrella · ほし"], ["mori", "森", "bosque · もり"], ["tori", "鳥", "pájaro · とり"], ["mushi", "虫", "insecto · むし"], ["atsui", "暑い", "caluroso (clima) · あつい"], ["samui", "寒い", "frío (clima) · さむい"], ["suzushii / suzushi", "涼しい", "fresco (clima) · すずしい"], ["atatakai", "暖かい", "templado · あたたかい"]];
const GRAM_ = [["です", "わたしは がくせい（　）。", "Yo soy estudiante. です cierra la frase afirmativa.", "です|か|を"], ["です", "これは ほん（　）。", "Esto es un libro.", "です|は|の"], ["か", "これは えんぴつ（　）。〔¿es un lápiz?〕", "¿Es un lápiz? か al final convierte la frase en pregunta.", "か|です|の"], ["ではありません", "わたしは せんせい（　）。〔no soy maestro〕", "No soy maestro. ではありません es el negativo de です.", "ではありません|です|ですか"], ["です", "やまださんは にほんじん（　）。〔Yamada es japonés〕", "Yamada es japonés.", "です|ではありません|か"], ["ではありません", "あれは くるま（　）。〔aquello no es un coche〕", "Aquello no es un coche.", "ではありません|です|か"], ["です", "あなたは がくせい（　）か。", "¿Eres estudiante? ですか = pregunta cortés.", "です|を|の"], ["です", "これは わたしの かさ（　）。", "Este es mi paraguas.", "です|が|に"], ["は", "わたし（　）がくせいです。", "Yo soy estudiante. は marca el tema de la frase y se lee «wa».", "は|を|に"], ["も", "わたしは がくせいです。たなかさん（　）がくせいです。〔Tanaka también〕", "Tanaka también. も reemplaza a は y significa «también».", "も|は|が"], ["は", "これ（　）わたしの ほんです。", "Este es mi libro.", "は|を|で"], ["も", "これは ほんです。それ（　）ほんです。〔eso también〕", "Eso también es un libro.", "も|は|か"], ["は", "きょう（　）あついです。", "Hoy hace calor. は presenta el tema: «en cuanto a hoy…».", "は|を|に"], ["も", "わたしは コーヒーを のみます。おちゃ（　）のみます。〔y también té〕", "Y también bebo té. も sustituye a を al decir «también».", "も|は|を"], ["も", "A: わたしは にほんじんです。B: わたし（　）にほんじんです。〔yo también〕", "Yo también soy japonés.", "も|は|を"], ["は", "やまだせんせい（　）にほんじんです。〔el profesor Yamada es japonés〕", "El profesor Yamada es japonés. Aquí es el tema, no «también».", "は|も|を"], ["の", "わたし（　）ほん〔mi libro〕", "Mi libro. A の B = el B de A.", "の|は|を"], ["の", "にほんご（　）せんせい〔profesor de japonés〕", "Profesor de japonés.", "の|が|で"], ["の", "これは たなかさん（　）かさです。", "Este es el paraguas de Tanaka.", "の|は|に"], ["の", "わたし（　）ともだち〔mi amigo〕", "Mi amigo.", "の|を|も"], ["の", "わたしは だいがく（　）がくせいです。〔soy estudiante universitario〕", "Soy estudiante de universidad. の también une categorías.", "の|は|に"], ["の", "それは だれ（　）かばんですか。〔¿de quién es ese bolso?〕", "¿De quién es ese bolso?", "の|は|が"], ["の", "にほん（　）くるま〔coche japonés〕", "Coche de Japón / coche japonés.", "の|で|は"], ["の", "これは せんせい（　）ほんです。〔este es el libro del profesor〕", "Este es el libro del profesor.", "の|を|に"], ["か", "これは ほん（　）。〔¿esto es un libro?〕", "¿Esto es un libro? か al final = pregunta.", "か|です|の"], ["これ", "（　）は ほんです。〔esto (cerca de mí)〕", "Esto es un libro. これ = cerca de quien habla.", "これ|それ|あれ"], ["あれ", "（　）は わたしの くるまです。〔aquello, allá lejos〕", "Aquel es mi coche. あれ = lejos de ambos.", "あれ|これ|それ"], ["それ", "A: これは なんですか。B: （　）は かさです。〔eso (cerca de ti)〕", "Eso es un paraguas. それ = cerca del oyente.", "それ|これ|あれ"], ["どれ", "（　）が いいですか。〔¿cuál es mejor?〕", "¿Cuál es mejor? どれ = «¿cuál?» entre varios.", "どれ|これ|なに"], ["どこ", "トイレは（　）ですか。〔¿dónde está el baño?〕", "¿Dónde está el baño? どこ = dónde.", "どこ|だれ|いつ"], ["だれ", "あの ひとは（　）ですか。〔¿quién es esa persona?〕", "¿Quién es esa persona? だれ = quién.", "だれ|なに|どこ"], ["なん", "これは（　）ですか。〔¿qué es esto?〕", "¿Qué es esto? なん / なに = qué.", "なん|だれ|どこ"], ["を", "ごはん（　）たべます。", "Como arroz. を marca el objeto directo.", "を|は|に"], ["を", "みず（　）のみます。", "Bebo agua.", "を|で|の"], ["を", "まいにち ほん（　）よみます。", "Leo libros todos los días.", "を|が|に"], ["のみます", "わたしは コーヒーを（　）。〔bebo café〕", "Bebo café. ます = forma cortés del presente y futuro.", "のみます|のみません|のみました"], ["たべません", "わたしは にくを（　）。〔no como carne〕", "No como carne. ません = negativo.", "たべません|たべます|たべました"], ["を", "てがみ（　）かきます。", "Escribo una carta.", "を|の|も"], ["ききます", "おんがくを（　）。〔escucho música〕", "Escucho música. きく = oír / escuchar.", "ききます|いきます|のみます"], ["みます", "あしたも テレビを（　）。〔mañana también veré la tele〕", "Mañana también veré la tele. ます sirve para presente y futuro.", "みます|みました|みません"], ["に", "がっこう（　）いきます。", "Voy a la escuela. に marca el destino.", "に|を|で"], ["に", "しちじ（　）おきます。〔me levanto a las 7〕", "Me levanto a las 7. に marca la hora exacta.", "に|で|を"], ["へ", "にほん（　）きます。〔viene a Japón〕", "Viene a Japón. へ también marca destino y se lee «e».", "へ|を|で"], ["に", "ともだち（　）あいます。〔me encuentro con un amigo〕", "Me encuentro con un amigo. に marca a quién.", "に|を|で"], ["に", "にちようび（　）かいものに いきます。〔el domingo voy de compras〕", "El domingo voy de compras.", "に|を|で"], ["に", "ここ（　）すわります。〔me siento aquí〕", "Me siento aquí.", "に|を|で"], ["に", "うち（　）かえります。〔vuelvo a casa〕", "Vuelvo a casa.", "に|を|で"], ["に", "なんじ（　）ねますか。〔¿a qué hora te acuestas?〕", "¿A qué hora te acuestas?", "に|を|で"], ["で", "としょかん（　）べんきょうします。", "Estudio en la biblioteca. で marca el lugar de la acción.", "で|に|を"], ["で", "バス（　）いきます。", "Voy en autobús. で marca el medio.", "で|を|が"], ["で", "レストラン（　）ごはんを たべます。", "Como en el restaurante.", "で|に|が"], ["で", "ペン（　）かきます。", "Escribo con bolígrafo.", "で|を|に"], ["で", "うち（　）テレビを みます。", "Veo la tele en casa.", "で|に|を"], ["で", "でんしゃ（　）かいしゃに いきます。", "Voy a la oficina en tren.", "で|を|も"], ["で", "にほんご（　）はなします。", "Hablo en japonés. で marca el idioma / la herramienta.", "で|を|が"], ["で", "こうえん（　）あそびます。", "Juego en el parque.", "で|に|を"], ["が", "ねこ（　）います。", "Hay un gato. が marca lo que existe.", "が|を|は"], ["が", "つくえの うえに ほん（　）あります。", "Hay un libro sobre el escritorio.", "が|を|で"], ["が", "わたしは いぬ（　）すきです。", "Me gustan los perros. すき usa が.", "が|を|で"], ["います", "ここに ひとが（　）。〔hay una persona〕", "Hay una persona. います = seres vivos.", "います|あります|ます"], ["あります", "かばんの なかに さいふが（　）。〔hay una billetera〕", "Hay una billetera. あります = cosas.", "あります|います|ません"], ["が", "わたしは コーヒー（　）すきです。", "Me gusta el café.", "が|を|に"], ["あります", "にわに はなが（　）。〔hay flores en el jardín〕", "Hay flores en el jardín. Las plantas usan あります.", "あります|います|いきます"], ["が", "へやに だれ（　）いますか。〔¿quién hay en la habitación?〕", "¿Quién hay en la habitación?", "が|を|で"], ["です", "この りんごは たかい（　）。〔esta manzana es cara〕", "Esta manzana es cara. Adjetivo い + です = forma cortés.", "です|だ|く"], ["ないです", "この ほんは あまり たかく（　）。〔este libro no es muy caro〕", "No es muy caro. い → くない: たかい → たかくない.", "ないです|です|ません"], ["な", "ゆうめい（　）ひと〔persona famosa〕", "Persona famosa. Los adjetivos な usan な antes del sustantivo.", "な|の|い"], ["な", "しずか（　）へやです。〔una habitación tranquila〕", "Una habitación tranquila.", "な|の|に"], ["ないです", "この かばんは やすく（　）。〔este bolso no es barato〕", "No es barato. やすい → やすくない.", "ないです|ません|でした"], ["ないです", "にほんごは むずかしく（　）。〔el japonés no es difícil〕", "El japonés no es difícil.", "ないです|ません|です"], ["です", "わたしの いぬは かわいい（　）。〔mi perro es lindo〕", "Mi perro es lindo.", "です|くです|なです"], ["な", "これは きれい（　）はなです。〔esta es una flor bonita〕", "Esta es una flor bonita. きれい es adjetivo な.", "な|の|い"], ["ました", "きのう ごはんを たべ（　）。〔comí ayer〕", "Comí ayer. ました = pasado.", "ました|ます|ません"], ["ませんでした", "きのうは がっこうに いき（　）。〔ayer no fui a la escuela〕", "Ayer no fui. ませんでした = pasado negativo.", "ませんでした|ません|ました"], ["ませんか", "いっしょに ごはんを たべ（　）。〔¿comemos juntos? (invitación)〕", "¿Quieres comer conmigo? ませんか invita con cortesía.", "ませんか|ませんでした|ました"], ["ましょう", "いっしょに かえり（　）。〔¡volvamos juntos a casa!〕", "¡Volvamos juntos! ましょう = propuesta.", "ましょう|ません|ました"], ["ました", "けさ なにを たべ（　）か。〔¿qué comiste esta mañana?〕", "¿Qué comiste esta mañana?", "ました|ましょう|ません"], ["ましょう", "あした いっしょに えいがを み（　）。〔¡veamos una película mañana!〕", "¡Veamos una película mañana!", "ましょう|ました|ません"], ["ました", "せんしゅう にほんに き（　）。〔vine a Japón la semana pasada〕", "Vine a Japón la semana pasada.", "ました|ます|ましょう"], ["ませんか", "コーヒーを のみ（　）か。〔¿quieres un café?〕", "¿Quieres un café?", "ませんか|ませんでした|ました"]];
const KANJI2_ = [["yen / círculo", "円", "on: en · kun: maru(i)"], ["diez mil", "万", "on: man, ban · kun: -"], ["año", "年", "on: nen · kun: toshi"], ["hora / tiempo", "時", "on: ji · kun: toki"], ["minuto / parte", "分", "on: fun, bun · kun: wa(keru)"], ["mitad", "半", "on: han · kun: naka(ba)"], ["ahora", "今", "on: kon, kin · kun: ima"], ["mediodía", "午", "on: go · kun: -"], ["antes / delante", "前", "on: zen · kun: mae"], ["después / detrás", "後", "on: go, kou · kun: ato, ushi(ro)"], ["intervalo / entre", "間", "on: kan, ken · kun: aida, ma"], ["cada", "毎", "on: mai · kun: -"], ["semana", "週", "on: shuu · kun: -"], ["día de la semana", "曜", "on: you · kun: -"], ["arriba", "上", "on: jou · kun: ue, a(geru)"], ["abajo", "下", "on: ka, ge · kun: shita, sa(geru)"], ["izquierda", "左", "on: sa · kun: hidari"], ["derecha", "右", "on: u, yuu · kun: migi"], ["centro / dentro", "中", "on: chuu · kun: naka"], ["fuera", "外", "on: gai, ge · kun: soto"], ["norte", "北", "on: hoku · kun: kita"], ["sur", "南", "on: nan · kun: minami"], ["este", "東", "on: tou · kun: higashi"], ["oeste", "西", "on: sei, sai · kun: nishi"], ["país", "国", "on: koku · kun: kuni"], ["estudiar", "学", "on: gaku · kun: mana(bu)"], ["escuela", "校", "on: kou · kun: -"], ["vida / nacer", "生", "on: sei, shou · kun: i(kiru), u(mareru)"], ["antes / anterior", "先", "on: sen · kun: saki"], ["nombre", "名", "on: mei · kun: na"], ["libro / origen", "本", "on: hon · kun: moto"], ["idioma", "語", "on: go · kun: kata(ru)"], ["hablar / charla", "話", "on: wa · kun: hanashi, hana(su)"], ["leer", "読", "on: doku · kun: yo(mu)"], ["escribir", "書", "on: sho · kun: ka(ku)"], ["oír / preguntar", "聞", "on: bun, mon · kun: ki(ku)"], ["ver", "見", "on: ken · kun: mi(ru)"], ["ir", "行", "on: kou, gyou · kun: i(ku)"], ["venir", "来", "on: rai · kun: ku(ru)"], ["salir", "出", "on: shutsu · kun: de(ru), da(su)"], ["entrar", "入", "on: nyuu · kun: hai(ru), i(reru)"], ["comer", "食", "on: shoku · kun: ta(beru)"], ["beber", "飲", "on: in · kun: no(mu)"], ["reunirse / encontrar", "会", "on: kai · kun: a(u)"], ["descansar", "休", "on: kyuu · kun: yasu(mu)"], ["estar de pie", "立", "on: ritsu · kun: ta(tsu)"], ["alto / caro", "高", "on: kou · kun: taka(i)"], ["barato / tranquilo", "安", "on: an · kun: yasu(i)"], ["nuevo", "新", "on: shin · kun: atara(shii)"], ["viejo (cosas)", "古", "on: ko · kun: furu(i)"], ["largo", "長", "on: chou · kun: naga(i)"], ["mucho", "多", "on: ta · kun: oo(i)"], ["poco", "少", "on: shou · kun: suko(shi)"], ["blanco", "白", "on: haku · kun: shiro(i)"], ["padre", "父", "on: fu · kun: chichi"], ["madre", "母", "on: bo · kun: haha"], ["amigo", "友", "on: yuu · kun: tomo"], ["qué", "何", "on: ka · kun: nani, nan"], ["espíritu / ánimo", "気", "on: ki · kun: -"], ["coche / vehículo", "車", "on: sha · kun: kuruma"], ["electricidad", "電", "on: den · kun: -"], ["tienda", "店", "on: ten · kun: mise"], ["flor", "花", "on: ka · kun: hana"], ["estación", "駅", "on: eki · kun: -"]];
KANA.push.apply(KANA, PALABRAS_);     // índices 208-255: palabras (etapas 7-10)
KANA.push.apply(KANA, KANJI_);        // índices 256-291: kanji (etapas 11-13)
KANA.push.apply(KANA, KANJI2_);       // índices 292-355: resto de los kanji del N5 (etapas 14-19)
KANA.push.apply(KANA, VOCAB_);        // índices 356-487: vocabulario del N5 (etapas 20-30)
KANA.push.apply(KANA, GRAM_);         // índices 488-567: gramática (10 lecciones × 8 ejercicios; pista aparte, no son etapas)
ETAPAS_.push(220, 232, 244, 256, 268, 280, 292, 306, 317, 328, 338, 346, 356, 368, 380, 392, 404, 416, 428, 440, 452, 464, 476, 488);   // deben coincidir con ETAPAS en Index.html

function getCards() {
  var st = jget_('st', {});
  return KANA.map(function (p, i) {
    var s = st[p[1]] || [0, 0, 0], o = { row: i + 2, a: p[0], b: p[1], ok: s[0] | 0, f: s[1] | 0, s: s[2] | 0 };
    if (i >= 488) { o.g = 1; o.gl = Math.floor((i - 488) / 8); o.o = p[3].split('|'); o.r = p[2]; } else if (i >= 356) { o.w = 1; o.v = 1; o.r = p[2]; } else if (i >= 256) { o.k = 1; o.r = p[2]; } else if (i >= 208) { o.w = 1; o.r = p[2]; }
    return o;
  });
}
// Columnas por etapa: 0 y 3 = básicos (10 columnas), 1 y 4 = dakuten (5), 2 y 5 = combinados (11).
var STG_ = [[5, 10, 15, 20, 25, 30, 35, 38, 43, 46], [5, 10, 15, 20, 25], [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33]];
var STG_BASE_ = [0, 46, 71, 104, 150, 175];          // inicio de cada etapa de kana
function colsCalc_(st, lv, prev) {   // columnas desbloqueadas por etapa: [e0..e5]. Nunca se vuelven a cerrar.
  var r = [];
  for (var s = 0; s < 6; s++) {
    var cuts = STG_[s % 3], base = STG_BASE_[s], n;
    if (Array.isArray(prev)) n = prev[s] | 0;
    else if (prev && typeof prev === 'object') n = (s === 0 ? prev.h : s === 3 ? prev.k : 1) | 0;   // formato antiguo {h,k}
    else n = 1;
    n = Math.max(1, n);
    if (lv > s) n = cuts.length;
    else if (lv === s) {
      while (n < cuts.length) {
        var a = base + (n > 1 ? cuts[n - 2] : 0), z = base + cuts[n - 1], d = 0;
        for (var i = a; i < z; i++) { var v = st[KANA[i][1]]; if (v && v[2] >= 3) d++; }
        if (d / (z - a) >= UMBRAL_) n++; else break;
      }
    }
    r.push(n);
  }
  return r;
}
function colsActualizar_(st, lv) {
  var prev = jget_('cols', null), r = colsCalc_(st, lv, prev);
  if (JSON.stringify(r) !== JSON.stringify(prev)) up_().setProperty('cols', JSON.stringify(r));
  return r;
}
var XP_GRACIA_ = 2, XP_DECAIMIENTO_ = 25;   // días de gracia sin practicar y XP que se pierden por cada día más
function xpCalc_() {
  // XP = ganancias − pérdidas, recorriendo la actividad día a día (así entra sola en la copia de seguridad):
  //   +10 por acierto, +15 por kana trazado, +30 por día con 10 prácticas, −5 por fallo,
  //   −25 por cada día sin practicar pasados 2 de gracia. Nunca baja de 0 (nivel mínimo 1).
  var all = up_().getProperties(), days = [];
  Object.keys(all).forEach(function (k) {
    if (k.indexOf('a:') !== 0) return;
    var m; try { m = JSON.parse(all[k]); } catch (e) { return; }
    Object.keys(m).forEach(function (d) { var v = m[d]; days.push([k.slice(2) + '-' + d, v[0] | 0, v[1] | 0, v[2] | 0]); });
  });
  days.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  var xp = 0, prev = null;
  days.forEach(function (x) {
    if (prev) { var gap = diff_(prev, x[0]) - 1; if (gap > XP_GRACIA_) xp = Math.max(0, xp - (gap - XP_GRACIA_) * XP_DECAIMIENTO_); }
    xp = Math.max(0, xp + 10 * x[2] + 15 * x[3] + ((x[1] + x[3]) >= 10 ? 30 : 0) - 5 * (x[1] - x[2]));
    prev = x[0];
  });
  if (prev) { var g2 = diff_(prev, hoy_()) - 1; if (g2 > XP_GRACIA_) xp = Math.max(0, xp - (g2 - XP_GRACIA_) * XP_DECAIMIENTO_); }
  return xp;
}
var GRAM_BASE_ = 488, GRAM_N_ = 10, GRAM_K_ = 8;
function gramCalc_(st, lv, prev) {   // lecciones de gramática desbloqueadas: la 1 al completar los kana; cada una se abre al dominar 7 de 8 de la anterior
  var n = Math.max(0, prev | 0);
  if (lv >= 6 && n < 1) n = 1;
  while (n >= 1 && n < GRAM_N_) {
    var a = GRAM_BASE_ + (n - 1) * GRAM_K_, d = 0;
    for (var i = a; i < a + GRAM_K_; i++) { var v = st[KANA[i][1]]; if (v && v[2] >= 3) d++; }
    if (d / GRAM_K_ >= UMBRAL_) n++; else break;
  }
  return n;
}
function gramActualizar_(st, lv) {
  var prev = Number(up_().getProperty('gl')) || 0, r = gramCalc_(st, lv, prev);
  if (r !== prev) up_().setProperty('gl', String(r));
  return r;
}
function marcarGram(n) { n = Number(n); if (!(n >= 0 && n <= GRAM_N_)) return false; var c = Number(up_().getProperty('gseen')) || 0; up_().setProperty('gseen', String(Math.max(c, n))); return true; }
function getEstado() {
  var st = jget_('st', {}), lv0 = Number(up_().getProperty('lv')) || 0, lv = nivelCalc_(st, lv0);
  if (lv !== lv0) up_().setProperty('lv', String(lv));
  var intro = up_().getProperty('intro') === '1', cols = colsActualizar_(st, lv), cs = jget_('cseen', null);
  if (!Array.isArray(cs)) {   // primera vez (o formato antiguo {h,k}): lo ya desbloqueado se da por visto
    var old = cs;
    cs = STG_.concat(STG_).map(function (c, s) {
      if (lv > s) return STG_[s % 3].length;
      if (old && typeof old === 'object') return s === 0 ? (old.h | 0) : s === 3 ? (old.k | 0) : 0;
      return (intro && s === lv) ? cols[s] : 0;
    });
    up_().setProperty('cseen', JSON.stringify(cs));
  }
  return { lv: lv, intro: intro, kintro: up_().getProperty('kintro') === '1', wintro: up_().getProperty('wintro') === '1', vintro: up_().getProperty('vintro') === '1',
           umbral: UMBRAL_, cols: cols, cseen: cs, xp: xpCalc_(), bd: jget_('bd', null),
           gl: gramActualizar_(st, lv), gseen: Number(up_().getProperty('gseen')) || 0 };
}
function recordResult(row, good) {
  return lock_(function () {
    var i = Number(row) - 2;
    if (!(i >= 0 && i < KANA.length)) return;
    var k = KANA[i][1], st = jget_('st', {}), v = st[k] || [0, 0, 0];
    st[k] = [good ? v[0] + 1 : v[0], good ? v[1] : v[1] + 1, good ? v[2] + 1 : 0];
    var u = actAdd_(1, good ? 1 : 0, 0), o = { st: JSON.stringify(st) };
    o[u[0]] = u[1];
    var lv0 = Number(up_().getProperty('lv')) || 0, lv = nivelCalc_(st, lv0);
    if (lv !== lv0) o.lv = String(lv);
    var cols = colsCalc_(st, lv, jget_('cols', null));
    o.cols = JSON.stringify(cols);
    var gl = gramCalc_(st, lv, Number(up_().getProperty('gl')) || 0);
    o.gl = String(gl);
    up_().setProperties(o, false);
    return { lv: lv, up: lv > lv0, cols: cols, gl: gl };
  });
}
function marcarCol(s, n) {
  s = Number(s); n = Number(n);
  if (!(s >= 0 && s <= 5) || !(n >= 0 && n <= 11)) return false;
  var cs = jget_('cseen', null); if (!Array.isArray(cs)) cs = [0, 0, 0, 0, 0, 0];
  cs[s] = Math.max(cs[s] | 0, n);
  up_().setProperty('cseen', JSON.stringify(cs)); return true;
}
function marcarLogros(l) {
  if (!Array.isArray(l) || l.length > 60) return false;
  l = l.filter(function (x) { return typeof x === 'string' && x.length <= 20; });
  up_().setProperty('bd', JSON.stringify(l)); return true;
}
function marcarKIntro() { up_().setProperty('kintro', '1'); return true; }
function marcarWIntro() { up_().setProperty('wintro', '1'); return true; }
function marcarVIntro() { up_().setProperty('vintro', '1'); return true; }
function limpiarTodo_() {
  var P = up_(), all = P.getProperties();
  Object.keys(all).forEach(function (k) {
    if (['st', 'meta', 'lv', 'intro', 'kintro', 'wintro', 'vintro', 'gl', 'gseen', 'cols', 'cseen', 'bd'].indexOf(k) >= 0 || k.indexOf('a:') === 0) P.deleteProperty(k);
  });
}
