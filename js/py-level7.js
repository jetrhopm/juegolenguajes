/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 7 — Combinaciones básicas
   if+for, for+listas, funciones+if/ciclos, acumuladores con condiciones.
   Donde se necesita división entera, Python usa // .
   ========================================================================= */
CONTENT.python[7] = [
  {
    type: 'output', concept: 'for + if (sumar pares)',
    code:
`s = 0
for i in range(1, 9):
    if i % 2 == 0:
        s += i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'for + if + acumulador, igual que en todos.', langs: [{ id: 'c', code: `// C: 2+4+6+8 = 20` }, { id: 'js', code: `// JS: 20` }] },
    hints: ['2+4+6+8.'], good: 'Ciclo + condición + acumulador.', confuse: '20.', steps: ['Pares 2,4,6,8 → 20.'],
    remember: 'for + if + acumulador = sumar solo lo que cumple.'
  },
  {
    type: 'output', concept: 'for + if (contar mayores)',
    code:
`c = 0
for i in range(1, 11):
    if i > 5:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['6..10.'], good: 'Contaste según una condición.', confuse: '5.', steps: ['Mayores a 5: 5.'],
    remember: 'Un contador en un for cuenta cuántas veces se cumple algo.'
  },
  {
    type: 'output', concept: 'for + lista (sumar positivos)',
    code:
`a = [3, -2, 5, -1]
s = 0
for x in a:
    if x > 0:
        s += x
print(s)`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Aquí usamos for x in a (recorre los valores).', langs: [{ id: 'c', code: `// C: 3+5 = 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['3 + 5.'], good: 'Filtraste una lista.', confuse: '8.', steps: ['3,5 → 8.'],
    remember: 'for x in lista recorre los valores directamente.'
  },
  {
    type: 'output', concept: 'función + if (validar edad)',
    code:
`def es_mayor(edad):
    if edad >= 18:
        return 1
    return 0

print(es_mayor(20))`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['¿20 >= 18?'], good: 'Encapsulaste una validación.', confuse: '1.', steps: ['20>=18 → 1.'],
    remember: 'Las funciones de validación devuelven 1/0.'
  },
  {
    type: 'value', concept: 'Acumular con condición',
    code:
`s = 0
for i in range(1, 6):
    if i != 3:
        s += i`,
    question: '¿Cuánto vale s?',
    accept: ['12'], answer: '12',
    compare: { note: 'En Python "distinto" es != .', langs: [{ id: 'c', code: `if (i != 3) ...   // C` }, { id: 'js', code: `// JS: i !== 3` }] },
    hints: ['Todos menos el 3.'], good: 'Excluiste un valor.', confuse: '1+2+4+5 = 12.', steps: ['Salta el 3.'],
    remember: 'En Python "distinto" se escribe != .'
  },
  {
    type: 'output', concept: 'Recorrer hasta el primero que cumple',
    code:
`a = [2, 4, 7, 8]
for x in a:
    if x % 2 != 0:
        print(x)
        break`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 7` }, { id: 'js', code: `// JS: 7` }] },
    hints: ['Primer impar.'], good: 'Recorrido + condición + break.', confuse: 'Primer impar: 7.', steps: ['2,4 pares.', '7 → break.'],
    remember: 'for + if + break = encontrar y detenerse en el primero que cumple.'
  },
  {
    type: 'output', concept: 'Total con descuento',
    code:
`total = 100
if total > 50:
    total -= 10
print(total)`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 90` }, { id: 'js', code: `// JS: 90` }] },
    hints: ['100 - 10.'], good: 'Descuento condicional.', confuse: '90.', steps: ['100-10 = 90.'],
    remember: 'Un if aplica reglas solo cuando se cumplen.'
  },
  {
    type: 'output', concept: 'while + // (división entera)',
    code:
`n = 20
pasos = 0
while n > 1:
    n //= 2
    pasos += 1
print(pasos)`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'En Python la división entera dentro del ciclo es // (n //= 2). Con / daría decimales.',
      langs: [{ id: 'c', code: `n /= 2;   // C: ya es entera` }, { id: 'js', code: `n = Math.floor(n/2);   // JS` }] },
    explica: 'n //= 2 divide y descarta los decimales (igual que la división entera de C/Java). Así n baja 20→10→5→2→1 en 4 pasos.',
    hints: ['20,10,5,2,1.'], good: 'Usaste // para división entera.', confuse: '4 divisiones.', steps: ['20→10→5→2→1 → 4.'],
    remember: 'En Python usa // para la división entera dentro de un ciclo.'
  },
  {
    type: 'output', concept: 'función + ciclo (factorial)',
    code:
`def factorial(n):
    f = 1
    for i in range(1, n + 1):
        f *= i
    return f

print(factorial(3))`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['1·2·3.'], good: 'Acumulador multiplicativo en función.', confuse: '6.', steps: ['1·2·3 = 6.'],
    remember: 'Un ciclo en una función reutiliza cálculos como el factorial.'
  },
  {
    type: 'output', concept: 'Contar elementos que cumplen',
    code:
`a = [10, 3, 8, 1, 6]
c = 0
for x in a:
    if x >= 5:
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['10,8,6.'], good: 'Conteo condicional sobre una lista.', confuse: '3.', steps: ['10,8,6.'],
    remember: 'Recorrer + comparar + contar.'
  },
  {
    type: 'output', concept: 'Contar aprobados (umbral)',
    code:
`notas = [70, 40, 90, 60]
aprobados = 0
for x in notas:
    if x >= 60:
        aprobados += 1
print(aprobados)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['70,90,60.'], good: 'Regla de aprobación.', confuse: '3.', steps: ['70,90,60 aprueban.'],
    remember: 'Un umbral convierte datos en una decisión.'
  },
  {
    type: 'output', concept: 'Acumular con dos condiciones',
    code:
`s = 0
for i in range(1, 11):
    if i % 2 == 0 and i > 4:
        s += i
print(s)`,
    question: '¿Qué imprime?',
    accept: ['24'], answer: '24',
    compare: { note: 'En Python el "Y" es and.', langs: [{ id: 'c', code: `// C: && → 24` }, { id: 'js', code: `// JS: 24` }] },
    hints: ['6+8+10.'], good: 'Filtraste con dos condiciones.', confuse: '24.', steps: ['Pares >4: 6,8,10.'],
    remember: 'and exige cumplir AMBAS condiciones.'
  },
  {
    type: 'output', concept: 'Función + tarifa por edad',
    code:
`def precio(edad):
    if edad < 12:
        return 5
    return 10

print(precio(8) + precio(30))`,
    question: '¿Qué imprime?',
    accept: ['15'], answer: '15',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['5 + 10.'], good: 'Reutilizaste una función con decisión.', confuse: '15.', steps: ['precio(8)=5, precio(30)=10.'],
    remember: 'Una función con if centraliza reglas (tarifas).'
  },
  {
    type: 'fill', concept: 'Completar: sumar solo positivos',
    code:
`a = [4, -3, 7]
s = 0
for x in a:
    if x ___ 0:   # solo positivos
        s += x`,
    question: 'Escribe el operador que va en el espacio.',
    accept: ['>'], answer: '>',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `if (x > 0) ...   // C` }, { id: 'js', code: `// JS: x > 0` }] },
    hints: ['Positivo = mayor que 0.'], good: 'Definiste "positivo".', confuse: '> 0.', steps: ['Operador >.'],
    remember: '> 0 filtra los positivos.'
  },
  {
    type: 'mc', concept: 'Bug: condición de paridad invertida',
    code:
`# Objetivo: contar PARES del 1 al 6
c = 0
for i in range(1, 7):
    if i % 2 == 1:   # <-- bug
        c += 1`,
    question: '¿Por qué cuenta mal?',
    options: ['i % 2 == 1 detecta IMPARES, no pares; para pares debe ser i % 2 == 0.', 'El for debería empezar en 0.', 'c debería iniciar en 1.', 'No se puede usar % en un if.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en todos.', langs: [{ id: 'c', code: `// C: mismo error` }, { id: 'js', code: `// JS: mismo error` }] },
    hints: ['¿Qué es i%2==1?'], good: 'Detectaste la paridad invertida.', confuse: 'i%2==1 son impares.', steps: ['Para pares: i%2==0.'],
    remember: 'i % 2 == 0 par; i % 2 == 1 impar.'
  },
  {
    type: 'output', concept: 'Máximo de una lista',
    code:
`a = [4, 9, 2, 9, 5]
maximo = a[0]
for x in a:
    if x > maximo:
        maximo = x
print(maximo)`,
    question: '¿Qué imprime?',
    accept: ['9'], answer: '9',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 9` }, { id: 'js', code: `// JS: 9` }] },
    hints: ['Hay dos 9.'], good: 'Patrón del máximo con repetidos.', confuse: '9.', steps: ['maximo → 9.'],
    remember: 'El máximo funciona aunque haya repetidos.'
  },
  {
    type: 'output', concept: 'Descuento por cantidad',
    code:
`precio = 20
cant = 5
total = precio * cant
if cant >= 3:
    total -= total // 10
print(total)`,
    question: '¿Qué imprime?',
    accept: ['90'], answer: '90',
    compare: { note: 'En Python total // 10 da 10 (entero); con / daría 10.0.',
      langs: [{ id: 'c', code: `total / 10   // C: 10` }, { id: 'js', code: `total / 10   // JS: 10` }] },
    hints: ['100 menos 10%.'], good: 'Descuento por volumen.', confuse: '100-10 = 90.', steps: ['100//10=10 → 90.'],
    remember: 'Cálculo + condición modela reglas reales.'
  },
  {
    type: 'output', concept: 'Monedas por nivel (par/impar)',
    code:
`monedas = 0
for nivel in range(1, 6):
    if nivel % 2 == 1:
        monedas += 10
    else:
        monedas += 20
print(monedas)`,
    question: '¿Cuántas monedas junta?',
    accept: ['70'], answer: '70',
    compare: { note: 'Igual que en todos.', langs: [{ id: 'c', code: `// C: 30+40 = 70` }, { id: 'js', code: `// JS: 70` }] },
    hints: ['3 impares, 2 pares.'], good: 'Decisión por iteración.', confuse: '30+40 = 70.', steps: ['Impares 30, pares 40.'],
    remember: 'if/else en un ciclo aplica reglas distintas por vuelta.'
  },
  {
    type: 'code', concept: 'Combinar for + if',
    code:
`a = [1, 2, 3, 4, 5]
s = 0
# Suma SOLO los pares de a en s:`,
    question: 'Escribe el for con if que suma solo los pares de a en s.',
    accept: [], answer:
`for x in a:
    if x % 2 == 0:
        s += x`,
    selfCheck: true,
    compare: { note: 'Con for x in a (o range(len(a))).', langs: [{ id: 'c', code: `for(i)if(a[i]%2==0) s+=a[i];   // C` }, { id: 'js', code: `// JS: i < a.length` }] },
    hints: ['for x in a:  if x % 2 == 0:  s += x.'], good: 'Recorrido, condición y acumulador.', confuse: 'Suma cuando x%2==0.', steps: ['for x in a:', '    if x % 2 == 0:', '        s += x'],
    remember: 'Patrón combinado: recorrer + condición + acumular.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (daño total + bono)',
    code:
`enemigos = [3, 5, 2]
dano = 0
for x in enemigos:
    dano += x
if dano > 8:
    dano += 5
print(dano)`,
    question: '¿Cuál es el daño final?',
    accept: ['15'], answer: '15',
    compare: { note: 'Mismo reto que en todos.', langs: [{ id: 'c', code: `// C: 10 + bono 5 = 15` }, { id: 'js', code: `// JS: 15` }] },
    hints: ['3+5+2, luego +5.'], good: 'Recorrido + acumulador + regla extra.', confuse: '10>8 → +5 → 15.', steps: ['10 + 5 = 15.'],
    remember: 'Acumular y luego un if para bonos: lógica de juego típica.'
  },
];
