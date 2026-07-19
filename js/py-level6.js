/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 6 — Funciones
   Se definen con def nombre(params): y cuerpo indentado. Exclusivo de Python:
   una función sin return devuelve None, y los parámetros pueden tener valor
   por defecto (exp=2).
   ========================================================================= */
CONTENT.python[6] = [
  {
    type: 'output', concept: 'Función que devuelve un valor',
    code:
`def doble(x):
    return x * 2

print(doble(4))`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual idea; en Python se define con def y : (sin tipo de retorno).',
      langs: [{ id: 'c', code: `int doble(int x){ return x*2; }   // C` }, { id: 'js', code: `function doble(x){ return x*2; }   // JS` }] },
    hints: ['doble(4) = 8.'], good: 'Seguiste el valor devuelto.', confuse: '8.', steps: ['return 8.'],
    remember: 'En Python las funciones se definen con def nombre(params):'
  },
  {
    type: 'output', concept: 'Función con dos parámetros',
    code:
`def suma(a, b):
    return a + b

print(suma(3, 5))`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 8` }, { id: 'js', code: `// JS: 8` }] },
    hints: ['a=3, b=5.'], good: 'Dos argumentos en orden.', confuse: '8.', steps: ['3+5 = 8.'],
    remember: 'Los argumentos se asignan a los parámetros en orden.'
  },
  {
    type: 'output', concept: 'Función sin valor (solo imprime)',
    code:
`def saluda():
    print("hola")

saluda()`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'hola',
    compare: { note: 'En C/Java sería void; en Python basta no usar return.', langs: [{ id: 'c', code: `void saluda(){...}   // C` }, { id: 'js', code: `function saluda(){...}   // JS` }] },
    hints: ['saluda() imprime.'], good: 'Una función puede solo actuar.', confuse: '"hola".', steps: ['Imprime "hola".'],
    remember: 'Una función puede solo hacer algo (imprimir) sin devolver valor.'
  },
  {
    type: 'output', concept: 'Usar el retorno en una expresión',
    code:
`def cuadrado(x):
    return x * x

print(cuadrado(3) + 1)`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['9 + 1.'], good: 'Usaste el retorno en una operación.', confuse: '10.', steps: ['9+1 = 10.'],
    remember: 'El valor devuelto se puede usar en operaciones.'
  },
  {
    type: 'value', concept: 'Guardar el resultado',
    code:
`def triple(x):
    return x * 3

r = triple(2)`,
    question: '¿Cuánto vale r?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['triple(2) = 6.'], good: 'Guardaste el retorno.', confuse: 'r = 6.', steps: ['triple(2) = 6.'],
    remember: 'Puedes almacenar lo que devuelve una función.'
  },
  {
    type: 'output', concept: 'Reutilizar la misma función',
    code:
`def doble(x):
    return x * 2

print(doble(2) + doble(5))`,
    question: '¿Qué imprime?',
    accept: ['14'], answer: '14',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 14` }, { id: 'js', code: `// JS: 14` }] },
    hints: ['4 + 10.'], good: 'Reutilizaste una función.', confuse: '14.', steps: ['doble(2)=4, doble(5)=10.'],
    remember: 'Una función se puede llamar tantas veces como quieras.'
  },
  {
    type: 'output', concept: 'Resta con parámetros',
    code:
`def resta(a, b):
    return a - b

print(resta(10, 4))`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['10 - 4.'], good: 'Respetaste el orden.', confuse: '6.', steps: ['10-4 = 6.'],
    remember: 'En la resta el orden importa.'
  },
  {
    type: 'output', concept: 'Función dentro de función',
    code:
`def inc(x):
    return x + 1

print(inc(inc(3)))`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['Primero el interno.'], good: 'Resolviste de adentro hacia afuera.', confuse: 'inc(3)=4, inc(4)=5.', steps: ['4 → 5.'],
    remember: 'En llamadas anidadas, primero la de adentro.'
  },
  {
    type: 'output', concept: 'Imprimir vs retornar (orden)',
    code:
`def f(x):
    print(x)
    return x + 1

print(f(2))`,
    question: '¿Qué imprime, en orden?',
    accept: ['23', '2 3'], answer: '23',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 23` }, { id: 'js', code: `// JS: 23` }] },
    hints: ['f imprime su x antes de devolver.'], good: 'Distinguiste imprimir de retornar.', confuse: 'f(2) imprime 2 y devuelve 3.', steps: ['2 luego 3.'],
    remember: 'print muestra en pantalla; return entrega un valor.'
  },
  {
    type: 'output', concept: 'Variable local',
    code:
`def g():
    x = 5
    x += 1
    return x

print(g())`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['x nace en 5, sube a 6.'], good: 'Seguiste una variable local.', confuse: '6.', steps: ['x = 5 → 6.'],
    remember: 'Una variable local existe solo dentro de su función.'
  },
  {
    type: 'output', concept: 'Función con if (máximo)',
    code:
`def maximo(a, b):
    if a > b:
        return a
    return b

print(maximo(3, 7))`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 7` }, { id: 'js', code: `// JS: 7` }] },
    hints: ['¿3 o 7?'], good: 'Condición y return.', confuse: '7.', steps: ['3>7 falso → 7.'],
    remember: 'Una función puede tener varios return.'
  },
  {
    type: 'output', concept: 'Función con ciclo',
    code:
`def suma_hasta(n):
    s = 0
    for i in range(1, n + 1):
        s += i
    return s

print(suma_hasta(3))`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Igual que en los otros (range(1, n+1)).', langs: [{ id: 'c', code: `// C: 6` }, { id: 'js', code: `// JS: 6` }] },
    hints: ['1+2+3.'], good: 'Encapsulaste un ciclo.', confuse: '6.', steps: ['1+2+3 = 6.'],
    remember: 'Las funciones pueden contener ciclos y devolver su resultado.'
  },
  {
    type: 'output', concept: 'Paso por valor (números)',
    code:
`def duplica(x):
    x = x * 2
    return x

n = 5
duplica(n)
print(n)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Como en los otros: los números se pasan por valor (copia).', langs: [{ id: 'c', code: `// C: n sigue 5` }, { id: 'js', code: `// JS: n sigue 5` }] },
    hints: ['No se guarda lo devuelto.'], good: 'Los números se pasan por valor.', confuse: 'n sigue en 5.', steps: ['duplica usa una copia.'],
    remember: 'En Python los números se pasan por valor (copia).'
  },
  {
    type: 'fill', concept: 'Completar: devolver el resultado',
    code:
`def doble(x):
    ___ x * 2   # entregar el resultado`,
    question: 'Escribe la palabra clave que va en el espacio.',
    accept: ['return'], answer: 'return',
    compare: { note: 'return es igual en todos.', langs: [{ id: 'c', code: `return x*2;   // C` }, { id: 'js', code: `return x*2;   // JS` }] },
    hints: ['No es print.'], good: 'Recordaste cómo devolver.', confuse: 'return x * 2.', steps: ['return x * 2'],
    remember: 'return entrega el valor de la función.'
  },
  {
    type: 'mc', concept: 'Función sin return (devuelve None)',
    code:
`def suma(a, b):
    a + b        # <-- falta return

print(suma(3, 5))`,
    question: '¿Qué imprime en Python?',
    options: [
      'None: la función calcula a+b pero no lo devuelve, así que entrega None. Faltó return.',
      '8', 'Da error.', '0'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En Python una función sin return devuelve None (parecido al undefined de JS). En Java sería ERROR de compilación.',
      langs: [{ id: 'js', code: `// JS: undefined` }, { id: 'java', code: `// Java: error de compilación` }] },
    explica: 'Si una función no usa return, Python no se queja: entrega None ("nada"). Por eso suma(3,5) sin return da None en vez de 8.',
    hints: ['¿La función devuelve algo?'], good: 'Sin return → None.', confuse: 'Falta return a + b.', steps: ['a+b se descarta.', 'Devuelve None.'],
    remember: 'En Python, una función sin return devuelve None.'
  },
  {
    type: 'output', concept: 'Parámetro por defecto (exclusivo)',
    code:
`def potencia(base, exp=2):
    return base ** exp

print(potencia(5))`,
    question: '¿Qué imprime?',
    accept: ['25'], answer: '25',
    compare: { note: 'Exclusivo de Python (entre estos lenguajes): un parámetro puede tener valor por defecto (exp=2). Si no lo pasas, usa el predeterminado.',
      langs: [{ id: 'js', code: `function potencia(base, exp=2){...}   // JS también lo permite` }, { id: 'c', code: `// C: no hay valores por defecto` }] },
    explica: 'exp=2 significa que si no le das un segundo argumento, exp valdrá 2. Como llamamos potencia(5), exp es 2 y se calcula 5 ** 2 = 25.',
    hints: ['exp vale 2 por defecto.'], good: 'Usaste un parámetro por defecto.', confuse: '5 ** 2 = 25.', steps: ['exp=2 → 5²=25.'],
    remember: 'En Python un parámetro puede tener valor por defecto: def f(x, y=valor).'
  },
  {
    type: 'output', concept: 'Encadenar funciones distintas',
    code:
`def doble(x):
    return x * 2

def mas3(x):
    return x + 3

print(doble(mas3(2)))`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['mas3(2) primero.'], good: 'Compusiste dos funciones.', confuse: 'mas3(2)=5, doble(5)=10.', steps: ['5 → 10.'],
    remember: 'El resultado de una función puede ser argumento de otra.'
  },
  {
    type: 'output', concept: 'Función que cuenta',
    code:
`def contar_pares(n):
    c = 0
    for i in range(1, n + 1):
        if i % 2 == 0:
            c += 1
    return c

print(contar_pares(6))`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Igual que en los otros.', langs: [{ id: 'c', code: `// C: 3` }, { id: 'js', code: `// JS: 3` }] },
    hints: ['2,4,6.'], good: 'Encapsulaste un conteo.', confuse: '3.', steps: ['Pares: 2,4,6.'],
    remember: 'Encapsular lógica en funciones la vuelve reutilizable.'
  },
  {
    type: 'code', concept: 'Escribir una función',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función triple(x) que devuelva el triple de x.',
    accept: [], answer:
`def triple(x):
    return x * 3`,
    selfCheck: true,
    compare: { note: 'Con def (sin tipos).', langs: [{ id: 'c', code: `int triple(int x){ return x*3; }   // C` }, { id: 'js', code: `function triple(x){ return x*3; }   // JS` }] },
    hints: ['def triple(x): return x * 3.'], good: 'Definiste parámetro y return.', confuse: 'En Python no se declara el tipo.', steps: ['def triple(x):', '    return x * 3'],
    remember: 'En Python: def nombre(parámetros): y el cuerpo indentado.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (función de ataque)',
    code:
`def ataque(fuerza, arma):
    return fuerza + arma * 2

print(ataque(5, 3))`,
    question: '¿Cuánto daño hace el ataque?',
    accept: ['11'], answer: '11',
    compare: { note: 'Misma fórmula que en los otros.', langs: [{ id: 'c', code: `// C: 11` }, { id: 'js', code: `// JS: 11` }] },
    hints: ['fuerza + arma·2.'], good: 'Modelaste el daño con una función.', confuse: '5+6 = 11.', steps: ['5 + 6 = 11.'],
    remember: 'Una función de ataque centraliza la fórmula de daño.'
  },
];
