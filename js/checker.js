/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Verificación de respuestas
   -------------------------------------------------------------------------
   Tipos auto-evaluables: output, value, fill, mc.
   Tipos de criterio propio (selfCheck): code, explain -> se muestra la
   solución modelo y el jugador se autoevalúa.
   ========================================================================= */

/* Normaliza texto para comparar de forma flexible. */
function normalize(s) {
  const base = String(s)
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ')        // colapsa espacios
    .replace(/,/g, '.');         // 4,5 == 4.5
  // Quita punto/; final SOLO si queda algo (para no vaciar respuestas como "." o ";").
  const stripped = base.replace(/[.;]+$/, '');
  return stripped.length ? stripped : base;
}

/* Para opción múltiple: convierte índice (0,1,2..) a letra (a,b,c..). */
function indexToLetter(i) {
  return String.fromCharCode(97 + i);
}

/*
  Evalúa la respuesta del jugador contra un ejercicio.
  Devuelve { correct: bool, selfCheck: bool }.
  - selfCheck: el ejercicio no se puede verificar automáticamente.
*/
function checkAnswer(exercise, raw) {
  if (exercise.selfCheck) {
    return { correct: null, selfCheck: true };
  }

  const user = normalize(raw);
  if (user === '') return { correct: false, selfCheck: false };

  // Lista de respuestas aceptadas (normalizadas).
  const accepted = (exercise.accept || []).map(normalize);

  // En opción múltiple aceptamos SOLO la opción correcta, ya sea como letra
  // (b), número (2) o el texto completo de esa opción.
  if (exercise.type === 'mc' && exercise.options) {
    const ans = normalize(exercise.answer || '');
    let ci = -1;
    if (/^[a-z]$/.test(ans)) ci = ans.charCodeAt(0) - 97;   // 'b' -> 1
    else if (/^\d+$/.test(ans)) ci = parseInt(ans, 10) - 1; // '2' -> 1
    if (ci >= 0 && ci < exercise.options.length) {
      accepted.push(indexToLetter(ci));            // letra correcta
      accepted.push(String(ci + 1));               // número correcto
      accepted.push(normalize(exercise.options[ci])); // texto correcto
    }
  }

  const correct = accepted.includes(user);
  return { correct, selfCheck: false };
}
