/* mejoras.js — Bloque A: bienvenida renovada.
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

})();
