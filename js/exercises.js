/* =========================================================================
   LA MAZMORRA DEL CÓDIGO
   Contenido del currículo.
   -------------------------------------------------------------------------
   Orden de lenguajes (la progresión avanza cuando el jugador lo pida):
     1) C  2) Java  3) JavaScript  4) Python  5) PHP  6) MySQL  7) Pseudocódigo
     8) Retos mixtos de lógica
   Cada lenguaje tiene niveles; cada nivel tiene EXACTAMENTE 20 ejercicios.
   Tipos de ejercicio (se alternan):
     output  -> predecir salida
     value   -> valor final de la variable
     fill    -> completar código
     error   -> encontrar / nombrar el error
     code    -> convertir lógica a código (auto-evaluado)
     explain -> explicar qué hace el código (auto-evaluado)
     mc      -> opción múltiple
   ========================================================================= */

const LANGUAGES = [
  { id: 'c',      name: 'C',             icon: '🟦', ready: true  },
  { id: 'java',   name: 'Java',          icon: '☕', ready: true  },
  { id: 'js',     name: 'JavaScript',    icon: '🟨', ready: true  },
  { id: 'python', name: 'Python',        icon: '🐍', ready: true  },
  { id: 'php',    name: 'PHP',           icon: '🐘', ready: true  },
  { id: 'sql',    name: 'MySQL',          icon: '🗄️', ready: false },
  { id: 'pseudo', name: 'Pseudocódigo',  icon: '📜', ready: false },
  { id: 'mix',    name: 'Retos mixtos',  icon: '🎲', ready: false },
];

// Nombre de los niveles implementados (compartido por los lenguajes jugables).
const LEVEL_TITLES = {
  1:  'Variables, tipos de datos y asignaciones',
  2:  'Condicionales',
  3:  'Ciclos básicos',
  4:  'Control de flujo',
  5:  'Arrays y recorridos',
  6:  'Funciones',
  7:  'Combinaciones básicas',
  8:  'Problemas tipo juego',
  9:  'Depuración',
  10: 'Retos integradores',
  11: 'Recursividad',
  12: 'switch / case',
  13: 'Cadenas (strings)',
  14: 'Punteros y referencias',
  15: 'Matrices (arrays 2D)',
  16: 'Structs',
  17: 'Ordenar y buscar',
  18: 'Casos borde y robustez',
  19: 'Mini-proyecto integrador',
  20: 'Reto final del Aprendiz',
  21: 'Integración con datos externos',
  22: 'Archivos y proyecto aplicado',
  23: 'Persistencia con base de datos',
  24: 'Seguridad y robustez',
  25: 'Seguridad aplicada',
  26: 'Pruebas y calidad',
  27: 'Arquitectura y organización',
  28: 'Rendimiento y optimización',
  29: 'Autenticación y permisos',
  30: 'Patrones y mantenibilidad',
  31: 'Concurrencia y asincronía avanzada',
  32: 'Proyecto final senior',
};

// Titulos especificos para lenguajes que no siguen exactamente la ruta general.
const LANGUAGE_LEVEL_TITLES = {
  sql: {
    1: 'Tablas y tipos de datos',
    2: 'SELECT, WHERE y operadores',
    3: 'ORDER BY, LIMIT y filtros',
    4: 'INSERT, UPDATE y DELETE',
    5: 'Llaves y relaciones',
    6: 'JOIN basico',
    7: 'Agregaciones y GROUP BY',
    8: 'Consultas de progreso',
    9: 'Depuracion de consultas',
    10: 'Consultas integradoras',
    11: 'Subconsultas',
    12: 'CASE y logica condicional',
    13: 'Texto y funciones de cadena',
    14: 'Indices y claves',
    15: 'Relaciones muchos a muchos',
    16: 'Vistas y objetos simples',
    17: 'Fechas, entorno y rutas',
    18: 'Parametros y formularios web',
    19: 'Validacion de datos',
    20: 'Transacciones y errores',
    21: 'Datos externos y JSON',
    22: 'Proyecto aplicado con consultas',
    23: 'MySQL con PHP/PDO',
    24: 'Seguridad SQL y robustez',
    25: 'Seguridad aplicada en MySQL',
    26: 'Pruebas de consultas',
    27: 'Diseno de esquemas y capas',
    28: 'Rendimiento y EXPLAIN',
    29: 'Usuarios, roles y permisos',
    30: 'Patrones de acceso a datos',
    31: 'Bloqueos y concurrencia',
    32: 'Proyecto final MySQL',
  },
  pseudo: {
    1: 'Variables y asignaciones',
    2: 'Condicionales',
    3: 'Ciclos',
    4: 'Arreglos y recorridos',
    5: 'Funciones y procedimientos',
    6: 'Trazas de ejecucion',
    7: 'Algoritmos clasicos',
    8: 'Traduccion a lenguajes',
    9: 'Depuracion de pseudocodigo',
    10: 'Retos integradores',
    11: 'Recursividad',
    12: 'Seleccion multiple',
    13: 'Cadenas y texto',
    14: 'Referencias conceptuales',
    15: 'Matrices',
    16: 'Registros y estructuras',
    17: 'Entrada, salida y entorno',
    18: 'Validacion de entrada',
    19: 'Estructuras de datos abstractas',
    20: 'Errores y casos borde',
    21: 'Datos externos conceptuales',
    22: 'Proyecto algoritmico aplicado',
    23: 'Persistencia conceptual',
    24: 'Robustez del algoritmo',
    25: 'Seguridad logica',
    26: 'Pruebas de escritorio',
    27: 'Diseno modular',
    28: 'Complejidad y optimizacion',
    29: 'Permisos y reglas de negocio',
    30: 'Patrones algoritmicos',
    31: 'Concurrencia conceptual',
    32: 'Proyecto final en pseudocodigo',
  },
};

