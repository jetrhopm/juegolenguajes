/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 9 — Depuración
   Errores típicos, resaltando los propios de Python: = dentro de un if es un
   error de sintaxis, la mala sangría da IndentationError, usar una variable no
   definida da NameError, y "5" + 3 da TypeError (Python no mezcla texto y número).
   ========================================================================= */
CONTENT.python[9] = [
  {
    type: 'mc', concept: '= en vez de == en un if',
    code:
`x = 3
if x = 5:        # <-- bug
    print("cinco")`,
    question: '¿Qué pasa en Python?',
    options: [
      'Da error de sintaxis: Python NO permite asignar (=) dentro de un if. Hay que usar == para comparar.',
      'Imprime "cinco".', 'Siempre entra.', 'No hay problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Ventaja de Python: ni siquiera te deja escribir = en un if (error de sintaxis). En C/JS compila como bug silencioso; en Java tampoco compila.',
      langs: [{ id: 'c', code: `if (x = 5) ...   // C: compila (bug)` }, { id: 'js', code: `if (x = 5) ...   // JS: compila (bug)` }] },
    explica: 'En Python no puedes poner un solo = dentro de un if: directamente es un error de sintaxis. Esto te protege del clásico bug de confundir = con ==.',
    hints: ['¿Cuántos = hay?'], good: 'Python evita el bug del = en el if.', confuse: 'Usa == para comparar.', steps: ['if x = 5 → error de sintaxis.', 'Correcto: x == 5.'],
    remember: 'En Python no se puede asignar dentro de un if; compara con ==.'
  },
  {
    type: 'mc', concept: 'Error de indentación (IndentationError)',
    code:
`x = 5
if x > 3:
print("mayor")    # <-- mal indentado`,
    question: '¿Cuál es el error?',
    options: [
      'Falta la sangría: lo de dentro del if debe ir indentado. Python da IndentationError.',
      'Falta declarar x.', 'print mal escrito.', 'No se puede usar if con números.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Python: la sangría ES la estructura. En C/Java/JS usarías llaves y el sangrado es solo estético.',
      langs: [{ id: 'c', code: `if (x > 3) { printf("mayor"); }   // C: llaves` }] },
    explica: 'En Python lo que está dentro del if debe ir con una sangría (4 espacios). Si no la pones, Python no sabe que esa línea pertenece al if y da IndentationError.',
    hints: ['¿La línea de adentro está indentada?'], good: 'Detectaste el error de sangría.', confuse: 'El bloque del if va indentado.', steps: ['print debe ir indentado bajo el if.'],
    remember: 'En Python la indentación es obligatoria; mal sangrado = IndentationError.'
  },
  {
    type: 'mc', concept: 'Ciclo infinito (no avanza)',
    code:
`i = 0
while i < 3:
    print(i)
    # falta algo`,
    question: '¿Por qué nunca termina?',
    options: ['i nunca cambia; falta i += 1 para que i < 3 deje de cumplirse.', 'print es lento.', 'Falta declarar i.', 'while no admite print.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo bug que en todos (en Python con i += 1).', langs: [{ id: 'c', code: `// C: falta i++` }, { id: 'js', code: `// JS: falta i++` }] },
    hints: ['¿Quién modifica a i?'], good: 'Identificaste el ciclo infinito.', confuse: 'Falta i += 1.', steps: ['i no cambia → infinito.'],
    remember: 'Todo while necesita acercar su condición a falso.'
  },
  {
    type: 'mc', concept: 'Índice fuera de rango (IndexError)',
    code:
`a = [1, 2, 3]
for i in range(len(a) + 1):   # <-- bug
    print(a[i])`,
    question: '¿Qué ocurre?',
    options: ['En la última vuelta accede a a[3], que no existe → IndexError. Debe ser range(len(a)).', 'Imprime undefined.', 'Imprime 0.', 'Funciona.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Python avisa con IndexError (como Java). JS daría undefined; C, basura.',
      langs: [{ id: 'js', code: `// JS: undefined` }, { id: 'java', code: `// Java: excepción` }] },
    hints: ['range(len(a)+1) llega a 3.'], good: 'Off-by-one: Python lanza IndexError.', confuse: 'Correcto: range(len(a)).', steps: ['a[3] no existe.'],
    remember: 'Recorrer: range(len(a)). Pasarse da IndexError.'
  },
  {
    type: 'mc', concept: 'Variable no definida (NameError)',
    code:
`for i in range(1, 4):
    suma += i      # <-- bug
print(suma)`,
    question: '¿Cuál es el problema?',
    options: [
      'suma nunca se creó: usarla sin haberle dado un valor antes da NameError. Falta suma = 0.',
      'suma vale 0 por defecto.', 'Imprime basura.', 'Funciona bien.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En Python usar una variable no creada da NameError. En C tendría basura; en JS sería undefined/NaN; en Java, error de compilación.',
      langs: [{ id: 'js', code: `// JS: NaN` }, { id: 'c', code: `// C: basura` }] },
    explica: 'En Python, antes de usar una variable hay que crearla. suma += i intenta sumar a algo que no existe → NameError. Falta poner suma = 0 antes del for.',
    hints: ['¿Se creó suma antes?'], good: 'Detectaste el NameError.', confuse: 'Falta suma = 0 antes del for.', steps: ['suma no existe.', 'Correcto: suma = 0 primero.'],
    remember: 'En Python, usar una variable sin crearla da NameError. Inicia los acumuladores.'
  },
  {
    type: 'mc', concept: 'Condición imposible',
    code:
`x = 10
if x > 5 and x < 3:   # <-- bug
    print("entra")`,
    question: '¿Por qué nunca imprime "entra"?',
    options: ['Ningún número es a la vez > 5 y < 3: la condición es imposible.', 'Porque x es 10.', 'and no existe.', 'Falta else.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error lógico que en todos (con and).', langs: [{ id: 'c', code: `// C: && imposible` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['¿Existe un número >5 y <3?'], good: 'Condición imposible.', confuse: 'Nunca ambas verdaderas.', steps: ['Siempre falsa.'],
    remember: 'Revisa que tus condiciones con and sean posibles.'
  },
  {
    type: 'mc', concept: 'Acumulador de producto mal inicializado',
    code:
`p = 0                     # <-- bug
for i in range(1, 5):
    p *= i`,
    question: '¿Por qué p termina en 0?',
    options: ['p empieza en 0 y 0 por cualquier cosa es 0; un producto debe iniciar en 1.', 'El for va de 1 a 4.', 'Falta return.', 'i no se inicializa.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Mismo error que en todos.', langs: [{ id: 'c', code: `// C: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['0 por algo es...'], good: 'El valor inicial depende de la operación.', confuse: 'Producto inicia en 1.', steps: ['Correcto: p = 1.'],
    remember: 'Acumulador de suma: 0. De producto: 1.'
  },
  {
    type: 'mc', concept: 'Mezclar texto y número (TypeError)',
    code:
`edad = 25
print("Edad: " + edad)   # <-- bug`,
    question: '¿Qué ocurre en Python?',
    options: [
      'Da TypeError: Python no mezcla texto y número con +. Hay que usar str(edad) o una f-string.',
      'Imprime "Edad: 25".', 'Imprime "Edad: " sin el número.', 'No hay problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia: JS y Java convierten el número a texto automáticamente; Python NO (da TypeError). Usa f"Edad: {edad}" o str(edad).',
      langs: [{ id: 'js', code: `"Edad: " + edad   // JS: "Edad: 25"` }, { id: 'java', code: `"Edad: " + edad   // Java: "Edad: 25"` }] },
    explica: 'Python es estricto: no deja pegar texto con número usando + (da TypeError). La forma correcta es una f-string: f"Edad: {edad}", o convertir con str(edad).',
    hints: ['¿Python mezcla texto y número?'], good: 'Conociste el TypeError de Python.', confuse: 'Usa f"Edad: {edad}" o str(edad).', steps: ['"Edad: " + 25 → TypeError.'],
    remember: 'En Python no concatenes texto + número; usa f-strings o str().'
  },
  {
    type: 'output', concept: 'Predecir el resultado (con bug)',
    code:
`s = 0
for i in range(1, 5):   # se quería sumar 1..5
    s += i
print(s)`,
    question: '¿Qué imprime realmente (con el bug)?',
    accept: ['10'], answer: '10',
    compare: { note: 'range(1, 5) da 1,2,3,4 (faltó el 5). Debería ser range(1, 6).', langs: [{ id: 'c', code: `// C: i<5 → 10` }, { id: 'js', code: `// JS: 10` }] },
    explica: 'range(1, 5) genera 1, 2, 3, 4 (no incluye el 5). Suma = 10. Para incluir el 5 habría que usar range(1, 6).',
    hints: ['range(1,5) → 1..4.'], good: 'Predijiste lo que HACE.', confuse: 'Suma 1+2+3+4 = 10; faltó el 5.', steps: ['range(1,5) = 1,2,3,4.'],
    remember: 'range(a, b) no incluye b; para sumar 1..5 usa range(1, 6).'
  },
  {
    type: 'output', concept: 'División decimal donde se esperaba entero',
    code:
`mitad = 7 / 2
print(mitad)`,
    question: '¿Qué imprime?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'En Python / da decimales (3.5). Si querías 3, faltó usar // (7 // 2).',
      langs: [{ id: 'c', code: `7 / 2   // C: 3 (con int)` }, { id: 'js', code: `7 / 2   // JS: 3.5` }] },
    explica: 'Bug común: esperar que 7/2 dé 3, cuando en Python / siempre da decimales (3.5). Para la parte entera se usa // (7 // 2 = 3).',
    hints: ['7 / 2 en Python.'], good: 'Recordaste que / da decimales.', confuse: 'Da 3.5; usa // para 3.', steps: ['7 / 2 = 3.5.'],
    remember: 'En Python / da decimales; usa // si quieres entero.'
  },
  {
    type: 'code', concept: 'Corregir = por ==',
    code:
`# Debe imprimir "igual" cuando x es 5
x = 5
if x = 5:
    print("igual")`,
    question: 'Reescribe el if correctamente.',
    accept: [], answer:
`if x == 5:
    print("igual")`,
    selfCheck: true,
    compare: { note: 'Comparar es == .', langs: [{ id: 'c', code: `if (x == 5) ...   // C` }, { id: 'js', code: `if (x === 5) ...   // JS` }] },
    hints: ['Comparar usa ==.'], good: 'Cambiaste asignación por comparación.', confuse: 'Usa x == 5.', steps: ['if x == 5:'],
    remember: 'Dentro de un if se compara con == (en Python, = ahí da error).'
  },
  {
    type: 'code', concept: 'Corregir el ciclo infinito',
    code:
`# Debe imprimir 0 1 2 y terminar
i = 0
while i < 3:
    print(i)`,
    question: 'Reescribe el while para que termine.',
    accept: [], answer:
`i = 0
while i < 3:
    print(i)
    i += 1`,
    selfCheck: true,
    compare: { note: 'Falta i += 1 (Python no tiene ++).', langs: [{ id: 'c', code: `// C: i++` }, { id: 'js', code: `// JS: i++` }] },
    hints: ['Agrega i += 1 dentro.'], good: 'Agregaste el avance que faltaba.', confuse: 'Sin i += 1 no termina.', steps: ['Agrega i += 1 tras el print.'],
    remember: 'En Python el while avanza con i += 1.'
  },
  {
    type: 'fill', concept: 'Corregir el final del range',
    code:
`a = [1, 2, 3]
for i in range(___):   # recorrer sin salirse
    print(a[i])`,
    question: 'Escribe lo que va dentro de range( ).',
    accept: ['len(a)', 'len (a)', '3'], answer: 'len(a)',
    compare: { note: 'range(len(a)) da 0..len(a)-1, sin salirse.', langs: [{ id: 'js', code: `i < a.length   // JS` }, { id: 'java', code: `i < a.length   // Java` }] },
    hints: ['Cantidad de elementos: len(a).'], good: 'Recorrido seguro.', confuse: 'range(len(a)).', steps: ['range(len(a)).'],
    remember: 'Recorrer una lista: for i in range(len(a)).'
  },
  {
    type: 'code', concept: 'Reescribir el factorial',
    code:
`# Factorial de 4 mal (p inicia en 0). Reescríbelo:
p = 0
for i in range(1, 5):
    p *= i`,
    question: 'Reescribe para que p termine en 24.',
    accept: [], answer:
`p = 1
for i in range(1, 5):
    p *= i`,
    selfCheck: true,
    compare: { note: 'El producto inicia en 1.', langs: [{ id: 'c', code: `// C: int p = 1;` }, { id: 'js', code: `// JS: let p = 1;` }] },
    hints: ['Un producto no empieza en 0.'], good: 'Corregiste el valor inicial.', confuse: 'p = 1 da 24.', steps: ['p = 1.'],
    remember: 'El acumulador de producto inicia en 1.'
  },
  {
    type: 'mc', concept: 'Intercambio sin variable temporal',
    code:
`# Intercambiar a y b
a = 1
b = 2
a = b        # <-- bug
b = a`,
    question: '¿Por qué a y b quedan ambos en 2?',
    options: ['a = b pierde el valor original de a; luego b = a copia ese 2. (En Python lo correcto y fácil es a, b = b, a.)', 'Son del mismo tipo.', 'Falta ;.', 'No se puede asignar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Python: a, b = b, a intercambia en una línea sin temporal. En C necesitas una temporal (o punteros).',
      langs: [{ id: 'c', code: `int t = a; a = b; b = t;   // C` }, { id: 'js', code: `[a, b] = [b, a];   // JS` }] },
    explica: 'Al hacer a = b pierdes el 1 original de a. En Python lo correcto es escribir a, b = b, a, que intercambia los dos valores de un solo golpe.',
    hints: ['Tras a = b, ¿cuánto vale a?'], good: 'Detectaste la pérdida de dato.', confuse: 'En Python: a, b = b, a.', steps: ['a = b → a vale 2.'],
    remember: 'En Python intercambias con a, b = b, a (sin temporal).'
  },
  {
    type: 'mc', concept: 'Mini reto: bucle de oleada roto',
    code:
`# Restar 10 de vida 3 veces; ¿qué pasa?
vida = 100
for i in range(3):
    vida -= 10
    if vida = 0:    # <-- bug
        break`,
    question: '¿Cuál es el bug?',
    options: ['if vida = 0: usa = (asignar) en vez de == (comparar); en Python eso es error de sintaxis.', 'vida debe ser texto.', 'range(3) está mal.', 'Falta print.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Python rechaza el = en el if (error de sintaxis); en C/JS sería un bug silencioso.',
      langs: [{ id: 'c', code: `if (vida = 0)   // C: compila (bug)` }, { id: 'js', code: `if (vida = 0)   // JS: bug` }] },
    hints: ['Mira el if: ¿= o ==?'], good: 'Detectaste el = en el if.', confuse: 'Debe ser if vida == 0:.', steps: ['vida = 0 → error de sintaxis.'],
    remember: 'En el if se compara con == (= ahí da error en Python).'
  },
  {
    type: 'mc', concept: 'La indentación importa',
    code:
`s = 0
for i in range(1, 4):
    s += i
print(s)        # ¿dentro o fuera del for?`,
    question: '¿Qué imprime y por qué?',
    options: [
      '6: print está FUERA del for (sin sangría), así que imprime una sola vez al terminar el ciclo.',
      '1 2 3 (lo imprime en cada vuelta).', 'Da error.', '0'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En Python la sangría decide qué está dentro del bucle. print sin sangría queda fuera.',
      langs: [{ id: 'c', code: `// C: las llaves deciden` }] },
    explica: 'En Python, como print(s) NO está indentado, queda fuera del for: se ejecuta una sola vez al final, cuando s ya vale 6.',
    hints: ['¿print está indentado bajo el for?'], good: 'Entendiste el peso de la sangría.', confuse: 'Sin sangría, print queda fuera del for.', steps: ['s = 6 al terminar.', 'print fuera → 6.'],
    remember: 'En Python la sangría decide qué instrucciones están dentro del bucle.'
  },
  {
    type: 'code', concept: 'Corregir índice fuera de rango',
    code:
`# Debe imprimir 1 2 3 sin salirse
a = [1, 2, 3]
for i in range(len(a) + 1):
    print(a[i])`,
    question: 'Reescribe el for correctamente.',
    accept: [], answer:
`for i in range(len(a)):
    print(a[i])`,
    selfCheck: true,
    compare: { note: 'range(len(a)) da 0..len(a)-1. Con range(len(a)+1) accede a a[3] y lanza IndexError.',
      langs: [{ id: 'js', code: `for (let i=0;i<a.length;i++) ...   // JS` }, { id: 'java', code: `// Java: i < a.length` }] },
    hints: ['El bug está en el final del range.', 'No debe llegar a a[len(a)].'],
    good: 'Ajustaste el range para no salirte.',
    confuse: 'range(len(a)+1) accede a a[3] (no existe); usa range(len(a)).',
    steps: ['Bug: range(len(a) + 1).', 'Correcto: range(len(a)).'],
    remember: 'Recorrer una lista: for i in range(len(a)).'
  },
  {
    type: 'output', concept: 'Predecir el resultado de un rango',
    code:
`c = 0
for i in range(5):
    c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'range(5) da 0,1,2,3,4 → 5 valores.', langs: [{ id: 'c', code: `// C: 5` }, { id: 'js', code: `// JS: 5` }] },
    hints: ['range(5) → 5 valores.'], good: 'Contaste las vueltas de range(5).', confuse: 'range(5) = 0..4 → 5 vueltas.', steps: ['c = 5.'],
    remember: 'range(n) genera n valores (0..n-1).'
  },
  {
    type: 'code', concept: 'Corregir mezcla de texto y número',
    code:
`# Debe imprimir "Vidas: 3"
vidas = 3
print("Vidas: " + vidas)`,
    question: 'Reescribe el print correctamente (usa una f-string).',
    accept: [], answer:
`print(f"Vidas: {vidas}")`,
    selfCheck: true,
    compare: { note: 'Python no concatena texto + número; usa f-string o str(vidas).', langs: [{ id: 'js', code: `"Vidas: " + vidas   // JS: funciona` }] },
    hints: ['Usa f"Vidas: {vidas}".'], good: 'Usaste f-string para evitar el TypeError.', confuse: 'O también: "Vidas: " + str(vidas).', steps: ['print(f"Vidas: {vidas}")'],
    remember: 'En Python mete números en texto con f-strings.'
  },
];
