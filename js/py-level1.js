/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 1 — Variables, tipos y asignaciones
   Python es el 4º lenguaje: comparamos con C, Java y JS.
   Exclusivo de Python: sin tipos, sin ; , print(), DOS divisiones (/ decimal y
   // entera), potencia con **, y NO existe ++ (se usa += 1).
   ========================================================================= */
CONTENT.python[1] = [
  {
    type: 'output', concept: 'Variables y suma',
    code:
`monedas = 5
monedas = monedas + 3
print(monedas)`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Misma lógica. Exclusivo de Python: no se declara el tipo, no se usan ; y se imprime con print().',
      langs: [
        { id: 'c', code: `int monedas = 5;\nprintf("%d", monedas);` },
        { id: 'java', code: `int monedas = 5;\nSystem.out.print(monedas);` },
        { id: 'js', code: `let monedas = 5;\nconsole.log(monedas);` }
      ] },
    explica: 'En Python las variables se crean sin decir el tipo y sin punto y coma: monedas = 5. Para mostrar algo se usa print(). Aquí 5 + 3 = 8.',
    hints: ['5 + 3.'], good: 'La asignación guarda el resultado.', confuse: '8.', steps: ['monedas = 5 + 3 = 8.'],
    remember: 'En Python: variable = valor (sin tipo, sin ;) y se imprime con print().'
  },
  {
    type: 'value', concept: 'Reasignación',
    code:
`x = 10
x = 4`,
    question: '¿Cuánto vale x al final?',
    accept: ['4'], answer: '4',
    compare: { note: 'Reasignar reemplaza el valor, igual que en los otros.',
      langs: [{ id: 'c', code: `int x = 10; x = 4;` }, { id: 'js', code: `let x = 10; x = 4;` }] },
    hints: ['La segunda línea reemplaza.'], good: 'Asignar sobrescribe.', confuse: 'x = 4.', steps: ['x = 4.'],
    remember: 'Cada asignación reemplaza el valor previo.'
  },
  {
    type: 'output', concept: 'Resta',
    code:
`vida = 20
vida = vida - 7
print(vida)`,
    question: '¿Qué imprime?',
    accept: ['13'], answer: '13',
    compare: { note: 'La resta es igual en los cuatro lenguajes.',
      langs: [{ id: 'java', code: `System.out.print(vida);   // Java` }, { id: 'js', code: `console.log(vida);   // JS` }] },
    hints: ['20 - 7.'], good: 'Restaste sobre el valor actual.', confuse: '13.', steps: ['20 - 7 = 13.'],
    remember: 'vida = vida - 7 resta y guarda de nuevo.'
  },
  {
    type: 'output', concept: 'Multiplicación',
    code:
`poder = 6
poder = poder * 2
print(poder)`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    compare: { note: 'El operador * es igual en todos.',
      langs: [{ id: 'c', code: `poder = poder * 2;` }, { id: 'js', code: `poder *= 2;` }] },
    hints: ['6 · 2.'], good: 'Multiplicaste.', confuse: '12.', steps: ['6·2 = 12.'],
    remember: 'El operador * multiplica.'
  },
  {
    type: 'output', concept: 'División decimal con /',
    code:
`r = 7 / 2
print(r)`,
    question: '¿Qué imprime?',
    accept: ['3.5', '3,5'], answer: '3.5',
    compare: { note: 'En Python el operador / SIEMPRE da decimales (como JS). En C/Java con enteros daría 3.',
      langs: [{ id: 'c', code: `int r = 7 / 2;   // C: 3` }, { id: 'java', code: `int r = 7 / 2;   // Java: 3` }, { id: 'js', code: `7 / 2   // JS: 3.5` }] },
    explica: 'En Python, el operador / siempre da un resultado con decimales: 7 / 2 = 3.5. (Para la división sin decimales existe otro operador, //, que verás enseguida.)',
    hints: ['7 entre 2 exacto.'], good: 'Viste que / da decimales.', confuse: 'Python: 3.5.', steps: ['7 / 2 = 3.5.'],
    remember: 'En Python, / da decimales (7/2 = 3.5).'
  },
  {
    type: 'output', concept: 'División entera con // (¡exclusivo!)',
    code:
`r = 7 // 2
print(r)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de Python: el operador // hace la división ENTERA (descarta decimales). C/Java lo hacen con enteros y / ; JS necesita Math.floor.',
      langs: [{ id: 'c', code: `7 / 2   // C: 3 (con int)` }, { id: 'java', code: `7 / 2   // Java: 3` }, { id: 'js', code: `Math.floor(7/2)   // JS: 3` }] },
    explica: 'Python tiene DOS divisiones: / da decimales (3.5) y // descarta los decimales y deja la parte entera (3). Así eliges fácilmente cuál quieres.',
    hints: ['// descarta los decimales.'], good: 'Conociste la división entera // de Python.', confuse: '7 // 2 = 3 (sin decimales).', steps: ['7 // 2 = 3.'],
    remember: 'Python: / da decimales, // da la división entera.'
  },
  {
    type: 'output', concept: 'Módulo %',
    code:
`r = 10 % 3
print(r)`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'El % (residuo) funciona igual en todos.',
      langs: [{ id: 'c', code: `// C: 10 % 3 = 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['Resto de 10 entre 3.'], good: 'Usaste el residuo.', confuse: '1.', steps: ['10 % 3 = 1.'],
    remember: 'El % devuelve el residuo.'
  },
  {
    type: 'output', concept: 'Incremento (¡Python no tiene ++!)',
    code:
`n = 5
n += 1
print(n)`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    compare: { note: 'Exclusivo de Python: NO existe n++. Para sumar 1 se usa n += 1.',
      langs: [{ id: 'c', code: `n++;   // C` }, { id: 'java', code: `n++;   // Java` }, { id: 'js', code: `n++;   // JS` }] },
    explica: 'Python no tiene el ++ que sí existe en C, Java y JS. Para subir 1 se escribe n += 1.',
    hints: ['n += 1 suma 1.'], good: 'Viste que Python usa += 1 (no ++).', confuse: '5 + 1 = 6.', steps: ['n += 1 → 6.'],
    remember: 'En Python no hay ++; para sumar 1 se usa n += 1.'
  },
  {
    type: 'output', concept: 'Operador +=',
    code:
`score = 4
score += 6
print(score)`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    compare: { note: '+= es igual en todos.',
      langs: [{ id: 'c', code: `// C: 10` }, { id: 'js', code: `// JS: 10` }] },
    hints: ['4 + 6.'], good: 'Acumulaste con +=.', confuse: '10.', steps: ['4 + 6 = 10.'],
    remember: 'x += a equivale a x = x + a.'
  },
  {
    type: 'value', concept: 'Combinar -= y *=',
    code:
`x = 20
x -= 5
x *= 2`,
    question: '¿Cuánto vale x al final?',
    accept: ['30'], answer: '30',
    compare: { note: 'Igual que en los otros: cada línea usa el valor más reciente.',
      langs: [{ id: 'c', code: `// C: (20-5)*2 = 30` }, { id: 'js', code: `// JS: 30` }] },
    hints: ['Primero -5, luego *2.'], good: 'Respetaste el orden.', confuse: '15·2 = 30.', steps: ['20-5=15.', '15*2=30.'],
    remember: 'Cada instrucción usa el valor más reciente.'
  },
  {
    type: 'output', concept: 'Potencia con ** (exclusivo)',
    code:
`print(2 ** 3)`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Exclusivo de Python: ** eleva a una potencia. En C/Java/JS no hay operador de potencia (se usa pow() o Math.pow()).',
      langs: [{ id: 'c', code: `pow(2, 3)   // C` }, { id: 'java', code: `Math.pow(2, 3)   // Java` }, { id: 'js', code: `Math.pow(2, 3)   // JS (o 2 ** 3)` }] },
    explica: 'En Python, ** eleva un número a una potencia: 2 ** 3 significa 2·2·2 = 8.',
    hints: ['2·2·2.'], good: 'Usaste el ** de Python.', confuse: '2**3 = 8.', steps: ['2**3 = 8.'],
    remember: 'En Python, ** es la potencia (2 ** 3 = 8).'
  },
  {
    type: 'output', concept: 'División entera mayor',
    code:
`print(17 // 5)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: '17 // 5 descarta los decimales (17/5 = 3.4 → 3).',
      langs: [{ id: 'c', code: `17 / 5   // C: 3` }, { id: 'js', code: `Math.floor(17/5)   // JS: 3` }] },
    hints: ['17 entre 5, sin decimales.'], good: 'Aplicaste //.', confuse: '17//5 = 3.', steps: ['17 // 5 = 3.'],
    remember: '// da el cociente entero.'
  },
  {
    type: 'output', concept: 'f-string (texto con variables)',
    code:
`nombre = "Sol"
print(f"Hola {nombre}")`,
    question: '¿Qué imprime?',
    accept: ['hola sol'], answer: 'Hola Sol',
    compare: { note: 'Exclusivo de Python: una f-string (f"...") mete variables dentro del texto con {}. Parecido a las plantillas `${}` de JS; en C/Java se usa printf o concatenación.',
      langs: [{ id: 'js', code: '`Hola ${nombre}`   // JS: plantilla' }, { id: 'java', code: `"Hola " + nombre   // Java` }] },
    explica: 'Poniendo una f antes de las comillas, puedes meter variables dentro del texto usando llaves: f"Hola {nombre}" reemplaza {nombre} por "Sol".',
    hints: ['{nombre} se reemplaza por su valor.'], good: 'Usaste una f-string de Python.', confuse: '{nombre} → "Sol".', steps: ['f"Hola {nombre}" → "Hola Sol".'],
    remember: 'En Python, f"texto {variable}" mete el valor de la variable en el texto.'
  },
  {
    type: 'mc', concept: '¿Cómo se incrementa en Python?',
    code:
`n = 5
# queremos n = 6`,
    question: '¿Cómo se suma 1 a n en Python?',
    options: ['n += 1 (Python no tiene ++).', 'n++.', '++n.', 'n =+ 1.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En C, Java y JS sería n++. Python no tiene ++; usa n += 1.',
      langs: [{ id: 'c', code: `n++;   // C` }, { id: 'js', code: `n++;   // JS` }] },
    hints: ['Python no tiene ++.'], good: 'Sabes incrementar en Python.', confuse: 'n += 1.', steps: ['n += 1.'],
    remember: 'En Python se suma 1 con n += 1 (no hay ++).'
  },
  {
    type: 'mc', concept: '/ vs // en Python',
    code:
`print(7 / 2)    # ?
print(7 // 2)   # ?`,
    question: '¿Qué diferencia hay entre / y // ?',
    options: ['/ da decimales (3.5); // descarta los decimales y da la parte entera (3).', 'Son iguales.', '// es más lento.', '/ solo sirve para enteros.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de Python tener AMBOS. JS solo tiene / (decimal); C/Java solo / (entera con int).',
      langs: [{ id: 'js', code: `7/2   // JS: solo 3.5` }, { id: 'c', code: `7/2   // C: solo 3` }] },
    explica: 'Python te da las dos divisiones: usa / cuando quieras decimales (3.5) y // cuando quieras solo la parte entera (3).',
    hints: ['Una da decimales, la otra no.'], good: 'Distinguiste / de //.', confuse: '/ decimal, // entera.', steps: ['7/2=3.5, 7//2=3.'],
    remember: 'Python: / da decimales; // da la división entera.'
  },
  {
    type: 'output', concept: 'Cadena de operaciones compuestas',
    code:
`x = 4
x += 2
x *= 3
x -= 1
print(x)`,
    question: '¿Qué imprime?',
    accept: ['17'], answer: '17',
    compare: { note: 'Igual que en los otros.',
      langs: [{ id: 'c', code: `// C: 17` }, { id: 'js', code: `// JS: 17` }] },
    hints: ['Paso a paso.'], good: 'Seguiste el valor.', confuse: '6, 18, 17.', steps: ['4+2=6.', '6*3=18.', '18-1=17.'],
    remember: 'Lleva la "cuenta viva" del valor en cada línea.'
  },
  {
    type: 'output', concept: 'Módulo para paridad',
    code:
`n = 9
print(n % 2)`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'n % 2 como prueba par/impar es igual en todos.',
      langs: [{ id: 'java', code: `// Java: 1` }, { id: 'js', code: `// JS: 1` }] },
    hints: ['9 es impar.'], good: 'Paridad con %.', confuse: '1 (impar).', steps: ['9 % 2 = 1.'],
    remember: 'n % 2 vale 0 (par) o 1 (impar).'
  },
  {
    type: 'output', concept: 'Mezclar texto y número con f-string',
    code:
`edad = 25
print(f"Edad: {edad}")`,
    question: '¿Qué imprime?',
    accept: ['edad: 25'], answer: 'Edad: 25',
    compare: { note: 'En Python, "Edad: " + 25 daría ERROR (no mezcla texto y número). Se usa f-string o str(25). JS/Java sí convierten solos.',
      langs: [{ id: 'js', code: `"Edad: " + edad   // JS: convierte solo` }, { id: 'java', code: `"Edad: " + edad   // Java: convierte solo` }] },
    explica: 'Ojo: en Python NO puedes hacer "Edad: " + 25 (da error porque mezcla texto y número). La forma fácil es la f-string: f"Edad: {edad}".',
    hints: ['{edad} se vuelve texto.'], good: 'Usaste f-string para mezclar texto y número.', confuse: 'f"Edad: {edad}" → "Edad: 25".', steps: ['f"Edad: {edad}" → "Edad: 25".'],
    remember: 'En Python usa f-strings para meter números en texto (no concatenes texto + número directo).'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '# (sin código previo)',
    question: 'Escribe en Python: crea una variable "puntos" con valor 0 y súmale 50.',
    accept: [], answer:
`puntos = 0
puntos += 50   # también: puntos = puntos + 50`,
    selfCheck: true,
    compare: { note: 'En Python sin tipo y sin ; .',
      langs: [{ id: 'c', code: `int puntos = 0; puntos += 50;   // C` }, { id: 'js', code: `let puntos = 0; puntos += 50;   // JS` }] },
    hints: ['puntos = 0 y luego puntos += 50.'], good: 'Creaste y acumulaste.', confuse: 'Sin tipo ni ;.', steps: ['puntos = 0', 'puntos += 50'],
    remember: 'En Python: nombre = valor (sin tipo, sin ;).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (acumulador)',
    code:
`vida = 100
dano = 30
vida -= dano
vida -= dano
pocion = 20
vida += pocion
print(vida)`,
    question: '¿Con cuánta vida termina?',
    accept: ['60'], answer: '60',
    compare: { note: 'Mismo mini-juego que en los otros lenguajes.',
      langs: [{ id: 'c', code: `// C: 60` }, { id: 'js', code: `// JS: 60` }] },
    hints: ['100 - 30 - 30 + 20.'], good: 'Vida como acumulador.', confuse: '60.', steps: ['100-30=70.', '70-30=40.', '40+20=60.'],
    remember: 'La vida es un acumulador que cambia con cada evento.'
  },
];
