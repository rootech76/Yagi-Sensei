/* mejoras.js — Bloques A y B: bienvenida y pantalla de cada columna.
   Se carga al final de index.html, después de todos los demás scripts. */
(function () {
  const S = (c, k) => `<span class="${k}">${c}</span>`;

  // ---------- Bienvenida (A1–A5) ----------
  function paginasBienvenida() {
    const pct = Math.round(UMBRAL * 100);
    const cols = [...'あかさたなはまやらわ'].map(c => `<span class="chp">${c}行</span>`).join('');
    return [
      // A1 · Tres sistemas de escritura
      `<div class="mc"><div class="mcl">${cabra('ok')}</div><div class="bub">¡Hola! Soy <b>Yagi-sensei</b> (ヤギ先生) 🐐<br>Voy a enseñarte a leer japonés desde cero, paso a paso.<br>Lo primero que debes saber: el japonés se escribe con <b>tres sistemas</b> a la vez.</div></div>` +
      `<div class="pan p-hi"><span class="big">ひらがな</span><h4>1 · Hiragana</h4><p>Son 46 sonidos básicos con formas redondeadas. Escribe las palabras japonesas y las partes gramaticales de la frase. Es lo primero que aprenderás. Ejemplo: <b>さくら</b> (<i>sakura</i>) = cerezo.</p></div>` +
      `<div class="pan p-ka"><span class="big">カタカナ</span><h4>2 · Katakana</h4><p>Tiene los mismos sonidos que el hiragana, pero con formas más angulosas. Se usa sobre todo para palabras que vienen de otros idiomas y para nombres extranjeros. Ejemplo: <b>コーヒー</b> (<i>koohii</i>) = café.</p></div>` +
      `<div class="pan p-kj"><span class="big">漢字</span><h4>3 · Kanji</h4><p>Son caracteres que llegaron de China. Cada uno representa una <b>idea</b>, no solo un sonido. Ejemplos: <b>日</b> (sol, día) y <b>山</b> (montaña). Se aprenden poco a poco; llegarán más adelante.</p></div>`,

      // A2 · Cómo se combinan
      `<div class="mc"><div class="mcl">${cabra('piensa')}</div><div class="bub">En un texto real, los tres sistemas aparecen <b>mezclados</b>. Mira esta frase:</div></div>` +
      `<div class="pan"><div class="sen">${S('私','s-kan')}${S('は','s-hir')}${S('コーヒー','s-kat')}${S('を','s-hir')}${S('飲','s-kan')}${S('みます','s-hir')}</div>` +
      `<div class="leg">${S('■ Kanji','s-kan')}${S('■ Hiragana','s-hir')}${S('■ Katakana','s-kat')}</div>` +
      `<p style="text-align:center;margin:6px 0 0"><i>Watashi wa koohii o nomimasu</i> = «Yo tomo café»</p></div>` +
      `<div class="pan"><h4>Así se reparten el trabajo</h4>` +
      `<p><b>Kanji:</b> el significado principal de las palabras (私 = yo, 飲 = tomar, beber).</p>` +
      `<p><b>Hiragana:</b> las partículas (は, を) y las terminaciones de los verbos (みます).</p>` +
      `<p><b>Katakana:</b> las palabras de otros idiomas (コーヒー = café).</p></div>` +
      `<p class="mut">Una curiosidad: en japonés normal las palabras <b>no se separan con espacios</b>. En la app a veces las separaremos para ayudarte.</p>` +
      `<p class="mut">Por eso empezamos por los <b>kana</b> (así se llama en conjunto al hiragana y al katakana): con ellos puedes leer cualquier palabra escrita en kana. Los kanji vienen después. Y el <b>romaji</b> (las letras latinas) será solo un apoyo al principio.</p>`,

      // A3 · Cómo suenan
      `<div class="mc"><div class="mcl">${cabra('ok')}</div><div class="bub">Buena noticia: los kana se pronuncian de forma muy <b>regular</b>. Cada uno representa un sonido y casi siempre suena igual.</div></div>` +
      `<div class="pan p-hi"><h4>Las 5 vocales</h4><p><b>a · i · u · e · o</b>. Se parecen mucho a las del español: a (casa), i (sí), u (uno), e (mesa), o (foco). Pronuncia cada una de forma clara y corta, siempre igual.</p></div>` +
      `<div class="pan"><h4>Consonante + vocal</h4><p>Casi todos los kana son una consonante seguida de una vocal: か = <b>k</b> + <b>a</b> = <i>ka</i>. Por eso se aprenden en grupos: か き く け こ = <i>ka ki ku ke ko</i>. Unos pocos se escriben de forma especial en romaji, como し = <i>shi</i>, ち = <i>chi</i>, つ = <i>tsu</i> y ふ = <i>fu</i>. Los verás cuando lleguen.</p></div>` +
      `<div class="pan p-kj"><h4>Dos cuidados si hablas español</h4>` +
      `<p>La <b>r</b> japonesa (ら り る れ ろ) es suave, como la de «pero». No es la «rr» de «perro» ni una «l».</p>` +
      `<p><b>ga, gi, gu, ge, go</b> (が ぎ ぐ げ ご) suenan siempre como la «g» de «gato»: <i>gi</i> se dice «gui» y <i>ge</i> se dice «gue», nunca como una jota.</p></div>` +
      `<p class="mut">Hay unas pocas excepciones que aprenderemos a su tiempo: las partículas は, へ y を, la pequeña pausa っ y las vocales largas.</p>` +
      `<p class="mut">El <b>romaji</b> es una muleta: te da una idea aproximada del sonido, pero no es exacto. La meta es que leas los kana directamente, sin pasar por las letras latinas.</p>`,

      // A4 · El camino
      `<div class="mc"><div class="mcl">${cabra('feliz')}</div><div class="bub">Vamos a empezar por el <b>hiragana</b>, <b>columna por columna</b>.</div></div>` +
      `<div class="pan"><p>Una <b>columna</b> es un grupo de kana que comparten la misma consonante. Por ejemplo, la columna か: か き く け こ.</p></div>` +
      `<div class="chps">${cols}</div>` +
      `<div class="pan"><p>Son 10 columnas. La mayoría tiene 5 kana; や y わ tienen solo 3. Antes de cada columna nueva verás sus caracteres y escucharás su sonido. Después te los preguntaré en las tarjetas.</p>` +
      `<p>Cuando aciertas un kana <b>3 veces seguidas</b>, lo damos por <b>dominado</b>. Al dominar el ${pct}% de una columna, se abre la siguiente.</p></div>` +
      `<p class="mut">El recorrido completo va de menos a más:</p>` +
      `<ul class="etl"><li><b>1</b>Hiragana (básico, con ゛ ゜ y combinados)</li><li class="lk"><b>🔒</b>Katakana</li><li class="lk"><b>🔒</b>Palabras reales</li><li class="lk"><b>🔒</b>Kanji 漢字</li><li class="lk"><b>🔒</b>Vocabulario</li><li class="lk"><b>🔒</b>Gramática</li></ul>` +
      `<p class="mut">Está pensado como base para el <b>JLPT N5</b>, el examen oficial de nivel inicial. Ese examen no pide escribir a mano, pero practicar los trazos te ayuda a reconocer y recordar los caracteres.</p>`,

      // A5 · Aprender sin presión
      `<div class="mc"><div class="mcl">${cabra('fiesta')}</div><div class="bub">¡Aprender también puede ser un <b>juego</b>!</div></div>` +
      `<div class="pan"><p><b>Equivocarse es parte de aprender.</b> Si fallas, te muestro la respuesta correcta. Un fallo resta solo 5 XP y un acierto suma 10, así que avanzas aunque te equivoques. Las tarjetas que más te cuestan reaparecen más seguido, para que las repases.</p>` +
      `<p><b>XP y niveles:</b> cada acierto suma XP y subes de rango, desde 見習い (aprendiz) hasta 伝説 (leyenda). Si pasas varios días sin practicar, tus XP también bajan un poco; con unos aciertos los recuperas.</p>` +
      `<p><b>Racha diaria:</b> practica un poco cada día para mantener la llama 🔥.</p>` +
      `<p><b>Logros 勲章:</b> medallas por tus hitos, y <b>combos</b> si encadenas aciertos.</p></div>` +
      `<p class="mut">Las tarjetas se responden escribiendo el romaji, escribiendo el kana o dibujando los trazos con el dedo. Mézclalos: así aprendes a reconocer y a recordar.</p>`
    ];
  }
  const _ipPrev = introPages;
  introPages = function () { return introM ? _ipPrev() : paginasBienvenida(); };

  // =====================================================================
  // BLOQUE B · Pantalla antes de cada columna
  // =====================================================================

  // Descripciones de las etapas 1–6 (aparecen al desbloquear y en la ruta)
  STAGES[1].d = 'Con ゛ (tenten) cambia la consonante (か → が) y con ゜ (maru) は pasa a ぱ.';
  STAGES[2].d = 'Un kana más ゃ ゅ ょ pequeño se lee en una sola sílaba: き + ゃ = きゃ (kya).';
  STAGES[3].d = 'El segundo sistema de kana: los mismos sonidos con formas angulosas. Se usa para palabras extranjeras y nombres.';
  STAGES[5].d = 'Los combinados en katakana, muy usados en palabras extranjeras: シャ, チュ, ジョ…';

  // Explicación al empezar cada etapa de kana (primera columna de la etapa)
  const LESB = [
    '',
    `<p>Dos marcas pequeñas cambian la consonante de algunos kana:</p>` +
    `<p>• <b>゛</b> (<i>tenten</i>, «dos rayitas»): か → が (k → g), さ → ざ (s → z), た → だ (t → d), は → ば (h → b).</p>` +
    `<p>• <b>゜</b> (<i>maru</i>, «circulito»): convierte は en ぱ (p).</p>` +
    `<p>Se escriben arriba a la derecha del kana. Es el mismo kana con otro sonido, así que ya conoces la mitad. Truco: pon la mano en la garganta. Con g, z, d y b, vibra.</p>`,
    `<p>Un kana que termina en «i» (き し ち に ひ み り, y también ぎ じ び ぴ) más <b>ゃ</b>, <b>ゅ</b> o <b>ょ</b> pequeños se lee <b>junto, en una sola sílaba</b>: き + ゃ = <b>きゃ</b> (<i>kya</i>). Los ゃ ゅ ょ se escriben más pequeños, abajo a la derecha.</p>` +
    `<p><b>Error frecuente:</b> leer きゃ como «ki-ya». Compara: きゃ (<i>kya</i>, una sílaba) ≠ きや (<i>ki-ya</i>, dos sílabas).</p>`,
    `<p>Ahora el <b>katakana</b>: tiene los <b>mismos sonidos</b> del hiragana. Solo cambia la forma, más angulosa y con trazos rectos. Se usa sobre todo para palabras de otros idiomas (コーヒー = café) y nombres extranjeros. También irás por columnas.</p>` +
    `<p><b>Ojo:</b> algunos se parecen mucho, como シ (<i>shi</i>) y ツ (<i>tsu</i>), o ソ (<i>so</i>) y ン (<i>n</i>). Fíjate en la dirección de los trazos.</p>`,
    `<p>Las mismas marcas <b>゛</b> y <b>゜</b> funcionan igual que en el hiragana: カ → ガ (k → g), ハ → バ (h → b) y ハ → パ (p).</p>`,
    `<p>Funcionan igual que en el hiragana: un kana que termina en «i» más <b>ャ</b>, <b>ュ</b> o <b>ョ</b> pequeños, en una sola sílaba: シ + ャ = <b>シャ</b> (<i>sha</i>). Se usan mucho en palabras extranjeras.</p>` +
    `<p>El katakana tiene además combinaciones para sonidos de otros idiomas (como ティ o ファ); esas no se practican aquí todavía.</p>`
  ];

  // Consejo «Ojo» por columna. h = texto en hiragana (se convierte a katakana si no hay k).
  // k: undefined = mismo texto convertido a katakana · null = sin consejo en katakana · texto = versión propia.
  const T = (h, k) => ({ h, k });
  const TIPS = [
    [ // básicas
      T(`Las cinco vocales. Pronuncia cada una clara y corta, siempre igual. う (<i>u</i>) se dice con los labios menos redondeados que la «u» del español.`),
      T(`Se leen como en español: «ca, qui, cu, que, co».`),
      T(`し se dice <i>shi</i> (como «shh»), no «si». す (<i>su</i>) casi no se redondea y, a menudo, al final de una palabra se susurra (como en <i>desu</i>).`),
      T(`ち se dice <i>chi</i> (como en «chico»). つ se dice <i>tsu</i>: una «t» y una «s» juntas, como en «tsunami». No existe en español: practica.`),
      null,
      T(`ふ (<i>fu</i>) no es la «f» española: se hace soplando suave, con los labios casi juntos. ひ (<i>hi</i>) es como una «ji» muy suave. は y ほ se parecen: ほ tiene un trazo más. Cuando は y へ son partículas se leen «wa» y «e»; lo veremos pronto.`,
        `ふ (<i>fu</i>) no es la «f» española: se hace soplando suave, con los labios casi juntos. ひ (<i>hi</i>) es como una «ji» muy suave.`),
      T(`ぬ (<i>nu</i>) y め (<i>me</i>) se parecen: ぬ termina con un bucle.`, null),
      T(`Esta columna solo tiene 3 kana: や (<i>ya</i>), ゆ (<i>yu</i>), よ (<i>yo</i>). En el japonés moderno no hay <i>yi</i> ni <i>ye</i>.`),
      T(`La r es suave, como en «pero». る termina con un bucle y ろ no.`, `La r es suave, como en «pero».`),
      T(`を se escribe <i>wo</i> en romaji, pero se pronuncia «o». Solo se usa como partícula. ん (<i>n</i>) no lleva vocal: cierra la sílaba anterior, como en ほん (<i>hon</i>). ね, れ y わ se parecen: fíjate en el final del trazo.`,
        `ヲ se escribe <i>wo</i> en romaji, pero se pronuncia «o». Se usa muy poco. ン (<i>n</i>) no lleva vocal: cierra la sílaba anterior, como en ホン (<i>hon</i>).`)
    ],
    [ // dakuten
      T(`Suenan siempre como la «g» de «gato»: <i>gi</i> = «gui», <i>ge</i> = «gue».`),
      T(`La <i>z</i> es sonora, como un zumbido de abeja («zzz»); no es la «z» del español, que en Venezuela suena como «s». じ (<i>ji</i>) suena como la «j» inglesa de «jeans», no como la jota.`),
      T(`ぢ (<i>ji</i>) y づ (<i>zu</i>) suenan igual que じ y ず. Se usan muy poco, solo en algunas palabras.`),
      null, null
    ],
    [ // combinados
      T(`Una sola sílaba: <i>kya, kyu, kyo</i>, no «ki-ya».`),
      T(`<i>sha, shu, sho</i> en una sílaba, con el sonido de «shh».`),
      T(`<i>cha, chu, cho</i> se pronuncian como en español («chico»).`),
      T(`にゃ (<i>nya</i>) suena como «ña»; にゅ, «ñu»; にょ, «ño».`),
      null, null, null,
      T(`<i>gya, gyu, gyo</i>: la «g» de «gato» seguida de «ya, yu, yo» muy rápido.`),
      T(`<i>ja, ju, jo</i> suenan como la «j» inglesa de «jeans», no como la jota.`),
      null, null
    ]
  ];

  const SUBB = [
    null,
    ['か + ゛ → が', 'さ + ゛ → ざ', 'た + ゛ → だ', 'は + ゛ → ば', 'は + ゜ → ぱ'],
    ['き + ゃ ゅ ょ', 'し + ゃ ゅ ょ', 'ち + ゃ ゅ ょ', 'に + ゃ ゅ ょ', 'ひ + ゃ ゅ ょ', 'み + ゃ ゅ ょ', 'り + ゃ ゅ ょ', 'ぎ + ゃ ゅ ょ', 'じ + ゃ ゅ ょ', 'び + ゃ ゅ ょ', 'ぴ + ゃ ゅ ょ']
  ];

  colPage = function () {
    const { s, n } = colCtx, cs = colCards(s, n), N = cutsOf(s).length, g = s % 3;
    const kat = s >= 3;
    const sub = SUBB[g] ? cv(s, SUBB[g][n]) : '';
    const saludo = n ? '¡Nueva columna desbloqueada!' : s ? '¡Empezamos una etapa nueva!' : '¡Empecemos con tu primera columna!';
    let html = `<div class="mc"><div class="mcl">${cabra(n ? 'feliz' : 'ok')}</div><div class="bub">${saludo}<br><b>${colName(s, n)}</b> · columna ${ROWR[g][n]} · ${n + 1} de ${N}${sub ? `<br><span class="mut">${sub}</span>` : ''}</div></div>`;
    if (s === 0 && n === 0)
      html += `<div class="pan p-kj"><h4>行 = columna</h4><p>行 (<i>gyou</i>) significa «columna». Así se llama cada grupo: か行 es la columna de か き く け こ. Cuando veas 行, piensa «columna».</p></div>`;
    if (!n && LESB[s]) html += `<div class="pan p-kj"><h4>${STAGES[s].n}</h4>${LESB[s]}</div>`;
    html += `<div class="cgrid" style="--n:${Math.min(cs.length, 5)}">` +
      cs.map((c, i) => `<div class="ccell" id="cc${i}"><span class="cj">${c.b}</span><span class="cr">${f1(c.a)}</span></div>`).join('') + `</div>`;
    const tip = TIPS[g][n];
    if (tip) {
      const txt = kat ? (tip.k === null ? '' : cv(s, tip.k === undefined ? tip.h : tip.k)) : tip.h;
      if (txt) html += `<div class="pan p-hi"><h4>Ojo</h4><p>${txt}</p></div>`;
    }
    html += `<div class="row"><button onclick="colPlay()">🔊 Escuchar otra vez</button></div><p class="mut">Mira y escucha cada sonido. Después te lo preguntaré en las tarjetas.</p>`;
    return html;
  };
})();
