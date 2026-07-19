/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Simulador de ejecución paso a paso
   -------------------------------------------------------------------------
   Reproduce un "trace" (rastro) de ejecución: resalta la línea actual,
   muestra la pila de llamadas (con la variable cambiando), la consola y una
   nota de qué está pasando. Ideal para visualizar la recursividad.

   Formato del campo "sim" en un ejercicio:
     sim: {
       lines: [ "línea 0", "línea 1", ... ],   // código a mostrar
       steps: [
         { l: <índice de línea>, s: ["main", "suma · n=4"], n: "nota", o: "consola" },
         ...
       ]
     }
   Claves cortas: l=línea, s=pila (stack), n=nota, o=salida (output/consola).
   ========================================================================= */

const simState = { sim: null, idx: 0, timer: null, playing: false };
const SIM_DELAY = 1400;   // ms entre pasos en reproducción automática

function openSimulator(sim, title) {
  simState.sim = sim;
  simState.idx = 0;
  simState.playing = false;
  simClearTimer();

  const m = document.getElementById('modal');
  m.innerHTML = `
    <div class="modal-box sim-box animate-in">
      <h3>🎬 Simulación paso a paso</h3>
      <p class="muted sim-sub">${title ? escapeHtml(title) : ''}</p>
      <div class="sim-code" id="sim-code"></div>
      <div class="sim-panels">
        <div class="sim-panel">
          <h4 id="sim-panel-title">📚 Pila de llamadas</h4>
          <div id="sim-stack" class="sim-stack"></div>
        </div>
        <div class="sim-panel">
          <h4>🖥️ Consola</h4>
          <div id="sim-console" class="sim-console"></div>
        </div>
      </div>
      <div class="sim-note" id="sim-note"></div>
      <div class="sim-controls">
        <button class="btn btn-soft sim-ctrl" onclick="simReset()" title="Reiniciar">⏮</button>
        <button class="btn btn-primary sim-ctrl-play" id="sim-play" onclick="simTogglePlay()">▶ Reproducir</button>
        <button class="btn btn-soft sim-ctrl" onclick="simStep()" title="Siguiente paso">⏭</button>
        <span class="sim-progress" id="sim-progress"></span>
      </div>
      <button class="btn btn-soft btn-block" onclick="simClose()">Cerrar</button>
    </div>`;
  m.classList.add('open');
  simRender();
}

function simRender() {
  const sim = simState.sim;
  if (!sim) return;
  const step = sim.steps[simState.idx];

  // Código con la línea actual resaltada.
  const codeEl = document.getElementById('sim-code');
  if (!codeEl) { simPause(); return; }   // el modal se cerró: detener
  codeEl.innerHTML = sim.lines.map((ln, i) => {
    const txt = escapeHtml(ln);
    return `<div class="sim-line${i === step.l ? ' active' : ''}">${txt.length ? txt : '&nbsp;'}</div>`;
  }).join('');
  // Centrar la línea activa.
  const activeLine = codeEl.querySelector('.sim-line.active');
  if (activeLine) activeLine.scrollIntoView({ block: 'nearest' });

  // Panel lateral: pila de llamadas (recursión) o variables (ciclos).
  const titleEl = document.getElementById('sim-panel-title');
  if (titleEl) titleEl.textContent = (sim.panelIcon || '📚') + ' ' + (sim.panelTitle || 'Pila de llamadas');
  const reverse = sim.reverse !== false;                 // por defecto, recursión (nuevo arriba)
  const stack = step.s || [];
  const hl = (step.hl != null) ? step.hl : stack.length - 1;   // qué entrada resaltar
  const stackEl = document.getElementById('sim-stack');
  let items = stack.map((f, i) => `<div class="sim-frame${i === hl ? ' top' : ''}">${escapeHtml(f)}</div>`);
  if (reverse) items = items.reverse();
  stackEl.innerHTML = stack.length ? items.join('') : '<div class="sim-empty">—</div>';

  // Consola.
  const out = step.o || '';
  document.getElementById('sim-console').innerHTML = out.length
    ? `<span class="sim-out-text">${escapeHtml(out)}</span><span class="sim-caret"></span>`
    : '<span class="sim-caret"></span>';

  // Nota de qué pasa.
  document.getElementById('sim-note').innerHTML = step.n ? escapeHtml(step.n) : '';
  document.getElementById('sim-progress').textContent = `paso ${simState.idx + 1}/${sim.steps.length}`;
}

function simStep() {
  if (simState.idx < simState.sim.steps.length - 1) {
    simState.idx++;
    simRender();
  } else {
    simPause();
  }
}
function simReset() { simState.idx = 0; simRender(); }

function simTogglePlay() { simState.playing ? simPause() : simPlay(); }
function simPlay() {
  if (simState.idx >= simState.sim.steps.length - 1) simState.idx = 0;  // reiniciar si terminó
  simState.playing = true;
  simUpdatePlayBtn();
  simClearTimer();
  simState.timer = setInterval(() => {
    if (!document.getElementById('sim-code')) { simPause(); return; }
    if (simState.idx < simState.sim.steps.length - 1) { simState.idx++; simRender(); }
    else { simPause(); }
  }, SIM_DELAY);
}
function simPause() { simState.playing = false; simUpdatePlayBtn(); simClearTimer(); }
function simClearTimer() { if (simState.timer) { clearInterval(simState.timer); simState.timer = null; } }
function simUpdatePlayBtn() {
  const b = document.getElementById('sim-play');
  if (b) b.innerHTML = simState.playing ? '⏸ Pausa' : '▶ Reproducir';
}
function simClose() { simPause(); closeModal(); }
