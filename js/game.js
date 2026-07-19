/* =========================================================================
   LA MAZMORRA DEL CÓDIGO — Motor del juego
   -------------------------------------------------------------------------
   FILOSOFÍA (según lo pedido):
   - El juego FUNCIONA primero, sin bloqueos.
   - NO hay desbloqueos obligatorios ni recompensas que impidan avanzar.
   - La capa RPG (XP, monedas, rangos, mazmorras) está PREPARADA y se ve
     como "vista previa", pero NUNCA bloquea un nivel ni un ejercicio.
   Comandos soportados (botones o texto):
     "dame pista" | "explícalo" | "siguiente" | "subir nivel" |
     "bajar nivel" | "modo examen" | "modo entrenamiento"
   ========================================================================= */

const RANKS = [
  'Aprendiz', 'Explorador', 'Cazador de Bugs', 'Lógico', 'Programador Junior',
  'Constructor de Algoritmos', 'Programador Intermedio', 'Maestro de Ciclos',
  'Arquitecto de Código', 'Programador Élite'
];

const DUNGEONS = [
  'Mazmorra de Variables', 'Mazmorra de Condicionales', 'Mazmorra de Ciclos',
  'Mazmorra de Arrays', 'Mazmorra de Funciones', 'Mazmorra de Bugs',
  'Mazmorra Final de Algoritmos'
];

const STORAGE_KEY = 'mazmorra_progress_v1';

/* ---------------------------- Estado ----------------------------------- */
const state = {
  lang: 'c',
  level: 1,
  idx: 0,                 // índice del ejercicio actual (0..19)
  mode: 'entrenamiento',  // 'entrenamiento' | 'examen'
  gameDifficulty: 'medio',// 'facil' (opciones) | 'medio' (textbox) | 'dificil' (textbox sin ayuda)
  hintsShown: 0,          // pistas mostradas en el ejercicio actual
  attempts: 0,            // intentos en el ejercicio actual
  answered: false,        // ¿ya se resolvió el ejercicio actual?
  // --- Capa RPG (preview, no bloquea) ---
  rpg: {
    enabled: true,
    xp: 0,
    coins: 0,
    correct: 0,           // respuestas correctas totales -> sube rango c/5
    rankIndex: 0,
  },
  examResults: [],        // se llena en modo examen
};

/* ------------------------ Persistencia local --------------------------- */
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({
    lang: state.lang, level: state.level, idx: state.idx,
    mode: state.mode, gameDifficulty: state.gameDifficulty, rpg: state.rpg
  })); } catch (e) { /* sin almacenamiento: el juego sigue funcionando */ }
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (data) {
      state.lang = data.lang || 'c';
      state.level = data.level || 1;
      state.idx = data.idx || 0;
      state.mode = data.mode || 'entrenamiento';
      state.gameDifficulty = data.gameDifficulty || 'medio';
      if (data.rpg) state.rpg = Object.assign(state.rpg, data.rpg);
    }
  } catch (e) { /* ignora */ }
}

/* --------------------------- Utilidades -------------------------------- */
function $(sel) { return document.querySelector(sel); }
function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}
function maxLevels() { return Object.keys(LEVEL_TITLES).length; }   // cuántos niveles existen (10, 11, …)
function currentList() { return (CONTENT[state.lang] && CONTENT[state.lang][state.level]) || []; }
function currentExercise() { return currentList()[state.idx]; }
function langName(id) { const l = LANGUAGES.find(x => x.id === id); return l ? l.name : id; }
function langIcon(id) { const l = LANGUAGES.find(x => x.id === id); return l ? l.icon : '•'; }
function currentLevelTitle(lang, level) {
  return typeof levelTitleFor === 'function' ? levelTitleFor(lang, level) : (LEVEL_TITLES[level] || `Nivel ${level}`);
}
function knowledgeRankForLevel(level) {
  return KNOWLEDGE_RANKS.find(r => level >= r.min && level <= r.max) ||
    KNOWLEDGE_RANKS[KNOWLEDGE_RANKS.length - 1];
}
function currentKnowledgeRank() { return knowledgeRankForLevel(state.level); }
function currentKnowledgeProgress() {
  const rank = currentKnowledgeRank();
  const span = Math.max(1, rank.max - rank.min + 1);
  const exercisePart = (state.idx + 1) / 20;
  const done = Math.max(0, state.level - rank.min + exercisePart);
  return Math.min(100, (done / span) * 100);
}
function implementedLevelSummary(lang) {
  const levels = Object.keys(CONTENT[lang] || {}).map(Number).sort((a, b) => a - b);
  const ready = levels.filter(lv => hasContent(lang, lv));
  const total = ready.reduce((sum, lv) => sum + CONTENT[lang][lv].length, 0);
  if (!ready.length) return { text: 'Sin niveles jugables todavía.', total: 0 };
  return { text: `Niveles ${ready[0]}-${ready[ready.length - 1]} · ${total} retos`, total };
}

/* Mensajes con sabor RPG del mentor Logos. */
const FLAVOR = {
  greet: [
    '¡Saludos, aprendiz! Soy <b>Logos</b>, tu guía en la Mazmorra del Código.',
    'No te daré las respuestas: te haré <i>pensar</i>. Así se forja un programador.',
  ],
  correctTitle: ['¡Correcto! ⚔️', '¡Bien hecho! ✨', '¡Acertaste! 🛡️', '¡Excelente! 🏆'],
  wrongTitle: ['Casi... 🔍', 'Aún no 🌀', 'Sigue intentando 🧭'],
};
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

