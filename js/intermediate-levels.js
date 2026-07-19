/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · NIVELES INTERMEDIOS (17-24)
   -------------------------------------------------------------------------
   Genera 20 retos por nivel a partir de 5 subtemas. Cada subtema crea:
   1) lectura de código / salida, 2) completar sintaxis, 3) opción múltiple,
   4) autoevaluación con solución modelo.
   ========================================================================= */

(function registerIntermediateLevels() {
  if (typeof CONTENT === 'undefined') return;

  function spec(concept, code, answer, fillCode, fillAnswer, mc, task, model, remember, question, accept) {
    return { concept, code, answer, fillCode, fillAnswer, mc, task, model, remember, question, accept };
  }

  function wrongOptions(i) {
    const banks = [
      ['La sintaxis siempre ejecuta dos veces el bloque.', 'Solo sirve para imprimir texto.', 'El programa ignora esa instrucción.'],
      ['Es obligatorio usarlo solo dentro de un ciclo.', 'Convierte cualquier dato en número automáticamente.', 'Borra el archivo o variable siempre.'],
      ['Solo funciona si la variable se llama x.', 'Es una instrucción exclusiva de pseudocódigo.', 'Hace que el código compile sin revisar errores.'],
      ['Reemplaza todas las funciones del programa.', 'Sirve únicamente para comentarios.', 'Evita declarar variables en todo el archivo.'],
      ['Siempre devuelve true.', 'Solo se usa para cambiar colores en pantalla.', 'No tiene relación con el flujo del programa.'],
    ];
    return banks[i % banks.length];
  }

  function makeExercises(lang, level, specs) {
    const out = [];
    specs.forEach((s, i) => {
      const answer = String(s.answer);
      const fillAnswer = String(s.fillAnswer);
      const options = [s.mc, ...wrongOptions(i)];

      out.push({
        type: 'output',
        concept: s.concept,
        code: s.code,
        question: s.question || '¿Qué resultado produce este fragmento?',
        accept: s.accept || [answer],
        answer,
        hints: ['Ubica primero la instrucción clave del fragmento.', `El concepto central aquí es: ${s.concept}.`],
        good: 'Seguiste la ejecución y reconociste la pieza importante del lenguaje.',
        confuse: 'Puede confundir mezclar la idea general con la sintaxis exacta del lenguaje.',
        steps: [`Identifica el tema: ${s.concept}.`, 'Lee la instrucción que transforma o valida el dato.', `El resultado esperado es: ${answer}.`],
        remember: s.remember,
      });

      out.push({
        type: 'fill',
        concept: s.concept,
        code: s.fillCode,
        question: 'Completa el espacio ___ con la pieza correcta.',
        accept: [fillAnswer],
        answer: fillAnswer,
        hints: ['Piensa qué palabra, símbolo o variable exige esta sintaxis.', 'No escribas toda la línea: solo lo que falta.'],
        good: 'Elegiste la pieza de sintaxis que activa el concepto.',
        confuse: 'El nombre parecido de otras funciones puede distraer; aquí importa el contexto de la línea.',
        steps: ['Revisa qué falta en el espacio.', `La pieza correcta es: ${fillAnswer}.`, 'La línea queda coherente con el tema del reto.'],
        remember: s.remember,
      });

      out.push({
        type: 'mc',
        concept: s.concept,
        code: s.code,
        question: `¿Qué describe mejor este uso de ${s.concept}?`,
        options,
        accept: ['a', '1', s.mc],
        answer: 'a',
        hints: ['Descarta opciones que hablen de otro propósito.', 'La opción correcta describe la intención, no solo el símbolo.'],
        good: 'Relacionaste la sintaxis con su propósito real.',
        confuse: 'Una misma palabra puede aparecer en muchos contextos, pero aquí cuenta lo que hace en este fragmento.',
        steps: ['Lee el fragmento completo.', 'Identifica la acción principal.', `La descripción correcta es: ${s.mc}`],
        remember: s.remember,
      });

      out.push({
        type: 'code',
        concept: s.concept,
        code: '// (sin código previo)',
        question: s.task,
        accept: [],
        answer: s.model,
        selfCheck: true,
        hints: ['Escribe primero la versión más simple.', 'Luego revisa nombres, símbolos y cierre de instrucciones.'],
        good: 'Convertiste la idea a código propio.',
        confuse: 'No necesitas memorizar todo: basta respetar la estructura base del lenguaje.',
        steps: ['Define la intención.', 'Escribe la instrucción mínima.', 'Compara tu solución con el modelo.'],
        remember: s.remember,
      });
    });
    if (out.length !== 20) throw new Error(`${lang} nivel ${level} debe tener 20 retos`);
    return out;
  }

  const PLANS = {
    c: {
      17: [
        spec('scanf con enteros', `int edad = 0;\n/* usuario escribe 20 */\nscanf("%d", &edad);\nprintf("%d", edad + 1);`, '21', `scanf("%d", ___);`, '&edad', 'scanf necesita la dirección de la variable para guardar el dato leído.', 'Escribe C para leer un entero edad y mostrar edad + 1.', `int edad = 0;\nscanf("%d", &edad);\nprintf("%d", edad + 1);`, 'En C, scanf escribe en memoria; por eso usa & con variables simples.', 'Si el usuario escribe 20, ¿qué imprime?'),
        spec('fgets para texto', `char nombre[20];\n/* usuario escribe Ana */\nfgets(nombre, 20, stdin);\nprintf("%s", nombre);`, 'Ana', `fgets(nombre, 20, ___);`, 'stdin', 'fgets lee una línea desde una entrada como stdin y respeta el tamaño del arreglo.', 'Escribe C para leer una línea en nombre[30] con fgets.', `char nombre[30];\nfgets(nombre, 30, stdin);`, 'fgets es más seguro que gets porque recibe el tamaño del buffer.', 'Si el usuario escribe Ana, ¿qué texto queda leído?', ['Ana', 'Ana\n']),
        spec('Validar lectura', `int n;\nint ok = scanf("%d", &n);\nprintf("%d", ok);`, '1', `if (scanf("%d", &n) ___ 1) {`, '==', 'scanf devuelve cuántos datos pudo leer correctamente.', 'Escribe una condición que compruebe si scanf leyó un entero.', `if (scanf("%d", &n) == 1) {\n    printf("ok");\n}`, 'Validar el retorno de scanf evita usar valores basura.', 'Si se escribe un entero válido, ¿qué imprime ok?'),
        spec('Limpiar salto de línea', `char c = '\\n';\nif (c == '\\n') printf("salto");`, 'salto', `while ((c = getchar()) ___ '\\n') { }`, '!=', 'Después de scanf puede quedar un salto de línea pendiente en la entrada.', 'Escribe un bucle que consuma caracteres hasta el salto de línea.', `int c;\nwhile ((c = getchar()) != '\\n' && c != EOF) { }`, 'La entrada de consola también tiene caracteres invisibles como \\n.'),
        spec('Entrada con límites', `char clave[6];\n/* queremos máximo 5 letras + \\0 */\nfgets(clave, 6, stdin);\nprintf("ok");`, 'ok', `char clave[___];`, '6', 'El tamaño del arreglo debe dejar espacio para el terminador \\0.', 'Declara un arreglo para leer máximo 10 caracteres con fgets.', `char texto[11];\nfgets(texto, 11, stdin);`, 'En C, los strings necesitan espacio para el carácter final \\0.'),
      ],
      18: [
        spec('Abrir archivo', `FILE *f = fopen("datos.txt", "r");\nif (f == NULL) printf("error");`, 'error', `FILE *f = ___("datos.txt", "r");`, 'fopen', 'fopen devuelve NULL si el archivo no se puede abrir.', 'Escribe C para abrir datos.txt en modo lectura y validar error.', `FILE *f = fopen("datos.txt", "r");\nif (f == NULL) {\n    printf("error");\n}`, 'Siempre valida que fopen no devuelva NULL.', 'Si datos.txt no existe, ¿qué imprime?'),
        spec('Leer línea de archivo', `char linea[50];\nFILE *f = fopen("a.txt", "r");\n/* primera línea: hola */\nfgets(linea, 50, f);\nprintf("%s", linea);`, 'hola', `fgets(linea, 50, ___);`, 'f', 'fgets puede leer desde un archivo igual que desde stdin.', 'Escribe C para leer una línea desde FILE *f en buffer.', `char buffer[80];\nfgets(buffer, 80, f);`, 'La fuente de fgets puede ser stdin o un FILE*.'),
        spec('Escribir archivo', `FILE *f = fopen("salida.txt", "w");\nfprintf(f, "%d", 7);\nprintf("listo");`, 'listo', `fprintf(___, "%d", puntos);`, 'f', 'fprintf escribe con formato en un archivo.', 'Escribe C para guardar el número 10 en un archivo ya abierto f.', `fprintf(f, "%d", 10);`, 'printf escribe en consola; fprintf escribe en el flujo que indiques.'),
        spec('Cerrar archivo', `FILE *f = fopen("a.txt", "r");\nfclose(f);\nprintf("cerrado");`, 'cerrado', `___(f);`, 'fclose', 'fclose libera el recurso asociado al archivo.', 'Escribe C para cerrar un archivo FILE *log.', `fclose(log);`, 'Todo fopen exitoso debe tener un fclose.'),
        spec('Modo append', `FILE *f = fopen("log.txt", "a");\nfprintf(f, "x");\nprintf("agrega");`, 'agrega', `fopen("log.txt", ___);`, '"a"', 'El modo "a" agrega al final sin borrar el contenido anterior.', 'Escribe C para abrir log.txt en modo agregar.', `FILE *f = fopen("log.txt", "a");`, 'Usa "w" para sobrescribir y "a" para agregar.'),
      ],
      19: [
        spec('malloc básico', `int *p = malloc(sizeof(int));\n*p = 9;\nprintf("%d", *p);`, '9', `int *p = ___(sizeof(int));`, 'malloc', 'malloc reserva memoria dinámica y devuelve un puntero.', 'Escribe C para reservar memoria para un int y guardar 5.', `int *p = malloc(sizeof(int));\n*p = 5;`, 'La memoria dinámica vive hasta que llamas free.'),
        spec('calloc inicializa', `int *a = calloc(3, sizeof(int));\nprintf("%d", a[0]);`, '0', `calloc(3, ___);`, 'sizeof(int)', 'calloc reserva e inicializa en cero.', 'Escribe C para crear 4 enteros inicializados en cero.', `int *a = calloc(4, sizeof(int));`, 'calloc limpia la memoria; malloc no garantiza ceros.'),
        spec('realloc crece', `int *a = malloc(2 * sizeof(int));\na = realloc(a, 4 * sizeof(int));\nprintf("ok");`, 'ok', `a = ___(a, 4 * sizeof(int));`, 'realloc', 'realloc cambia el tamaño de un bloque dinámico.', 'Escribe C para crecer a a de 3 a 6 enteros.', `a = realloc(a, 6 * sizeof(int));`, 'Al crecer arreglos dinámicos, conserva el puntero devuelto por realloc.'),
        spec('free libera', `int *p = malloc(sizeof(int));\nfree(p);\nprintf("libre");`, 'libre', `___(p);`, 'free', 'free libera memoria reservada dinámicamente.', 'Escribe C para liberar un arreglo dinámico llamado datos.', `free(datos);`, 'Cada bloque reservado debe liberarse una vez.'),
        spec('sizeof correcto', `int n = sizeof(int) >= 2;\nprintf("%d", n);`, '1', `malloc(n * ___);`, 'sizeof(int)', 'sizeof ayuda a reservar memoria del tamaño correcto para el tipo.', 'Escribe C para reservar n enteros.', `int *a = malloc(n * sizeof(int));`, 'No escribas tamaños mágicos; usa sizeof(tipo).'),
      ],
      20: [
        spec('Header propio', `#include "suma.h"\nprintf("ok");`, 'ok', `#include ___`, '"suma.h"', 'Un header .h declara funciones compartidas entre archivos.', 'Escribe la inclusión de un header llamado inventario.h.', `#include "inventario.h"`, 'Usa comillas para headers propios y <> para headers del sistema.'),
        spec('Prototipo de función', `int doble(int x);\nprintf("%d", doble(3));`, '6', `int doble(___ x);`, 'int', 'Un prototipo anuncia la firma de una función antes de usarla.', 'Escribe el prototipo de una función area que recibe dos int.', `int area(int base, int altura);`, 'El prototipo permite compilar archivos separados con contratos claros.'),
        spec('typedef', `typedef int Puntos;\nPuntos p = 10;\nprintf("%d", p);`, '10', `___ int Puntos;`, 'typedef', 'typedef crea un alias para un tipo.', 'Escribe un alias llamado Edad para int.', `typedef int Edad;`, 'typedef mejora lectura cuando el alias comunica intención.'),
        spec('enum', `enum Estado { VIVO, MUERTO };\nprintf("%d", MUERTO);`, '1', `enum Estado { ___, MUERTO };`, 'VIVO', 'enum crea nombres para valores enteros relacionados.', 'Escribe un enum simple para BAJO, MEDIO, ALTO.', `enum Nivel { BAJO, MEDIO, ALTO };`, 'enum evita números mágicos y mejora claridad.'),
        spec('static interno', `static int contador = 3;\nprintf("%d", contador);`, '3', `___ int contador = 0;`, 'static', 'static limita alcance o conserva estado según el contexto.', 'Declara una variable static llamada total iniciada en 0.', `static int total = 0;`, 'static en archivo ayuda a ocultar detalles internos.'),
      ],
      21: [
        spec('Puntero nulo', `int *p = NULL;\nif (p == NULL) printf("nulo");`, 'nulo', `if (p ___ NULL)`, '==', 'Antes de usar un puntero, comprueba si es NULL.', 'Escribe una validación para un puntero datos antes de usarlo.', `if (datos == NULL) {\n    return;\n}`, 'Un puntero NULL no apunta a memoria válida.'),
        spec('Límites de arreglo', `int a[3] = {1,2,3};\nprintf("%d", a[2]);`, '3', `for (int i = 0; i ___ 3; i++)`, '<', 'El último índice de un arreglo de tamaño n es n-1.', 'Escribe un for seguro para recorrer 5 posiciones.', `for (int i = 0; i < 5; i++) {\n    printf("%d", a[i]);\n}`, 'Evita acceder fuera de los límites del arreglo.'),
        spec('No usar después de free', `int *p = malloc(sizeof(int));\nfree(p);\np = NULL;\nif (p == NULL) printf("seguro");`, 'seguro', `p = ___;`, 'NULL', 'Después de free, poner el puntero en NULL evita reutilizarlo por accidente.', 'Libera p y déjalo en NULL.', `free(p);\np = NULL;`, 'No uses memoria después de liberarla.'),
        spec('Inicializar punteros', `int *p = NULL;\nprintf("%d", p == NULL);`, '1', `int *p = ___;`, 'NULL', 'Inicializar punteros ayuda a detectar si ya apuntan a algo válido.', 'Declara un puntero a int inicializado en NULL.', `int *p = NULL;`, 'Un puntero sin inicializar contiene basura.'),
        spec('Revisar malloc', `int *p = malloc(sizeof(int));\nif (p != NULL) printf("ok");`, 'ok', `if (p ___ NULL)`, '!=', 'malloc puede fallar; revisa el resultado antes de usarlo.', 'Escribe una validación después de malloc.', `int *p = malloc(sizeof(int));\nif (p == NULL) {\n    return;\n}`, 'La robustez empieza revisando errores.'),
      ],
      22: [
        spec('Struct de proyecto', `struct Item { int cantidad; };\nstruct Item item = {3};\nprintf("%d", item.cantidad);`, '3', `struct Item { int ___; };`, 'cantidad', 'Un struct agrupa datos de una entidad del proyecto.', 'Define un struct Jugador con vida y puntos.', `struct Jugador {\n    int vida;\n    int puntos;\n};`, 'Modela entidades del juego con structs claros.'),
        spec('Función de dominio', `int total(int a, int b) { return a + b; }\nprintf("%d", total(4, 6));`, '10', `return ___ + b;`, 'a', 'Una función de dominio expresa una regla del proyecto.', 'Escribe una función que sume monedas y bonus.', `int total(int monedas, int bonus) {\n    return monedas + bonus;\n}`, 'Pon reglas repetidas en funciones con nombres claros.'),
        spec('Menú con switch', `int op = 2;\nswitch (op) { case 2: printf("ver"); break; }`, 'ver', `case 2: printf("ver"); ___;`, 'break', 'Un menú simple suele decidir acciones con switch.', 'Escribe un case 1 que imprima jugar y se detenga.', `case 1:\n    printf("jugar");\n    break;`, 'Cada case normalmente necesita break para no caer al siguiente.'),
        spec('Guardar estado simple', `int puntos = 40;\nprintf("%d", puntos);`, '40', `fprintf(f, "%d", ___);`, 'puntos', 'Un proyecto puede guardar estado escribiendo valores importantes.', 'Escribe una línea que guarde vida en un archivo f.', `fprintf(f, "%d", vida);`, 'Guardar estado permite continuar una partida o registro.'),
        spec('Resumen de proyecto', `int vida = 70, monedas = 5;\nprintf("%d", vida + monedas);`, '75', `printf("%d", vida ___ monedas);`, '+', 'Un resumen combina datos finales del sistema.', 'Escribe C para imprimir puntos + monedas.', `printf("%d", puntos + monedas);`, 'Integra variables, funciones y datos en una salida clara.'),
      ],
      23: [
        spec('Registro persistente', `int id = 3;\nprintf("jugador:%d", id);`, 'jugador:3', `printf("jugador:%d", ___);`, 'id', 'Antes de guardar en base de datos, define qué campos forman un registro.', 'Escribe una salida tipo jugador:id para id.', `printf("jugador:%d", id);`, 'La persistencia empieza con datos bien estructurados.'),
        spec('Consulta SQL como texto', `char sql[] = "SELECT puntos FROM jugadores";\nprintf("%s", sql);`, 'SELECT puntos FROM jugadores', `char sql[] = ___;`, '"SELECT puntos FROM jugadores"', 'C puede construir consultas como cadenas antes de enviarlas a una librería.', 'Guarda en una cadena una consulta SELECT simple.', `char sql[] = "SELECT nombre FROM jugadores";`, 'Una consulta SQL sigue siendo texto hasta que una librería la ejecuta.'),
        spec('Parámetros conceptuales', `int id = 7;\nprintf("id=%d", id);`, 'id=7', `printf("id=%d", ___);`, 'id', 'Los parámetros separan datos del texto de la consulta.', 'Muestra el parámetro id con printf.', `printf("id=%d", id);`, 'Separar datos de instrucciones evita errores y riesgos.'),
        spec('Código de resultado', `int ok = 1;\nif (ok) printf("guardado");`, 'guardado', `if (___) printf("guardado");`, 'ok', 'Toda operación persistente debe confirmar si funcionó.', 'Escribe una comprobación simple con ok.', `if (ok) {\n    printf("guardado");\n}`, 'Revisa el resultado de guardar o consultar.'),
        spec('Serializar fila', `int vida = 80;\nprintf("vida,%d", vida);`, 'vida,80', `printf("vida,%d", ___);`, 'vida', 'Serializar convierte un dato interno a un formato guardable.', 'Escribe una línea CSV con nombre y puntos.', `printf("%s,%d", nombre, puntos);`, 'CSV o SQL requieren transformar datos a un formato estable.'),
      ],
      24: [
        spec('Evitar gets', `printf("usar fgets");`, 'usar fgets', `___(buffer, 30, stdin);`, 'fgets', 'gets es inseguro; fgets permite limitar el tamaño leído.', 'Lee texto de forma segura con fgets.', `fgets(buffer, 30, stdin);`, 'La seguridad en C empieza respetando tamaños.'),
        spec('snprintf', `char out[10];\nsnprintf(out, 10, "%d", 123);\nprintf("%s", out);`, '123', `snprintf(out, 10, ___, n);`, '"%d"', 'snprintf limita cuántos caracteres escribe.', 'Escribe una conversión segura de n a texto.', `snprintf(buffer, 20, "%d", n);`, 'Prefiere funciones con tamaño máximo.'),
        spec('Validar rango', `int edad = 17;\nif (edad >= 0 && edad <= 120) printf("ok");`, 'ok', `edad >= 0 ___ edad <= 120`, '&&', 'Validar rangos evita datos absurdos.', 'Escribe una condición para validar vida entre 0 y 100.', `if (vida >= 0 && vida <= 100) {\n    printf("ok");\n}`, 'No confíes en la entrada del usuario.'),
        spec('Revisar fopen', `FILE *f = NULL;\nif (f == NULL) printf("sin archivo");`, 'sin archivo', `if (f ___ NULL)`, '==', 'Manejar errores evita fallos al usar recursos inexistentes.', 'Escribe una validación para FILE *f nulo.', `if (f == NULL) {\n    printf("error");\n}`, 'Todo recurso externo puede fallar.'),
        spec('Mensaje seguro', `int visible = 0;\nif (!visible) printf("error generico");`, 'error generico', `if (___visible)`, '!', 'Un mensaje seguro no revela detalles internos innecesarios.', 'Escribe una condición que muestre error si ok es falso.', `if (!ok) {\n    printf("error");\n}`, 'La robustez también es comunicar errores sin exponer de más.'),
      ],
    },

    java: {
      17: [
        spec('Crear objeto', `Jugador j = new Jugador("Ana");\nSystem.out.print(j.nombre);`, 'Ana', `Jugador j = ___ Jugador("Ana");`, 'new', 'new crea una instancia de una clase.', 'Escribe Java para crear un Jugador llamado Ana.', `Jugador j = new Jugador("Ana");`, 'Una clase define el molde; un objeto es una instancia.'),
        spec('Constructor', `class Dado { int caras; Dado(){ caras = 6; } }\nDado d = new Dado();\nSystem.out.print(d.caras);`, '6', `Dado() { caras = ___; }`, '6', 'El constructor inicializa un objeto al crearlo.', 'Escribe un constructor que deje vida en 100.', `Jugador() {\n    vida = 100;\n}`, 'El constructor prepara el estado inicial.'),
        spec('Método de instancia', `class P { int doble(int x){ return x * 2; } }\nSystem.out.print(new P().doble(4));`, '8', `return x ___ 2;`, '*', 'Un método de instancia pertenece a un objeto.', 'Escribe un método curar que sume 10 a vida.', `void curar() {\n    vida += 10;\n}`, 'Los métodos expresan comportamiento.'),
        spec('this', `class P { int x; P(int x){ this.x = x; } }\nSystem.out.print(new P(5).x);`, '5', `this.x = ___;`, 'x', 'this diferencia el atributo del parámetro.', 'Escribe un constructor que use this.nombre.', `Jugador(String nombre) {\n    this.nombre = nombre;\n}`, 'this apunta al objeto actual.'),
        spec('Objeto como dato', `class Caja { int valor = 3; }\nCaja c = new Caja();\nSystem.out.print(c.valor + 2);`, '5', `c.___`, 'valor', 'Los objetos agrupan estado y comportamiento.', 'Crea una Caja y cambia valor a 9.', `Caja c = new Caja();\nc.valor = 9;`, 'Accede a campos y métodos con punto.'),
      ],
      18: [
        spec('private', `class P { private int vida = 10; int ver(){ return vida; } }\nSystem.out.print(new P().ver());`, '10', `___ int vida;`, 'private', 'private oculta el dato fuera de la clase.', 'Declara un atributo privado puntos.', `private int puntos;`, 'Encapsular protege el estado interno.'),
        spec('getter', `class P { private int vida=7; int getVida(){ return vida; } }\nSystem.out.print(new P().getVida());`, '7', `return ___;`, 'vida', 'Un getter devuelve un dato privado de forma controlada.', 'Escribe un getter para nombre.', `String getNombre() {\n    return nombre;\n}`, 'Usa getters para leer estado sin exponer campos.'),
        spec('setter', `class P { private int vida; void setVida(int v){ vida = v; } }`, 'vida', `void setVida(int ___)`, 'v', 'Un setter permite cambiar estado con reglas.', 'Escribe un setter simple para puntos.', `void setPuntos(int puntos) {\n    this.puntos = puntos;\n}`, 'Los setters son puntos de control.'),
        spec('Validar en setter', `if (vida >= 0) System.out.print("ok");`, 'ok', `if (vida ___ 0)`, '>=', 'El encapsulamiento permite validar antes de guardar.', 'Escribe un setter que solo acepte edad positiva.', `void setEdad(int edad) {\n    if (edad >= 0) this.edad = edad;\n}`, 'No todo valor recibido debe guardarse.'),
        spec('Método público', `class P { public int ver(){ return 1; } }\nSystem.out.print(new P().ver());`, '1', `___ int ver()`, 'public', 'public expone una operación de la clase.', 'Declara un método público jugar.', `public void jugar() {\n    System.out.print("go");\n}`, 'Expón comportamiento, no necesariamente datos.'),
      ],
      19: [
        spec('ArrayList add', `ArrayList<Integer> xs = new ArrayList<>();\nxs.add(4);\nSystem.out.print(xs.size());`, '1', `xs.___(4);`, 'add', 'ArrayList crece dinámicamente con add.', 'Crea una lista de nombres y agrega Ana.', `ArrayList<String> nombres = new ArrayList<>();\nnombres.add("Ana");`, 'ArrayList es una lista flexible.'),
        spec('ArrayList get', `ArrayList<String> n = new ArrayList<>();\nn.add("Sol");\nSystem.out.print(n.get(0));`, 'Sol', `n.___(0)`, 'get', 'get lee un elemento por índice.', 'Lee el primer elemento de una lista items.', `items.get(0);`, 'Los índices empiezan en 0.'),
        spec('HashMap put', `HashMap<String,Integer> m = new HashMap<>();\nm.put("xp", 10);\nSystem.out.print(m.get("xp"));`, '10', `m.___("xp", 10);`, 'put', 'HashMap guarda pares clave-valor.', 'Guarda vida=100 en un HashMap.', `m.put("vida", 100);`, 'Un mapa busca por clave, no por posición.'),
        spec('containsKey', `HashMap<String,Integer> m = new HashMap<>();\nm.put("oro", 2);\nSystem.out.print(m.containsKey("oro"));`, 'true', `m.___("oro")`, 'containsKey', 'containsKey comprueba si existe una clave.', 'Comprueba si un mapa contiene la clave nivel.', `m.containsKey("nivel");`, 'Antes de leer una clave, puedes preguntar si existe.'),
        spec('for-each', `int suma = 0;\nfor (int x : List.of(1,2,3)) suma += x;\nSystem.out.print(suma);`, '6', `for (int x ___ lista)`, ':', 'El for-each recorre todos los elementos.', 'Escribe un for-each para imprimir nombres.', `for (String nombre : nombres) {\n    System.out.print(nombre);\n}`, 'for-each es ideal cuando no necesitas índice.'),
      ],
      20: [
        spec('try catch', `try { int x = 10 / 0; } catch (ArithmeticException e) { System.out.print("error"); }`, 'error', `} ___ (ArithmeticException e) {`, 'catch', 'catch captura una excepción específica.', 'Escribe try/catch para ArithmeticException.', `try {\n    int x = 10 / n;\n} catch (ArithmeticException e) {\n    System.out.print("error");\n}`, 'Las excepciones separan el flujo normal del error.'),
        spec('finally', `try { System.out.print("a"); } finally { System.out.print("b"); }`, 'ab', `___ { System.out.print("b"); }`, 'finally', 'finally se ejecuta al final haya error o no.', 'Agrega un finally que cierre un recurso.', `finally {\n    recurso.close();\n}`, 'finally sirve para limpieza.'),
        spec('throw', `if (true) throw new IllegalArgumentException("x");`, 'IllegalArgumentException', `throw new ___("x");`, 'IllegalArgumentException', 'throw lanza una excepción manualmente.', 'Lanza IllegalArgumentException si edad es negativa.', `if (edad < 0) {\n    throw new IllegalArgumentException("edad");\n}`, 'Lanza errores cuando el dato rompe una regla.'),
        spec('throws', `void cargar() throws IOException { }`, 'IOException', `void cargar() throws ___`, 'IOException', 'throws declara que un método puede lanzar una excepción.', 'Declara que leer puede lanzar IOException.', `void leer() throws IOException {\n}`, 'Algunas excepciones deben declararse o capturarse.'),
        spec('Mensaje de error', `Exception e = new Exception("fallo");\nSystem.out.print(e.getMessage());`, 'fallo', `e.___()`, 'getMessage', 'getMessage recupera el mensaje de una excepción.', 'Muestra el mensaje de una excepción e.', `System.out.print(e.getMessage());`, 'El mensaje ayuda a explicar el fallo sin detener todo.'),
      ],
      21: [
        spec('import', `import java.util.ArrayList;\nSystem.out.print("ok");`, 'ok', `import java.util.___;`, 'ArrayList', 'import permite usar clases de otros paquetes.', 'Importa HashMap desde java.util.', `import java.util.HashMap;`, 'Los imports declaran dependencias del archivo.'),
        spec('package', `package juego;\nclass Main { }`, 'juego', `package ___;`, 'juego', 'package organiza clases en espacios de nombres.', 'Declara el paquete escuela.', `package escuela;`, 'Los paquetes ordenan proyectos grandes.'),
        spec('Files.readString', `String txt = "hola";\nSystem.out.print(txt.length());`, '4', `Files.___(ruta)`, 'readString', 'Files.readString lee texto completo de un archivo.', 'Escribe una lectura de texto con Files.readString.', `String texto = Files.readString(ruta);`, 'Java moderno tiene utilidades de archivo en Files.'),
        spec('Path.of', `Path p = Path.of("datos.txt");\nSystem.out.print(p.toString());`, 'datos.txt', `Path.___("datos.txt")`, 'of', 'Path representa rutas de archivos.', 'Crea un Path para log.txt.', `Path p = Path.of("log.txt");`, 'Usa Path para trabajar rutas de forma clara.'),
        spec('Escribir archivo', `String s = "ok";\nSystem.out.print(s);`, 'ok', `Files.writeString(ruta, ___);`, 's', 'Files.writeString guarda texto en una ruta.', 'Escribe texto en un archivo con Files.writeString.', `Files.writeString(ruta, texto);`, 'Leer y escribir archivos requiere manejar IOException.'),
      ],
      22: [
        spec('Modelo de proyecto', `class Tarea { String nombre = "leer"; }\nSystem.out.print(new Tarea().nombre);`, 'leer', `class ___ {`, 'Tarea', 'Un proyecto empieza modelando entidades.', 'Crea una clase Producto con nombre.', `class Producto {\n    String nombre;\n}`, 'Nombra clases según las entidades del problema.'),
        spec('Servicio simple', `int total(int a, int b){ return a + b; }\nSystem.out.print(total(2,3));`, '5', `return a ___ b;`, '+', 'Un servicio agrupa reglas del proyecto.', 'Escribe un método total que sume precio y impuesto.', `int total(int precio, int impuesto) {\n    return precio + impuesto;\n}`, 'Separa reglas en métodos pequeños.'),
        spec('Lista de entidades', `ArrayList<String> tareas = new ArrayList<>();\ntareas.add("leer");\nSystem.out.print(tareas.size());`, '1', `tareas.___("leer");`, 'add', 'Una app suele mantener listas de entidades.', 'Crea una lista de productos y agrega Pan.', `ArrayList<String> productos = new ArrayList<>();\nproductos.add("Pan");`, 'Las colecciones conectan datos con flujos de app.'),
        spec('Buscar por clave', `HashMap<String,Integer> inv = new HashMap<>();\ninv.put("pan", 2);\nSystem.out.print(inv.get("pan"));`, '2', `inv.___("pan")`, 'get', 'Un mapa ayuda a buscar rápido por clave.', 'Lee la cantidad asociada a manzana.', `inventario.get("manzana");`, 'Usa mapas cuando el identificador importa más que el orden.'),
        spec('Resumen final', `int tareas = 3;\nSystem.out.print("total:" + tareas);`, 'total:3', `"total:" ___ tareas`, '+', 'El proyecto debe presentar resultados claros.', 'Imprime "puntos:" seguido de puntos.', `System.out.print("puntos:" + puntos);`, 'Una salida clara ayuda a probar el flujo completo.'),
      ],
      23: [
        spec('Conexión conceptual', `String url = "jdbc:mysql://localhost/app";\nSystem.out.print(url.startsWith("jdbc"));`, 'true', `String url = ___;`, '"jdbc:mysql://localhost/app"', 'JDBC usa una URL de conexión para ubicar la base de datos.', 'Declara una URL JDBC para una app local.', `String url = "jdbc:mysql://localhost/app";`, 'La conexión a BD empieza con URL, usuario y contraseña.'),
        spec('PreparedStatement', `String sql = "SELECT * FROM players WHERE id = ?";\nSystem.out.print(sql.contains("?"));`, 'true', `WHERE id = ___`, '?', 'PreparedStatement usa placeholders para separar SQL y datos.', 'Escribe una consulta con placeholder para username.', `String sql = "SELECT * FROM players WHERE username = ?";`, 'Los placeholders reducen errores y riesgos de inyección.'),
        spec('setInt', `int id = 5;\nSystem.out.print(id);`, '5', `stmt.setInt(1, ___);`, 'id', 'setInt coloca un entero en un placeholder.', 'Asigna id como primer parámetro de stmt.', `stmt.setInt(1, id);`, 'Los parámetros se colocan por posición.'),
        spec('executeQuery', `String tipo = "SELECT";\nSystem.out.print(tipo);`, 'SELECT', `stmt.___();`, 'executeQuery', 'executeQuery se usa para consultas que devuelven filas.', 'Ejecuta una consulta SELECT con stmt.', `ResultSet rs = stmt.executeQuery();`, 'Distingue consultas de lectura y escritura.'),
        spec('executeUpdate', `String tipo = "INSERT";\nSystem.out.print(tipo);`, 'INSERT', `stmt.___();`, 'executeUpdate', 'executeUpdate se usa para INSERT, UPDATE o DELETE.', 'Ejecuta un INSERT con stmt.', `int filas = stmt.executeUpdate();`, 'Las escrituras devuelven cuántas filas afectaron.'),
      ],
      24: [
        spec('Validar entrada', `int edad = 20;\nif (edad >= 0) System.out.print("ok");`, 'ok', `edad ___ 0`, '>=', 'Validar entrada evita estados inválidos.', 'Valida que puntos no sea negativo.', `if (puntos >= 0) {\n    this.puntos = puntos;\n}`, 'No guardes datos sin revisar reglas.'),
        spec('No exponer password', `String campo = "hash";\nSystem.out.print(campo);`, 'hash', `private String ___;`, 'passwordHash', 'Guarda hashes, no contraseñas en texto claro.', 'Declara un campo privado passwordHash.', `private String passwordHash;`, 'La seguridad empieza evitando secretos visibles.'),
        spec('equals seguro', `String a = "ok";\nSystem.out.print(a.equals("ok"));`, 'true', `a.___("ok")`, 'equals', 'equals compara contenido de strings.', 'Compara nombre con "admin" usando equals.', `if (nombre.equals("admin")) {\n}`, 'En Java, usa equals para comparar texto.'),
        spec('try con recurso', `try { System.out.print("ok"); } catch (Exception e) { }`, 'ok', `catch (___ e)`, 'Exception', 'Manejar errores evita cierres inesperados.', 'Captura Exception y muestra error genérico.', `catch (Exception e) {\n    System.out.print("error");\n}`, 'No todos los errores deben mostrarse con detalles internos.'),
        spec('Inmutabilidad básica', `final int max = 10;\nSystem.out.print(max);`, '10', `___ int max = 10;`, 'final', 'final evita reasignar valores que deben permanecer constantes.', 'Declara final int LIMITE = 100.', `final int LIMITE = 100;`, 'Usa constantes para reglas fijas.'),
      ],
    },

    js: {
      17: [
        spec('querySelector', `const id = "titulo";\nconsole.log(id);`, 'titulo', `document.___("#titulo")`, 'querySelector', 'querySelector selecciona el primer elemento que coincide con un selector CSS.', 'Selecciona un botón con id jugar.', `const boton = document.querySelector("#jugar");`, 'El DOM se manipula seleccionando elementos.'),
        spec('textContent', `const texto = "Hola";\nconsole.log(texto);`, 'Hola', `el.___ = "Hola";`, 'textContent', 'textContent cambia o lee el texto de un elemento.', 'Cambia el texto de titulo a "Listo".', `titulo.textContent = "Listo";`, 'textContent modifica texto sin interpretar HTML.'),
        spec('classList.add', `let clases = 1;\nconsole.log(clases + 1);`, '2', `el.classList.___("activo");`, 'add', 'classList.add agrega una clase CSS.', 'Agrega la clase visible a panel.', `panel.classList.add("visible");`, 'Usa clases para cambiar presentación desde JS.'),
        spec('setAttribute', `const attr = "disabled";\nconsole.log(attr);`, 'disabled', `boton.___("disabled", "");`, 'setAttribute', 'setAttribute cambia atributos HTML.', 'Asigna aria-label a un botón.', `boton.setAttribute("aria-label", "Jugar");`, 'Los atributos comunican estado y metadatos.'),
        spec('value de input', `const value = "Ana";\nconsole.log(value.length);`, '3', `input.___`, 'value', 'value contiene el texto de un input.', 'Lee el valor de un input nombre.', `const nombre = input.value;`, 'Los formularios se leen desde value.'),
      ],
      18: [
        spec('addEventListener click', `const evento = "click";\nconsole.log(evento);`, 'click', `btn.___("click", jugar);`, 'addEventListener', 'addEventListener registra una función para un evento.', 'Registra un click en boton que llame jugar.', `boton.addEventListener("click", jugar);`, 'Los eventos conectan acciones del usuario con código.'),
        spec('Evento input', `const evento = "input";\nconsole.log(evento);`, 'input', `input.addEventListener(___, leer);`, '"input"', 'El evento input ocurre al cambiar el valor.', 'Escucha cambios en un campo nombre.', `nombre.addEventListener("input", actualizar);`, 'input sirve para reaccionar mientras se escribe.'),
        spec('preventDefault', `const accion = "evitar envio";\nconsole.log(accion);`, 'evitar envio', `event.___();`, 'preventDefault', 'preventDefault cancela la acción por defecto.', 'Cancela el envío por defecto de un formulario.', `form.addEventListener("submit", event => {\n  event.preventDefault();\n});`, 'En formularios, evita recargar si procesas con JS.'),
        spec('event.target', `const target = "boton";\nconsole.log(target);`, 'boton', `event.___`, 'target', 'event.target indica qué elemento disparó el evento.', 'Lee el value desde event.target.', `const valor = event.target.value;`, 'El evento trae contexto de lo ocurrido.'),
        spec('Submit', `const evento = "submit";\nconsole.log(evento);`, 'submit', `form.addEventListener(___, guardar);`, '"submit"', 'submit representa el intento de enviar un formulario.', 'Registra submit en form y llama guardar.', `form.addEventListener("submit", guardar);`, 'submit es el evento natural de formularios.'),
      ],
      19: [
        spec('map', `const r = [1,2].map(x => x * 2).join("");\nconsole.log(r);`, '24', `[1,2].___(x => x * 2)`, 'map', 'map transforma cada elemento y devuelve un arreglo nuevo.', 'Duplica cada número de nums con map.', `const dobles = nums.map(n => n * 2);`, 'map transforma sin modificar la lista original.'),
        spec('filter', `const r = [1,2,3].filter(x => x > 1).length;\nconsole.log(r);`, '2', `nums.___(n => n > 0)`, 'filter', 'filter conserva elementos que cumplen una condición.', 'Filtra edades mayores o iguales a 18.', `const adultos = edades.filter(e => e >= 18);`, 'filter expresa selección de datos.'),
        spec('reduce', `const s = [1,2,3].reduce((a,b) => a + b, 0);\nconsole.log(s);`, '6', `nums.___((a,b) => a + b, 0)`, 'reduce', 'reduce acumula un resultado a partir del arreglo.', 'Suma puntos con reduce.', `const total = puntos.reduce((a, p) => a + p, 0);`, 'reduce sirve para totales y acumulaciones.'),
        spec('find', `const n = [3,8,10].find(x => x > 5);\nconsole.log(n);`, '8', `items.___(x => x.id === id)`, 'find', 'find devuelve el primer elemento que cumple una condición.', 'Encuentra un usuario por nombre.', `const user = users.find(u => u.nombre === nombre);`, 'find busca un solo elemento.'),
        spec('some', `const ok = [1,3,5].some(x => x % 2 === 0);\nconsole.log(ok);`, 'false', `nums.___(n => n < 0)`, 'some', 'some pregunta si al menos un elemento cumple.', 'Comprueba si hay errores en una lista.', `const hayErrores = errores.some(e => e.activo);`, 'some responde sí/no sobre una colección.'),
      ],
      20: [
        spec('JSON.stringify', `const s = JSON.stringify({vida: 3});\nconsole.log(s);`, '{"vida":3}', `JSON.___(estado)`, 'stringify', 'stringify convierte un objeto a texto JSON.', 'Convierte jugador a JSON.', `const texto = JSON.stringify(jugador);`, 'JSON permite guardar o enviar datos.'),
        spec('JSON.parse', `const obj = JSON.parse('{"xp":5}');\nconsole.log(obj.xp);`, '5', `JSON.___(texto)`, 'parse', 'parse convierte texto JSON en objeto.', 'Convierte texto a objeto jugador.', `const jugador = JSON.parse(texto);`, 'parse falla si el texto no es JSON válido.'),
        spec('localStorage set', `localStorage.setItem("nivel", "2");\nconsole.log(localStorage.getItem("nivel"));`, '2', `localStorage.___("nivel", "2")`, 'setItem', 'setItem guarda texto en el navegador.', 'Guarda tema=oscuro en localStorage.', `localStorage.setItem("tema", "oscuro");`, 'localStorage persiste aunque recargues.'),
        spec('localStorage get', `localStorage.setItem("xp", "10");\nconsole.log(localStorage.getItem("xp"));`, '10', `localStorage.___("xp")`, 'getItem', 'getItem lee un valor guardado.', 'Lee el valor guardado con clave player.', `const player = localStorage.getItem("player");`, 'localStorage guarda strings.'),
        spec('Estado serializado', `const estado = { nivel: 1 };\nconsole.log(estado.nivel);`, '1', `estado.___`, 'nivel', 'Guardar estado implica elegir campos importantes.', 'Crea un estado con nivel 1 y xp 0.', `const estado = { nivel: 1, xp: 0 };`, 'Un estado claro facilita guardar y restaurar.'),
      ],
      21: [
        spec('Promise then', `Promise.resolve(3).then(x => console.log(x));`, '3', `Promise.resolve(3).___(fn)`, 'then', 'then ejecuta una función cuando la promesa se resuelve.', 'Usa then para imprimir un resultado.', `promesa.then(valor => console.log(valor));`, 'Las promesas representan trabajo futuro.'),
        spec('async function', `async function f(){ return 5; }\nconsole.log("promesa");`, 'promesa', `___ function cargar() {}`, 'async', 'async hace que una función devuelva una promesa.', 'Declara una función async llamada cargar.', `async function cargar() {\n}`, 'async prepara funciones para usar await.'),
        spec('await', `async function f(){ const x = await Promise.resolve(4); return x; }`, '4', `const data = ___ fetch(url);`, 'await', 'await espera una promesa dentro de una función async.', 'Espera una promesa llamada tarea.', `const resultado = await tarea;`, 'await simplifica código asíncrono.'),
        spec('fetch', `const url = "/api/progress.php";\nconsole.log(url);`, '/api/progress.php', `___("/api/progress.php")`, 'fetch', 'fetch realiza peticiones HTTP.', 'Pide datos a /api/progress.php con fetch.', `const res = await fetch("/api/progress.php");`, 'fetch conecta frontend con backend.'),
        spec('response.json', `const tipo = "json";\nconsole.log(tipo);`, 'json', `await res.___()`, 'json', 'res.json() lee la respuesta como JSON.', 'Lee JSON desde una respuesta res.', `const data = await res.json();`, 'Después de fetch, convierte la respuesta al formato esperado.'),
      ],
      22: [
        spec('Estado de app', `const state = { tareas: 2 };\nconsole.log(state.tareas);`, '2', `const state = { ___: 2 };`, 'tareas', 'Una app interactiva necesita un estado central.', 'Crea un estado con puntos y nivel.', `const state = { puntos: 0, nivel: 1 };`, 'El estado describe qué está pasando ahora.'),
        spec('Render', `function render(){ return "ok"; }\nconsole.log(render());`, 'ok', `function ___(){}`, 'render', 'render actualiza la interfaz desde el estado.', 'Escribe una función render vacía.', `function render() {\n}`, 'Separar render ayuda a mantener UI y datos sincronizados.'),
        spec('Agregar item', `const items = [];\nitems.push("a");\nconsole.log(items.length);`, '1', `items.___("a")`, 'push', 'push agrega elementos a una lista.', 'Agrega una tarea nueva al arreglo tareas.', `tareas.push(nuevaTarea);`, 'Las acciones modifican estado y luego se renderiza.'),
        spec('Guardar app', `const estado = { ok: true };\nconsole.log(JSON.stringify(estado));`, '{"ok":true}', `localStorage.setItem("app", ___);`, 'JSON.stringify(estado)', 'Una app puede guardar su estado como JSON.', 'Guarda estado en localStorage.', `localStorage.setItem("estado", JSON.stringify(estado));`, 'Persistir estado mejora la experiencia.'),
        spec('Flujo completo', `let puntos = 0;\npuntos += 10;\nconsole.log(puntos);`, '10', `puntos ___ 10;`, '+=', 'Un flujo completo conecta evento, estado y render.', 'Escribe una acción ganar que sume 10 puntos.', `function ganar() {\n  state.puntos += 10;\n  render();\n}`, 'Cada acción debe dejar el estado coherente.'),
      ],
      23: [
        spec('API como persistencia', `const endpoint = "/api/progress.php";\nconsole.log(endpoint.includes("api"));`, 'true', `fetch(___)`, 'endpoint', 'El frontend suele persistir datos llamando a una API.', 'Envía una petición a endpoint con fetch.', `await fetch(endpoint);`, 'En JS del navegador, la base de datos normalmente se toca vía backend.'),
        spec('POST JSON', `const method = "POST";\nconsole.log(method);`, 'POST', `method: ___`, '"POST"', 'POST envía datos al servidor.', 'Crea opciones fetch con método POST.', `const opts = { method: "POST" };`, 'Usa POST para guardar o crear datos.'),
        spec('headers JSON', `const h = "application/json";\nconsole.log(h);`, 'application/json', `"Content-Type": ___`, '"application/json"', 'El header Content-Type indica que envías JSON.', 'Agrega Content-Type JSON a headers.', `headers: { "Content-Type": "application/json" }`, 'Los headers ayudan al servidor a interpretar la petición.'),
        spec('body JSON', `const body = JSON.stringify({xp: 10});\nconsole.log(body);`, '{"xp":10}', `body: ___(estado)`, 'JSON.stringify', 'El body debe serializarse antes de enviarse como JSON.', 'Envía estado como body JSON.', `body: JSON.stringify(estado)`, 'No envíes objetos crudos; conviértelos.'),
        spec('Respuesta ok', `const ok = true;\nif (ok) console.log("guardado");`, 'guardado', `if (res.___)`, 'ok', 'res.ok indica si HTTP respondió en rango exitoso.', 'Comprueba si una respuesta fue exitosa.', `if (res.ok) {\n  console.log("guardado");\n}`, 'Siempre revisa si guardar realmente funcionó.'),
      ],
      24: [
        spec('textContent seguro', `const salida = "Hola";\nconsole.log(salida);`, 'Hola', `el.___ = userText;`, 'textContent', 'textContent evita interpretar HTML del usuario.', 'Muestra userText de forma segura.', `salida.textContent = userText;`, 'Evita innerHTML con datos no confiables.'),
        spec('Validar antes de enviar', `const edad = 20;\nconsole.log(edad >= 0);`, 'true', `edad ___ 0`, '>=', 'Valida datos antes de enviarlos al servidor.', 'Valida que nombre no esté vacío.', `if (nombre.trim() !== "") {\n}`, 'La validación debe existir en cliente y servidor.'),
        spec('try catch async', `try { console.log("ok"); } catch (e) {}`, 'ok', `try { await cargar(); } ___ (e) {}`, 'catch', 'catch maneja fallos de operaciones asíncronas.', 'Captura errores al guardar.', `try {\n  await guardar();\n} catch (e) {\n  console.log("error");\n}`, 'Las redes fallan; el código debe resistir.'),
        spec('No guardar secretos', `const lugar = "servidor";\nconsole.log(lugar);`, 'servidor', `const token = ___;`, 'null', 'No guardes secretos sensibles en JS público.', 'Inicializa token como null en cliente.', `const token = null;`, 'El código frontend es visible para el usuario.'),
        spec('Escape conceptual', `const dato = "<script>";\nconsole.log(dato.length > 0);`, 'true', `dato.___()`, 'trim', 'Normalizar entrada reduce errores antes de validarla.', 'Limpia espacios de nombre.', `const limpio = nombre.trim();`, 'Robustez también es preparar datos antes de usarlos.'),
      ],
    },

    python: {
      17: [
        spec('Diccionario', `jugador = {"vida": 80}\nprint(jugador["vida"])`, '80', `jugador[___]`, '"vida"', 'Un diccionario guarda pares clave-valor.', 'Crea un diccionario jugador con vida 100.', `jugador = {"vida": 100}`, 'Usa diccionarios cuando buscas por nombre de campo.'),
        spec('get', `d = {"xp": 5}\nprint(d.get("xp"))`, '5', `d.___("xp")`, 'get', 'get lee una clave sin fallar si falta.', 'Lee monedas con get y valor 0 por defecto.', `monedas = datos.get("monedas", 0)`, 'get es útil para datos opcionales.'),
        spec('set', `s = {1, 1, 2}\nprint(len(s))`, '2', `s = ___([1,1,2])`, 'set', 'Un set elimina duplicados.', 'Crea un set con nombres únicos.', `unicos = set(nombres)`, 'Los sets representan pertenencia sin duplicados.'),
        spec('tupla', `punto = (2, 3)\nprint(punto[0])`, '2', `punto = (2, ___)`, '3', 'Una tupla agrupa valores que no planeas cambiar.', 'Crea una tupla coordenada con 4 y 5.', `coord = (4, 5)`, 'Las tuplas son simples y estables.'),
        spec('in en diccionario', `d = {"oro": 1}\nprint("oro" in d)`, 'True', `"oro" ___ d`, 'in', 'in comprueba si una clave existe.', 'Comprueba si nivel está en datos.', `if "nivel" in datos:\n    print("ok")`, 'Antes de usar una clave, puedes verificarla.'),
      ],
      18: [
        spec('List comprehension', `xs = [x * 2 for x in [1,2,3]]\nprint(xs[1])`, '4', `[x * 2 ___ x in nums]`, 'for', 'Una comprensión transforma listas en una línea.', 'Crea dobles desde nums.', `dobles = [n * 2 for n in nums]`, 'Las comprehensions expresan transformación clara.'),
        spec('Filtro comprehension', `xs = [x for x in [1,2,3] if x > 1]\nprint(len(xs))`, '2', `[x for x in nums ___ x > 0]`, 'if', 'Puedes filtrar dentro de una comprensión.', 'Filtra adultos desde edades.', `adultos = [e for e in edades if e >= 18]`, 'El if final decide qué elementos quedan.'),
        spec('Dict comprehension', `d = {x: x*x for x in [2,3]}\nprint(d[3])`, '9', `{x: x*x ___ x in nums}`, 'for', 'Una dict comprehension crea diccionarios.', 'Crea mapa nombre->len(nombre).', `longitudes = {n: len(n) for n in nombres}`, 'También puedes construir diccionarios por comprensión.'),
        spec('sum', `total = sum([1,2,3])\nprint(total)`, '6', `sum(___)`, 'nums', 'sum acumula números de un iterable.', 'Suma puntos con sum.', `total = sum(puntos)`, 'Usa funciones integradas antes de escribir ciclos largos.'),
        spec('sorted', `xs = sorted([3,1,2])\nprint(xs[0])`, '1', `___([3,1,2])`, 'sorted', 'sorted devuelve una lista ordenada.', 'Ordena puntajes.', `ordenados = sorted(puntajes)`, 'sorted no modifica necesariamente la lista original.'),
      ],
      19: [
        spec('open read', `texto = "hola"\nprint(texto)`, 'hola', `open("datos.txt", ___)`, '"r"', 'El modo "r" abre para lectura.', 'Abre datos.txt para leer usando with.', `with open("datos.txt", "r") as f:\n    texto = f.read()`, 'with cierra el archivo automáticamente.'),
        spec('with', `ok = True\nprint(ok)`, 'True', `___ open("a.txt") as f:`, 'with', 'with gestiona cierre del archivo.', 'Usa with para abrir log.txt.', `with open("log.txt", "r") as f:\n    contenido = f.read()`, 'with evita olvidar cerrar recursos.'),
        spec('readline', `linea = "uno"\nprint(linea)`, 'uno', `f.___()`, 'readline', 'readline lee una línea.', 'Lee una línea desde f.', `linea = f.readline()`, 'Leer por líneas ayuda con archivos grandes.'),
        spec('write', `n = f"{3}"\nprint(n)`, '3', `f.___("hola")`, 'write', 'write escribe texto en un archivo.', 'Escribe "ok" en f.', `f.write("ok")`, 'write no agrega salto de línea automáticamente.'),
        spec('modo escritura', `modo = "w"\nprint(modo)`, 'w', `open("out.txt", ___)`, '"w"', 'El modo "w" abre para escribir y puede sobrescribir.', 'Abre salida.txt para escribir.', `with open("salida.txt", "w") as f:\n    f.write("ok")`, 'Elige el modo según lectura, escritura o agregado.'),
      ],
      20: [
        spec('try except', `try:\n    x = 10 // 0\nexcept ZeroDivisionError:\n    print("error")`, 'error', `except ___:`, 'ZeroDivisionError', 'except captura errores específicos.', 'Captura ValueError al convertir un número.', `try:\n    n = int(texto)\nexcept ValueError:\n    print("error")`, 'Captura el error que esperas, no todos sin pensar.'),
        spec('else', `try:\n    x = 1\nexcept Exception:\n    pass\nelse:\n    print("ok")`, 'ok', `___:\n    print("ok")`, 'else', 'else se ejecuta si no hubo excepción.', 'Agrega else para imprimir válido.', `try:\n    n = int(texto)\nexcept ValueError:\n    print("error")\nelse:\n    print("válido")`, 'else separa éxito de error.'),
        spec('finally', `try:\n    print("a")\nfinally:\n    print("b")`, 'a\nb', `___:\n    cerrar()`, 'finally', 'finally se ejecuta al final.', 'Usa finally para cerrar recurso.', `try:\n    usar()\nfinally:\n    cerrar()`, 'finally sirve para limpieza garantizada.'),
        spec('raise', `if True:\n    print("ValueError")`, 'ValueError', `raise ___("edad")`, 'ValueError', 'raise lanza un error manualmente.', 'Lanza ValueError si edad es negativa.', `if edad < 0:\n    raise ValueError("edad")`, 'Lanza errores cuando un dato rompe una regla.'),
        spec('as e', `try:\n    raise ValueError("x")\nexcept ValueError as e:\n    print(str(e))`, 'x', `except ValueError ___ e:`, 'as', 'as guarda el error en una variable.', 'Captura ValueError como err.', `except ValueError as err:\n    print(err)`, 'El objeto de error contiene detalles útiles.'),
      ],
      21: [
        spec('import módulo', `import math\nprint(math.sqrt(9))`, '3.0', `___ math`, 'import', 'import carga un módulo.', 'Importa json.', `import json`, 'Los módulos organizan funciones reutilizables.'),
        spec('from import', `from math import sqrt\nprint(sqrt(16))`, '4.0', `from math ___ sqrt`, 'import', 'from import trae un nombre específico.', 'Importa datetime desde datetime.', `from datetime import datetime`, 'Importa solo lo que necesitas.'),
        spec('parámetro por defecto', `def saludar(nombre="Ana"):\n    print(nombre)\nsaludar()`, 'Ana', `def saludar(nombre___"Ana"):`, '=', 'Un parámetro por defecto se usa si no mandas argumento.', 'Define sumar con b=0.', `def sumar(a, b=0):\n    return a + b`, 'Los valores por defecto simplifican llamadas comunes.'),
        spec('__name__', `nombre = "__main__"\nprint(nombre)`, '__main__', `if __name__ == ___:`, '"__main__"', '__name__ permite distinguir ejecución directa de importación.', 'Escribe el guard principal de Python.', `if __name__ == "__main__":\n    main()`, 'El guard evita ejecutar pruebas al importar.'),
        spec('función main', `def main():\n    return "ok"\nprint(main())`, 'ok', `def ___():`, 'main', 'main concentra el flujo principal del programa.', 'Define main que imprima listo.', `def main():\n    print("listo")`, 'Una entrada clara mejora proyectos.'),
      ],
      22: [
        spec('Proyecto datos', `jugador = {"xp": 10}\nprint(jugador["xp"])`, '10', `jugador[___]`, '"xp"', 'Un proyecto suele manejar datos agrupados.', 'Crea un jugador con nombre y xp.', `jugador = {"nombre": "Ana", "xp": 0}`, 'Modela datos antes de escribir el flujo.'),
        spec('Función de regla', `def total(a,b): return a+b\nprint(total(3,4))`, '7', `return a ___ b`, '+', 'Una regla del proyecto debe vivir en una función.', 'Crea calcular_total(precio, impuesto).', `def calcular_total(precio, impuesto):\n    return precio + impuesto`, 'Funciones pequeñas hacen proyectos probables.'),
        spec('Lista de registros', `items = [{"n": "pan"}]\nprint(items[0]["n"])`, 'pan', `items[0][___]`, '"n"', 'Una lista de diccionarios representa registros.', 'Crea una lista con un producto.', `productos = [{"nombre": "pan", "precio": 10}]`, 'Combina listas y diccionarios para datos reales.'),
        spec('Guardar resumen', `total = 5\nprint(f"total:{total}")`, 'total:5', `f"total:{___}"`, 'total', 'Un resumen muestra el resultado final del proceso.', 'Imprime puntos con f-string.', `print(f"puntos:{puntos}")`, 'Los f-strings facilitan salidas legibles.'),
        spec('Flujo main', `def main():\n    return 1\nprint(main())`, '1', `___()`, 'main', 'Un proyecto se entiende mejor con un flujo principal.', 'Llama main si el archivo es principal.', `if __name__ == "__main__":\n    main()`, 'Separa definición y ejecución.'),
      ],
      23: [
        spec('sqlite connect', `db = "juego.db"\nprint(db)`, 'juego.db', `sqlite3.connect(___)`, '"juego.db"', 'sqlite3 permite usar una base de datos local.', 'Conecta con app.db usando sqlite3.', `conn = sqlite3.connect("app.db")`, 'SQLite es una puerta sencilla a bases de datos.'),
        spec('cursor', `nombre = "cursor"\nprint(nombre)`, 'cursor', `conn.___()`, 'cursor', 'Un cursor ejecuta consultas.', 'Crea un cursor desde conn.', `cur = conn.cursor()`, 'El cursor es el objeto que habla con la BD.'),
        spec('execute', `sql = "SELECT 1"\nprint(sql)`, 'SELECT 1', `cur.___("SELECT 1")`, 'execute', 'execute envía una consulta a la base.', 'Ejecuta SELECT nombre FROM jugadores.', `cur.execute("SELECT nombre FROM jugadores")`, 'execute corre una instrucción SQL.'),
        spec('commit', `accion = "guardar"\nprint(accion)`, 'guardar', `conn.___()`, 'commit', 'commit confirma cambios de escritura.', 'Confirma cambios en conn.', `conn.commit()`, 'Sin commit, algunos cambios pueden no guardarse.'),
        spec('parámetros SQL', `id = 3\nprint(id)`, '3', `cur.execute(sql, (___,))`, 'id', 'Los parámetros evitan mezclar datos con SQL.', 'Ejecuta una consulta con parámetro nombre.', `cur.execute(sql, (nombre,))`, 'Usa parámetros en lugar de concatenar strings.'),
      ],
      24: [
        spec('validar tipo', `edad = 20\nprint(isinstance(edad, int))`, 'True', `isinstance(edad, ___)`, 'int', 'isinstance valida el tipo de un dato.', 'Comprueba que nombre sea str.', `if isinstance(nombre, str):\n    print("ok")`, 'Validar tipos evita errores posteriores.'),
        spec('strip', `nombre = " Ana "\nprint(nombre.strip())`, 'Ana', `nombre.___()`, 'strip', 'strip limpia espacios al inicio y final.', 'Limpia texto antes de validarlo.', `texto = texto.strip()`, 'Normaliza antes de comparar o guardar.'),
        spec('no exponer secretos', `secreto = None\nprint(secreto is None)`, 'True', `secreto = ___`, 'None', 'No hardcodees secretos reales en el código.', 'Inicializa api_key como None.', `api_key = None`, 'Los secretos deben venir de configuración segura.'),
        spec('manejo genérico seguro', `ok = False\nif not ok:\n    print("error")`, 'error', `if ___ ok:`, 'not', 'Muestra errores seguros sin filtrar detalles sensibles.', 'Muestra error si validacion falla.', `if not valido:\n    print("error")`, 'No toda excepción debe mostrarse completa al usuario.'),
        spec('assert conceptual', `x = 5\nprint(x > 0)`, 'True', `assert x ___ 0`, '>', 'assert expresa una condición que debe cumplirse en pruebas.', 'Escribe assert para vida >= 0.', `assert vida >= 0`, 'Las pruebas ayudan a conservar reglas importantes.'),
      ],
    },

    php: {
      17: [
        spec('__DIR__', `<?php\n$ruta = __DIR__;\necho "ok";`, 'ok', `$ruta = ___;`, '__DIR__', '__DIR__ da la carpeta del archivo actual.', 'Escribe PHP para construir una ruta a data.txt con __DIR__.', `$ruta = __DIR__ . "/data.txt";`, 'Usa __DIR__ para rutas estables.'),
        spec('include', `<?php\n$archivo = "menu.php";\necho $archivo;`, 'menu.php', `___ "menu.php";`, 'include', 'include carga otro archivo PHP y permite continuar si falla.', 'Incluye header.php.', `include "header.php";`, 'include sirve para piezas reutilizables de vista o lógica.'),
        spec('require', `<?php\n$modo = "obligatorio";\necho $modo;`, 'obligatorio', `___ "config.php";`, 'require', 'require carga un archivo obligatorio y falla si no existe.', 'Requiere config.php.', `require "config.php";`, 'Usa require para dependencias necesarias.'),
        spec('Ruta relativa', `<?php\n$ruta = "views/home.php";\necho $ruta;`, 'views/home.php', `$ruta = "views/" . ___;`, '"home.php"', 'Las rutas relativas dependen del punto de ejecución.', 'Construye ruta a views/login.php.', `$ruta = "views/" . "login.php";`, 'Comprende desde dónde se resuelve cada ruta.'),
        spec('file_exists', `<?php\n$ok = true;\necho $ok ? "si" : "no";`, 'si', `___($ruta)`, 'file_exists', 'file_exists comprueba si una ruta existe.', 'Valida si existe $ruta antes de incluir.', `if (file_exists($ruta)) {\n    include $ruta;\n}`, 'Antes de usar archivos, valida su existencia.'),
      ],
      18: [
        spec('$_GET', `<?php\n$_GET["nombre"] = "Ana";\necho $_GET["nombre"];`, 'Ana', `$_GET[___]`, '"nombre"', '$_GET lee datos enviados en la URL.', 'Lee el parámetro nivel desde $_GET.', `$nivel = $_GET["nivel"] ?? "";`, 'GET sirve para filtros, búsquedas y parámetros visibles.'),
        spec('$_POST', `<?php\n$_POST["email"] = "a@b.com";\necho $_POST["email"];`, 'a@b.com', `$_POST[___]`, '"email"', '$_POST lee datos enviados en el cuerpo del formulario.', 'Lee password desde $_POST.', `$password = $_POST["password"] ?? "";`, 'POST se usa para enviar formularios y datos sensibles al cuerpo.'),
        spec('Null coalescing', `<?php\n$nombre = $_GET["nombre"] ?? "Invitado";\necho $nombre;`, 'Invitado', `$_GET["nombre"] ___ "Invitado"`, '??', '?? da un valor por defecto si la clave no existe.', 'Lee page con valor 1 si falta.', `$page = $_GET["page"] ?? 1;`, 'Nunca asumas que una clave existe.'),
        spec('method', `<?php\n$method = "POST";\necho $method;`, 'POST', `$_SERVER[___]`, '"REQUEST_METHOD"', 'REQUEST_METHOD indica si la petición fue GET, POST, etc.', 'Comprueba si la petición es POST.', `if ($_SERVER["REQUEST_METHOD"] === "POST") {\n}`, 'El método HTTP cambia cómo debes leer datos.'),
        spec('Formulario nombre', `<?php\n$name = "nombre";\necho $name;`, 'nombre', `<input name=___>`, '"nombre"', 'El atributo name define la clave que llega a PHP.', 'Crea input para email.', `<input name="email">`, 'Sin name, el dato no llega como GET o POST.'),
      ],
      19: [
        spec('trim', `<?php\n$nombre = trim(" Ana ");\necho $nombre;`, 'Ana', `___($nombre)`, 'trim', 'trim quita espacios al inicio y final.', 'Limpia $email con trim.', `$email = trim($email);`, 'Normaliza antes de validar.'),
        spec('filter_var email', `<?php\n$email = "a@b.com";\necho filter_var($email, FILTER_VALIDATE_EMAIL) ? "ok" : "bad";`, 'ok', `filter_var($email, ___)`, 'FILTER_VALIDATE_EMAIL', 'FILTER_VALIDATE_EMAIL valida formato de correo.', 'Valida $email con filter_var.', `if (filter_var($email, FILTER_VALIDATE_EMAIL)) {\n    echo "ok";\n}`, 'Usa filtros nativos cuando existan.'),
        spec('intval', `<?php\n$n = intval("7");\necho $n + 1;`, '8', `___($_POST["edad"])`, 'intval', 'intval convierte a entero.', 'Convierte nivel recibido a entero.', `$nivel = intval($_GET["nivel"] ?? 0);`, 'Convierte tipos antes de operar.'),
        spec('empty', `<?php\n$nombre = "";\necho empty($nombre) ? "vacio" : "ok";`, 'vacio', `___($nombre)`, 'empty', 'empty detecta valores vacíos.', 'Valida que password no esté vacío.', `if (empty($password)) {\n    echo "falta";\n}`, 'Distingue dato ausente de dato válido.'),
        spec('htmlspecialchars', `<?php\n$txt = "<b>";\necho htmlspecialchars($txt);`, '&lt;b&gt;', `___($txt)`, 'htmlspecialchars', 'htmlspecialchars escapa texto para HTML.', 'Escapa $nombre antes de imprimirlo.', `echo htmlspecialchars($nombre);`, 'Escapa salida para evitar HTML no deseado.'),
      ],
      20: [
        spec('session_start', `<?php\n$ok = "sesion";\necho $ok;`, 'sesion', `___();`, 'session_start', 'session_start habilita $_SESSION.', 'Inicia sesión antes de usar $_SESSION.', `session_start();`, 'La sesión debe iniciarse antes de escribir salida.'),
        spec('$_SESSION', `<?php\n$_SESSION["user"] = "Ana";\necho $_SESSION["user"];`, 'Ana', `$_SESSION[___]`, '"user"', '$_SESSION guarda datos del usuario entre peticiones.', 'Guarda id de usuario en sesión.', `$_SESSION["user_id"] = $id;`, 'La sesión vive en servidor, asociada al navegador.'),
        spec('session unset', `<?php\n$accion = "logout";\necho $accion;`, 'logout', `___($_SESSION["user"]);`, 'unset', 'unset elimina una clave de sesión.', 'Elimina user_id de sesión.', `unset($_SESSION["user_id"]);`, 'Cerrar sesión implica limpiar estado.'),
        spec('setcookie', `<?php\n$nombre = "tema";\necho $nombre;`, 'tema', `___("tema", "dark");`, 'setcookie', 'setcookie pide al navegador guardar un valor.', 'Crea cookie idioma=es.', `setcookie("idioma", "es");`, 'Las cookies viajan entre navegador y servidor.'),
        spec('$_COOKIE', `<?php\n$_COOKIE["tema"] = "dark";\necho $_COOKIE["tema"];`, 'dark', `$_COOKIE[___]`, '"tema"', '$_COOKIE lee cookies recibidas.', 'Lee cookie idioma con valor es por defecto.', `$idioma = $_COOKIE["idioma"] ?? "es";`, 'No confíes ciegamente en cookies: vienen del cliente.'),
      ],
      21: [
        spec('php://input', `<?php\n$fuente = "php://input";\necho $fuente;`, 'php://input', `file_get_contents(___)`, '"php://input"', 'php://input permite leer el cuerpo crudo de la petición.', 'Lee el body crudo en $raw.', `$raw = file_get_contents("php://input");`, 'Las APIs JSON suelen leer el body crudo.'),
        spec('json_decode', `<?php\n$data = json_decode('{"xp":5}', true);\necho $data["xp"];`, '5', `json_decode($raw, ___)`, 'true', 'json_decode convierte JSON en array si pasas true.', 'Decodifica $raw como array.', `$data = json_decode($raw, true);`, 'Decodifica antes de acceder a campos.'),
        spec('json_encode', `<?php\n$res = json_encode(["ok" => true]);\necho $res;`, '{"ok":true}', `___(["ok" => true])`, 'json_encode', 'json_encode convierte arrays en JSON.', 'Devuelve JSON con ok true.', `echo json_encode(["ok" => true]);`, 'Una API debe responder en formato claro.'),
        spec('Content-Type', `<?php\n$h = "Content-Type";\necho $h;`, 'Content-Type', `header(___);`, '"Content-Type: application/json"', 'El header Content-Type informa que la respuesta es JSON.', 'Envía header JSON.', `header("Content-Type: application/json");`, 'Los headers describen la respuesta HTTP.'),
        spec('http_response_code', `<?php\n$code = 400;\necho $code;`, '400', `___(400);`, 'http_response_code', 'http_response_code cambia el código HTTP.', 'Responde 404.', `http_response_code(404);`, 'Una API comunica éxito o error con códigos HTTP.'),
      ],
      22: [
        spec('$_FILES name', `<?php\n$_FILES["foto"]["name"] = "a.png";\necho $_FILES["foto"]["name"];`, 'a.png', `$_FILES["foto"][___]`, '"name"', '$_FILES contiene datos de archivos subidos.', 'Lee el nombre original de archivo avatar.', `$name = $_FILES["avatar"]["name"];`, 'Los uploads llegan en $_FILES, no en $_POST.'),
        spec('tmp_name', `<?php\n$campo = "tmp_name";\necho $campo;`, 'tmp_name', `$_FILES["foto"][___]`, '"tmp_name"', 'tmp_name es la ruta temporal del archivo subido.', 'Lee tmp_name de avatar.', `$tmp = $_FILES["avatar"]["tmp_name"];`, 'Debes mover el archivo temporal si quieres conservarlo.'),
        spec('move_uploaded_file', `<?php\n$fn = "move_uploaded_file";\necho $fn;`, 'move_uploaded_file', `___($tmp, $destino);`, 'move_uploaded_file', 'move_uploaded_file guarda el upload en destino final.', 'Mueve $tmp a $destino.', `move_uploaded_file($tmp, $destino);`, 'Usa la función específica para uploads.'),
        spec('is_uploaded_file', `<?php\n$check = "is_uploaded_file";\necho $check;`, 'is_uploaded_file', `___($tmp)`, 'is_uploaded_file', 'is_uploaded_file verifica que el archivo vino por upload.', 'Valida $tmp antes de moverlo.', `if (is_uploaded_file($tmp)) {\n    move_uploaded_file($tmp, $destino);\n}`, 'Valida origen antes de confiar en archivos.'),
        spec('Extensión permitida', `<?php\n$ext = "png";\necho in_array($ext, ["png","jpg"]) ? "ok" : "bad";`, 'ok', `in_array($ext, ___)`, '["png","jpg"]', 'Una lista blanca limita tipos aceptados.', 'Valida extensión pdf o txt.', `if (in_array($ext, ["pdf", "txt"])) {\n    echo "ok";\n}`, 'En uploads, valida tamaño, extensión y destino.'),
      ],
      23: [
        spec('PDO DSN', `<?php\n$dsn = "mysql:host=localhost;dbname=mazmorra";\necho "dsn";`, 'dsn', `$dsn = ___;`, '"mysql:host=localhost;dbname=mazmorra"', 'PDO usa un DSN para conectarse a la base de datos.', 'Crea un DSN MySQL para app.', `$dsn = "mysql:host=localhost;dbname=app;charset=utf8mb4";`, 'El DSN describe motor, host, base y charset.'),
        spec('new PDO', `<?php\n$clase = "PDO";\necho $clase;`, 'PDO', `$pdo = new ___($dsn, $user, $pass);`, 'PDO', 'PDO crea una conexión orientada a objetos.', 'Crea una conexión PDO.', `$pdo = new PDO($dsn, $user, $pass);`, 'PDO permite preparar consultas y manejar errores.'),
        spec('prepare', `<?php\n$sql = "SELECT * FROM players WHERE id = ?";\necho strpos($sql, "?") !== false ? "param" : "no";`, 'param', `$stmt = $pdo->___($sql);`, 'prepare', 'prepare crea una consulta parametrizada.', 'Prepara una consulta por username.', `$stmt = $pdo->prepare("SELECT * FROM players WHERE username = ?");`, 'Preparar separa SQL de datos.'),
        spec('execute', `<?php\n$id = 7;\necho $id;`, '7', `$stmt->___([$id]);`, 'execute', 'execute corre la consulta con parámetros.', 'Ejecuta statement con username.', `$stmt->execute([$username]);`, 'Los parámetros viajan aparte del SQL.'),
        spec('fetch', `<?php\n$modo = "fetch";\necho $modo;`, 'fetch', `$row = $stmt->___();`, 'fetch', 'fetch obtiene una fila del resultado.', 'Obtén una fila desde stmt.', `$row = $stmt->fetch();`, 'Después de consultar, hay que leer resultados.'),
      ],
      24: [
        spec('password_hash', `<?php\n$fn = "password_hash";\necho $fn;`, 'password_hash', `___($password, PASSWORD_DEFAULT)`, 'password_hash', 'password_hash guarda contraseñas de forma segura.', 'Crea hash para $password.', `$hash = password_hash($password, PASSWORD_DEFAULT);`, 'Nunca guardes contraseñas en texto plano.'),
        spec('password_verify', `<?php\n$fn = "password_verify";\necho $fn;`, 'password_verify', `___($password, $hash)`, 'password_verify', 'password_verify compara una contraseña contra su hash.', 'Verifica password contra hash.', `if (password_verify($password, $hash)) {\n    echo "ok";\n}`, 'Verificar no es comparar strings manualmente.'),
        spec('htmlspecialchars final', `<?php\n$txt = "<x>";\necho htmlspecialchars($txt);`, '&lt;x&gt;', `htmlspecialchars($txt, ___)`, 'ENT_QUOTES', 'ENT_QUOTES también escapa comillas.', 'Escapa nombre con ENT_QUOTES.', `echo htmlspecialchars($nombre, ENT_QUOTES, "UTF-8");`, 'Escapa salida HTML con charset definido.'),
        spec('hash_equals', `<?php\n$a = "abc"; $b = "abc";\necho hash_equals($a, $b) ? "ok" : "bad";`, 'ok', `___($a, $b)`, 'hash_equals', 'hash_equals compara tokens reduciendo filtraciones por tiempo.', 'Compara dos tokens con hash_equals.', `if (hash_equals($tokenEsperado, $token)) {\n    echo "ok";\n}`, 'Los tokens de seguridad requieren comparación segura.'),
        spec('Error genérico', `<?php\n$ok = false;\necho $ok ? "ok" : "error";`, 'error', `$ok ___ "ok" : "error"`, '?', 'Un error genérico evita revelar detalles internos.', 'Muestra error si falla login.', `echo $loginOk ? "ok" : "error";`, 'No expongas SQL, rutas o secretos en mensajes al usuario.'),
      ],
    },
  };

  Object.keys(PLANS).forEach(lang => {
    Object.keys(PLANS[lang]).forEach(level => {
      CONTENT[lang][Number(level)] = makeExercises(lang, Number(level), PLANS[lang][level]);
    });
  });
})();