function levelTitleFor(lang, level) {
  return (LANGUAGE_LEVEL_TITLES[lang] && LANGUAGE_LEVEL_TITLES[lang][level]) ||
    LEVEL_TITLES[level] ||
    `Nivel ${level}`;
}

/*
  Rangos de conocimiento.
  Separados de la dificultad: dificultad = como responde el jugador; rango =
  etapa curricular del tema que esta estudiando.
*/
const KNOWLEDGE_RANKS = [
  {
    id: 'aprendiz',
    name: 'Aprendiz',
    range: 'Niveles 1-8',
    min: 1,
    max: 8,
    focus: 'Fundamentos de programación: variables, decisiones, ciclos, arrays, funciones y problemas pequeños.',
  },
  {
    id: 'jr',
    name: 'Programador Jr',
    range: 'Niveles 9-16',
    min: 9,
    max: 16,
    focus: 'Combinación de conceptos, depuración, recursividad, strings, referencias y estructuras más completas.',
  },
  {
    id: 'intermedio',
    name: 'Programador Intermedio',
    range: 'Niveles 17-24',
    min: 17,
    max: 24,
    focus: 'Uso real del lenguaje: archivos, errores, módulos, datos externos, web básica y persistencia simple.',
  },
  {
    id: 'senior',
    name: 'Programador Senior',
    range: 'Niveles 25-32',
    min: 25,
    max: 32,
    focus: 'Seguridad, base de datos, pruebas, arquitectura, rendimiento y proyectos completos.',
  },
];