/* ====================================================================== */
/*  RENDER PRINCIPAL                                                       */
/* ====================================================================== */
function render() {
  renderHud();
  const rank = currentKnowledgeRank();
  const ex = currentExercise();
  const stage = $('#stage');
  stage.innerHTML = '';

  if (!ex) { renderEmptyLevel(stage); return; }

  // --- Tarjeta de cabecera del ejercicio ---
  const head = el('section', 'card card-meta animate-in');
  head.innerHTML = `
    <div class="meta-grid">
      <div><span class="meta-k">Nivel</span><span class="meta-v">${state.level}</span></div>
      <div><span class="meta-k">Lenguaje</span><span class="meta-v">${langName(state.lang)}</span></div>
      <div><span class="meta-k">Ejercicio</span><span class="meta-v">${state.idx + 1}/20</span></div>
      <div><span class="meta-k">Reto</span><span class="meta-v badge ${diffClass(ex)}">${difficultyFor(state.idx + 1)}</span></div>
    </div>
    <div class="concept"><span class="meta-k">Rango</span> ${rank.name} <span class="concept-sep">·</span> <span class="meta-k">Concepto</span> ${ex.concept}</div>
    <div class="progress"><div class="progress-fill" style="width:${((state.idx) / 20) * 100}%"></div></div>
  `;
  stage.appendChild(head);

  // --- Mentor + enunciado ---
  const mentor = el('section', 'card card-mentor animate-in delay-1');
  mentor.innerHTML = `
    <div class="mentor">
      <div class="mentor-avatar"><div class="orb"></div><span>λ</span></div>
      <div class="mentor-bubble">
        <p class="mentor-name">Logos, Maestro de la Mazmorra</p>
        <p class="mentor-text">${ex.question}</p>
      </div>
    </div>`;
  stage.appendChild(mentor);

  // --- Código ---
  if (ex.code && ex.code.trim() && ex.code.trim() !== '// (sin código previo)') {
    const codeCard = el('section', 'card card-code animate-in delay-2');
    codeCard.innerHTML = `<div class="code-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="code-lang">${langName(state.lang)}</span></div>
      <pre><code>${escapeHtml(ex.code)}</code></pre>`;
    stage.appendChild(codeCard);
  }

  // --- Botón de simulación paso a paso (si el ejercicio lo trae) ---
  if (ex.sim && ex.sim.steps && ex.sim.steps.length) {
    const simBtn = el('button', 'btn btn-sim animate-in delay-2', '🎬 Ver simulación paso a paso');
    simBtn.onclick = () => openSimulator(ex.sim, ex.concept);
    stage.appendChild(simBtn);
  }

  // --- Comparación de sintaxis (o "exclusivo de este lenguaje") ---
  const hasLangs = ex.compare && ex.compare.langs && ex.compare.langs.length;
  if (ex.compare && (hasLangs || ex.compare.note)) {
    const unique = !hasLangs;   // sin lenguajes que comparar => es una novedad
    const cmp = el('details', 'compare animate-in delay-3' + (unique ? ' compare-unique' : ''));
    const blocks = hasLangs ? ex.compare.langs.map(l => `
      <div class="cmp-block">
        <div class="cmp-head">${langIcon(l.id)} <b>${langName(l.id)}</b><span class="cmp-tag">ya aprendido</span></div>
        <pre><code>${escapeHtml(l.code)}</code></pre>
      </div>`).join('') : '';
    const summary = unique
      ? `<span class="cmp-ico">🆕</span> Exclusivo de ${langName(state.lang)}
         <span class="cmp-hint">— toca para saber por qué</span>`
      : `<span class="cmp-ico">🔀</span> Misma lógica, otra sintaxis
         <span class="cmp-hint">— toca para comparar</span>`;
    cmp.innerHTML = `
      <summary>${summary}</summary>
      <div class="cmp-body">
        ${ex.compare.note ? `<p class="cmp-note">${unique ? '✨' : '💬'} ${ex.compare.note}</p>` : ''}
        ${blocks}
      </div>`;
    stage.appendChild(cmp);
  }

  // --- Zona de respuesta ---
  const easyMode = state.gameDifficulty === 'facil';
  const normalMode = state.gameDifficulty === 'normal';
  const ansCard = el('section', 'card card-answer animate-in delay-3');
  if (ex.type === 'mc') {
    // Barajamos el orden mostrado para que la correcta no caiga siempre en la
    // misma posición. Enviamos el TEXTO de la opción (no la letra), así el
    // verificador la reconoce sin importar dónde quedó.
    let opts = shuffle(ex.options).map((o, i) =>
      `<button class="opt" data-value="${escapeAttr(o)}">
         <span class="opt-key">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(o)}</span>
       </button>`).join('');
    ansCard.innerHTML = `<label class="answer-label">Elige una opción</label><div class="options">${opts}</div>`;
  } else if (easyMode && !ex.selfCheck) {
    // Modo fácil: opciones generadas (mín. 5) para ejercicios de respuesta corta.
    let opts = easyOptions(ex).map((o, i) =>
      `<button class="opt" data-value="${escapeAttr(o)}">
         <span class="opt-key">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(o)}</span>
       </button>`).join('');
    ansCard.innerHTML = `<label class="answer-label">Elige la respuesta correcta 😊</label><div class="options">${opts}</div>`;
  } else if (normalMode && !ex.selfCheck) {
    // Modo Normal (mixto): 3 opciones + "Otra" (a veces la correcta NO está).
    const no = normalOptions(ex);
    let opts = no.options.map((o, i) =>
      `<button class="opt" data-value="${escapeAttr(o)}">
         <span class="opt-key">${String.fromCharCode(65 + i)}</span><span>${escapeHtml(o)}</span>
       </button>`).join('');
    ansCard.innerHTML = `
      <label class="answer-label">Elige una opción… o escribe la tuya 🤔</label>
      <div class="options">
        ${opts}
        <button class="opt opt-other" data-action="other">
          <span class="opt-key">?</span><span>Otra — escribir mi respuesta</span>
        </button>
      </div>
      <div id="other-box" class="other-box" hidden>
        <input id="answer" type="text" autocomplete="off" placeholder="Escribe tu respuesta…">
        <button id="submit" class="btn btn-primary btn-block">Enviar respuesta ⚔️</button>
      </div>`;
  } else {
    const ph = ex.selfCheck ? 'Escribe tu código o tu idea aquí…' : 'Escribe tu respuesta…';
    const multiline = ex.selfCheck;
    ansCard.innerHTML = `
      <label class="answer-label">Tu respuesta</label>
      ${multiline
        ? `<textarea id="answer" rows="4" placeholder="${ph}"></textarea>`
        : `<input id="answer" type="text" autocomplete="off" placeholder="${ph}">`}
      <button id="submit" class="btn btn-primary btn-block">Enviar respuesta ⚔️</button>`;
  }
  stage.appendChild(ansCard);

  // --- Zona de feedback (vacía hasta responder) ---
  const fb = el('section', 'feedback-zone');
  fb.id = 'feedback';
  stage.appendChild(fb);

  wireExerciseEvents(ex);
  renderCommandBar();
  state.answered = false;
  state.hintsShown = 0;
  state.attempts = 0;
  save();
}

