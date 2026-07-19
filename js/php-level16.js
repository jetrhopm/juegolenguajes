/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · PHP · NIVEL 16 — Clases y objetos
   PHP tiene programación orientada a objetos: class con propiedades (public
   $x), un constructor function __construct(), y métodos. Dentro de la clase, el
   propio objeto es $this; se accede a sus partes con la flecha -> ($this->x).
   Los objetos se crean con new y se usan con -> ($p->x, $p->metodo()).
   ========================================================================= */
CONTENT.php[16] = [
  {
    type: 'output', concept: 'Clase con propiedad y new',
    code:
`class Punto {
  public $x = 3;
}
$p = new Punto();
echo $p->x;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de PHP: se define con class, las propiedades llevan public $x, el objeto se crea con new y se accede con la flecha -> ($p->x).',
      langs: [{ id: 'java', code: `class Punto { int x = 3; }   // Java` }, { id: 'python', code: `class Punto: ...   # Python` }] },
    explica: 'Una clase es un molde. public $x = 3 es una propiedad. new Punto() crea un objeto y $p->x lee su propiedad x → 3. La flecha -> accede a las partes del objeto.',
    hints: ['$p->x.'], good: 'Creaste y usaste un objeto.', confuse: '$p->x = 3.', steps: ['new Punto(); $p->x = 3.'],
    remember: 'En PHP: class, public $x, new Clase(), y se accede con -> .'
  },
  {
    type: 'mc', concept: '¿Qué es una clase?',
    code:
`class Jugador {
  public $vida = 100;
  public $nivel = 1;
}`,
    question: '¿Qué es esto?',
    options: [
      'Un molde que agrupa datos (vida, nivel) y, opcionalmente, comportamiento; de él se crean objetos con new.',
      'Una función.', 'Un array.', 'Una variable.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Como en Java/Python: la clase es la plantilla; el objeto es una instancia concreta.',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['Molde de datos y comportamiento.'], good: 'Entendiste qué es una clase.', confuse: 'Un molde para crear objetos.', steps: ['class = molde; new = objeto.'],
    remember: 'Una clase es el molde; con new se crean objetos a partir de ella.'
  },
  {
    type: 'output', concept: 'Crear el objeto con new',
    code:
`class Caja {
  public $valor = 7;
}
$c = new Caja();
echo $c->valor;`,
    question: '¿Qué imprime?',
    accept: ['7'], answer: '7',
    compare: { note: 'new crea una instancia de la clase.',
      langs: [{ id: 'java', code: `new Caja();   // Java` }, { id: 'js', code: `new Caja();   // JS` }] },
    hints: ['$c->valor.'], good: 'Instanciaste con new.', confuse: '$c->valor = 7.', steps: ['new Caja(); $c->valor = 7.'],
    remember: 'new Clase() crea un objeto de esa clase.'
  },
  {
    type: 'output', concept: 'Modificar una propiedad',
    code:
`class Caja {
  public $valor = 0;
}
$c = new Caja();
$c->valor = 5;
echo $c->valor;`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Se asigna con $obj->prop = valor.',
      langs: [{ id: 'java', code: `c.valor = 5;   // Java` }, { id: 'js', code: `c.valor = 5;   // JS` }] },
    hints: ['Reasigna $c->valor.'], good: 'Modificaste una propiedad.', confuse: '$c->valor = 5.', steps: ['0 → 5.'],
    remember: 'Se modifica con $obj->propiedad = valor.'
  },
  {
    type: 'output', concept: 'Constructor __construct y $this',
    code:
`class Punto {
  public $x;
  public $y;
  function __construct($x, $y) {
    $this->x = $x;
    $this->y = $y;
  }
}
$p = new Punto(3, 4);
echo $p->x;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Exclusivo de PHP: el constructor se llama __construct (con dos guiones bajos) y se ejecuta al hacer new. Guarda datos en el objeto con $this->.',
      langs: [{ id: 'java', code: `Punto(int x,int y){ this.x = x; }   // Java` }, { id: 'python', code: `def __init__(self, x, y):   # Python` }] },
    explica: '__construct es el constructor: corre al crear el objeto con new Punto(3, 4) y guarda los datos con $this->x = $x. Luego $p->x da 3. $this es el propio objeto.',
    hints: ['new Punto(3, 4).'], good: 'Usaste constructor y $this.', confuse: '$p->x = 3.', steps: ['__construct: $this->x = 3.'],
    remember: 'El constructor de PHP es __construct(); guarda datos con $this->.'
  },
  {
    type: 'output', concept: 'Método de la clase',
    code:
`class Calc {
  function doble($n) {
    return $n * 2;
  }
}
$c = new Calc();
echo $c->doble(4);`,
    question: '¿Qué imprime?',
    accept: ['8'], answer: '8',
    compare: { note: 'Un método se define con function dentro de la clase y se llama con ->.',
      langs: [{ id: 'java', code: `c.doble(4)   // Java` }, { id: 'python', code: `c.doble(4)   # Python (def con self)` }] },
    hints: ['$c->doble(4).'], good: 'Una clase puede tener métodos.', confuse: 'doble(4) = 8.', steps: ['$c->doble(4) = 8.'],
    remember: 'Un método se llama con $obj->metodo(...).'
  },
  {
    type: 'output', concept: 'Método que modifica un atributo',
    code:
`class Jugador {
  public $vida = 100;
  function dano($d) {
    $this->vida -= $d;
  }
}
$j = new Jugador();
$j->dano(30);
echo $j->vida;`,
    question: '¿Qué imprime?',
    accept: ['70'], answer: '70',
    compare: { note: 'El método cambia $this->vida (el atributo del propio objeto).',
      langs: [{ id: 'java', code: `this.vida -= d;   // Java` }, { id: 'python', code: `self.vida -= d   # Python` }] },
    hints: ['$j->dano(30) resta 30.'], good: 'El método cambió el estado del objeto.', confuse: '100 - 30 = 70.', steps: ['$j->dano(30): vida = 70.'],
    remember: 'Un método modifica los atributos con $this->atributo.'
  },
  {
    type: 'mc', concept: '¿Qué es $this?',
    code:
`class Punto {
  public $x;
  function __construct($x) {
    $this->x = $x;
  }
}`,
    question: '¿Qué representa $this?',
    options: ['El propio objeto: $this->x guarda x dentro del objeto que se está usando.', 'Una variable global.', 'El nombre de la clase.', 'Un parámetro inútil.'],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'En Java/JS el "objeto actual" es this; en Python es self; en PHP es $this.',
      langs: [{ id: 'java', code: `this.x = x;   // Java` }, { id: 'python', code: `self.x = x   # Python` }] },
    hints: ['¿A qué se refiere $this?'], good: 'Entendiste $this.', confuse: '$this = el propio objeto.', steps: ['$this->x guarda x en el objeto.'],
    remember: '$this es el propio objeto (en Java/JS es this; en Python, self).'
  },
  {
    type: 'output', concept: 'Dos objetos independientes',
    code:
`class Punto {
  public $x = 0;
}
$a = new Punto();
$b = new Punto();
$a->x = 1;
$b->x = 2;
echo $a->x;`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    compare: { note: 'Cada objeto creado con new es independiente.',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['$a y $b son objetos distintos.'], good: 'Cada objeto es independiente.', confuse: '$a->x = 1.', steps: ['$a->x = 1.'],
    remember: 'Cada objeto tiene sus propios atributos.'
  },
  {
    type: 'fill', concept: 'Completar: guardar el dato en el objeto',
    code:
`class Punto {
  public $x;
  function __construct($x) {
    ___->x = $x;   // guardar x en el objeto
  }
}`,
    question: 'Escribe lo que va en el espacio.',
    accept: ['$this'], answer: '$this',
    compare: { note: 'En PHP el objeto es $this; en Java/JS es this; en Python, self.',
      langs: [{ id: 'java', code: `this.x = x;   // Java` }, { id: 'python', code: `self.x = x   # Python` }] },
    hints: ['El propio objeto.'], good: 'Recordaste $this.', confuse: '$this->x = $x.', steps: ['$this->x = $x.'],
    remember: 'En PHP se guarda en el objeto con $this->atributo = valor.'
  },
  {
    type: 'output', concept: 'Método que devuelve según un atributo',
    code:
`class Jugador {
  public $vida = 0;
  function estado() {
    if ($this->vida <= 0) {
      return "muerto";
    }
    return "vivo";
  }
}
$j = new Jugador();
echo $j->estado();`,
    question: '¿Qué imprime?',
    accept: ['muerto'], answer: 'muerto',
    compare: { note: 'El método decide en base a un atributo ($this->vida).',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['¿$this->vida <= 0?'], good: 'El método usó el atributo para decidir.', confuse: 'vida=0 → "muerto".', steps: ['vida<=0 → "muerto".'],
    remember: 'Un método puede devolver algo según el estado del objeto.'
  },
  {
    type: 'output', concept: 'Método que sube un atributo',
    code:
`class Jugador {
  public $nivel = 1;
  function subir() {
    $this->nivel++;
  }
}
$j = new Jugador();
$j->subir();
$j->subir();
echo $j->nivel;`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    compare: { note: 'Cada llamada modifica el atributo del objeto.',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['subir() suma 1 a nivel.'], good: 'El método cambió el objeto dos veces.', confuse: 'nivel: 1 → 2 → 3.', steps: ['subir() ×2 → 3.'],
    remember: 'Un método puede modificar los atributos en cada llamada.'
  },
  {
    type: 'output', concept: 'Constructor + método (área)',
    code:
`class Rect {
  public $b;
  public $h;
  function __construct($b, $h) {
    $this->b = $b;
    $this->h = $h;
  }
  function area() {
    return $this->b * $this->h;
  }
}
$r = new Rect(4, 5);
echo $r->area();`,
    question: '¿Qué imprime?',
    accept: ['20'], answer: '20',
    compare: { note: 'Constructor para inicializar + método para operar: el corazón de la POO.',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'python', code: `# Python: igual` }] },
    hints: ['4 · 5.'], good: 'Combinaste __construct y método.', confuse: '4·5 = 20.', steps: ['Rect(4,5); area() = 20.'],
    remember: '__construct inicializa; los métodos operan sobre el objeto.'
  },
  {
    type: 'mc', concept: 'public vs private',
    code:
`class Cuenta {
  public $titular;
  private $saldo;
}`,
    question: '¿Qué diferencia hay entre public y private?',
    options: [
      'public se puede usar desde fuera del objeto ($c->titular); private solo desde DENTRO de la clase (sus propios métodos).',
      'Son iguales.', 'private es más rápido.', 'public no se puede cambiar.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de la POO (PHP/Java): private oculta datos para protegerlos. Python no lo obliga (usa convención _).',
      langs: [{ id: 'java', code: `private int saldo;   // Java` }, { id: 'python', code: `# Python: convención self._saldo` }] },
    hints: ['¿Cuál se ve desde fuera?'], good: 'Distinguiste public de private.', confuse: 'public: fuera; private: solo dentro.', steps: ['public visible; private oculto.'],
    remember: 'public se usa desde fuera; private solo dentro de la clase.'
  },
  {
    type: 'output', concept: 'Propiedad privada con método de acceso',
    code:
`class Cuenta {
  private $saldo = 100;
  function getSaldo() {
    return $this->saldo;
  }
}
$c = new Cuenta();
echo $c->getSaldo();`,
    question: '¿Qué imprime?',
    accept: ['100'], answer: '100',
    compare: { note: '$saldo es private: no se puede leer con $c->saldo desde fuera, pero un método público (getSaldo) sí puede devolverlo.',
      langs: [{ id: 'java', code: `c.getSaldo()   // Java` }, { id: 'python', code: `# Python: c.get_saldo()` }] },
    explica: 'Como $saldo es private, fuera de la clase NO puedes hacer $c->saldo. Pero el método público getSaldo() sí accede a $this->saldo y lo devuelve: 100.',
    hints: ['Un método público devuelve el dato privado.'], good: 'Accediste a lo privado vía método.', confuse: 'getSaldo() → 100.', steps: ['getSaldo() devuelve $this->saldo = 100.'],
    remember: 'A lo private se accede desde fuera mediante métodos públicos.'
  },
  {
    type: 'output', concept: 'Método con parámetro',
    code:
`class Mochila {
  public $items = 0;
  function agregar($n) {
    $this->items += $n;
  }
}
$m = new Mochila();
$m->agregar(3);
$m->agregar(2);
echo $m->items;`,
    question: '¿Qué imprime?',
    accept: ['5'], answer: '5',
    compare: { note: 'Un método puede recibir parámetros y acumular en el objeto.',
      langs: [{ id: 'java', code: `// Java: igual` }, { id: 'js', code: `// JS: igual` }] },
    hints: ['3 + 2.'], good: 'Método con parámetro y acumulación.', confuse: '0+3+2 = 5.', steps: ['agregar(3)+agregar(2) → 5.'],
    remember: 'Un método puede recibir datos y modificar el objeto con ellos.'
  },
  {
    type: 'mc', concept: 'El operador ->',
    code:
`$p->x;
$p->mover();`,
    question: '¿Para qué sirve la flecha -> en PHP?',
    options: [
      'Para acceder a las propiedades y métodos de un objeto: $obj->propiedad y $obj->metodo().',
      'Para comparar.', 'Para concatenar texto.', 'Es lo mismo que ==.'
    ],
    accept: ['a', '1'], answer: 'a',
    compare: { note: 'Exclusivo de PHP: usa -> para objetos. Java/JS/Python usan el punto (.) para lo mismo.',
      langs: [{ id: 'java', code: `p.x; p.mover();   // Java: con punto` }, { id: 'python', code: `p.x; p.mover()   # Python: con punto` }] },
    hints: ['Acceder a partes del objeto.'], good: 'Entendiste el operador ->.', confuse: '-> accede a propiedades y métodos.', steps: ['$obj->parte.'],
    remember: 'En PHP, -> accede a propiedades y métodos del objeto (en otros lenguajes es el punto).'
  },
  {
    type: 'output', concept: 'Objeto modificado por una función',
    code:
`class Jugador {
  public $vida = 100;
}
function curar($j, $c) {
  $j->vida += $c;
}
$p = new Jugador();
curar($p, 20);
echo $p->vida;`,
    question: '¿Qué imprime?',
    accept: ['120'], answer: '120',
    compare: { note: 'Los objetos se pasan compartidos: la función modifica el objeto original (≠ los arrays de PHP, que se copian).',
      langs: [{ id: 'js', code: `// JS: 120` }, { id: 'java', code: `// Java: 120` }] },
    hints: ['100 + 20.'], good: 'La función modificó el objeto.', confuse: '100 + 20 = 120.', steps: ['curar(p,20): vida = 120.'],
    remember: 'Los objetos se comparten: una función puede modificarlos.'
  },
  {
    type: 'code', concept: 'Definir una clase con constructor',
    code: '// (sin código previo)',
    question: 'Define en PHP una clase Jugador con propiedades $vida y $nivel y un __construct que las reciba y guarde con $this.',
    accept: [], answer:
`class Jugador {
  public $vida;
  public $nivel;
  function __construct($vida, $nivel) {
    $this->vida = $vida;
    $this->nivel = $nivel;
  }
}`,
    selfCheck: true,
    compare: { note: 'Con class, public $, __construct y $this.',
      langs: [{ id: 'java', code: `class Jugador { Jugador(int vida,int nivel){ this.vida=vida; } }   // Java` }, { id: 'python', code: `def __init__(self, vida, nivel):   # Python` }] },
    hints: ['class Jugador { public $vida; function __construct($vida, $nivel) {...} }'], good: 'Definiste la clase con su constructor.', confuse: '$this->vida = $vida; $this->nivel = $nivel;', steps: ['class Jugador { public $vida; public $nivel; function __construct($vida, $nivel) { $this->vida = $vida; $this->nivel = $nivel; } }'],
    remember: 'Clase PHP: class, public $prop, function __construct(), $this->prop = valor.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (héroe vs enemigo)',
    code:
`class Heroe {
  public $vida;
  public $ataque;
  function __construct($vida, $ataque) {
    $this->vida = $vida;
    $this->ataque = $ataque;
  }
}
$h = new Heroe(100, 25);
$enemigo = new Heroe(80, 20);
$enemigo->vida -= $h->ataque;
echo $enemigo->vida;`,
    question: '¿Con cuánta vida queda el enemigo?',
    accept: ['55'], answer: '55',
    compare: { note: 'Modelaste personajes como objetos de una clase. En C serían structs.',
      langs: [{ id: 'java', code: `new Heroe(100, 25);   // Java` }, { id: 'python', code: `Heroe(100, 25)   # Python` }] },
    hints: ['80 - 25.'], good: 'Modelaste personajes con una clase.', confuse: '$enemigo->vida = 80 - 25 = 55.', steps: ['80 - 25 = 55.'],
    remember: 'Las clases modelan personajes (vida, ataque) y su comportamiento.'
  },
];
