/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 3 — Ciclos
   Exclusivo de Python: el for usa range(n) o recorre una lista (for x in lista).
   No hay ++ (se usa i += 1) ni do-while. print() imprime cada valor en su línea.
   ========================================================================= */
CONTENT.python[3] = [
  {
    type: 'output', concept: 'for con range()',
    code:
`for i in range(3):
    print(i)`,
    question: '¿Qué números imprime, en orden?',
    accept: ['012', '0 1 2'], answer: '012',
    compare: { note: 'Exclusivo de Python: el for usa range(n), que da 0, 1, ..., n-1. En C/Java/JS se escribe for (i=0; i<n; i++).',
      langs: [{ id: 'c', code: `for (int i=0;i<3;i++) ...   // C` }, { id: 'js', code: `for (let i=0;i<3;i++) ...   // JS` }] },
    explica: 'range(3) genera los números 0, 1, 2 (empieza en 0 y no incluye el 3). El for recorre esos números uno por uno.',
    hints: ['range(3) → 0,1,2.'], good: 'Usaste range().', confuse: '0, 1, 2.', steps: ['i = 0,1,2.'],
    remember: 'En Python: for i in range(n) recorre 0..n-1.'
  },
  {
    type: 'output', concept: 'for con acumulador',
    code:
`suma = 0
for i in range(1, 4):
    suma += i
print(suma)`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'range(1, 4) da 1, 2, 3 (incluye el inicio, no el fin). El acumulador es igual que en todos.',
      langs: [{ id: 'c', code: `for (i=1;i<=3;i++) suma+=i;   // C` }, { id: 'js', code: `// JS: 6` }] },
    explica: 'range(1, 4) da 1, 2, 3 (empieza en 1, termina antes del 4). Los vamos sumando: 1+2+3 = 6.',
    hints: ['1+2+3.'], good: 'Usaste range(inicio, fin).', confuse: '6.', steps: ['suma = 1,3,6.'],
    remember: 'range(a, b) da a, a+1, ..., b-1 (no incluye b).'
  },
  {
    type: 'output', concept: 'while (sin ++)',
    code:
`i = 0
while i < 4:
    print("*")
    i += 1`,
    question: '¿Cuántos asteriscos imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'En Python el while se escribe con : e indentación, y se avanza con i += 1 (no hay ++).',
      langs: [{ id: 'c', code: `while (i<4){ ...; i++; }   // C` }, { id: 'js', code: `while (i<4){ ...; i++; }   // JS` }] },
    hints: ['i toma 0,1,2,3.'], good: 'Contaste las vueltas.', confuse: '4.', steps: ['4 vueltas.'],
    remember: 'En Python el while avanza con i += 1 (no hay ++).'
  },
  {
    type: 'value', concept: 'while que decrementa',
    code:
`n = 5
while n > 0:
    n -= 1`,
    question: '¿Cuánto vale n al final?',
    accept: ['0'], answer: '0',
    compare: { note: 'En Python se baja con n -= 1 (no hay --).',
      langs: [{ id: 'c', code: `while (n>0) n--;   // C` }, { id: 'js', code: `// JS: 0` }] },
    hints: ['Baja hasta 0.'], good: 'Hasta dónde baja.', confuse: '0.', steps: ['n → 0.'],
    remember: 'En Python se decrementa con n -= 1 (no hay --).'
  },
  {
    type: 'output', concept: 'for que recorre una lista',
    code:
`suma = 0
for n in [10, 20, 30]:
    suma += n
print(suma)`,
    question: '¿Qué imprime?',
    accept: ['60'], answer: '60',
    compare: { note: 'Exclusivo de Python: el for puede recorrer directamente los valores de una lista. (JS tiene algo parecido con for...of.)',
      langs: [{ id: 'js', code: `for (let n of [10,20,30]) ...   // JS: for...of` }, { id: 'c', code: `// C: con índice y a[i]` }] },
    explica: 'En Python, "for n in [10, 20, 30]" toma uno por uno los valores de la lista (10, luego 20, luego 30), sin necesidad de un índice. Sumados dan 60.',
    hints: ['n toma 10, 20, 30.'], good: 'Recorriste una lista con for.', confuse: '10+20+30 = 60.', steps: ['n=10,20,30 → 60.'],
    remember: 'En Python: for x in lista recorre los valores directamente.'
  },
  {
    type: 'output', concept: 'range con paso',
    code:
`for i in range(0, 6, 2):
    print(i)`,
    question: '¿Qué números imprime, en orden?',
    accept: ['0 2 4', '024'], answer: '0 2 4',
    compare: { note: 'Exclusivo de Python: range(inicio, fin, paso). Aquí el paso es 2.',
      langs: [{ id: 'c', code: `for (i=0;i<6;i+=2) ...   // C` }, { id: 'js', code: `// JS: i += 2` }] },
    explica: 'range(0, 6, 2) empieza en 0, va de 2 en 2 y para antes del 6: da 0, 2, 4.',
    hints: ['De 2 en 2: 0, 2, 4.'], good: 'Usaste range con paso.', confuse: '0, 2, 4.', steps: ['i = 0,2,4.'],
    remember: 'range(inicio, fin, paso) controla de cuánto en cuánto avanza.'
  },
  {
    type: 'value', concept: 'Contar iteraciones',
    code:
`total = 0
for i in range(1, 11):
    total += 1`,
    question: '¿Cuánto vale total?',
    accept: ['10'], answer: '10',
    compare: { note: 'range(1, 11) da 1..10, o sea 10 valores.',
      langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['range(1,11) → 1..10.'], good: 'Contaste las vueltas.', confuse: '10.', steps: ['10 vueltas.'],
    remember: 'range(1, n+1) da n valores (de 1 a n).'
  },
  {
    type: 'output', concept: 'while con acumulador',
    code:
`s = 0
i = 1
while i <= 5:
    s += i
    i += 1
print(s)`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos (con i += 1).',
      langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['1+2+3+4+5.'], good: 'Acumulaste en un while.', confuse: '15.', steps: ['suma 1..5 = 15.'],
    remember: 'La suma 1..n acumula en cada vuelta.'
  },
  {
    type: 'value', concept: 'Acumulador por producto (factorial)',
    code:
`p = 1
for i in range(1, 5):
    p *= i`,
    question: '¿Cuánto vale p al final?',
    accept: ['24'], answer: '24',
    compare: { note: 'range(1, 5) da 1,2,3,4. El producto inicia en 1.',
      langs: [{ id: 'c', code: `// C: 24` }, { id: 'js', code: `// JS: 24` }] },
    hints: ['1·2·3·4.'], good: 'Acumulador multiplicativo.', confuse: '24.', steps: ['p = 1,2,6,24.'],
    remember: 'El producto inicia en 1.'
  },
  {
    type: 'output', concept: 'Cuenta regresiva (range con paso -1)',
    code:
`for i in range(3, 0, -1):
    print(i)`,
    question: '¿Qué números imprime, en orden?',
    accept: ['321', '3 2 1'], answer: '321',
    compare: { note: 'Exclusivo de Python: con paso -1, range va hacia atrás. range(3, 0, -1) da 3, 2, 1.',
      langs: [{ id: 'c', code: `for (i=3;i>=1;i--) ...   // C` }, { id: 'js', code: `// JS: i--` }] },
    explica: 'range(3, 0, -1) empieza en 3 y baja de 1 en 1 hasta antes del 0: da 3, 2, 1.',
    hints: ['Baja: 3, 2, 1.'], good: 'range hacia atrás.', confuse: '3, 2, 1.', steps: ['i = 3,2,1.'],
    remember: 'range(a, b, -1) cuenta hacia atrás.'
  },
  {
    type: 'output', concept: 'Contar pares en un rango',
    code:
`c = 0
for i in range(1, 11):
    if i % 2 == 0:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'for + if igual que en todos.',
      langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['2,4,6,8,10.'], good: 'Combinaste ciclo y condición.', confuse: '5.', steps: ['5 pares.'],
    remember: 'if dentro de un for cuenta los que cumplen.'
  },
  {
    type: 'output', concept: 'Sumar solo los pares',
    code:
`s = 0
for i in range(1, 7):
    if i % 2 == 0:
        s += i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en todos.',
      langs: [{ id: 'c', code: `// C: 12` }, { id: 'js', code: `// JS: 12` }] },
    hints: ['2+4+6.'], good: 'Acumulaste de forma condicional.', confuse: '12.', steps: ['2+4+6 = 12.'],
    remember: 'Acumulador + condición = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'Acumular una expresión',
    code:
`total = 0
for i in range(1, 5):
    total += i * 2
print(total)`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en todos.',
      langs: [{ id: 'c', code: `// C: 20` }, { id: 'js', code: `// JS: 20` }] },
    hints: ['2+4+6+8.'], good: 'Acumulaste i·2.', confuse: '20.', steps: ['2+4+6+8 = 20.'],
    remember: 'Puedes acumular cualquier expresión en el ciclo.'
  },
  {
    type: 'fill', concept: 'Completar el final del range',
    code:
`for i in range(1, ___):   # imprimir 1, 2, 3, 4, 5
    print(i)`,
    question: 'Escribe el número que va en el espacio.',
    accept: ['6'], answer: '6',
    compare: { note: 'range(1, 6) da 1..5 (el fin NO se incluye). En C/Java sería i <= 5.',
      langs: [{ id: 'c', code: `for (i=1;i<=5;i++) ...   // C` }, { id: 'js', code: `// JS: i <= 5` }] },
    explica: 'range no incluye el número final. Para llegar al 5 hay que poner 6: range(1, 6) da 1, 2, 3, 4, 5.',
    hints: ['range no incluye el fin.'], good: 'Recordaste que el fin no se incluye.', confuse: 'range(1, 6) → 1..5.', steps: ['range(1, 6).'],
    remember: 'range(a, b) llega hasta b-1; para incluir el 5, usa range(1, 6).'
  },
  {
    type: 'mc', concept: 'Detectar el ciclo infinito',
    code:
`i = 0
while i < 5:
    print("x")
    # falta algo`,
    question: '¿Por qué nunca termina?',
    options: ['i nunca cambia; falta i += 1 para que i < 5 deje de cumplirse.', 'print es lento.', 'Falta declarar i.', 'while no admite print.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en todos (en Python con i += 1).',
      langs: [{ id: 'c', code: `// C: falta i++` }, { id: 'js', code: `// JS: falta i++` }] },
    hints: ['¿Quién modifica a i?'], good: 'Identificaste el ciclo infinito.', confuse: 'Falta i += 1.', steps: ['i no cambia → infinito.'],
    remember: 'Todo while necesita acercar su condición a falso (en Python, i += 1).'
  },
  {
    type: 'output', concept: 'Ciclos anidados (contar)',
    code:
`c = 0
for i in range(1, 3):
    for j in range(1, 4):
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Ciclos anidados igual que en todos.',
      langs: [{ id: 'c', code: `// C: 2×3 = 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['2 × 3.'], good: 'Multiplicaste las vueltas.', confuse: '6.', steps: ['2·3 = 6.'],
    remember: 'En ciclos anidados, las vueltas se multiplican.'
  },
  {
    type: 'output', concept: 'Suma de cuadrados',
    code:
`s = 0
for i in range(1, 6):
    s += i * i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['55'], answer: '55',
    compare: { note: 'Igual que en todos.',
      langs: [{ id: 'c', code: `// C: 55` }, { id: 'js', code: `// JS: 55` }] },
    hints: ['1+4+9+16+25.'], good: 'Acumulaste cuadrados.', confuse: '55.', steps: ['s = 1,5,14,30,55.'],
    remember: 'El acumulador puede sumar i*i.'
  },
  {
    type: 'mc', concept: '¿Python tiene do-while?',
    code:
`# En C/Java/JS existe:  do { ... } while (cond);`,
    question: '¿Cómo se hace un do-while en Python?',
    options: ['Python NO tiene do-while; se imita con while True y un break para salir.', 'Con do ... while.', 'Con repeat.', 'No se puede repetir nada.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo: C, Java y JS tienen do-while; Python no. Se usa while True con break.',
      langs: [{ id: 'c', code: `do { ... } while (cond);   // C` }, { id: 'js', code: `do { ... } while (cond);   // JS` }] },
    explica: 'Python no incluye el do-while. Cuando quieres ejecutar algo al menos una vez, se usa "while True:" y dentro un break que corta el ciclo cuando toca.',
    hints: ['¿Existe do-while en Python?'], good: 'Conociste una ausencia de Python.', confuse: 'while True + break.', steps: ['Python: while True con break.'],
    remember: 'Python no tiene do-while; se imita con while True + break.'
  },
  {
    type: 'code', concept: 'Escribir un ciclo',
    code: '# (sin código previo)',
    question: 'Escribe en Python: un for que imprima los números del 1 al 5.',
    accept: [], answer:
`for i in range(1, 6):
    print(i)`,
    selfCheck: true,
    compare: { note: 'Con range(1, 6); el 6 no se incluye.',
      langs: [{ id: 'c', code: `for (i=1;i<=5;i++) printf("%d", i);   // C` }, { id: 'js', code: `// JS: for (let i=1;i<=5;i++)` }] },
    hints: ['range(1, 6) y print(i).'], good: 'Usaste range correctamente.', confuse: 'El fin (6) no se incluye.', steps: ['for i in range(1, 6):', '    print(i)'],
    remember: 'for i in range(1, 6) recorre 1..5.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por ronda)',
    code:
`score = 0
for ronda in range(1, 4):
    score += ronda * 10
print(score)`,
    question: '¿Cuántos puntos tiene al final?',
    accept: ['60'], answer: '60',
    compare: { note: 'range(1, 4) da 1, 2, 3.',
      langs: [{ id: 'c', code: `// C: 10+20+30 = 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['10+20+30.'], good: 'Acumulaste puntaje por rondas.', confuse: '60.', steps: ['+10,+20,+30 = 60.'],
    remember: 'Un ciclo acumula puntaje a lo largo de turnos.'
  },
];
