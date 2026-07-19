/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 2 — Condicionales
   Exclusivo de Python: el bloque se marca con dos puntos ":" e INDENTACIÓN
   (sangría), no con llaves. Operadores lógicos en palabras: and, or, not.
   "else if" se escribe elif. True/False van con mayúscula.
   ========================================================================= */
CONTENT.python[2] = [
  {
    type: 'output', concept: 'if simple (con : e indentación)',
    code:
`x = 5
if x > 3:
    print("mayor")`,
    question: '¿Qué imprime?',
    accept: ['mayor'], answer: 'mayor',
    compare: { note: 'Exclusivo de Python: el if termina en : y lo de adentro va indentado (con sangría), sin llaves.',
      langs: [{ id: 'c', code: `if (x > 3) { printf("mayor"); }   // C: llaves` }, { id: 'js', code: `if (x > 3) { console.log("mayor"); }   // JS` }] },
    explica: 'En Python, después de la condición va dos puntos : y lo que está dentro del if se escribe con una sangría (4 espacios). No se usan llaves { } como en los otros lenguajes.',
    hints: ['¿5 > 3?'], good: 'El if corre si la condición es verdadera.', confuse: '"mayor".', steps: ['5>3 → "mayor".'],
    remember: 'En Python el bloque se marca con : y sangría, no con llaves.'
  },
  {
    type: 'output', concept: 'if falso (no imprime)',
    code:
`x = 2
if x > 5:
    print("hola")`,
    question: '¿Qué imprime? (si nada, escribe "nada")',
    accept: ['nada', 'no imprime nada', 'no imprime'], answer: 'nada',
    compare: { note: 'Sin else, un if falso no hace nada (igual que en todos).',
      langs: [{ id: 'c', code: `// C: nada` }, { id: 'js', code: `// JS: nada` }] },
    hints: ['¿2 > 5?'], good: 'Un if falso no hace nada.', confuse: 'Nada.', steps: ['2>5 falso → nada.'],
    remember: 'Sin else, un if falso se salta.'
  },
  {
    type: 'output', concept: 'Igualdad con ==',
    code:
`a = 4
if a == 4:
    print("igual")`,
    question: '¿Qué imprime?',
    accept: ['igual'], answer: 'igual',
    compare: { note: 'En Python se compara con == (no hay === como en JS). Funciona también con texto.',
      langs: [{ id: 'js', code: `if (a === 4) ...   // JS usa ===` }, { id: 'c', code: `if (a == 4) ...   // C` }] },
    hints: ['== compara.'], good: 'Comparaste con ==.', confuse: 'a == 4 verdadero.', steps: ['a=4 → "igual".'],
    remember: 'En Python se compara con == (no existe ===).'
  },
  {
    type: 'output', concept: 'if / else',
    code:
`x = 1
if x > 10:
    print("A")
else:
    print("B")`,
    question: '¿Qué imprime?',
    accept: ['b'], answer: 'B',
    compare: { note: 'if/else con : e indentación.',
      langs: [{ id: 'c', code: `// C: "B"` }, { id: 'js', code: `// JS: "B"` }] },
    hints: ['¿1 > 10?'], good: 'El else corre al fallar el if.', confuse: '"B".', steps: ['1>10 falso → else → "B".'],
    remember: 'else: también lleva : y su bloque indentado.'
  },
  {
    type: 'output', concept: 'Menor que <',
    code:
`edad = 15
if edad < 18:
    print("menor")
else:
    print("mayor")`,
    question: '¿Qué imprime?',
    accept: ['menor'], answer: 'menor',
    compare: { note: 'El < es igual en todos.',
      langs: [{ id: 'c', code: `// C: "menor"` }, { id: 'js', code: `// JS: "menor"` }] },
    hints: ['¿15 < 18?'], good: 'Comparaste con <.', confuse: '"menor".', steps: ['15<18 → "menor".'],
    remember: '< pregunta si el primero es estrictamente menor.'
  },
  {
    type: 'output', concept: 'Valores "verdaderos" (texto no vacío)',
    code:
`nombre = "Ana"
if nombre:
    print("hay nombre")
else:
    print("vacio")`,
    question: '¿Qué imprime?',
    accept: ['hay nombre'], answer: 'hay nombre',
    compare: { note: 'Como en JS: un texto con contenido cuenta como verdadero; "" (vacío), 0 y None cuentan como falso.',
      langs: [{ id: 'js', code: `if (nombre) ...   // JS: igual idea` }] },
    explica: 'En Python no hace falta comparar: un texto que tiene letras cuenta como "verdadero", y un texto vacío "", el 0 y None cuentan como "falso". Como nombre = "Ana", entra al if.',
    hints: ['¿"Ana" cuenta como verdadero?'], good: 'Entendiste los valores "verdaderos".', confuse: 'Un texto no vacío es verdadero.', steps: ['"Ana" → "hay nombre".'],
    remember: 'En Python, un texto no vacío y un número distinto de 0 cuentan como verdadero.'
  },
  {
    type: 'output', concept: 'Mayor o igual >=',
    code:
`n = 10
if n >= 10:
    print("ok")`,
    question: '¿Qué imprime?',
    accept: ['ok'], answer: 'ok',
    compare: { note: '>= incluye la igualdad, igual que en todos.',
      langs: [{ id: 'c', code: `// C: "ok"` }, { id: 'js', code: `// JS: "ok"` }] },
    hints: ['¿10 >= 10?'], good: '>= también es verdadero al ser iguales.', confuse: '"ok".', steps: ['10>=10 → "ok".'],
    remember: '>= es verdadero si es mayor O igual.'
  },
  {
    type: 'fill', concept: 'Completar: menor o igual',
    code:
`v = 5
if v ___ 5:           # "si" cuando v es 5 o MENOS
    print("si")`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['<=', '=<'], answer: '<=',
    compare: { note: 'El operador <= es igual en todos.',
      langs: [{ id: 'c', code: `if (v <= 5) ...   // C` }, { id: 'js', code: `// JS: v <= 5` }] },
    hints: ['"5 o menos" incluye el 5.'], good: 'Incluiste el borde.', confuse: '<=.', steps: ['Operador <=.'],
    remember: '<= incluye el valor del borde.'
  },
  {
    type: 'output', concept: 'elif (en vez de "else if")',
    code:
`x = 2
if x == 1:
    print("uno")
elif x == 2:
    print("dos")
else:
    print("otro")`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'Exclusivo de Python: "else if" se escribe en una sola palabra: elif.',
      langs: [{ id: 'c', code: `else if (x == 2) ...   // C` }, { id: 'js', code: `else if (x === 2) ...   // JS` }] },
    explica: 'En Python, cuando quieres encadenar otra condición, se escribe elif (junto), no "else if". Aquí x es 2 → imprime "dos".',
    hints: ['¿Cuál es verdadera?'], good: 'Usaste elif.', confuse: 'x==2 → "dos".', steps: ['x==2 → "dos".'],
    remember: 'En Python "else if" se escribe elif.'
  },
  {
    type: 'output', concept: 'elif que cae en else',
    code:
`x = 9
if x == 1:
    print("uno")
elif x == 2:
    print("dos")
else:
    print("otro")`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'Igual que en todos: si nada coincide, corre el else.',
      langs: [{ id: 'c', code: `// C: "otro"` }, { id: 'js', code: `// JS: "otro"` }] },
    hints: ['¿Alguna se cumple?'], good: 'El else final atrapa lo demás.', confuse: '"otro".', steps: ['Nada coincide → "otro".'],
    remember: 'El else final cubre los casos restantes.'
  },
  {
    type: 'output', concept: 'Operador Y (and)',
    code:
`edad = 20
if edad >= 18 and edad < 65:
    print("adulto")
else:
    print("otro")`,
    question: '¿Qué imprime?',
    accept: ['adulto'], answer: 'adulto',
    compare: { note: 'Exclusivo de Python: el "Y" se escribe con la palabra and (no &&).',
      langs: [{ id: 'c', code: `edad >= 18 && edad < 65   // C: &&` }, { id: 'js', code: `... && ...   // JS: &&` }] },
    explica: 'En Python, el "Y" lógico se escribe con la palabra and (en vez de && de los otros lenguajes). Exige que AMBAS condiciones sean verdaderas.',
    hints: ['¿20>=18 y 20<65?'], good: 'Usaste and.', confuse: 'Ambas se cumplen.', steps: ['Sí and Sí → "adulto".'],
    remember: 'En Python el "Y" es la palabra and (no &&).'
  },
  {
    type: 'output', concept: 'Operador O (or)',
    code:
`dia = 6
if dia == 0 or dia == 6:
    print("finde")
else:
    print("laboral")`,
    question: '¿Qué imprime?',
    accept: ['finde'], answer: 'finde',
    compare: { note: 'Exclusivo de Python: el "O" se escribe con la palabra or (no ||).',
      langs: [{ id: 'c', code: `dia == 0 || dia == 6   // C: ||` }, { id: 'js', code: `... || ...   // JS: ||` }] },
    explica: 'En Python, el "O" lógico se escribe or (en vez de ||). Basta que UNA de las condiciones sea verdadera.',
    hints: ['¿dia == 6?'], good: 'Usaste or.', confuse: 'Con or basta una.', steps: ['dia==6 → "finde".'],
    remember: 'En Python el "O" es la palabra or (no ||).'
  },
  {
    type: 'output', concept: 'Negación (not)',
    code:
`llueve = False
if not llueve:
    print("salir")
else:
    print("quedarse")`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'Exclusivo de Python: la negación es la palabra not (no !). True/False van con mayúscula.',
      langs: [{ id: 'c', code: `if (!llueve) ...   // C: !` }, { id: 'js', code: `if (!llueve) ...   // JS: !` }] },
    explica: 'En Python, "no" se escribe not (en vez de !). Como llueve es False, not llueve es True → entra al if.',
    hints: ['not False = True.'], good: 'Aplicaste not.', confuse: '"salir".', steps: ['not False → True → "salir".'],
    remember: 'En Python la negación es not (no !); y se usa True/False con mayúscula.'
  },
  {
    type: 'fill', concept: 'Completar: condición de aprobado',
    code:
`nota = 70
if nota ___ 70:        # aprobado si es 70 o MÁS
    print("aprobado")
else:
    print("reprobado")`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>=', '=>'], answer: '>=',
    compare: { note: '>= es igual en todos.',
      langs: [{ id: 'c', code: `if (nota >= 70) ...   // C` }, { id: 'js', code: `// JS: nota >= 70` }] },
    hints: ['"70 o más" incluye el 70.'], good: 'Incluiste el borde.', confuse: '>=.', steps: ['Operador >=.'],
    remember: '"X o más" se traduce como >= X.'
  },
  {
    type: 'mc', concept: '¿Cómo se marca un bloque en Python?',
    code:
`if x > 3:
    print("mayor")`,
    question: '¿Con qué se marca el bloque del if en Python?',
    options: ['Con dos puntos : y la indentación (sangría) de las líneas de adentro.', 'Con llaves { }.', 'Con paréntesis.', 'Con punto y coma.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia clave: C, Java y JS usan llaves { }. Python usa : e indentación.',
      langs: [{ id: 'c', code: `if (...) { ... }   // C: llaves` }, { id: 'js', code: `if (...) { ... }   // JS: llaves` }] },
    explica: 'La gran diferencia visual de Python: no hay llaves. El bloque empieza con dos puntos : y todo lo que va dentro se escribe con una sangría (4 espacios). La indentación ES la estructura.',
    hints: ['¿Ves llaves en Python?'], good: 'Entendiste la indentación de Python.', confuse: ': y sangría.', steps: ['Bloque: : + indentación.'],
    remember: 'En Python el bloque se marca con : y sangría (no con llaves).'
  },
  {
    type: 'output', concept: 'Cadena con rangos (elif)',
    code:
`temp = 30
if temp < 10:
    print("frio")
elif temp < 25:
    print("templado")
else:
    print("calor")`,
    question: '¿Qué imprime?',
    accept: ['calor'], answer: 'calor',
    compare: { note: 'Misma cadena de rangos, con elif.',
      langs: [{ id: 'c', code: `// C: "calor"` }, { id: 'js', code: `// JS: "calor"` }] },
    hints: ['¿30<10? ¿30<25?'], good: 'Recorriste el rango.', confuse: '"calor".', steps: ['Nada se cumple → "calor".'],
    remember: 'Las cadenas if/elif/else dividen rangos; el orden importa.'
  },
  {
    type: 'output', concept: 'Combinar and y or con paréntesis',
    code:
`x = 5
if x > 0 and (x < 3 or x > 4):
    print("si")
else:
    print("no")`,
    question: '¿Qué imprime?',
    accept: ['si'], answer: 'si',
    compare: { note: 'Como en todos, pero con and/or en vez de &&/||.',
      langs: [{ id: 'js', code: `if (x > 0 && (x < 3 || x > 4)) ...   // JS` }] },
    hints: ['Resuelve el paréntesis primero.'], good: 'Respetaste el paréntesis.', confuse: '"si".', steps: ['x>0 sí.', '(5<3 no or 5>4 sí) → sí.'],
    remember: 'Los paréntesis controlan el orden al mezclar and y or.'
  },
  {
    type: 'output', concept: 'if anidado',
    code:
`edad = 20
dinero = 100
if edad >= 18:
    if dinero >= 50:
        print("entra")
    else:
        print("sin dinero")
else:
    print("menor")`,
    question: '¿Qué imprime?',
    accept: ['entra'], answer: 'entra',
    compare: { note: 'Los if anidados se ven por los DOS niveles de indentación.',
      langs: [{ id: 'c', code: `// C: "entra"` }, { id: 'js', code: `// JS: "entra"` }] },
    explica: 'Un if dentro de otro se nota por la doble sangría: el if interno está más indentado. Como edad>=18 y dinero>=50, imprime "entra".',
    hints: ['Primero el externo.'], good: 'Seguiste la lógica anidada.', confuse: '"entra".', steps: ['edad>=18 sí, dinero>=50 sí → "entra".'],
    remember: 'La indentación muestra qué if está dentro de cuál.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '# (sin código previo)',
    question: 'Escribe en Python: si la variable "vidas" vale 0, imprime "Game Over".',
    accept: [], answer:
`if vidas == 0:
    print("Game Over")`,
    selfCheck: true,
    compare: { note: 'Con : e indentación, == y print().',
      langs: [{ id: 'c', code: `if (vidas == 0) printf("Game Over");   // C` }, { id: 'js', code: `if (vidas === 0) console.log("Game Over");   // JS` }] },
    hints: ['if vidas == 0:  y abajo, indentado, print(...).'], good: 'Tradujiste con == y :.', confuse: 'No olvides los dos puntos y la sangría.', steps: ['if vidas == 0:', '    print("Game Over")'],
    remember: 'Patrón: if condición:  (dos puntos) y el bloque indentado.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (estado del jugador)',
    code:
`hp = 15
enemigo = 20
if hp <= 0:
    print("derrota")
elif hp < enemigo:
    print("en peligro")
else:
    print("ganando")`,
    question: '¿Qué imprime?',
    accept: ['en peligro'], answer: 'en peligro',
    compare: { note: 'Mismo mini-juego, con elif.',
      langs: [{ id: 'c', code: `// C: "en peligro"` }, { id: 'js', code: `// JS: "en peligro"` }] },
    hints: ['¿hp<=0? ¿hp<enemigo?'], good: 'Clasificaste el estado.', confuse: '15<20 → "en peligro".', steps: ['hp<=0 no.', '15<20 sí → "en peligro".'],
    remember: 'Una cadena if/elif/else clasifica el estado en categorías.'
  },
];
