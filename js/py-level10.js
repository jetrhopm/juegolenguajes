/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 10 — Retos integradores
   Combina todo. Donde se necesita división entera, Python usa // .
   ========================================================================= */
CONTENT.python[10] = [
  {
    type: 'output', concept: 'Mini calculadora',
    code:
`a = 6
b = 3
print(a * b - a // b)`,
    question: '¿Qué imprime?',
    accept: ['16'], answer: '16',
    compare: { note: 'Usamos // para que la división dé entero (a / b daría 2.0 y el resultado 16.0).',
      langs: [{ id: 'c', code: `a*b - a/b   // C: 16` }, { id: 'js', code: `a*b - a/b   // JS: 16` }] },
    hints: ['18 - 2.'], good: 'Prioridad de operadores.', confuse: '16.', steps: ['18 - 2 = 16.'],
    remember: '* y // van antes que + y -.'
  },
  {
    type: 'output', concept: 'Lista + condición',
    code:
`a = [4, 7, 2, 9]
s = 0
for x in a:
    if x > 3:
        s += x
print(s)`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 20` }, { id: 'js', code: `// JS: 20` }] },
    hints: ['4+7+9.'], good: 'Recorriste y filtraste.', confuse: '20.', steps: ['Suma 20.'],
    remember: 'Recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Función con ciclo y condición',
    code:
`def suma_pares(n):
    s = 0
    for i in range(1, n + 1):
        if i % 2 == 0:
            s += i
    return s

print(suma_pares(6))`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 12` }, { id: 'js', code: `// JS: 12` }] },
    hints: ['2+4+6.'], good: 'Encapsulaste el algoritmo.', confuse: '12.', steps: ['Pares hasta 6.'],
    remember: 'Una función puede contener todo un algoritmo.'
  },
  {
    type: 'output', concept: 'Validador con dos condiciones',
    code:
`edad = 16
dinero = 100
if edad >= 18 and dinero >= 50:
    print("entra")
else:
    print("no")`,
    question: '¿Qué imprime?',
    accept: ['no'], answer: 'no',
    compare: { note: 'En Python el "Y" es and.', langs: [{ id: 'c', code: `// C: "no"` }, { id: 'js', code: `// JS: "no"` }] },
    hints: ['¿16 >= 18?'], good: 'Evaluaste un and completo.', confuse: 'Falla la 1ª → "no".', steps: ['edad falla → "no".'],
    remember: 'Con and, si una falla, todo es falso.'
  },
  {
    type: 'value', concept: 'Acumular puntos (cuadrados)',
    code:
`p = 0
for i in range(1, 4):
    p += i * i`,
    question: '¿Cuánto vale p?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['1+4+9.'], good: 'Acumulaste cuadrados.', confuse: '14.', steps: ['1+4+9 = 14.'],
    remember: 'El acumulador suma cualquier fórmula.'
  },
  {
    type: 'output', concept: 'Máximo del inventario',
    code:
`inv = [3, 8, 5, 8, 2]
maximo = inv[0]
for x in inv:
    if x > maximo:
        maximo = x
print(maximo)`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Patrón del máximo. (Python: max(inv).)', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['Hay dos 8.'], good: 'Patrón del máximo.', confuse: '8.', steps: ['maximo → 8.'],
    remember: 'El máximo funciona con repetidos.'
  },
  {
    type: 'output', concept: 'Turnos hasta agotar (while)',
    code:
`v = 30
t = 0
while v > 0:
    v -= 7
    t += 1
print(t)`,
    question: '¿Cuántos turnos (t)?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['30,23,16,9,2,-5.'], good: 'Contaste pasos hasta agotar.', confuse: '5 vueltas.', steps: ['t = 5.'],
    remember: 'El while puede sobrepasar el límite en la última vuelta.'
  },
  {
    type: 'output', concept: 'Validador con función (fuera de rango)',
    code:
`def valida(n):
    if n >= 0 and n <= 100:
        return 1
    return 0

print(valida(150))`,
    question: '¿Qué imprime?',
    accept: ['0'], answer: '0',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 0` }, { id: 'js', code: `// JS: 0` }] },
    hints: ['¿150 entre 0 y 100?'], good: 'Validación de rango.', confuse: '150>100 → 0.', steps: ['Falla → 0.'],
    remember: 'Validar rango: n >= min and n <= max.'
  },
  {
    type: 'output', concept: 'Calculadora con // y %',
    code:
`total = 23
billetes = total // 10
sueltos = total % 10
print(billetes, sueltos)`,
    question: '¿Qué imprime?',
    accept: ['2 3', '23'], answer: '2 3',
    compare: { note: 'Python: // da el cociente entero (2), % da el resto (3). print con coma separa con un espacio.',
      langs: [{ id: 'c', code: `total/10, total%10   // C: 2 y 3` }, { id: 'js', code: `// JS: Math.floor + %` }] },
    explica: 'total // 10 da 2 (los billetes completos) y total % 10 da 3 (lo que sobra). print(billetes, sueltos) los muestra separados por un espacio: "2 3".',
    hints: ['23 // 10 y 23 % 10.'], good: 'Usaste // y %.', confuse: '2 y 3.', steps: ['//=2, %=3.'],
    remember: 'En Python: // da el cociente entero; % el resto. print con coma agrega un espacio.'
  },
  {
    type: 'output', concept: 'Contar múltiplos en una lista',
    code:
`a = [5, 10, 15, 20]
c = 0
for x in a:
    if x % 10 == 0:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['10 y 20.'], good: 'Conteo por divisibilidad.', confuse: '2.', steps: ['10,20.'],
    remember: 'x % k == 0 indica múltiplo de k.'
  },
  {
    type: 'output', concept: 'Producto de una lista',
    code:
`a = [2, 4, 6]
p = 1
for x in a:
    p *= x
print(p)`,
    question: '¿Qué imprime?',
    accept: ['48'], answer: '48',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 48` }, { id: 'js', code: `// JS: 48` }] },
    hints: ['2·4·6.'], good: 'Acumulador de producto.', confuse: '48.', steps: ['2·4·6 = 48.'],
    remember: 'Producto: el acumulador inicia en 1.'
  },
  {
    type: 'output', concept: 'Mini combate (función + while)',
    code:
`def dano(f):
    return f * 2

vidaE = 20
turnos = 0
while vidaE > 0:
    vidaE -= dano(3)
    turnos += 1
print(turnos)`,
    question: '¿Cuántos turnos tarda en caer el enemigo?',
    accept: ['4'], answer: '4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 4` }, { id: 'js', code: `// JS: 4` }] },
    hints: ['Daño 6 por turno.'], good: 'Función + ciclo + condición.', confuse: '20→14→8→2→-4 → 4.', steps: ['4 turnos.'],
    remember: 'Función de daño + while modela un combate.'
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
elif op == "*":
    r = a * b
else:
    r = a // b
print(r)`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Python no tiene switch: se usa if/elif. Usamos // para que 8/2 dé 4 (no 4.0).',
      langs: [{ id: 'c', code: `switch (op) {...}   // C: switch` }, { id: 'js', code: `switch (op) {...}   // JS` }] },
    hints: ['op es la división.'], good: 'Cadena de decisiones con elif.', confuse: '8 // 2 = 4.', steps: ['else: 8//2 = 4.'],
    remember: 'En Python la selección múltiple se hace con if/elif (no hay switch clásico).'
  },
  {
    type: 'output', concept: 'Contar válidos en rango',
    code:
`a = [50, 150, 80, 200]
c = 0
for x in a:
    if x <= 100:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['2'], answer: '2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 2` }, { id: 'js', code: `// JS: 2` }] },
    hints: ['50 y 80.'], good: 'Filtro por umbral.', confuse: '2.', steps: ['50,80.'],
    remember: 'Recorrer + umbral = contar válidos.'
  },
  {
    type: 'fill', concept: 'Completar: promedio entero',
    code:
`s = 60   # suma de 3 números
n = 3
print(s ___ n)   # promedio entero (20)`,
    question: 'Escribe el operador que va en el espacio (queremos un entero).',
    accept: ['//'], answer: '//',
    compare: { note: 'En Python, s / n daría 20.0 (decimal). Con // da 20 (entero).',
      langs: [{ id: 'c', code: `s / n   // C: 20` }, { id: 'js', code: `s / n   // JS: 20` }] },
    explica: 'Para que el promedio salga como entero (20 y no 20.0) se usa la división entera //.',
    hints: ['Queremos entero, no decimal.'], good: 'Usaste // para el promedio entero.', confuse: '60 // 3 = 20.', steps: ['s // n.'],
    remember: 'Promedio entero en Python: suma // cantidad.'
  },
  {
    type: 'output', concept: 'Mini sistema (puntos y vidas)',
    code:
`score = 0
vidas = 3
monedas = [5, 10, 0, 15]
for x in monedas:
    score += x
    if x == 0:
        vidas -= 1
print(score, vidas)`,
    question: '¿Qué imprime? (score y vidas)',
    accept: ['30 2', '302'], answer: '30 2',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: "30 2"` }, { id: 'js', code: `// JS: "30 2"` }] },
    hints: ['Suma monedas; un 0 quita vida.'], good: 'Dos estados a la vez.', confuse: 'score 30, vidas 2.', steps: ['"30 2".'],
    remember: 'Un ciclo puede actualizar varios estados.'
  },
  {
    type: 'output', concept: 'Máximo y luego transformar',
    code:
`a = [4, 1, 7, 3]
maximo = a[0]
for x in a:
    if x > maximo:
        maximo = x
doble = maximo * 2
print(doble)`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['Máximo · 2.'], good: 'Algoritmo y cálculo encadenados.', confuse: 'maximo=7, ·2 = 14.', steps: ['7·2 = 14.'],
    remember: 'Calcular algo y luego transformarlo.'
  },
  {
    type: 'output', concept: 'Mini juego de turnos (¿quién gana?)',
    code:
`vJ = 30
vE = 25
dJ = 10
dE = 8
ganador = 0
while True:
    vE -= dJ
    if vE <= 0:
        ganador = 1
        break
    vJ -= dE
    if vJ <= 0:
        ganador = 2
        break
print(ganador)`,
    question: '¿Quién gana? (1 jugador / 2 enemigo)',
    accept: ['1'], answer: '1',
    compare: { note: 'En Python se usa while True (con break).', langs: [{ id: 'c', code: `while (1) {...}   // C` }, { id: 'js', code: `while (true) {...}   // JS` }] },
    hints: ['El jugador ataca primero.'], good: 'Combate por turnos.', confuse: 'vE: 15,5,-5 → gana 1.', steps: ['Gana el jugador (1).'],
    remember: 'while True + break: el orden de ataque importa.'
  },
  {
    type: 'code', concept: 'Mini validador',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función es_valido(n) que devuelva 1 si n está entre 1 y 10 (inclusive), 0 si no.',
    accept: [], answer:
`def es_valido(n):
    if n >= 1 and n <= 10:
        return 1
    return 0`,
    selfCheck: true,
    compare: { note: 'Con def y and.', langs: [{ id: 'c', code: `int es_valido(int n){...}   // C` }, { id: 'js', code: `function esValido(n){...}   // JS` }] },
    hints: ['and con los dos bordes.'], good: 'Validación de rango completa.', confuse: 'Incluye bordes con >= y <=.', steps: ['if n >= 1 and n <= 10: return 1'],
    remember: 'Validar rango inclusivo: n >= min and n <= max.'
  },
  {
    type: 'output', concept: 'Reto final integrador (oleada)',
    code:
`vida = 100
enemigos = [20, 15, 30, 10, 25]
oro = 0
for i in range(len(enemigos)):
    vida -= enemigos[i]
    oro += 10
    if vida <= 0:
        break
print(oro, i)`,
    question: '¿Qué imprime? (oro e i)',
    accept: ['50 4', '504'], answer: '50 4',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: "50 4"` }, { id: 'js', code: `// JS: "50 4"` }] },
    hints: ['Resta enemigos, +10 oro/ronda, rompe si vida<=0.'], good: '¡Integraste lista, acumuladores, condición y break!',
    confuse: 'vida: 80,65,35,25,0 → en i=4 cae. oro 50.', steps: ['"50 4".'],
    remember: 'Un reto real combina recorrido, acumuladores y salida.'
  },
];