function diffClass(ex) {
  const d = difficultyFor(state.idx + 1);
  return { 'Muy fácil': 'b-easy', 'Fácil': 'b-easy', 'Medio': 'b-mid', 'Reto': 'b-hard' }[d] || 'b-easy';
}

function renderEmptyLevel(stage) {
  const card = el('section', 'card card-mentor animate-in');
  const nice = currentLevelTitle(state.lang, state.level);
  card.innerHTML = `
    <div class="mentor">
      <div class="mentor-avatar"><div class="orb"></div><span>λ</span></div>
      <div class="mentor-bubble">
        <p class="mentor-name">Logos</p>
        <p class="mentor-text">Esta sala todavía no tiene sus 20 retos forjados:
        <b>${langName(state.lang)} · Nivel ${state.level} — ${nice}</b>.<br>
        Por ahora la aventura jugable es <b>C · Nivel 1</b>. Vuelve a ella con el botón de abajo.</p>
      </div>
    </div>
    <button class="btn btn-primary btn-block" onclick="goTo('c',1,0)">↩ Ir a C · Nivel 1</button>`;
  stage.appendChild(card);
  renderCommandBar();
}

/* ====================================================================== */
/*  EVENTOS DEL EJERCICIO                                                  */
/* ====================================================================== */
function wireExerciseEvents(ex) {
  const opts = document.querySelectorAll('.opt');
  if (opts.length) {
    // Opciones: de opción múltiple (data-letter) o generadas en fácil (data-value).
    opts.forEach(b => {
      b.addEventListener('click', () => {
        if (state.answered) return;
        if (b.dataset.action === 'other') { revealOther(b); return; }  // Modo Normal
        opts.forEach(o => o.classList.remove('selected'));
        b.classList.add('selected');
        handleSubmit(b.dataset.value != null ? b.dataset.value : b.dataset.letter);
      });
    });
  }
  // El textbox puede existir solo (medio/difícil) o dentro de "Otra" (normal).
  const submit = $('#submit');
  const input = $('#answer');
  if (submit) submit.addEventListener('click', () => handleSubmit(input.value));
  if (input) input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && ex.type !== 'code') { e.preventDefault(); handleSubmit(input.value); }
  });
}

function handleSubmit(raw) {
  const ex = currentExercise();
  if (!ex) return;
  state.attempts++;
  const result = checkAnswer(ex, raw);

  if (result.selfCheck) { renderSelfCheck(ex, raw); return; }

  if (result.correct) {
    state.answered = true;
    awardRpg(ex);
    renderFeedback(ex, true, raw);
  } else {
    // En entrenamiento: no avanza, ofrece pista. En examen: registra y avanza.
    if (state.mode === 'examen') {
      state.answered = true;
      recordExam(ex, false, raw);
      renderFeedback(ex, false, raw, /*examBrief*/ true);
    } else if (state.gameDifficulty === 'dificil') {
      renderWrongHard(ex);
    } else {
      renderWrongHint(ex);
    }
  }
}

/* Difícil: respuesta incorrecta SIN pista (solo ingenio). */
function renderWrongHard(ex) {
  $('#feedback').innerHTML = `
    <div class="card fb fb-wrong animate-in">
      <h3>Aún no 😈</h3>
      <p>Modo difícil: sin pistas. Relee el código con calma, sigue el valor paso a paso y reinténtalo.</p>
    </div>`;
  flashShake();
}

