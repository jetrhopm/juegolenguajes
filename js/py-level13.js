/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 13 — Cadenas (texto)
   Exclusivo de Python: len(s) es una FUNCIÓN, se accede con s[i] (y s[-1] es
   el último), se comparan con == directamente, hay rebanadas s[a:b], el
   operador "in" busca dentro del texto, y las cadenas son INMUTABLES.
   ========================================================================= */
CONTENT.python[13] = [
  {
    type: 'output', concept: 'Declarar e imprimir texto',
    code:
`s = "Sol"
print(s)`,
    question: '¿Qué imprime?',
    accept: ['sol'], answer: 'Sol',
    compare: { note: 'En Python el texto es de tipo str (sin comillas especiales).', langs: [{ id: 'java', code: `String s = "Sol";` }, { id: 'js', code: `let s = "Sol";` }] },
    hints: ['Imprime el texto.'], good: 'Texto guardado y mostrado.', confuse: '"Sol".', steps: ['print s → "Sol".'],
    remember: 'En Python el texto se guarda en una variable y se muestra con print().'
  },
  {
    type: 'output', concept: 'Longitud con len() (¡función!)',
    code:
`s = "Hola"
print(len(s))`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Exclusivo de Python: la longitud se pide con la FUNCIÓN len(s). En Java es s.length(), en JS s.length.',
      langs: [{ id: 'java', code: `s.length()   // Java` }, { id: 'js', code: `s.length   // JS` }] },
    explica: 'En Python, para saber cuántas letras tiene un texto se usa len(s) (una función que rodea al texto). "Hola" tiene 4 letras → 4.',
    hints: ['"Hola" tiene 4 letras.'], good: 'Usaste len().', confuse: 'len(s), no s.length.', steps: ['len(s) = 4.'],
    remember: 'En Python la longitud es len(s) (función, no .length).'
  },
  {
    type: 'output', concept: 'Carácter por posición con [ ]',
    code:
`s = "Hola"
print(s[0])`,
    question: '¿Qué imprime?',
    accept: ['h'], answer: 'H',
    compare: { note: 'Se accede a una letra con corchetes, como en JS. En Java se usa s.charAt(0).',
      langs: [{ id: 'java', code: `s.charAt(0)   // Java` }, { id: 'js', code: `s[0]   // JS` }] },
    explica: 'Cada letra tiene una posición que empieza en 0. En "Hola": 0=H, 1=o, 2=l, 3=a. s[0] da la H.',
    hints: ['s[0] = primera letra.'], good: 'Accediste con corchetes.', confuse: 's[0] = H.', steps: ['s[0] = H.'],
    remember: 'En Python, s[i] da la letra de la posición i.'
  },
  {
    type: 'output', concept: 'Segundo carácter',
    code:
`s = "Hola"
print(s[1])`,
    question: '¿Qué imprime?',
    accept: ['o'], answer: 'o',
    compare: { note: 'El índice empieza en 0.', langs: [{ id: 'java', code: `s.charAt(1)   // Java: o` }, { id: 'js', code: `s[1]   // JS: o` }] },
    hints: ['s[1] = segunda letra.'], good: 'Índices desde 0.', confuse: 'o.', steps: ['s[1] = o.'],
    remember: 'El índice 1 es el segundo carácter.'
  },
  {
    type: 'output', concept: 'Concatenar con +',
    code:
`a = "Hola"
b = "Mundo"
print(a + " " + b)`,
    question: '¿Qué imprime?',
    accept: ['hola mundo'], answer: 'Hola Mundo',
    compare: { note: 'Como en Java/JS, Python une textos con +. (Texto con texto; texto + número da error en Python.)', langs: [{ id: 'js', code: `a + " " + b   // JS` }, { id: 'java', code: `a + " " + b   // Java` }] },
    hints: ['+ une las cadenas.'], good: 'Concatenaste con +.', confuse: '"Hola Mundo".', steps: ['"Hola"+" "+"Mundo".'],
    remember: 'Python une texto con texto usando +.'
  },
  {
    type: 'output', concept: 'Longitud de otra cadena',
    code:
`s = "abc"
print(len(s))`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'len(s) cuenta los caracteres.', langs: [{ id: 'java', code: `s.length()   // Java` }, { id: 'js', code: `s.length   // JS` }] },
    hints: ['3 letras.'], good: 'Mediste otra cadena.', confuse: '3.', steps: ['len(s) = 3.'],
    remember: 'len(s) da la cantidad de caracteres.'
  },
  {
    type: 'output', concept: 'Comparar texto con ==',
    code:
`a = "abc"
b = "abc"
print(a == b)`,
    question: '¿Qué imprime? (True / False)',
    accept: ['true', 'True'], answer: 'True',
    compare: { note: 'En Python las cadenas se comparan directamente con == (compara el contenido). En Java hay que usar a.equals(b); en C, strcmp.',
      langs: [{ id: 'java', code: `a.equals(b)   // Java` }, { id: 'js', code: `a === b   // JS` }] },
    explica: 'En Python, para saber si dos textos son iguales basta con ==, que compara el contenido y da True o False. (Ojo: en Java == NO sirve para texto, hay que usar .equals().)',
    hints: ['¿"abc" == "abc"?'], good: 'Comparaste texto con ==.', confuse: 'Python: ==. Java: .equals().', steps: ['"abc" == "abc" → True.'],
    remember: 'En Python compara texto con == (en Java se usa .equals()).'
  },
  {
    type: 'mc', concept: '¿Cómo comparar dos textos en Python?',
    code:
`a = "hola"
b = "hola"`,
    question: '¿Cómo se compara su contenido en Python?',
    options: ['a == b: en Python el == compara el contenido del texto.', 'a.equals(b) como en Java.', 'strcmp(a, b) como en C.', 'No se pueden comparar.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Python usa == directamente; Java usa .equals(); C usa strcmp.', langs: [{ id: 'java', code: `a.equals(b)   // Java` }, { id: 'c', code: `strcmp(a, b)   // C` }] },
    hints: ['¿Qué usa Python?'], good: 'Sabes comparar texto en Python.', confuse: 'Python: ==.', steps: ['a == b.'],
    remember: 'En Python, el == compara el contenido de los textos.'
  },
  {
    type: 'output', concept: 'Rebanada (substring) con [a:b]',
    code:
`s = "programa"
print(s[0:3])`,
    question: '¿Qué imprime?',
    accept: ['pro'], answer: 'pro',
    compare: { note: 'Exclusivo de Python: s[a:b] saca una "rebanada" del texto (de a hasta b-1). En Java/JS se usa s.substring(a, b).',
      langs: [{ id: 'java', code: `s.substring(0,3)   // Java` }, { id: 'js', code: `s.substring(0,3)   // JS` }] },
    explica: 'En Python se sacan pedazos del texto con corchetes y dos puntos: s[0:3] toma las posiciones 0, 1 y 2 (sin incluir la 3). En "programa" eso es "pro".',
    hints: ['Del 0 al 3 (sin incluir el 3).'], good: 'Usaste una rebanada de Python.', confuse: 'Posiciones 0,1,2 → "pro".', steps: ['s[0:3] = "pro".'],
    remember: 'En Python, s[a:b] saca de la posición a hasta b-1.'
  },
  {
    type: 'output', concept: 'Mayúsculas con .upper()',
    code:
`s = "hola"
print(s.upper())`,
    question: '¿Qué imprime?',
    accept: ['hola'], answer: 'HOLA',
    compare: { note: 'En Python es .upper(); en Java/JS es .toUpperCase().', langs: [{ id: 'java', code: `s.toUpperCase()   // Java` }, { id: 'js', code: `s.toUpperCase()   // JS` }] },
    hints: ['Todo a mayúsculas.'], good: 'Método cómodo de texto.', confuse: '"hola" → "HOLA".', steps: ['upper() → "HOLA".'],
    remember: 'En Python: s.upper() pasa a mayúsculas (en Java/JS, .toUpperCase()).'
  },
  {
    type: 'output', concept: 'Contar una letra (recorrido)',
    code:
`s = "banana"
c = 0
for letra in s:
    if letra == "a":
        c += 1
print(c)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de Python: "for letra in s" recorre el texto letra por letra, sin índice.', langs: [{ id: 'js', code: `for (let i...) s[i]   // JS` }, { id: 'java', code: `s.charAt(i)   // Java` }] },
    explica: 'En Python puedes recorrer el texto directamente con "for letra in s", que toma cada letra. Contamos las "a": en "banana" hay 3.',
    hints: ['Cuenta las "a".'], good: 'Recorriste el texto con for...in.', confuse: '3 a.', steps: ['a en 1,3,5 → 3.'],
    remember: 'En Python: for letra in s recorre el texto carácter por carácter.'
  },
  {
    type: 'output', concept: 'Último carácter (índice negativo)',
    code:
`s = "luz"
print(s[-1])`,
    question: '¿Qué imprime?',
    accept: ['z'], answer: 'z',
    compare: { note: 'Exclusivo de Python: s[-1] es el ÚLTIMO carácter (cuenta desde el final). En Java/JS usarías s[len-1].',
      langs: [{ id: 'js', code: `s[s.length-1]   // JS` }, { id: 'java', code: `s.charAt(s.length()-1)   // Java` }] },
    explica: 'En Python, el índice -1 es la última letra, -2 la penúltima, etc. En "luz", s[-1] es la z.',
    hints: ['-1 es el último.'], good: 'Usaste el índice negativo.', confuse: 's[-1] = z.', steps: ['s[-1] = z.'],
    remember: 'En Python, s[-1] es el último carácter (los negativos cuentan desde el final).'
  },
  {
    type: 'output', concept: 'Texto con un número (f-string)',
    code:
`edad = 25
print(f"Edad: {edad}")`,
    question: '¿Qué imprime?',
    accept: ['edad: 25'], answer: 'Edad: 25',
    compare: { note: 'En Python se usa una f-string para mezclar texto y número ("Edad: " + 25 daría TypeError).', langs: [{ id: 'js', code: `"Edad: " + edad   // JS` }, { id: 'java', code: `"Edad: " + edad   // Java` }] },
    hints: ['{edad} se vuelve texto.'], good: 'Usaste f-string.', confuse: 'f"Edad: {edad}" → "Edad: 25".', steps: ['f"Edad: {edad}".'],
    remember: 'En Python mete números en texto con f-strings.'
  },
  {
    type: 'fill', concept: 'Completar: obtener la longitud',
    code:
`s = "Hola"
n = ___(s)   # longitud (4)`,
    question: 'Escribe la función que falta.',
    accept: ['len'], answer: 'len',
    compare: { note: 'En Python la longitud es la función len(s).', langs: [{ id: 'java', code: `s.length()   // Java` }, { id: 'js', code: `s.length   // JS` }] },
    hints: ['Es una función que rodea al texto.'], good: 'Recordaste len().', confuse: 'len(s).', steps: ['len(s) = 4.'],
    remember: 'La longitud en Python es len(s).'
  },
  {
    type: 'mc', concept: 'Las cadenas son inmutables',
    code:
`s = "hola"
s[0] = "H"   # <-- ¿?`,
    question: '¿Qué ocurre en Python?',
    options: [
      'Da error (TypeError): las cadenas son INMUTABLES, no puedes cambiar una letra. Hay que crear un texto nuevo.',
      'Cambia la h por H.', 'Imprime "Hola".', 'No hay problema.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo: en Python las cadenas son inmutables (no se pueden modificar letra por letra). En C un char[] sí se puede cambiar.',
      langs: [{ id: 'c', code: `s[0] = 'H';   // C: sí se puede` }, { id: 'js', code: `// JS: el texto tampoco se modifica` }] },
    explica: 'En Python una cadena no se puede cambiar después de crearla (es "inmutable"). s[0] = "H" da error. Para "modificarla" creas una nueva cadena.',
    hints: ['¿Se puede cambiar una letra del texto?'], good: 'Conociste la inmutabilidad de las cadenas.', confuse: 'No puedes hacer s[0] = ...', steps: ['s[0] = "H" → TypeError.'],
    remember: 'En Python las cadenas son inmutables: no cambias una letra, creas un texto nuevo.'
  },
  {
    type: 'output', concept: 'Contar vocales',
    code:
`s = "cielo"
v = 0
for c in s:
    if c == "a" or c == "e" or c == "i" or c == "o" or c == "u":
        v += 1
print(v)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Con for c in s y or.', langs: [{ id: 'js', code: `// JS: s[i], ||` }, { id: 'java', code: `// Java: charAt` }] },
    hints: ['Vocales de "cielo".'], good: 'Filtraste vocales.', confuse: 'i, e, o → 3.', steps: ['3 vocales.'],
    remember: 'Con or se comprueban varias vocales en una condición.'
  },
  {
    type: 'output', concept: 'Buscar dentro del texto con "in"',
    code:
`s = "hola"
print("l" in s)`,
    question: '¿Qué imprime? (True / False)',
    accept: ['true', 'True'], answer: 'True',
    compare: { note: 'Exclusivo de Python: "x in texto" dice si x aparece dentro del texto. (JS usa s.includes(); Java, s.contains().)',
      langs: [{ id: 'js', code: `s.includes("l")   // JS` }, { id: 'java', code: `s.contains("l")   // Java` }] },
    explica: 'En Python, "l" in "hola" pregunta si la letra l está dentro del texto. Como sí está, da True.',
    hints: ['¿Está la "l" en "hola"?'], good: 'Usaste "in" con texto.', confuse: '"l" está → True.', steps: ['"l" in s → True.'],
    remember: 'En Python, "x in texto" busca si x aparece dentro del texto.'
  },
  {
    type: 'output', concept: 'Rebanada mayor',
    code:
`s = "programacion"
print(s[0:4])`,
    question: '¿Qué imprime?',
    accept: ['prog'], answer: 'prog',
    compare: { note: 'Rebanada s[0:4]: posiciones 0,1,2,3.', langs: [{ id: 'js', code: `s.substring(0,4)   // JS` }, { id: 'java', code: `s.substring(0,4)   // Java` }] },
    hints: ['Posiciones 0 a 3.'], good: 'Extrajiste 4 caracteres.', confuse: 'p,r,o,g → "prog".', steps: ['s[0:4] = "prog".'],
    remember: 's[a:b] toma de a hasta b-1.'
  },
  {
    type: 'code', concept: 'Función que devuelve la longitud',
    code: '# (sin código previo)',
    question: 'Escribe en Python una función largo(s) que devuelva la longitud del texto s.',
    accept: [], answer:
`def largo(s):
    return len(s)`,
    selfCheck: true,
    compare: { note: 'En Python se usa len(s).', langs: [{ id: 'java', code: `return s.length();   // Java` }, { id: 'js', code: `return s.length;   // JS` }] },
    hints: ['Devuelve len(s).'], good: 'Usaste la función len.', confuse: 'return len(s).', steps: ['def largo(s): return len(s)'],
    remember: 'En Python la longitud es len(s).'
  },
  {
    type: 'output', concept: 'Mini reto de juego (puntos por nombre)',
    code:
`nombre = "Link"
score = len(nombre) * 10
print(score)`,
    question: '¿Cuántos puntos da el nombre?',
    accept: ['40'], answer: '40',
    compare: { note: 'Con len(nombre).', langs: [{ id: 'java', code: `nombre.length()*10   // Java` }, { id: 'js', code: `nombre.length*10   // JS` }] },
    hints: ['4 letras × 10.'], good: 'Usaste len() para puntuar.', confuse: '"Link" = 4 → 40.', steps: ['4 × 10 = 40.'],
    remember: 'len(nombre) da el número de caracteres.'
  },
];
