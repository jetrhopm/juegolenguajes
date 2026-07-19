/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · Python · NIVEL 16 — Clases y diccionarios
   Para agrupar datos, Python ofrece dos caminos: un diccionario {clave: valor}
   (rápido y flexible) o una clase (con datos + comportamiento). Las clases se
   definen con class, se inicializan en __init__ y usan self para el objeto.
   ========================================================================= */
CONTENT.python[16] = [
  {
    type: 'output', concept: 'Diccionario (pares clave: valor)',
    code:
`p = {"x": 3, "y": 4}
print(p["x"])`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de Python: un diccionario {clave: valor} agrupa datos con nombre. Se accede con corchetes y la clave: p["x"]. (Parecido a los objetos {} de JS.)',
      langs: [{ id: 'js', code: `let p = {x: 3}; p.x;   // JS: objeto` }, { id: 'c', code: `struct {...}   // C: struct` }] },
    explica: 'Un diccionario guarda parejas de nombre (clave) y valor: {"x": 3, "y": 4}. Para leer un valor usas corchetes con la clave: p["x"] da 3.',
    hints: ['p["x"].'], good: 'Creaste un diccionario.', confuse: 'p["x"] = 3.', steps: ['{"x":3,"y":4}; p["x"] = 3.'],
    remember: 'En Python un diccionario es {clave: valor}; se lee con p["clave"].'
  },
  {
    type: 'output', concept: 'Otra clave del diccionario',
    code:
`p = {"x": 3, "y": 4}
print(p["y"])`,
    question: '¿Qué imprime?',
    accept: ['4'], answer: '4',
    compare: { note: 'Acceso con la clave entre corchetes.', langs: [{ id: 'js', code: `p.y   // JS` }] },
    hints: ['p["y"].'], good: 'Accediste a una clave.', confuse: 'p["y"] = 4.', steps: ['p["y"] = 4.'],
    remember: 'Se accede con p["clave"].'
  },
  {
    type: 'output', concept: 'Operar con valores del diccionario',
    code:
`p = {"x": 3, "y": 4}
print(p["x"] + p["y"])`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'Los valores se usan como variables normales.', langs: [{ id: 'js', code: `// JS: 7` }] },
    hints: ['3 + 4.'], good: 'Usaste varios valores.', confuse: '3+4 = 7.', steps: ['p["x"]+p["y"] = 7.'],
    remember: 'Los valores de un diccionario se usan como variables.'
  },
  {
    type: 'mc', concept: '¿Qué es un diccionario?',
    code:
`jugador = {"vida": 100, "nivel": 5}`,
    question: '¿Qué es este diccionario?',
    options: ['Un grupo de datos con nombre (clave): vida y nivel, con sus valores.', 'Una función.', 'Una lista de 2.', 'Un número.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como un struct de C o un objeto de JS, pero creado al vuelo con { }.' },
    hints: ['Agrupa vida y nivel.'], good: 'Entendiste el diccionario.', confuse: 'Datos con nombre (clave).', steps: ['{"vida": 100, "nivel": 5}.'],
    remember: 'Un diccionario agrupa datos con nombre (clave: valor).'
  },
  {
    type: 'output', concept: 'Modificar un valor',
    code:
`jugador = {"vida": 100}
jugador["vida"] -= 30
print(jugador["vida"])`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'Se modifica como una variable.', langs: [{ id: 'js', code: `// JS: jugador.vida -= 30` }] },
    hints: ['100 - 30.'], good: 'Modificaste un valor.', confuse: '70.', steps: ['100 - 30 = 70.'],
    remember: 'Modificas un valor con jugador["clave"] = ...'
  },
  {
    type: 'output', concept: 'Leer un valor por su clave',
    code:
`jugador = {"vida": 100, "nivel": 5}
print(jugador["nivel"])`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Se lee con la clave entre corchetes.', langs: [{ id: 'js', code: `jugador.nivel   // JS` }] },
    hints: ['jugador["nivel"].'], good: 'Leíste un valor por su clave.', confuse: '5.', steps: ['jugador["nivel"] = 5.'],
    remember: 'Se lee un valor con diccionario["clave"].'
  },
  {
    type: 'output', concept: 'Agregar una clave nueva',
    code:
`p = {}
p["x"] = 5
print(p["x"])`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Exclusivo de Python: puedes empezar con un diccionario vacío {} y agregar claves cuando quieras.', langs: [{ id: 'js', code: `// JS: igual con objetos` }, { id: 'c', code: `// C: los campos se definen antes` }] },
    explica: 'Un diccionario puede empezar vacío {} y luego le agregas claves: p["x"] = 5 crea la clave x con valor 5.',
    hints: ['Se agrega p["x"] = 5.'], good: 'Agregaste una clave al vuelo.', confuse: 'p["x"] = 5.', steps: ['{} luego p["x"] = 5.'],
    remember: 'Puedes agregar claves a un diccionario en cualquier momento.'
  },
  {
    type: 'mc', concept: 'Clave que no existe (KeyError)',
    code:
`p = {"x": 1}
print(p["y"])   # y no existe`,
    question: '¿Qué ocurre en Python?',
    options: ['Da error (KeyError): la clave "y" no existe en el diccionario.', 'Imprime undefined.', 'Imprime 0.', 'Imprime None.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Diferencia: en JS pedir una propiedad inexistente da undefined; en Python pedir una clave inexistente con [] da KeyError. (Para evitarlo, se usa p.get("y").)',
      langs: [{ id: 'js', code: `p.y   // JS: undefined` }] },
    explica: 'Si pides una clave que no está en el diccionario usando corchetes, Python lanza KeyError. (Con p.get("y") devolvería None en vez de fallar.)',
    hints: ['¿Existe la clave "y"?'], good: 'Conociste el KeyError.', confuse: 'p["y"] no existe → KeyError.', steps: ['Clave inexistente → KeyError.'],
    remember: 'Pedir una clave inexistente con [] da KeyError (usa .get() para evitarlo).'
  },
  {
    type: 'output', concept: 'Clase con __init__ y self',
    code:
`class Punto:
    def __init__(self, x, y):
        self.x = x
        self.y = y

p = Punto(3, 4)
print(p.x)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'En Python una clase se define con class, se inicializa en __init__ y usa self para el objeto. Se crea sin new (solo Punto(3, 4)).',
      langs: [{ id: 'java', code: `class Punto { Punto(int x,int y){...} }   // Java` }, { id: 'js', code: `class Punto { constructor(x,y){...} }   // JS` }] },
    explica: '__init__ es el constructor: se ejecuta al crear el objeto y guarda los datos con self (self.x = x). Punto(3, 4) crea un objeto con x=3, y=4. Luego p.x da 3.',
    hints: ['Punto(3, 4) crea el objeto.'], good: 'Usaste una clase con __init__.', confuse: 'p.x = 3.', steps: ['__init__: self.x = 3.'],
    remember: 'Clase: class Nombre, constructor __init__(self, ...), y self.atributo = valor.'
  },
  {
    type: 'mc', concept: '¿Qué es self?',
    code:
`class Punto:
    def __init__(self, x):
        self.x = x`,
    question: '¿Qué representa self?',
    options: ['El propio objeto: self.x guarda x dentro del objeto que se está creando.', 'Una variable global.', 'El nombre de la clase.', 'Un parámetro inútil.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En Java/JS el "objeto actual" es this; en Python es self (y se escribe explícitamente como primer parámetro).',
      langs: [{ id: 'java', code: `this.x = x;   // Java` }, { id: 'js', code: `this.x = x;   // JS` }] },
    explica: 'self es el propio objeto. self.x = x guarda el valor x como un dato del objeto. En Java/JS eso se llama this; en Python, self.',
    hints: ['¿A qué se refiere self?'], good: 'Entendiste self.', confuse: 'self = el propio objeto (como this).', steps: ['self.x guarda x en el objeto.'],
    remember: 'self es el propio objeto (en Java/JS se llama this).'
  },
  {
    type: 'output', concept: 'Método de la clase',
    code:
`class Calc:
    def doble(self, n):
        return n * 2

c = Calc()
print(c.doble(4))`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Los métodos llevan self como primer parámetro.', langs: [{ id: 'java', code: `int doble(int n){...}   // Java` }, { id: 'js', code: `doble(n){...}   // JS` }] },
    hints: ['c.doble(4).'], good: 'Una clase puede tener métodos.', confuse: 'doble(4) = 8.', steps: ['c.doble(4) = 8.'],
    remember: 'Los métodos de una clase llevan self como primer parámetro.'
  },
  {
    type: 'output', concept: 'Método que modifica un atributo',
    code:
`class Jugador:
    def __init__(self):
        self.vida = 100
    def dano(self, d):
        self.vida -= d

j = Jugador()
j.dano(30)
print(j.vida)`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'El método cambia self.vida (el atributo del propio objeto).', langs: [{ id: 'java', code: `this.vida -= d;   // Java` }, { id: 'js', code: `this.vida -= d;   // JS` }] },
    hints: ['j.dano(30) resta 30.'], good: 'El método cambió el estado del objeto.', confuse: '100 - 30 = 70.', steps: ['j.dano(30): vida = 70.'],
    remember: 'Un método modifica los atributos del objeto con self.atributo.'
  },
  {
    type: 'output', concept: 'Dos objetos independientes',
    code:
`class Punto:
    def __init__(self):
        self.x = 0

a = Punto()
b = Punto()
a.x = 1
b.x = 2
print(a.x)`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Cada objeto creado es independiente.' },
    hints: ['a y b son objetos distintos.'], good: 'Cada objeto es independiente.', confuse: 'a.x = 1.', steps: ['a.x = 1.'],
    remember: 'Cada objeto tiene sus propios atributos.'
  },
  {
    type: 'fill', concept: 'Completar: guardar el dato en el objeto',
    code:
`class Punto:
    def __init__(self, x):
        ___.x = x   # guardar x en el objeto`,
    question: 'Escribe la palabra que va en el espacio.',
    accept: ['self'], answer: 'self',
    compare: { note: 'En Python el objeto es self; en Java/JS es this.', langs: [{ id: 'java', code: `this.x = x;   // Java` }, { id: 'js', code: `this.x = x;   // JS` }] },
    hints: ['El propio objeto.'], good: 'Recordaste self.', confuse: 'self.x = x.', steps: ['self.x = x.'],
    remember: 'En Python se guarda en el objeto con self.atributo = valor.'
  },
  {
    type: 'output', concept: 'Método que devuelve según un atributo',
    code:
`class Jugador:
    def __init__(self):
        self.vida = 0
    def estado(self):
        if self.vida <= 0:
            return "muerto"
        return "vivo"

j = Jugador()
print(j.estado())`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    compare: { note: 'El método decide en base a un atributo (self.vida).' },
    hints: ['¿self.vida <= 0?'], good: 'El método usó el atributo para decidir.', confuse: 'vida=0 → "muerto".', steps: ['vida<=0 → "muerto".'],
    remember: 'Un método puede devolver algo según el estado del objeto.'
  },
  {
    type: 'output', concept: 'Método que sube un atributo',
    code:
`class Jugador:
    def __init__(self):
        self.nivel = 1
    def subir(self):
        self.nivel += 1

j = Jugador()
j.subir()
j.subir()
print(j.nivel)`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Cada llamada modifica el atributo del objeto.' },
    hints: ['subir() suma 1 a nivel.'], good: 'El método cambió el objeto dos veces.', confuse: 'nivel: 1 → 2 → 3.', steps: ['subir() ×2 → 3.'],
    remember: 'Un método puede modificar los atributos en cada llamada.'
  },
  {
    type: 'output', concept: 'Constructor + método (área)',
    code:
`class Rect:
    def __init__(self, b, h):
        self.b = b
        self.h = h
    def area(self):
        return self.b * self.h

r = Rect(4, 5)
print(r.area())`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Constructor para inicializar + método para operar: el corazón de la POO.' },
    hints: ['4 · 5.'], good: 'Combinaste __init__ y método.', confuse: '4·5 = 20.', steps: ['Rect(4,5); area() = 20.'],
    remember: '__init__ inicializa; los métodos operan sobre el objeto.'
  },
  {
    type: 'mc', concept: '¿Diccionario o clase?',
    code:
`# agrupar datos en Python`,
    question: '¿Cuándo conviene cada uno?',
    options: [
      'Un diccionario para datos simples y rápidos; una clase cuando quieres datos + comportamiento (métodos) y varios objetos del mismo tipo.',
      'Siempre diccionario.', 'Siempre clase.', 'Son idénticos.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'El diccionario es ligero; la clase organiza datos y métodos (POO).' },
    hints: ['¿Necesitas métodos?'], good: 'Sabes cuándo usar cada uno.', confuse: 'dict: datos simples; class: datos + métodos.', steps: ['Simple → dict; con comportamiento → class.'],
    remember: 'Diccionario para datos simples; clase para datos + comportamiento.'
  },
  {
    type: 'code', concept: 'Definir una clase con __init__',
    code: '# (sin código previo)',
    question: 'Define en Python una clase Jugador con un __init__ que reciba vida y nivel y los guarde con self.',
    accept: [], answer:
`class Jugador:
    def __init__(self, vida, nivel):
        self.vida = vida
        self.nivel = nivel`,
    selfCheck: true,
    compare: { note: 'Con class, __init__ y self.', langs: [{ id: 'java', code: `class Jugador { Jugador(int vida,int nivel){ this.vida=vida; } }   // Java` }, { id: 'js', code: `class Jugador { constructor(vida, nivel){...} }   // JS` }] },
    hints: ['class Jugador:  def __init__(self, vida, nivel):'], good: 'Definiste una clase con su constructor.', confuse: 'self.vida = vida, self.nivel = nivel.', steps: ['class Jugador:', '    def __init__(self, vida, nivel):', '        self.vida = vida', '        self.nivel = nivel'],
    remember: 'Clase: class Nombre: con def __init__(self, ...): y self.atributo = valor.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (héroe vs enemigo)',
    code:
`class Heroe:
    def __init__(self, vida, ataque):
        self.vida = vida
        self.ataque = ataque

h = Heroe(100, 25)
enemigo = Heroe(80, 20)
enemigo.vida -= h.ataque
print(enemigo.vida)`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    compare: { note: 'Modelaste personajes como objetos de una clase. En C serían structs; un diccionario también serviría.', langs: [{ id: 'java', code: `new Heroe(100, 25);   // Java` }, { id: 'js', code: `new Heroe(100, 25);   // JS` }] },
    hints: ['80 - 25.'], good: 'Modelaste personajes con una clase.', confuse: 'enemigo.vida = 80 - 25 = 55.', steps: ['80 - 25 = 55.'],
    remember: 'Las clases modelan personajes (vida, ataque) y su comportamiento.'
  },
];