/* Respuesta incorrecta en entrenamiento -> pista gradual, sin regañar. */
function renderWrongHint(ex) {
  const fb = $('#feedback');
  const hint = ex.hints && ex.hints[Math.min(state.hintsShown, ex.hints.length - 1)];
  if (state.hintsShown < (ex.hints ? ex.hints.length : 0)) state.hintsShown++;
  fb.innerHTML = `
    <div class="card fb fb-wrong animate-in">
      <h3>${pick(FLAVOR.wrongTitle)}</h3>
      <p>No pasa nada, así se aprende. Aquí va una pista:</p>
      <p class="hint">💡 ${hint || 'Repasa el valor de cada variable, paso a paso.'}</p>
      <p class="muted">Vuelve a intentarlo, o escribe <code>explícalo</code> para ver la solución completa.</p>
    </div>`;
  flashShake();
}

/* Ejercicios de criterio propio (code/explain). */
function renderSelfCheck(ex, raw) {
  state.answered = true;
  const fb = $('#feedback');
  fb.innerHTML = `
    <div class="card fb fb-self animate-in">
      <h3>Compara con la solución modelo 🧠</h3>
      <p class="muted">Tu intento:</p>
      <pre class="user-code">${escapeHtml(raw || '(vacío)')}</pre>
      <p class="muted">Solución modelo:</p>
      <pre class="model-code">${escapeHtml(ex.answer)}</pre>
      ${buildSteps(ex)}
      ${buildExplica(ex)}
      <p class="remember">📌 <b>Recuerda:</b> ${ex.remember}</p>
      <p class="muted">¿Cómo te fue?</p>
      <div class="self-rate">
        <button class="btn btn-ok" onclick="rateSelf(true)">Lo logré ✅</button>
        <button class="btn btn-soft" onclick="rateSelf(false)">Casi / fallé 🔁</button>
      </div>
    </div>`;
}
function rateSelf(ok) {
  const ex = currentExercise();
  if (ok) awardRpg(ex, true);
  if (state.mode === 'examen') recordExam(ex, ok, '(autoevaluado)');
  showNextButton();
}

/* Feedback completo de respuesta correcta/incorrecta (estructura de 7 puntos). */
function renderFeedback(ex, correct, raw, examBrief) {
  const fb = $('#feedback');
  const showSolution = state.mode !== 'examen';   // en examen se reserva al final

  let html = `<div class="card fb ${correct ? 'fb-correct' : 'fb-wrong'} animate-in">`;
  html += `<h3>${correct ? pick(FLAVOR.correctTitle) : pick(FLAVOR.wrongTitle)}</h3>`;

  // 1 y 2: resultado y razonamiento
  html += `<ul class="fb-list">
    <li><b>Resultado:</b> ${correct ? 'correcto ✔' : 'incorrecto ✘'} ${correct ? '' : `(la respuesta esperada era <code>${escapeHtml(ex.answer)}</code>)`}</li>
    <li><b>Razonamiento:</b> ${correct ? 'coherente con el resultado.' : 'revisa el paso a paso de abajo.'}</li>`;
  // 3 y 4
  html += `<li><b>Qué hiciste bien:</b> ${correct ? ex.good : 'te atreviste a intentarlo, que es el primer paso.'}</li>`;
  html += `<li><b>Qué pudo confundirte:</b> ${ex.confuse}</li></ul>`;

  // 5: paso a paso (oculto en examen hasta el final)
  if (showSolution || correct) { html += buildSteps(ex); html += buildExplica(ex); }

  // 6: concepto a recordar
  html += `<p class="remember">📌 <b>Concepto a recordar:</b> ${ex.remember}</p>`;
  html += `</div>`;
  fb.innerHTML = html;

  if (correct) { fireConfetti(); }
  else { flashShake(); }

  // 7: siguiente reto
  showNextButton();
}

/* Explicación breve, clara y NO técnica (campo opcional "explica"). */
function buildExplica(ex) {
  if (!ex.explica) return '';
  return `<p class="explica">💡 <b>En palabras simples:</b> ${ex.explica}</p>`;
}