/*
  Plan de temas faltantes. No desbloquea ni crea ejercicios por si solo: es la
  ruta visible dentro del juego para decidir que contenido se forjara despues.
*/
const ROADMAP = {
  c: [
    { level: 17, rank: 'Programador Intermedio', topic: 'Entrada del usuario con scanf, fgets y validación básica.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Archivos con fopen, fgets, fprintf y fclose.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Memoria dinámica con malloc, calloc, realloc y free.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Modularización con archivos .h, múltiples .c, typedef y enum.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Errores comunes de memoria: punteros nulos, límites y memoria liberada.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto integrador en C por consola: inventario, ranking o sistema simple.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'Persistencia estructurada: registros, SQL como texto y parámetros conceptuales.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad y robustez: buffers, validación, errores y mensajes seguros.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad aplicada: límites, sanitización, errores y defensa de memoria.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas en C: asserts, casos borde, contratos y pruebas de funciones.' },
    { level: 27, rank: 'Programador Senior', topic: 'Arquitectura en C: módulos, capas, interfaces y separación de responsabilidades.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: complejidad, memoria, buffers, medición y optimización.' },
    { level: 29, rank: 'Programador Senior', topic: 'Autenticación conceptual: tokens, hashes, permisos y sesiones simuladas.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones en C: callbacks, tablas de funciones, estado y estrategias.' },
    { level: 31, rank: 'Programador Senior', topic: 'Concurrencia conceptual: procesos, estados compartidos, locks y carreras.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final senior en C: diseño, seguridad, pruebas y persistencia.' },
  ],
  java: [
    { level: 17, rank: 'Programador Intermedio', topic: 'Clases, objetos y constructores.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Encapsulamiento: private, getters, setters y métodos.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Colecciones: ArrayList, HashMap y recorridos.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Excepciones con try, catch, finally y throw.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Archivos, paquetes e imports.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto integrador Java: gestor de jugadores, productos o tareas.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'Persistencia con JDBC: URL, PreparedStatement, parámetros y ejecución.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad y robustez: validación, contraseñas, equals, final y errores seguros.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad aplicada: validación, hashing, manejo de secretos y errores seguros.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas con estilo JUnit: asserts, casos borde, mocks conceptuales y cobertura.' },
    { level: 27, rank: 'Programador Senior', topic: 'Arquitectura: capas, servicios, repositorios, DTOs y paquetes.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: colecciones, complejidad, streams y medición.' },
    { level: 29, rank: 'Programador Senior', topic: 'Autenticación y permisos: usuarios, roles, sesiones y tokens.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones: Strategy, Factory, Repository, Builder e inyección de dependencias.' },
    { level: 31, rank: 'Programador Senior', topic: 'Concurrencia: threads, synchronized, ExecutorService y estados compartidos.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final senior Java: arquitectura, pruebas, seguridad y persistencia.' },
  ],
  js: [
    { level: 17, rank: 'Programador Intermedio', topic: 'DOM: seleccionar elementos, cambiar texto, atributos y clases.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Eventos: click, input, submit y flujo de una interfaz.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Arrays modernos: map, filter, reduce y find.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'JSON, localStorage y persistencia en navegador.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Promesas, fetch y async/await.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto integrador JS: mini app interactiva con estado local.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'Persistencia vía API: POST JSON, headers, body y respuesta HTTP.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad y robustez en frontend: XSS, validación, try/catch y secretos.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad frontend: XSS, CSRF conceptual, tokens, sanitización y CSP.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas JS: unitarias, integración DOM, mocks y casos borde.' },
    { level: 27, rank: 'Programador Senior', topic: 'Arquitectura frontend: módulos, estado, servicios, componentes y eventos.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: debounce, throttle, memoización, DOM eficiente y carga diferida.' },
    { level: 29, rank: 'Programador Senior', topic: 'Autenticación web: login, roles, tokens, sesiones y guards.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones JS: módulos, pub/sub, factory, adapter y state.' },
    { level: 31, rank: 'Programador Senior', topic: 'Asincronía avanzada: Promise.all, abort, colas, retries y concurrencia.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final senior JS: app modular, segura, probada y persistente.' },
  ],
  python: [
    { level: 17, rank: 'Programador Intermedio', topic: 'Diccionarios, sets y tuplas.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'List comprehensions y transformaciones de datos.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Manejo de archivos con open, with, lectura y escritura.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Excepciones con try, except, else y finally.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Módulos, imports y funciones con parámetros opcionales.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto integrador Python: procesador de datos o juego por consola.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'Persistencia con sqlite3: conexión, cursor, execute, commit y parámetros.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad y robustez: tipos, limpieza, secretos, errores y asserts.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad aplicada: validación, secretos, hashing, permisos y errores seguros.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas Python: unittest/pytest conceptual, asserts, fixtures y mocks.' },
    { level: 27, rank: 'Programador Senior', topic: 'Arquitectura: paquetes, servicios, repositorios, configuración y capas.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: generadores, complejidad, caching, profiling y memoria.' },
    { level: 29, rank: 'Programador Senior', topic: 'Autenticación: hashes, tokens, roles, permisos y sesiones conceptuales.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones Python: dataclasses, context managers, strategy y dependency injection.' },
    { level: 31, rank: 'Programador Senior', topic: 'Concurrencia y asincronía: asyncio, tasks, locks, queues y timeouts.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final senior Python: CLI/API pequeña, pruebas, seguridad y persistencia.' },
  ],
  php: [
    { level: 17, rank: 'Programador Intermedio', topic: 'Rutas y paths: __DIR__, rutas relativas, include y require.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Formularios con $_GET y $_POST.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Validación y sanitización básica de datos recibidos.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Sesiones y cookies: session_start, $_SESSION y $_COOKIE.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'APIs JSON: php://input, json_decode, json_encode y headers.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Archivos y uploads: $_FILES, rutas de destino y validaciones.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'PDO/MySQL para guardar progreso del jugador.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad básica: escape de salida, passwords y errores comunes.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad web PHP: XSS, CSRF, validación, headers y manejo de errores.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas PHP: assertions, casos borde, servicios puros y mocks conceptuales.' },
    { level: 27, rank: 'Programador Senior', topic: 'Arquitectura PHP: front controller, rutas, controladores, servicios y vistas.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: consultas, caching, paginación, includes y carga eficiente.' },
    { level: 29, rank: 'Programador Senior', topic: 'Autenticación y permisos: login, password_hash, sesiones, roles y middleware.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones PHP: Repository, Service, DTO, Factory y validadores.' },
    { level: 31, rank: 'Programador Senior', topic: 'Procesos y asincronía web: jobs, colas, locks, timeouts y reintentos.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final senior PHP: mini API segura con sesiones, PDO y pruebas.' },
  ],
  sql: [
    { level: 1, rank: 'Aprendiz', topic: 'Tablas, filas, columnas, tipos basicos y estructura de una base MySQL.' },
    { level: 2, rank: 'Aprendiz', topic: 'SELECT, WHERE, operadores de comparacion y condiciones compuestas.' },
    { level: 3, rank: 'Aprendiz', topic: 'ORDER BY, LIMIT, BETWEEN, IN y filtros combinados.' },
    { level: 4, rank: 'Aprendiz', topic: 'INSERT, UPDATE, DELETE, SET y modificaciones seguras.' },
    { level: 5, rank: 'Aprendiz', topic: 'PRIMARY KEY, AUTO_INCREMENT, FOREIGN KEY, NOT NULL y UNIQUE.' },
    { level: 6, rank: 'Aprendiz', topic: 'INNER JOIN, LEFT JOIN, alias, ON y cruces con filtros.' },
    { level: 7, rank: 'Aprendiz', topic: 'COUNT, SUM, AVG, GROUP BY y HAVING.' },
    { level: 8, rank: 'Aprendiz', topic: 'Consultas para progreso del jugador: XP, niveles, rankings y logros.' },
    { level: 9, rank: 'Programador Jr', topic: 'Depuracion de consultas: errores de sintaxis, columnas ambiguas, WHERE y NULL.' },
    { level: 10, rank: 'Programador Jr', topic: 'Consultas integradoras con filtros, JOIN, reportes, grupos y subconsultas simples.' },
    { level: 11, rank: 'Programador Jr', topic: 'Subconsultas: IN, EXISTS, valores escalares, tablas derivadas y correlacion.' },
    { level: 12, rank: 'Programador Jr', topic: 'CASE WHEN, ELSE, alias, orden personalizado y agregacion condicional.' },
    { level: 13, rank: 'Programador Jr', topic: 'Funciones de texto: CONCAT, LOWER, UPPER, LIKE y SUBSTRING.' },
    { level: 14, rank: 'Programador Jr', topic: 'Indices: CREATE INDEX, indices compuestos, EXPLAIN, cobertura y eliminacion.' },
    { level: 15, rank: 'Programador Jr', topic: 'Relaciones muchos a muchos con tablas puente, llaves compuestas y JOIN triple.' },
    { level: 16, rank: 'Programador Jr', topic: 'Vistas y objetos simples: CREATE VIEW, OR REPLACE, DROP y consultas reutilizables.' },
    { level: 17, rank: 'Programador Intermedio', topic: 'Fechas y entorno: NOW, DATE_ADD, TIMESTAMPDIFF, DATE_FORMAT y variables MySQL.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Parametros y formularios web: placeholders, paginacion, filtros y orden seguro.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Validacion de datos con constraints, ENUM, DEFAULT, CHECK y reglas de dominio.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Transacciones: START TRANSACTION, COMMIT, ROLLBACK, SAVEPOINT y ROW_COUNT.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Datos externos y JSON: LOAD DATA, exportacion, JSON_EXTRACT, JSON_OBJECT y JSON_TABLE.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto aplicado: usuarios, inventario, misiones, ranking y auditoria.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'MySQL con PHP/PDO: DSN, prepare, bindValue, execute y fetchAll.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Seguridad SQL: consultas preparadas, privilegios minimos, errores y robustez.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad aplicada: inyeccion SQL, hashes, permisos, auditoria y respaldos.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas de consultas: seed data, resultados esperados, rollback y pruebas de rendimiento.' },
    { level: 27, rank: 'Programador Senior', topic: 'Diseno de esquemas y capas: normalizacion, migraciones, repositorios y constraints.' },
    { level: 28, rank: 'Programador Senior', topic: 'Rendimiento: EXPLAIN, selectividad, indices, keyset pagination y cache de aplicacion.' },
    { level: 29, rank: 'Programador Senior', topic: 'Usuarios, roles y permisos: CREATE USER, GRANT, REVOKE, SHOW GRANTS y roles.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones de acceso a datos: Repository, Unit of Work, read model, soft delete y auditoria.' },
    { level: 31, rank: 'Programador Senior', topic: 'Bloqueos y concurrencia: FOR UPDATE, aislamientos, deadlocks, reintentos y versionado.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final MySQL: esquema, CRUD, reportes, seguridad, backup y entrega.' },
  ],
  pseudo: [
    { level: 1, rank: 'Aprendiz', topic: 'Variables, asignaciones, tipos conceptuales y acumuladores.' },
    { level: 2, rank: 'Aprendiz', topic: 'Condicionales: SI, SINO, comparadores y condiciones compuestas.' },
    { level: 3, rank: 'Aprendiz', topic: 'Ciclos: MIENTRAS, PARA, REPETIR y control de contadores.' },
    { level: 4, rank: 'Aprendiz', topic: 'Arreglos, indices, recorridos, busquedas y acumulacion.' },
    { level: 5, rank: 'Aprendiz', topic: 'Funciones, procedimientos, parametros, retorno y reutilizacion.' },
    { level: 6, rank: 'Aprendiz', topic: 'Trazas de ejecucion: tabla de variables, orden de instrucciones y salida.' },
    { level: 7, rank: 'Aprendiz', topic: 'Algoritmos clasicos: maximo, minimo, promedio, conteo y busqueda lineal.' },
    { level: 8, rank: 'Aprendiz', topic: 'Traduccion de pseudocodigo a C, JavaScript, Python y PHP.' },
    { level: 9, rank: 'Programador Jr', topic: 'Depuracion de pseudocodigo: variables no inicializadas, limites y condiciones incorrectas.' },
    { level: 10, rank: 'Programador Jr', topic: 'Retos integradores con decisiones, ciclos, funciones y arreglos.' },
    { level: 11, rank: 'Programador Jr', topic: 'Recursividad: caso base, caso recursivo, pila y retorno.' },
    { level: 12, rank: 'Programador Jr', topic: 'Seleccion multiple: SEGUN, casos, defecto y equivalencia con if/else.' },
    { level: 13, rank: 'Programador Jr', topic: 'Cadenas: longitud, concatenacion, recorrido, busqueda y normalizacion.' },
    { level: 14, rank: 'Programador Jr', topic: 'Referencias conceptuales: paso por valor, paso por referencia y efectos laterales.' },
    { level: 15, rank: 'Programador Jr', topic: 'Matrices: filas, columnas, recorridos anidados, diagonales y tablas.' },
    { level: 16, rank: 'Programador Jr', topic: 'Registros y estructuras: campos, listas de registros y operaciones CRUD conceptuales.' },
    { level: 17, rank: 'Programador Intermedio', topic: 'Entrada, salida, menus, rutas conceptuales y flujo de programa.' },
    { level: 18, rank: 'Programador Intermedio', topic: 'Validacion de entrada: rangos, reintentos, errores y mensajes claros.' },
    { level: 19, rank: 'Programador Intermedio', topic: 'Estructuras abstractas: pila, cola, conjunto, mapa y lista enlazada conceptual.' },
    { level: 20, rank: 'Programador Intermedio', topic: 'Errores y casos borde: vacio, nulo, division por cero y limites.' },
    { level: 21, rank: 'Programador Intermedio', topic: 'Datos externos conceptuales: leer registros, parsear datos y producir reportes.' },
    { level: 22, rank: 'Programador Intermedio', topic: 'Proyecto aplicado: inventario, ranking, agenda, carrito o juego simple.' },
    { level: 23, rank: 'Programador Intermedio', topic: 'Persistencia conceptual: guardar, cargar, actualizar y consultar datos.' },
    { level: 24, rank: 'Programador Intermedio', topic: 'Robustez: precondiciones, postcondiciones, invariantes y validacion defensiva.' },
    { level: 25, rank: 'Programador Senior', topic: 'Seguridad logica: permisos, sanitizacion conceptual, secretos y flujos seguros.' },
    { level: 26, rank: 'Programador Senior', topic: 'Pruebas de escritorio: casos, resultados esperados, regresion y cobertura.' },
    { level: 27, rank: 'Programador Senior', topic: 'Diseno modular: capas, servicios, repositorios conceptuales y contratos.' },
    { level: 28, rank: 'Programador Senior', topic: 'Complejidad: O(1), O(n), O(n^2), optimizacion y medicion conceptual.' },
    { level: 29, rank: 'Programador Senior', topic: 'Reglas de negocio: roles, permisos, estados, transiciones y restricciones.' },
    { level: 30, rank: 'Programador Senior', topic: 'Patrones algoritmicos: estrategia, fabrica conceptual, adaptador, estado y pipeline.' },
    { level: 31, rank: 'Programador Senior', topic: 'Concurrencia conceptual: tareas, colas, bloqueos, carreras y reintentos.' },
    { level: 32, rank: 'Programador Senior', topic: 'Proyecto final: algoritmo completo, pruebas, robustez, seguridad y entrega.' },
  ],
  mix: [
    { level: 1, rank: 'Programador Jr', topic: 'Elegir el lenguaje correcto para el fragmento.' },
    { level: 2, rank: 'Programador Jr', topic: 'Misma lógica, varias sintaxis.' },
    { level: 3, rank: 'Programador Jr', topic: 'Depuración comparativa.' },
    { level: 4, rank: 'Programador Intermedio', topic: 'Retos de conversión entre lenguajes.' },
    { level: 5, rank: 'Programador Intermedio', topic: 'Mini proyectos con varias piezas.' },
  ],
};

/* Devuelve la etiqueta de dificultad según la posición (1..20). */
function difficultyFor(n) {
  if (n <= 5)  return 'Muy fácil';
  if (n <= 10) return 'Fácil';
  if (n <= 15) return 'Medio';
  return 'Reto';
}

/* =========================================================================
   C · NIVEL 1 — Variables, tipos y asignaciones (20 ejercicios)
   ========================================================================= */
const C_LEVEL_1 = [
  {
    type: 'output', concept: 'Variables y suma',
    code:
`#include <stdio.h>

int main() {
    int monedas = 5;
    monedas = monedas + 3;
    printf("%d", monedas);
    return 0;
}`,
    question: '¿Qué imprime el programa?',
    accept: ['8'], answer: '8',
    hints: ['Primero mira cuánto vale "monedas" al inicio.',
            'Ahora súmale 3 a ese valor inicial.'],
    good: 'Entendiste que la suma se guarda de nuevo en la variable.',
    confuse: 'A veces se olvida que el lado derecho usa el valor ANTERIOR de la variable.',
    steps: ['monedas empieza en 5.', 'monedas = 5 + 3 → 8.', 'printf imprime 8.'],
    remember: 'La asignación = guarda en la variable el resultado del lado derecho.'
  },
  {
    type: 'value', concept: 'Reasignación',
    code:
`int x = 10;
x = 4;`,
    question: '¿Cuánto vale x al final?',
    accept: ['4'], answer: '4',
    hints: ['La segunda línea vuelve a asignar x.',
            'El valor 10 se pierde cuando escribes x = 4.'],
    good: 'Viste que la nueva asignación reemplaza por completo el valor.',
    confuse: 'Asignar NO suma: x = 4 borra el 10 anterior.',
    steps: ['x = 10.', 'x = 4 reemplaza el valor.', 'x vale 4.'],
    remember: 'Cada asignación sobrescribe el valor previo de la variable.'
  },
  {
    type: 'output', concept: 'Resta',
    code:
`#include <stdio.h>

int main() {
    int vida = 20;
    vida = vida - 7;
    printf("%d", vida);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['13'], answer: '13',
    hints: ['¿Cuánto vale "vida" antes de la resta?',
            'Réstale 7 a 20.'],
    good: 'Restaste sobre el valor actual de la variable.',
    confuse: 'Recuerda usar el valor de vida ANTES de restar (20), no otro.',
    steps: ['vida = 20.', 'vida = 20 - 7 → 13.', 'Imprime 13.'],
    remember: 'vida = vida - 7 significa: toma el valor, réstale 7, vuelve a guardarlo.'
  },
  {
    type: 'output', concept: 'Multiplicación',
    code:
`#include <stdio.h>

int main() {
    int poder = 6;
    poder = poder * 2;
    printf("%d", poder);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['12'], answer: '12',
    hints: ['6 multiplicado por 2.'],
    good: 'Multiplicaste el valor actual por 2.',
    confuse: 'El * es multiplicación, no suma.',
    steps: ['poder = 6.', 'poder = 6 * 2 → 12.', 'Imprime 12.'],
    remember: 'El operador * multiplica.'
  },
  {
    type: 'output', concept: 'División entera (int)',
    code:
`#include <stdio.h>

int main() {
    int r = 10 / 3;
    printf("%d", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3'], answer: '3',
    hints: ['10 entre 3 no es exacto.',
            'Con enteros, C tira la parte decimal (no redondea).'],
    good: 'Recordaste que entre enteros la división corta los decimales.',
    confuse: '10/3 NO es 3.33 aquí: con int el resultado es 3 (se descarta el .33).',
    steps: ['10 / 3 = 3.333...', 'Como r es int, se queda solo con 3.', 'Imprime 3.'],
    remember: 'División entre dos int en C descarta la parte decimal (trunca).'
  },
  {
    type: 'output', concept: 'Módulo %',
    code:
`#include <stdio.h>

int main() {
    int r = 10 % 3;
    printf("%d", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['El % da el RESTO de la división, no el cociente.',
            '10 entre 3 es 3 y sobra...'],
    good: 'Usaste el módulo como el resto de la división.',
    confuse: '% no es porcentaje: es el residuo de la división.',
    steps: ['10 / 3 = 3 y sobran 1.', 'El % devuelve ese sobrante.', 'Imprime 1.'],
    remember: 'El operador % devuelve el residuo (lo que sobra) de una división.'
  },
  {
    type: 'output', concept: 'Incremento ++',
    code:
`#include <stdio.h>

int main() {
    int n = 5;
    n++;
    printf("%d", n);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['6'], answer: '6',
    hints: ['n++ suma 1 a n.'],
    good: 'Entendiste que ++ aumenta en 1.',
    confuse: 'n++ es lo mismo que n = n + 1.',
    steps: ['n = 5.', 'n++ → n = 6.', 'Imprime 6.'],
    remember: 'n++ incrementa la variable en 1.'
  },
  {
    type: 'value', concept: 'Decremento --',
    code:
`int energia = 8;
energia--;
energia--;`,
    question: '¿Cuánto vale energia al final?',
    accept: ['6'], answer: '6',
    hints: ['Cada -- resta 1.',
            'Se ejecuta dos veces.'],
    good: 'Aplicaste el decremento dos veces seguidas.',
    confuse: 'Hay dos "--", así que se resta 1 dos veces (no una).',
    steps: ['energia = 8.', 'energia-- → 7.', 'energia-- → 6.'],
    remember: 'n-- resta 1; si aparece dos veces, resta 2 en total.'
  },
  {
    type: 'output', concept: 'Operador +=',
    code:
`#include <stdio.h>

int main() {
    int score = 4;
    score += 6;
    printf("%d", score);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['10'], answer: '10',
    hints: ['score += 6 es lo mismo que score = score + 6.'],
    good: 'Tradujiste += como "súmale a lo que ya tienes".',
    confuse: '+= NO reemplaza: acumula sobre el valor actual.',
    steps: ['score = 4.', 'score += 6 → 4 + 6 = 10.', 'Imprime 10.'],
    remember: 'x += a equivale a x = x + a.'
  },
  {
    type: 'value', concept: 'Combinar -= y *=',
    code:
`int x = 20;
x -= 5;
x *= 2;`,
    question: '¿Cuánto vale x al final?',
    accept: ['30'], answer: '30',
    hints: ['Resuelve línea por línea, de arriba hacia abajo.',
            'Primero la resta, luego la multiplicación sobre el NUEVO valor.'],
    good: 'Respetaste el orden de las operaciones, línea por línea.',
    confuse: 'El *= usa el valor ya modificado por -= (15), no el 20 original.',
    steps: ['x = 20.', 'x -= 5 → 15.', 'x *= 2 → 30.'],
    remember: 'Las instrucciones se ejecutan en orden; cada una usa el valor más reciente.'
  },
  {
    type: 'output', concept: 'División y módulo juntos',
    code:
`#include <stdio.h>

int main() {
    int t = 17;
    printf("%d %d", t / 5, t % 5);
    return 0;
}`,
    question: '¿Qué imprime? (escribe los dos números)',
    accept: ['3 2', '32'], answer: '3 2',
    hints: ['t / 5 da el cociente entero.',
            't % 5 da el resto.'],
    good: 'Distinguiste cociente (/) de resto (%).',
    confuse: '/ y % son distintos: uno da cuántas veces cabe, el otro lo que sobra.',
    steps: ['17 / 5 = 3 (cociente entero).', '17 % 5 = 2 (resto).', 'Imprime "3 2".'],
    remember: 'Con enteros: / da el cociente y % da el residuo.'
  },
  {
    type: 'output', concept: 'Trampa: división entera guardada en float',
    code:
`#include <stdio.h>

int main() {
    float promedio = 7 / 2;
    printf("%.1f", promedio);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['3.0', '3,0'], answer: '3.0',
    hints: ['7 y 2 son enteros: la división se hace ANTES de guardar.',
            '7/2 entre enteros = 3, y recién entonces se mete en el float.'],
    good: 'Detectaste que el tipo de los operandos manda, no el de la variable destino.',
    confuse: 'Aunque "promedio" sea float, 7/2 se calcula como enteros = 3, luego se vuelve 3.0.',
    steps: ['7 y 2 son int → 7/2 = 3 (entera).', 'Ese 3 se guarda como float → 3.0.', 'Imprime 3.0.'],
    remember: 'En C, el tipo de la operación depende de los operandos, no de dónde se guarda. Usa 7.0/2 para obtener 3.5.'
  },
  {
    type: 'output', concept: 'char es un número (ASCII)',
    code:
`#include <stdio.h>

int main() {
    char c = 'A';
    printf("%d", c);
    return 0;
}`,
    question: '¿Qué imprime? (pista: A en ASCII es 65)',
    accept: ['65'], answer: '65',
    hints: ['Un char guarda un número que representa el carácter.',
            'Con %d le pides a printf que muestre ese número.'],
    good: 'Entendiste que un char por dentro es un número (su código ASCII).',
    confuse: 'Con %d no se imprime la letra, sino el código numérico del carácter.',
    steps: ["c = 'A' guarda el código 65.", '%d muestra el número, no la letra.', 'Imprime 65.'],
    remember: 'Un char es en realidad un número pequeño (su valor ASCII).'
  },
  {
    type: 'fill', concept: 'Completar: elegir el operador',
    code:
`int total = 10;
total ___ 5;   // queremos que total quede en 15`,
    question: 'Escribe el operador que va en el espacio (solo el símbolo).',
    accept: ['+=', '=+'], answer: '+=',
    hints: ['Necesitas SUMAR 5 a lo que ya hay.',
            'Hay un operador compacto para "súmale a la variable".'],
    good: 'Elegiste el operador de acumulación correcto.',
    confuse: 'Si pusieras "=", borrarías el 10; necesitas acumular con +=.',
    steps: ['total = 10.', 'total += 5 → 15.', 'El operador es +=.'],
    remember: 'Usa += para sumar sobre el valor actual sin perderlo.'
  },
  {
    type: 'mc', concept: 'Encontrar el error (formato)',
    code:
`#include <stdio.h>

int main() {
    int x = 5;
    printf("%f", x);   // <-- algo está mal
    return 0;
}`,
    question: '¿Cuál es el error?',
    options: [
      'Falta declarar x.',
      'El especificador %f es para decimales; para un int debe ser %d.',
      'printf no existe en C.',
      'Falta multiplicar x por 1.',
      'El nombre de la variable debe ir entre comillas.'
    ],
    accept: ['b', '2', 'el especificador %f es para decimales; para un int debe ser %d.'],
    answer: 'b',
    hints: ['x es un int, pero %f espera un float/double.',
            '¿Qué especificador se usa para enteros?'],
    good: 'Relacionaste el tipo de la variable con su especificador en printf.',
    confuse: 'Cada tipo tiene su especificador: %d para int, %f para float/double, %c para char.',
    steps: ['x es int.', '%f es para flotantes → no corresponde.', 'Lo correcto es %d.'],
    remember: 'Empareja el especificador con el tipo: %d=int, %f=float/double, %c=char.'
  },
  {
    type: 'output', concept: 'Cadena de operaciones compuestas',
    code:
`#include <stdio.h>

int main() {
    int x = 4;
    x += 2;
    x *= 3;
    x -= 1;
    printf("%d", x);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['17'], answer: '17',
    hints: ['Ve línea por línea, arrastrando el valor.',
            'Después de x += 2, x vale 6; sigue desde ahí.'],
    good: 'Mantuviste el rastro del valor a través de varias operaciones.',
    confuse: 'Cada paso usa el resultado del paso anterior, no el valor inicial.',
    steps: ['x = 4.', 'x += 2 → 6.', 'x *= 3 → 18.', 'x -= 1 → 17.'],
    remember: 'Para predecir, lleva una "cuenta viva" del valor en cada línea.'
  },
  {
    type: 'output', concept: 'Módulo para paridad',
    code:
`#include <stdio.h>

int main() {
    int n = 9;
    printf("%d", n % 2);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['1'], answer: '1',
    hints: ['% 2 da el resto al dividir entre 2.',
            'Si es impar, el resto es 1; si es par, 0.'],
    good: 'Usaste % 2 como prueba de par/impar.',
    confuse: 'n % 2 vale 0 (par) o 1 (impar); 9 es impar → 1.',
    steps: ['9 / 2 = 4 y sobra 1.', '9 % 2 = 1.', 'Imprime 1.'],
    remember: 'n % 2 == 0 indica par; n % 2 == 1 indica impar.'
  },
  {
    type: 'output', concept: 'División real (double)',
    code:
`#include <stdio.h>

int main() {
    double r = 9.0 / 2;
    printf("%.1f", r);
    return 0;
}`,
    question: '¿Qué imprime?',
    accept: ['4.5', '4,5'], answer: '4.5',
    hints: ['Aquí 9.0 es un decimal (double), no un entero.',
            'Si UNO de los operandos es decimal, la división es real.'],
    good: 'Notaste que basta un operando decimal para que la división conserve decimales.',
    confuse: 'Distinto del 7/2 anterior: aquí 9.0 fuerza división real, por eso da 4.5 y no 4.',
    steps: ['9.0 es double.', '9.0 / 2 = 4.5 (división real).', 'Imprime 4.5.'],
    remember: 'Con un operando decimal (9.0), la división conserva la parte fraccionaria.'
  },
  {
    type: 'code', concept: 'Convertir lógica a código',
    code: '// (sin código previo)',
    question: 'Escribe en C: declara un entero llamado "puntos" con valor 0 y luego súmale 50.',
    accept: [], answer:
`int puntos = 0;
puntos += 50;   // también vale: puntos = puntos + 50;`,
    selfCheck: true,
    hints: ['Primero declara: tipo, nombre y valor inicial.',
            'Luego acumula 50 con += (o con puntos = puntos + 50).'],
    good: 'Declaraste el tipo y acumulaste el valor.',
    confuse: 'Recuerda terminar cada instrucción con ; y declarar el tipo (int).',
    steps: ['Declarar: int puntos = 0;', 'Sumar: puntos += 50;', 'puntos termina en 50.'],
    remember: 'Patrón base: declarar (tipo nombre = valor;) y luego modificar.'
  },
  {
    type: 'output', concept: 'Mini reto de juego (acumulador)',
    code:
`#include <stdio.h>

int main() {
    int vida = 100;
    int dano = 30;
    vida -= dano;       // recibe golpe
    vida -= dano;       // recibe otro golpe
    int pocion = 20;
    vida += pocion;     // se cura
    printf("%d", vida);
    return 0;
}`,
    question: '¿Con cuánta vida termina el jugador?',
    accept: ['60'], answer: '60',
    hints: ['Aplica cada golpe y luego la poción, en orden.',
            '100 menos dos golpes de 30, después suma 20.'],
    good: 'Modelaste vida como un acumulador que sube y baja por eventos.',
    confuse: 'Sigue el orden de los eventos: dos -=30 y luego +=20.',
    steps: ['vida = 100.', 'vida -= 30 → 70.', 'vida -= 30 → 40.', 'vida += 20 → 60.'],
    remember: 'En juegos, la vida es un acumulador: cada evento la modifica en orden.'
  },
];

/* =========================================================================
   Registro de contenido.
   Para añadir más: CONTENT.c[2] = [ ...20 ejercicios... ], etc.
   ========================================================================= */
const CONTENT = {
  c: { 1: C_LEVEL_1 },
  java: {}, js: {}, python: {}, php: {}, sql: {}, pseudo: {}, mix: {},
};

/* Indica si un (lenguaje, nivel) tiene los 20 ejercicios listos. */
function hasContent(lang, level) {
  return !!(CONTENT[lang] && CONTENT[lang][level] && CONTENT[lang][level].length > 0);
}
