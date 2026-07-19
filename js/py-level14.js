/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 14 — Referencias
   Python no tiene punteros. Los datos INMUTABLES (números, texto) se
   comportan como copia; los MUTABLES (listas, diccionarios) se comparten por
   referencia. Curioso: en Python == compara el CONTENIDO de las listas.
   ========================================================================= */
CONTENT.python[14] = [
  {
    type: 'mc', concept: '¿Python tiene punteros como C?',
    code:
`n = 5
# En C: int *p = &n;  (puntero)`,
    question: '¿Python tiene punteros con * y & como C?',
    options: ['No: Python usa referencias automáticas (como Java/JS), sin & ni *.', 'Sí, idénticos a C.', 'Solo en listas.', 'Sí, con la palabra ref.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como Java/JS: Python oculta las direcciones y usa referencias.',
      langs: [{ id: 'c', code: `int *p = &n;   // C: puntero` }, { id: 'js', code: `// JS: referencias` }] },
    hints: ['¿Ves & o * en Python?'], good: 'Python no expone punteros.', confuse: 'Usa referencias.', steps: ['Sin & ni *.'],
    remember: 'Python no tiene punteros; usa referencias.'
  },
  {
    type: 'output', concept: 'Número por valor (no cambia)',
    code:
`def cambia(x):
    x = 99

n = 5
cambia(n)
print(n)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Los números (inmutables) se comportan como copia: la función no cambia la n de afuera.', langs: [{ id: 'c', code: `// C: n sigue 5` }, { id: 'js', code: `// JS: n sigue 5` }] },
    hints: ['cambia recibe una copia.'], good: 'Los números no se modifican desde la función.', confuse: 'n sigue en 5.', steps: ['Trabaja con copia.'],
    remember: 'Los números (inmutables) se comportan como copia.'
  },
  {
    type: 'output', concept: 'Lista por referencia (sí cambia)',
    code:
`def doble(a):
    a[0] = a[0] * 2

x = [5]
doble(x)
print(x[0])`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Una lista (mutable) se pasa por referencia: la función SÍ la modifica.', langs: [{ id: 'c', code: `void doble(int *a){...}   // C: puntero` }, { id: 'js', code: `// JS: por referencia` }] },
    explica: 'Las listas son mutables y se comparten: dentro de la función, a es la MISMA lista que x. Por eso a[0] = a[0]*2 cambia x[0] a 10.',
    hints: ['La lista se comparte.'], good: 'Las listas se pasan por referencia.', confuse: 'a y x son la misma lista → 10.', steps: ['a[0]*2 cambia la lista real.'],
    remember: 'Las listas (mutables) se pasan por referencia: la función las modifica.'
  },
  {
    type: 'output', concept: 'Dos nombres para la misma lista',
    code:
`a = [1, 2, 3]
b = a
b[0] = 9
print(a[0])`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'b = a NO copia la lista; ambos apuntan a la misma. Igual que en JS/Java.' },
    explica: 'b = a no crea una lista nueva: a y b son dos nombres para la MISMA lista. Por eso cambiar b[0] también cambia a[0].',
    hints: ['b = a no copia.'], good: 'Captaste el alias de referencias.', confuse: 'a y b son la misma lista.', steps: ['b = a: misma referencia.'],
    remember: 'b = a comparte la lista (no copia).'
  },
  {
    type: 'mc', concept: '¿Por qué cambió a[0]?',
    code:
`a = [1, 2, 3]
b = a
b[0] = 9`,
    question: '¿Por qué a[0] terminó en 9?',
    options: ['Porque b y a son la misma lista (b = a copió la referencia, no el contenido).', 'Porque las listas valen 9.', 'Porque a es final.', 'Es un error.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Para una copia independiente: b = a[:] o b = list(a).' },
    hints: ['b = a, ¿copia o comparte?'], good: 'Entendiste el alias.', confuse: 'Comparten la lista.', steps: ['Misma referencia.'],
    remember: 'b = a comparte la referencia; para copiar: b = a[:].'
  },
  {
    type: 'output', concept: 'Función que modifica toda la lista',
    code:
`def inc(a):
    for i in range(len(a)):
        a[i] += 1

x = [1, 2, 3]
inc(x)
print(x[0] + x[1] + x[2])`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'La lista se modifica (referencia).', langs: [{ id: 'c', code: `// C: puntero` }, { id: 'js', code: `// JS: referencia` }] },
    hints: ['Cada elemento sube 1.'], good: 'Modificó la lista original.', confuse: '[2,3,4] → 9.', steps: ['2+3+4 = 9.'],
    remember: 'Una función puede modificar una lista porque la recibe por referencia.'
  },
  {
    type: 'output', concept: 'Swap de números NO funciona (por parámetros)',
    code:
`def swap(a, b):
    a, b = b, a

x = 1
y = 2
swap(x, y)
print(x, y)`,
    question: '¿Qué imprime?',
    accept: ['1 2', '12'], answer: '1 2',
    compare: { note: 'Los números se pasan como copia: el swap dentro de la función no afecta a x e y.', langs: [{ id: 'c', code: `// C: con punteros sí` }, { id: 'js', code: `// JS: por valor, no` }] },
    hints: ['swap recibe copias.'], good: 'Viste el límite del paso por valor.', confuse: 'x e y no cambian → "1 2".', steps: ['Trabaja con copias.'],
    remember: 'No puedes intercambiar dos números pasándolos a una función.'
  },
  {
    type: 'mc', concept: '¿Cómo intercambiar de verdad en Python?',
    code:
`x = 1
y = 2
# Queremos x = 2, y = 1`,
    question: '¿Cómo se intercambian dos variables en Python?',
    options: ['Con x, y = y, x: Python intercambia en una sola línea, sin variable temporal.', 'Con punteros como en C.', 'Es imposible.', 'Con swap(x, y).'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Python: x, y = y, x intercambia sin temporal. En C usarías una temporal o punteros.',
      langs: [{ id: 'c', code: `int t=a; a=b; b=t;   // C` }, { id: 'js', code: `[x, y] = [y, x];   // JS` }] },
    explica: 'En Python escribes x, y = y, x y los dos valores se intercambian de un solo golpe, sin necesitar una variable temporal.',
    hints: ['Python tiene un atajo.'], good: 'Conociste el swap de Python.', confuse: 'x, y = y, x.', steps: ['x, y = y, x.'],
    remember: 'En Python: x, y = y, x intercambia dos valores.'
  },
  {
    type: 'output', concept: 'Copia de un número (independiente)',
    code:
`a = 5
b = a
b = 10
print(a)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Con números, b = a se comporta como copia; cambiar b no afecta a a.', langs: [{ id: 'c', code: `// C: copia` }, { id: 'js', code: `// JS: copia` }] },
    hints: ['¿b es copia o comparte?'], good: 'Los números se comportan como copia.', confuse: 'a sigue en 5.', steps: ['b = a copia el valor.'],
    remember: 'Números (inmutables) = copia. Listas/diccionarios (mutables) = referencia.'
  },
  {
    type: 'output', concept: 'Un diccionario también se comparte',
    code:
`jugador = {"vida": 100}
p = jugador
p["vida"] = 70
print(jugador["vida"])`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Exclusivo de Python: un diccionario {clave: valor} es mutable y se comparte por referencia, igual que las listas.' },
    explica: 'Un diccionario {} también es mutable: p = jugador no copia, ambos son el MISMO diccionario. Por eso cambiar p["vida"] cambia jugador["vida"].',
    hints: ['p = jugador, ¿copia o comparte?'], good: 'Los diccionarios se comparten por referencia.', confuse: 'p y jugador son el mismo diccionario.', steps: ['p["vida"]=70 → jugador["vida"]=70.'],
    remember: 'Los diccionarios { } se comparten por referencia (como las listas).'
  },
  {
    type: 'mc', concept: 'Mutable vs inmutable',
    code:
`# números y texto: inmutables
# listas y diccionarios: mutables`,
    question: '¿Qué diferencia hay?',
    options: [
      'Los inmutables (int, str) no se pueden cambiar y se comportan como copia; los mutables (list, dict) se pueden modificar y se comparten por referencia.',
      'Son todos iguales.', 'Los números son mutables.', 'Las listas son inmutables.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Esta distinción es central en Python: explica por qué unos se copian y otros se comparten.' },
    hints: ['¿Cuáles se pueden cambiar?'], good: 'Distinguiste mutable de inmutable.', confuse: 'int/str inmutables; list/dict mutables.', steps: ['Inmutables: copia. Mutables: referencia.'],
    remember: 'Inmutables (int, str) = copia; mutables (list, dict) = referencia.'
  },
  {
    type: 'fill', concept: 'Completar: pasar una lista',
    code:
`x = [5]
doble(___)   # en Python basta la lista`,
    question: 'Escribe lo que va dentro de doble( ).',
    accept: ['x'], answer: 'x',
    compare: { note: 'Como en JS/Java: pasas la lista directamente (ya es referencia). En C pasarías una dirección con &.',
      langs: [{ id: 'c', code: `doble(x);   // y recibe int *` }, { id: 'js', code: `doble(x);   // JS` }] },
    hints: ['La lista ya es una referencia.'], good: 'Pasaste la lista directo.', confuse: 'Solo x.', steps: ['doble(x).'],
    remember: 'En Python se pasa la lista directamente; no hace falta &.'
  },
  {
    type: 'output', concept: 'Devolver el valor (alternativa)',
    code:
`def doble(x):
    return x * 2

n = 5
n = doble(n)
print(n)`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Como los números no se modifican por función, lo común es DEVOLVER el valor y reasignar.' },
    hints: ['n = doble(n).'], good: 'Patrón "devolver y reasignar".', confuse: 'n = 10.', steps: ['doble(5)=10 → n=10.'],
    remember: 'Para "cambiar" un número: devuelve el nuevo valor y reasígnalo.'
  },
  {
    type: 'output', concept: 'Listas distintas NO comparten',
    code:
`a = [1]
b = [1]
b[0] = 9
print(a[0])`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'a y b son listas DISTINTAS (cada [1] crea una nueva). Cambiar b no afecta a a.' },
    hints: ['¿a y b son la misma lista?'], good: 'Dos listas aparte no se comparten.', confuse: 'Son distintas → a[0] = 1.', steps: ['[1] y [1] son dos listas.'],
    remember: 'Comparten referencia solo si una variable se asignó de la otra (b = a).'
  },
  {
    type: 'output', concept: 'Copiar una lista de verdad',
    code:
`a = [1, 2, 3]
b = a[:]
b[0] = 9
print(a[0])`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Exclusivo de Python: a[:] (o list(a)) hace una COPIA de la lista. Así b es independiente y cambiar b no afecta a a.' },
    explica: 'a[:] crea una copia nueva de la lista. Como b es una copia (no el mismo objeto), cambiar b[0] NO afecta a a[0], que sigue en 1.',
    hints: ['a[:] copia la lista.'], good: 'Copiaste la lista de verdad.', confuse: 'b es una copia → a[0] = 1.', steps: ['b = a[:] copia.'],
    remember: 'Para copiar una lista en Python: b = a[:] (o list(a)).'
  },
  {
    type: 'output', concept: '== compara el CONTENIDO de las listas',
    code:
`a = [1, 2]
b = [1, 2]
print(a == b)`,
    question: '¿Qué imprime? (True / False)',
    accept: ['true', 'True'], answer: 'True',
    compare: { note: 'Diferencia importante: en Python == entre listas compara el CONTENIDO (da True). En JS/Java == compara si son el mismo objeto (daría false).',
      langs: [{ id: 'js', code: `a === b   // JS: false (referencia)` }, { id: 'java', code: `a == b   // Java: false (referencia)` }] },
    explica: 'En Python, == mira si las listas tienen el MISMO contenido. a y b tienen [1, 2], así que da True. (Para preguntar si son el mismo objeto se usa "is".)',
    hints: ['¿Tienen el mismo contenido?'], good: 'Viste que en Python == compara el contenido.', confuse: 'Python: True (contenido). JS/Java: false (referencia).', steps: ['[1,2] == [1,2] → True.'],
    remember: 'En Python == compara el contenido de las listas; "is" pregunta si son el mismo objeto.'
  },
  {
    type: 'mc', concept: '== vs is en Python',
    code:
`a = [1, 2]
b = [1, 2]
print(a == b)   # True
print(a is b)   # False`,
    question: '¿Qué diferencia hay entre == e is?',
    options: ['== compara el CONTENIDO (mismas listas → True); is pregunta si son el MISMO objeto (distintos → False).', 'Son iguales.', 'is compara contenido.', '== compara objetos.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Python: tiene == (contenido) e is (identidad). En JS/Java el == ya es identidad para objetos.' },
    explica: '== pregunta "¿tienen lo mismo?" (sí → True). is pregunta "¿son exactamente el mismo objeto en memoria?" (son dos listas distintas → False).',
    hints: ['Uno compara contenido, el otro identidad.'], good: 'Distinguiste == de is.', confuse: '==: contenido; is: identidad.', steps: ['== True; is False.'],
    remember: 'En Python: == compara contenido; is compara identidad (mismo objeto).'
  },
  {
    type: 'output', concept: 'Modificar un diccionario en una función',
    code:
`def curar(jugador, cant):
    jugador["vida"] += cant

j = {"vida": 40}
curar(j, 30)
print(j["vida"])`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Un diccionario es mutable: la función lo modifica de verdad (referencia), igual que una lista.' },
    explica: 'El diccionario j se pasa por referencia: dentro de la función es el MISMO diccionario, así que sumar a jugador["vida"] cambia j["vida"] a 70.',
    hints: ['La función suma a la vida del diccionario.'], good: 'El diccionario se modificó por referencia.', confuse: '40 + 30 = 70.', steps: ['curar(j, 30): vida = 70.'],
    remember: 'Los diccionarios se pasan por referencia: la función los modifica.'
  },
  {
    type: 'code', concept: 'Función que modifica una lista',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función que reciba una lista a y duplique su primer elemento (a[0]).',
    accept: [], answer:
`def duplica_primero(a):
    a[0] = a[0] * 2`,
    selfCheck: true,
    compare: { note: 'En Python/JS basta recibir la lista (es referencia). En C recibirías un puntero.', langs: [{ id: 'c', code: `void duplicaPrimero(int *a){ a[0] *= 2; }   // C` }, { id: 'js', code: `// JS: function(a){ a[0] *= 2; }` }] },
    hints: ['Recibe a y modifica a[0].'], good: 'Aprovechaste el paso por referencia.', confuse: 'No hace falta devolver nada.', steps: ['a[0] = a[0] * 2'],
    remember: 'Recibir una lista permite modificarla (referencia), sin punteros.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (aplicar daño a una lista)',
    code:
`def dano(vidas, i, d):
    vidas[i] -= d

vidas = [100, 100]
dano(vidas, 0, 30)
print(vidas[0])`,
    question: '¿Con cuánta vida queda el jugador 0?',
    accept: ['70'], answer: '70',
    compare: { note: 'La función modifica la lista de vidas porque es una referencia (en C: un puntero).', langs: [{ id: 'c', code: `void dano(int *vidas,...)   // C` }, { id: 'js', code: `// JS: lista por referencia` }] },
    hints: ['100 - 30.'], good: 'Modificaste el estado del juego vía referencia.', confuse: 'vidas[0] = 70.', steps: ['100 - 30 = 70.'],
    remember: 'Una lista de estado se modifica desde funciones por ser referencia.'
  },
];