/* Construye el bloque "paso a paso", como tabla si es útil. */
function buildSteps(ex) {
  if (!ex.steps || !ex.steps.length) return '';
  const rows = ex.steps.map((s, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(s)}</td></tr>`).join('');
  return `<div class="steps">
    <p class="steps-title">Cómo se resuelve, paso a paso:</p>
    <table class="step-table"><tbody>${rows}</tbody></table></div>`;
}

function showNextButton() {
  const fb = $('#feedback');
  const last = state.idx >= 19;
  const btn = el('button', 'btn btn-primary btn-block next-btn animate-in');
  btn.innerHTML = last ? 'Ver resumen del nivel 🏁' : 'Siguiente reto →';
  btn.onclick = () => last ? finishLevel() : nextExercise();
  fb.appendChild(btn);
  btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ====================================================================== */
/*  CAPA RPG (preview, sin bloqueos)                                       */
/* ====================================================================== */
function awardRpg(ex, isSelf) {
  if (!state.rpg.enabled) return;
  // Recompensa base; pistas reducen un poco; los errores no castigan (solo menos premio).
  let base = 100;
  base -= state.hintsShown * 15;
  base -= Math.max(0, state.attempts - 1) * 10;
  base = Math.max(20, base);
  state.rpg.xp += base;
  state.rpg.coins += Math.round(base / 10);
  state.rpg.correct += 1;

  // Sube de rango cada 5 correctas (sin bloquear nada).
  const newRank = Math.min(RANKS.length - 1, Math.floor(state.rpg.correct / 5));
  if (newRank > state.rpg.rankIndex) {
    state.rpg.rankIndex = newRank;
    toast(`¡Nuevo rango! 🎖️ <b>${RANKS[newRank]}</b>`);
  } else {
    toast(`+${base} XP · +${Math.round(base / 10)} 🪙`);
  }
  renderHud();
  save();
}

function renderHud() {
  const r = state.rpg;
  const rank = currentKnowledgeRank();
  $('#hud-rank').textContent = rank.name;
  const label = $('#hud-rank-label');
  if (label) label.textContent = rank.range;
  $('#hud-xp').textContent = r.xp;
  $('#hud-coins').textContent = r.coins;
  $('#hud-rankbar').style.width = `${currentKnowledgeProgress()}%`;
  $('#mode-pill').textContent = state.mode === 'examen' ? 'Modo examen' : 'Modo entrenamiento';
  $('#mode-pill').className = 'pill ' + (state.mode === 'examen' ? 'pill-exam' : 'pill-train');
}

/* ====================================================================== */
/*  COMANDOS                                                               */
/* ====================================================================== */
function renderCommandBar() {
  const bar = $('#command-bar');
  if (!bar) return;
  const help = helpAllowed();
  const canPrev = state.idx > 0;
  bar.innerHTML = `
    <button class="cmd r1" onclick="cmd('pista')" ${help ? '' : 'disabled'}>💡 Pista</button>
    <button class="cmd r1" onclick="cmd('explicalo')" ${help ? '' : 'disabled'}>📖 Explica</button>
    <button class="cmd r1" onclick="cmd('anterior')" ${canPrev ? '' : 'disabled'}>⏮ Anterior</button>
    <button class="cmd r1" onclick="cmd('siguiente')">⏭ Siguiente</button>
    <button class="cmd r2" onclick="cmd('subir')">⬆ Subir nivel</button>
    <button class="cmd r2" onclick="cmd('bajar')">⬇ Bajar nivel</button>
    <button class="cmd r2" onclick="cmd(state.mode==='examen'?'entrenamiento':'examen')">${state.mode === 'examen' ? '🎓 Entrenar' : '📝 Examen'}</button>`;
}

/* Interpreta un comando escrito en texto libre. */
function parseCommand(text) {
  const t = normalize(text);
  if (/(dame )?pista/.test(t)) return 'pista';
  if (/expl(í|i)calo|explica/.test(t)) return 'explicalo';
  if (/siguiente|next/.test(t)) return 'siguiente';
  if (/anterior|atr(á|a)s|previo|regresa/.test(t)) return 'anterior';
  if (/subir( nivel)?/.test(t)) return 'subir';
  if (/bajar( nivel)?/.test(t)) return 'bajar';
  if (/plan|ruta|temas|roadmap/.test(t)) return 'plan';
  if (/modo examen|examen/.test(t)) return 'examen';
  if (/modo entrenamiento|entrenamiento/.test(t)) return 'entrenamiento';
  return null;
}

function cmd(action) {
  const ex = currentExercise();
  switch (action) {
    case 'pista': {
      if (!helpAllowed() || !ex) return;
      const fb = $('#feedback');
      const hint = ex.hints && ex.hints[Math.min(state.hintsShown, ex.hints.length - 1)];
      if (state.hintsShown < (ex.hints ? ex.hints.length : 0)) state.hintsShown++;
      fb.innerHTML = `<div class="card fb fb-hint animate-in"><h3>Pista 💡</h3><p class="hint">${hint || 'Lleva la cuenta del valor de cada variable.'}</p></div>`;
      break;
    }
    case 'explicalo': {
      if (!helpAllowed() || !ex) return;
      state.answered = true;
      $('#feedback').innerHTML = `<div class="card fb fb-self animate-in">
        <h3>Explicación completa 📖</h3>
        ${ex.answer ? `<p class="muted">Respuesta:</p><pre class="model-code">${escapeHtml(ex.answer)}</pre>` : ''}
        ${buildSteps(ex)}
        ${buildExplica(ex)}
        <p class="remember">📌 <b>Recuerda:</b> ${ex.remember}</p></div>`;
      showNextButton();
      break;
    }
    case 'siguiente': nextExercise(); break;
    case 'anterior': prevExercise(); break;
    case 'subir': changeLevel(+1); break;
    case 'bajar': changeLevel(-1); break;
    case 'plan': openRoadmapPanel(); break;
    case 'examen': setMode('examen'); break;
    case 'entrenamiento': setMode('entrenamiento'); break;
  }
}

function setMode(mode) {
  state.mode = mode;
  if (mode === 'examen') { state.examResults = []; toast('📝 Modo examen: sin pistas hasta el final.'); }
  else toast('🎓 Modo entrenamiento: pistas y explicaciones disponibles.');
  render();
}

/* Dificultad del jugador: cambia cómo respondes y la ayuda disponible. */
function setGameDifficulty(d) {
  state.gameDifficulty = d;
  updateDiffBar();
  const msg = {
    facil:   '😊 Fácil: elige entre las opciones.',
    normal:  '🤔 Normal: 3 opciones… ¿o escribes la tuya? Puede ser trampa.',
    medio:   '✍️ Medio: escribe tu respuesta.',
    dificil: '😈 Difícil: sin pistas, solo tu ingenio.'
  }[d];
  toast(msg);
  render();
  save();
}
function updateDiffBar() {
  document.querySelectorAll('.diffbar-seg button').forEach(b => {
    b.classList.toggle('on', b.dataset.d === state.gameDifficulty);
  });
}

function nextExercise() {
  if (state.idx >= 19) { finishLevel(); return; }
  state.idx++;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prevExercise() {
  if (state.idx <= 0) { toast('Ya estás en el primer ejercicio.'); return; }
  state.idx--;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function changeLevel(delta) {
  let l = state.level + delta;
  if (l < 1) l = 1; if (l > maxLevels()) l = maxLevels();
  state.level = l; state.idx = 0;
  toast(`Nivel ${l}: ${currentLevelTitle(state.lang, l)}`);
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goTo(lang, level, idx) {
  state.lang = lang; state.level = level; state.idx = idx || 0;
  render(); window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ====================================================================== */
/*  EXAMEN Y RESUMEN DE NIVEL                                              */
/* ====================================================================== */
function recordExam(ex, ok, raw) {
  state.examResults.push({ n: state.idx + 1, ok, concept: ex.concept });
}

function finishLevel() {
  renderHud();
  const stage = $('#stage');
  stage.innerHTML = '';
  const concepts = [...new Set(currentList().map(e => e.concept))];
  let examLine = '';
  if (state.mode === 'examen' && state.examResults.length) {
    const ok = state.examResults.filter(r => r.ok).length;
    examLine = `<p><b>Examen:</b> ${ok}/${state.examResults.length} correctos.</p>`;
  }
  const card = el('section', 'card card-summary animate-in');
  card.innerHTML = `
    <h2>🏁 Nivel ${state.level} completado — ${langName(state.lang)}</h2>
    ${examLine}
    <div class="sum-block">
      <h4>Conceptos trabajados</h4>
      <ul>${concepts.map(c => `<li>${c}</li>`).join('')}</ul>
    </div>
    <div class="sum-block">
      <h4>Errores comunes a vigilar</h4>
      <ul>
        <li>Confundir <code>=</code> (asignar) con <code>==</code> (comparar).</li>
        <li>Olvidar que <code>/</code> entre enteros descarta decimales.</li>
        <li>Pensar que el tipo de la variable cambia la operación (no: mandan los operandos).</li>
      </ul>
    </div>
    <div class="sum-block">
      <h4>Recomendación de Logos</h4>
      <p>Practica "llevar la cuenta viva" del valor de cada variable línea por línea. Es la base para los ciclos.</p>
    </div>
    <div class="sum-block">
      <h4>¿Qué quieres hacer ahora?</h4>
      <div class="choices">
        <button class="btn btn-soft" onclick="goTo(state.lang,${state.level},0)">1 · Repetir nivel</button>
        <button class="btn btn-primary" onclick="changeLevel(1)">2 · Subir de nivel</button>
        <button class="btn btn-soft" onclick="openLangPicker()">3 · Cambiar de lenguaje</button>
        <button class="btn btn-soft" onclick="openRoadmapPanel()">4 · Ver ruta</button>
        <button class="btn btn-soft" onclick="setMode('examen')">5 · Modo examen</button>
        <button class="btn btn-soft" onclick="toggleRpgPanel()">6 · Ver Modo RPG</button>
      </div>
    </div>`;
  stage.appendChild(card);
  fireConfetti(); fireConfetti();
  renderCommandBar();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ====================================================================== */
/*  SELECTORES (lenguaje / RPG)                                            */
/* ====================================================================== */
function openLangPicker() {
  const m = $('#modal');
  m.innerHTML = `<div class="modal-box animate-in">
    <h3>Elige un lenguaje</h3>
    <p class="muted">El orden recomendado empieza en C. Los demás se irán forjando.</p>
    <div class="lang-grid">
      ${LANGUAGES.map((l, i) => `
        <button class="lang-card ${hasContent(l.id,1) ? '' : 'soon'}"
          onclick="${hasContent(l.id,1) ? `goTo('${l.id}',1,0);closeModal()` : 'void 0'}">
          <span class="lang-ico">${l.icon}</span>
          <span class="lang-name">${i + 1}. ${l.name}</span>
          <span class="lang-tag">${hasContent(l.id,1) ? 'Disponible' : 'Próximamente'}</span>
        </button>`).join('')}
    </div>
    <button class="btn btn-soft btn-block" onclick="closeModal()">Cerrar</button>
  </div>`;
  m.classList.add('open');
}

/*
  Mapa de niveles: muestra los 10 niveles del lenguaje elegido y permite
  SALTAR libremente a cualquiera que tenga contenido. Sin bloqueos por
  desbloqueo (eso vendrá después, en la capa RPG completa).
  viewLang: lenguaje que se está mirando (por defecto, el actual).
*/
function openLevelPicker(viewLang) {
  const lang = viewLang || state.lang;
  const m = $('#modal');

  // Chips para cambiar qué lenguaje se está mirando (solo los que tienen algo).
  const langChips = LANGUAGES.map(l => {
    const any = Object.keys(CONTENT[l.id] || {}).some(lv => hasContent(l.id, lv));
    const active = l.id === lang ? 'active' : '';
    const cls = any ? '' : 'soon';
    return `<button class="lvl-chip ${active} ${cls}"
      ${any ? `onclick="openLevelPicker('${l.id}')"` : ''}>${l.icon} ${l.name}</button>`;
  }).join('');

  // Tarjetas de todos los niveles definidos.
  let cards = '';
  for (let lv = 1; lv <= maxLevels(); lv++) {
    const ready = hasContent(lang, lv);
    const count = ready ? CONTENT[lang][lv].length : 0;
    const here = (lang === state.lang && lv === state.level);
    const rank = knowledgeRankForLevel(lv);
    cards += `
      <button class="lvl-card ${ready ? '' : 'soon'} ${here ? 'current' : ''}"
        ${ready ? `onclick="goTo('${lang}',${lv},0);closeModal()"` : ''}>
        <span class="lvl-num">Nivel ${lv}</span>
        <span class="lvl-title">${currentLevelTitle(lang, lv)}</span>
        <span class="lvl-rank">${rank.name}</span>
        <span class="lvl-status">${ready ? `▶ Jugar · ${count} retos` : '🔒 Próximamente'}${here ? ' · aquí estás' : ''}</span>
      </button>`;
  }

  m.innerHTML = `<div class="modal-box animate-in">
    <h3>🗺️ Mapa de niveles</h3>
    <p class="muted">Salta libremente a cualquier nivel disponible. Por ahora no hay
    bloqueos por desbloqueo (se añadirán más adelante en el Modo RPG).</p>
    <div class="lvl-chips">${langChips}</div>
    <div class="lvl-grid">${cards}</div>
    <button class="btn btn-primary btn-block" onclick="openRoadmapPanel('${lang}')">🧭 Ver ruta de temas faltantes</button>
    <button class="btn btn-soft btn-block" onclick="closeModal()">Cerrar</button>
  </div>`;
  m.classList.add('open');
}

function openRoadmapPanel(viewLang) {
  const lang = viewLang || state.lang;
  const m = $('#modal');
  const summary = implementedLevelSummary(lang);
  const plan = ROADMAP[lang] || [];
  const activeRank = currentKnowledgeRank();

  const langChips = LANGUAGES.map(l => {
    const active = l.id === lang ? 'active' : '';
    return `<button class="lvl-chip ${active}" onclick="openRoadmapPanel('${l.id}')">${l.icon} ${l.name}</button>`;
  }).join('');

  const rankCards = KNOWLEDGE_RANKS.map(r => `
    <div class="road-rank ${r.id === activeRank.id ? 'active' : ''}">
      <span>${escapeHtml(r.range)}</span>
      <b>${escapeHtml(r.name)}</b>
      <p>${escapeHtml(r.focus)}</p>
    </div>`).join('');

  const rows = plan.length ? plan.map(item => `
    <div class="road-item">
      <span class="road-level">Nivel ${item.level}</span>
      <div>
        <b>${escapeHtml(item.topic)}</b>
        <small>${escapeHtml(item.rank)}</small>
      </div>
    </div>`).join('') : `<p class="muted">Todavía no hay una ruta planeada para este lenguaje.</p>`;

  const playable = summary.total
    ? `<button class="btn btn-soft btn-block" onclick="openLevelPicker('${lang}')">🗺️ Ver niveles jugables</button>`
    : '';

  m.innerHTML = `<div class="modal-box animate-in">
    <h3>🧭 Ruta de aprendizaje</h3>
    <p class="muted">Los rangos miden la etapa curricular del tema. La dificultad solo cambia cómo respondes.</p>
    <div class="lvl-chips">${langChips}</div>
    <div class="road-current">
      <span>${langIcon(lang)} ${langName(lang)}</span>
      <b>${escapeHtml(summary.text)}</b>
    </div>
    <h4>Rangos</h4>
    <div class="road-ranks">${rankCards}</div>
    <h4>Temas faltantes / siguientes</h4>
    <div class="road-list">${rows}</div>
    ${playable}
    <button class="btn btn-soft btn-block" onclick="closeModal()">Cerrar</button>
  </div>`;
  m.classList.add('open');
}

function toggleRpgPanel() {
  const m = $('#modal');
  const r = state.rpg;
  const knowledge = currentKnowledgeRank();
  m.innerHTML = `<div class="modal-box animate-in">
    <h3>Modo RPG · vista previa 🎮</h3>
    <p class="muted">Esta capa está <b>preparada</b> pero <b>no bloquea</b> ningún nivel ni ejercicio. Se activará por completo cuando todos los niveles estén probados.</p>
    <div class="rpg-stats">
      <div><span>Conocimiento</span><b>${knowledge.name}</b></div>
      <div><span>Título RPG</span><b>${RANKS[r.rankIndex]}</b></div>
      <div><span>XP</span><b>${r.xp}</b></div>
      <div><span>Monedas</span><b>${r.coins} 🪙</b></div>
      <div><span>Correctas</span><b>${r.correct}</b></div>
    </div>
    <h4>Rangos de conocimiento</h4>
    <div class="road-ranks">${KNOWLEDGE_RANKS.map(rank => `
      <div class="road-rank ${rank.id === knowledge.id ? 'active' : ''}">
        <span>${escapeHtml(rank.range)}</span>
        <b>${escapeHtml(rank.name)}</b>
        <p>${escapeHtml(rank.focus)}</p>
      </div>`).join('')}</div>
    <h4>Rangos</h4>
    <ol class="rank-list">${RANKS.map((rk, i) => `<li class="${i <= r.rankIndex ? 'reached' : ''}">${rk}</li>`).join('')}</ol>
    <h4>Mazmorras (futuro)</h4>
    <div class="dungeon-grid">${DUNGEONS.map(d => `<span class="dungeon">🗝️ ${d}</span>`).join('')}</div>
    <p class="muted">Reglas previstas: cada acierto da XP; cada 5 aciertos subes de rango; los errores no castigan, solo dan menos recompensa; las pistas reducen un poco el premio.</p>
    <button class="btn btn-soft btn-block" onclick="closeModal()">Cerrar</button>
  </div>`;
  m.classList.add('open');
}
function closeModal() { $('#modal').classList.remove('open'); $('#modal').innerHTML = ''; }

/* ====================================================================== */
/*  EFECTOS                                                                */
/* ====================================================================== */
function toast(html) {
  const t = el('div', 'toast', html);
  $('#toasts').appendChild(t);
  setTimeout(() => t.classList.add('show'), 10);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
}
function flashShake() {
  const s = $('#stage'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake');
}
function fireConfetti() {
  if (window.confetti) {
    window.confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 },
      colors: ['#ffd76a', '#a78bfa', '#34d399', '#60a5fa'] });
  }
}

/* ====================================================================== */
/*  HELPERS                                                                */
/* ====================================================================== */
function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ¿La ayuda (pistas/explicación) está disponible? No en examen ni en difícil. */
function helpAllowed() {
  return state.mode !== 'examen' && state.gameDifficulty !== 'dificil';
}

/*
  Genera al menos 5 opciones (1 correcta + distractores) para el MODO FÁCIL.
  Distractores: números cercanos (si la respuesta es numérica) + respuestas de
  otros ejercicios del mismo nivel. No aplica a ejercicios de escribir código.
*/
function easyOptions(ex) {
  const correct = String(ex.answer);
  const set = new Set();
  const isInt = /^-?\d+$/.test(correct);
  const isDec = /^-?\d+\.\d+$/.test(correct);
  if (isInt) {
    const n = parseInt(correct, 10);
    [n + 1, n - 1, n + 2, n - 2, n + 3, n - 3, 2 * n, n + 5].forEach(v => {
      if (v !== n) set.add(String(v));
    });
  } else if (isDec) {
    const n = parseFloat(correct);
    [n + 1, n - 1, n + 0.5, n - 0.5, n + 2, n * 2].forEach(v => {
      if (Math.abs(v - n) > 1e-9) set.add(v.toFixed(1));
    });
  }
  // Distractores tomados de otros ejercicios del nivel.
  currentList().forEach(e => {
    if (e !== ex && !e.selfCheck && e.type !== 'mc' && e.answer != null) {
      const s = String(e.answer);
      if (s !== correct) set.add(s);
    }
  });
  const distract = shuffle([...set]).slice(0, 4);
  return shuffle([correct, ...distract]);
}

/*
  MODO NORMAL (mixto / "trampa"): devuelve 3 opciones.
  A veces incluye la respuesta correcta entre ellas, y a veces NO (solo
  señuelos), para que el jugador dude y use el botón "Otra" si cree que la
  respuesta no está. Devuelve { options:[3], includeCorrect:bool }.
*/
function normalOptions(ex) {
  const correct = String(ex.answer);
  // Reutiliza el generador de fácil y quita la correcta para tener señuelos.
  const pool = easyOptions(ex).filter(v => v !== correct &&
    !checkAnswer(ex, v).correct);
  const includeCorrect = Math.random() < 0.5;   // ~50% trampa
  let options;
  if (includeCorrect) {
    options = shuffle([correct, ...shuffle(pool).slice(0, 2)]);
  } else {
    options = shuffle(pool).slice(0, 3);
  }
  return { options, includeCorrect };
}

/* Revela el textbox del modo Normal cuando el jugador elige "Otra". */
function revealOther(btn) {
  if (state.answered) return;
  document.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
  btn.classList.add('selected');
  const box = $('#other-box');
  if (box) {
    box.hidden = false;
    const inp = $('#answer');
    if (inp) inp.focus();
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* ====================================================================== */
/*  INICIO                                                                 */
/* ====================================================================== */
function boot() {
  load();
  // Asegura que arrancamos en contenido jugable.
  if (!hasContent(state.lang, state.level)) { state.lang = 'c'; state.level = 1; state.idx = 0; }

  // Barra de comando de texto libre.
  const cmdInput = $('#cmd-input');
  cmdInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const a = parseCommand(cmdInput.value);
      if (a) { cmd(a); cmdInput.value = ''; }
      else toast('Comando no reconocido. Prueba: pista, explícalo, siguiente, subir nivel…');
    }
  });

  render();
  updateDiffBar();
  setTimeout(() => toast(pick(FLAVOR.greet)), 400);
}

document.addEventListener('DOMContentLoaded', boot);
