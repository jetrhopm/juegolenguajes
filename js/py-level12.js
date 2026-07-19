/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 12 — Selección múltiple
   Python NO tiene el switch clásico de C/Java/JS. Para elegir entre varios
   casos se usa if/elif/else o, desde Python 3.10, match/case (que NO tiene
   fall-through: cada case es independiente, sin break).
   ========================================================================= */
CONTENT.python[12] = [
  {
    type: 'mc', concept: '¿Python tiene switch?',
    code:
`# En C/Java/JS:  switch (x) { case 1: ...; break; }`,
    question: '¿Cómo elige Python entre varios casos?',
    options: [
      'Python NO tiene el switch clásico: usa if/elif/else, o match/case (desde Python 3.10).',
      'Con switch igual que C.', 'Con un for.', 'No se puede elegir.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo: C, Java y JS tienen switch. Python usa if/elif o el moderno match/case.',
      langs: [{ id: 'c', code: `switch (x) {...}   // C` }, { id: 'js', code: `switch (x) {...}   // JS` }] },
    hints: ['¿Existe switch en Python?'], good: 'Conociste la selección múltiple de Python.', confuse: 'if/elif o match/case.', steps: ['Python: if/elif o match/case.'],
    remember: 'Python no tiene switch clásico; usa if/elif o match/case.'
  },
  {
    type: 'output', concept: 'Menú con if/elif',
    code:
`op = 3
if op == 1:
    print("jugar")
elif op == 2:
    print("opciones")
elif op == 3:
    print("salir")`,
    question: '¿Qué imprime?',
    accept: ['salir'], answer: 'salir',
    compare: { note: 'La forma universal en Python: una cadena if/elif.', langs: [{ id: 'c', code: `switch → case 3: "salir"   // C` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['op = 3.'], good: 'Menú con if/elif.', confuse: 'op==3 → "salir".', steps: ['elif op==3 → "salir".'],
    remember: 'if/elif es la forma clásica de elegir entre casos en Python.'
  },
  {
    type: 'output', concept: 'if/elif con else',
    code:
`op = 9
if op == 1:
    print("uno")
else:
    print("otro")`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'else es el "default".', langs: [{ id: 'c', code: `// C: default` }, { id: 'js', code: `// JS: default` }] },
    hints: ['¿op es 1?'], good: 'else atrapa lo demás.', confuse: 'op≠1 → else.', steps: ['else → "otro".'],
    remember: 'else cubre los casos no contemplados.'
  },
  {
    type: 'output', concept: 'match / case (Python 3.10+)',
    code:
`x = 2
match x:
    case 1:
        print("uno")
    case 2:
        print("dos")
    case _:
        print("otro")`,
    question: '¿Qué imprime?',
    accept: ['dos'], answer: 'dos',
    compare: { note: 'Exclusivo de Python (3.10+): match/case es lo más parecido a un switch. case _ es el "por defecto".',
      langs: [{ id: 'c', code: `switch (x){ case 2: "dos"; }   // C` }, { id: 'js', code: `// JS: switch` }] },
    explica: 'match x: compara x con cada case. Aquí x es 2, así que entra a "case 2" e imprime "dos". El "case _" sería el caso por defecto (como default).',
    hints: ['x = 2.'], good: 'Usaste match/case.', confuse: 'case 2 → "dos".', steps: ['x=2 → "dos".'],
    remember: 'match/case (Python 3.10+) elige por valor; case _ es el por defecto.'
  },
  {
    type: 'output', concept: 'match con case _ (por defecto)',
    code:
`x = 9
match x:
    case 1:
        print("uno")
    case _:
        print("otro")`,
    question: '¿Qué imprime?',
    accept: ['otro'], answer: 'otro',
    compare: { note: 'case _ funciona como el default del switch.', langs: [{ id: 'c', code: `default:   // C` }, { id: 'js', code: `default:   // JS` }] },
    hints: ['¿Hay case 9?'], good: 'case _ atrapa lo demás.', confuse: 'No hay case 9 → case _.', steps: ['case _ → "otro".'],
    remember: 'En match, case _ es el caso por defecto.'
  },
  {
    type: 'output', concept: 'Rangos: mejor con if/elif',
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
    compare: { note: 'Para RANGOS (temp < 25) se usa if/elif; match compara valores exactos.', langs: [{ id: 'c', code: `// C: if/else` }, { id: 'js', code: `// JS: if/else` }] },
    hints: ['¿30<10? ¿30<25?'], good: 'Para rangos, if/elif.', confuse: '"calor".', steps: ['Nada se cumple → "calor".'],
    remember: 'Para rangos usa if/elif; para valores exactos, match.'
  },
  {
    type: 'output', concept: 'match agrupando valores con |',
    code:
`n = 2
match n:
    case 1 | 2 | 3:
        print("bajo")
    case _:
        print("alto")`,
    question: '¿Qué imprime?',
    accept: ['bajo'], answer: 'bajo',
    compare: { note: 'Exclusivo de Python: en match, "case 1 | 2 | 3" agrupa varios valores en un mismo case (el | significa "o").',
      langs: [{ id: 'c', code: `case 1: case 2: case 3:   // C: agrupa apilando` }] },
    explica: 'En match puedes agrupar valores con | (o): "case 1 | 2 | 3" coincide si n es 1, 2 o 3. Como n es 2, imprime "bajo".',
    hints: ['1, 2 o 3 → "bajo".'], good: 'Agrupaste valores con |.', confuse: 'n=2 → "bajo".', steps: ['case 1|2|3 → "bajo".'],
    remember: 'En match, case 1 | 2 | 3 agrupa varios valores.'
  },
  {
    type: 'output', concept: 'Calculadora con if/elif',
    code:
`a = 8
b = 2
op = "/"
if op == "+":
    r = a + b
elif op == "-":
    r = a - b
elif op == "/":
    r = a // b
print(r)`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'if/elif sobre un operador (texto). Usamos // para 8/2 = 4 (entero).', langs: [{ id: 'c', code: `switch (op)   // C` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['op es la división.'], good: 'Calculadora con if/elif.', confuse: '8 // 2 = 4.', steps: ['op=="/" → 8//2 = 4.'],
    remember: 'if/elif sobre el operador es una calculadora en Python.'
  },
  {
    type: 'output', concept: 'match sobre texto',
    code:
`dia = "lunes"
match dia:
    case "lunes":
        print("inicio")
    case "viernes":
        print("casi")`,
    question: '¿Qué imprime?',
    accept: ['inicio'], answer: 'inicio',
    compare: { note: 'match también funciona con texto (como el switch de Java/JS sobre String; C no acepta cadenas).',
      langs: [{ id: 'java', code: `switch (dia){ case "lunes": ... }   // Java` }, { id: 'c', code: `// C: switch no acepta cadenas` }] },
    hints: ['dia es "lunes".'], good: 'match sobre texto.', confuse: '"lunes" → "inicio".', steps: ['case "lunes" → "inicio".'],
    remember: 'match funciona con texto, igual que el switch de Java/JS.'
  },
  {
    type: 'mc', concept: 'match NO tiene fall-through',
    code:
`match x:
    case 1:
        print("uno")
    case 2:
        print("dos")`,
    question: '¿Necesita break como el switch de C/Java/JS?',
    options: [
      'No: en match/case cada caso es independiente y NO se cae al siguiente. No hace falta break.',
      'Sí, igual que el switch.', 'Solo a veces.', 'Hay que poner break al final.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia clave con el switch clásico: el switch de C/Java/JS "cae" al siguiente case sin break; match NO cae. Por eso match no usa break.',
      langs: [{ id: 'c', code: `case 1: ...; break;   // C: necesita break` }, { id: 'js', code: `case 1: ...; break;   // JS` }] },
    explica: 'En el switch de C/Java/JS, si olvidas el break, la ejecución "cae" al siguiente caso (fall-through). En match de Python eso NO pasa: solo se ejecuta el caso que coincide, sin necesidad de break.',
    hints: ['¿match cae al siguiente case?'], good: 'Entendiste que match no tiene fall-through.', confuse: 'match no necesita break.', steps: ['Solo corre el case que coincide.'],
    remember: 'match/case no tiene fall-through (no usa break); el switch clásico sí.'
  },
  {
    type: 'output', concept: 'Calificación con if/elif',
    code:
`g = "B"
if g == "A":
    print("excelente")
elif g == "B":
    print("bien")
elif g == "C":
    print("regular")`,
    question: '¿Qué imprime?',
    accept: ['bien'], answer: 'bien',
    compare: { note: 'Selección por texto con if/elif.', langs: [{ id: 'c', code: `// C: switch char` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['g es "B".'], good: 'if/elif sobre texto.', confuse: '"B" → "bien".', steps: ['elif g=="B" → "bien".'],
    remember: 'if/elif también sirve para elegir según texto.'
  },
  {
    type: 'output', concept: 'Calificación con match',
    code:
`g = "B"
match g:
    case "A":
        print("excelente")
    case "B":
        print("bien")
    case "C":
        print("regular")`,
    question: '¿Qué imprime?',
    accept: ['bien'], answer: 'bien',
    compare: { note: 'Lo mismo con match/case.', langs: [{ id: 'java', code: `switch (g){ case "B": ... }   // Java` }] },
    hints: ['g es "B".'], good: 'match sobre texto.', confuse: '"B" → "bien".', steps: ['case "B" → "bien".'],
    remember: 'match elige por valor exacto (números o texto).'
  },
  {
    type: 'output', concept: 'Opción inválida con if/elif',
    code:
`op = 5
if op == 1 or op == 2 or op == 3:
    print("valido")
else:
    print("invalido")`,
    question: '¿Qué imprime?',
    accept: ['invalido'], answer: 'invalido',
    compare: { note: 'Con if/elif se agrupan opciones usando or.', langs: [{ id: 'c', code: `// C: default` }, { id: 'js', code: `// JS: default` }] },
    hints: ['¿5 entre 1 y 3?'], good: 'else valida opciones.', confuse: '5 no es 1-3 → else.', steps: ['else → "invalido".'],
    remember: 'else (o case _) detecta entradas fuera de las válidas.'
  },
  {
    type: 'fill', concept: 'Completar el "por defecto" del match',
    code:
`match x:
    case 1:
        print("uno")
    case ___:        # por defecto
        print("otro")`,
    question: 'Escribe lo que va en el case por defecto.',
    accept: ['_'], answer: '_',
    compare: { note: 'En match, el caso por defecto es case _ (guion bajo). Equivale al default del switch.',
      langs: [{ id: 'c', code: `default:   // C` }, { id: 'js', code: `default:   // JS` }] },
    hints: ['Es un guion bajo.'], good: 'Recordaste case _.', confuse: 'El por defecto es case _.', steps: ['case _:'],
    remember: 'En match, el por defecto es case _ .'
  },
  {
    type: 'mc', concept: '¿Qué es case _ ?',
    code:
`match x:
    case 1:
        ...
    case _:
        ...`,
    question: '¿Qué representa case _ en un match?',
    options: ['El caso "por defecto": se ejecuta si ningún otro case coincidió.', 'Un error.', 'El primer caso.', 'Una variable llamada guion.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Equivale al default del switch de C/Java/JS.', langs: [{ id: 'c', code: `default:   // C` }, { id: 'js', code: `default:   // JS` }] },
    hints: ['¿Cuándo se ejecuta?'], good: 'case _ es el por defecto.', confuse: 'Como default.', steps: ['case _ = por defecto.'],
    remember: 'case _ es el "por defecto" del match.'
  },
  {
    type: 'output', concept: 'Usar un objeto con match',
    code:
`item = 2
vida = 50
match item:
    case 1:
        vida += 20
    case 2:
        vida += 50
    case 3:
        vida -= 10
print(vida)`,
    question: '¿Con cuánta vida queda?',
    accept: ['100'], answer: '100',
    compare: { note: 'match elige el efecto del objeto (sin break).', langs: [{ id: 'c', code: `switch (item)   // C: con break` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['item 2 = +50.'], good: 'Efecto de objetos con match.', confuse: '50+50 = 100.', steps: ['case 2 → +50 → 100.'],
    remember: 'match resuelve qué efecto aplica cada objeto/acción.'
  },
  {
    type: 'output', concept: 'Tarifa con if/elif',
    code:
`edad = 8
if edad < 12:
    precio = 5
else:
    precio = 10
print(precio)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Para rangos de edad, if/elif (no match).', langs: [{ id: 'c', code: `// C: if/else` }, { id: 'js', code: `// JS: if/else` }] },
    hints: ['¿8 < 12?'], good: 'Tarifa por rango con if.', confuse: '8<12 → 5.', steps: ['precio = 5.'],
    remember: 'Para rangos, if/elif es lo correcto (match es para valores exactos).'
  },
  {
    type: 'mc', concept: '¿if/elif o match?',
    code:
`# elegir entre varias opciones`,
    question: '¿Cuándo conviene cada uno?',
    options: [
      'match para valores exactos (1, 2, "lunes"...); if/elif para rangos o condiciones complejas (x < 25, x > 0 and ...).',
      'Siempre match.', 'Siempre if/elif.', 'Son idénticos.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'match brilla con valores exactos; if/elif es más flexible (rangos, varias variables).' },
    hints: ['¿Valores exactos o rangos?'], good: 'Sabes cuándo usar cada uno.', confuse: 'match: exactos; if/elif: rangos.', steps: ['Exactos → match; rangos → if/elif.'],
    remember: 'match para valores exactos; if/elif para rangos y condiciones complejas.'
  },
  {
    type: 'code', concept: 'Escribir una selección con if/elif',
    code:
`op = 1
# 1 -> "A", 2 -> "B", cualquier otro -> "X"`,
    question: 'Escribe el if/elif/else para op: 1→"A", 2→"B", else→"X".',
    accept: [], answer:
`if op == 1:
    print("A")
elif op == 2:
    print("B")
else:
    print("X")`,
    selfCheck: true,
    compare: { note: 'Sin break ni llaves; con : e indentación.', langs: [{ id: 'c', code: `switch (op){...}   // C` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['if/elif/else con : .'], good: 'Selección con if/elif.', confuse: 'No olvides los dos puntos.', steps: ['if op == 1: ... elif op == 2: ... else: ...'],
    remember: 'En Python la selección múltiple básica es if/elif/else.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (comando con match)',
    code:
`comando = "curar"
vida = 40
match comando:
    case "curar":
        vida += 30
    case "dano":
        vida -= 30
print(vida)`,
    question: '¿Con cuánta vida queda?',
    accept: ['70'], answer: '70',
    compare: { note: 'match sobre un comando de texto, sin break.', langs: [{ id: 'java', code: `switch (comando)   // Java` }, { id: 'js', code: `// JS: switch` }] },
    hints: ['comando "curar" → +30.'], good: 'Comando con match.', confuse: '40 + 30 = 70.', steps: ['case "curar" → +30 → 70.'],
    remember: 'match sobre comandos de texto elige la acción a ejecutar.'
  },
];
