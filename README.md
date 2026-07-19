# λ La Mazmorra del Código

Entrenador de **lógica de programación** en formato **RPG educativo** para web
mobile. El mentor **Logos** propone retos cortos, revisa el intento del jugador
y guía con pistas, explicaciones y simulaciones paso a paso.

La idea principal del sistema es que un jugador que ya conoce un lenguaje pueda
aprender otro comparando la **misma lógica con distinta sintaxis**. Por eso los
niveles de Java, JavaScript, Python y PHP incluyen comparaciones contra lenguajes
ya vistos cuando aplica.

## Estado actual

El juego ya funciona en navegador sin depender de base de datos.
La interfaz ya incluye una vista de **Ruta** para consultar rangos, temas
implementados y rutas pendientes desde el propio juego.

| Lenguaje | Estado | Niveles | Retos |
|----------|--------|---------|-------|
| C | Implementado | 1-32 | 640 |
| Java | Implementado | 1-32 | 640 |
| JavaScript | Implementado | 1-32 | 640 |
| Python | Implementado | 1-32 | 640 |
| PHP | Implementado | 1-32 | 640 |
| MySQL | Implementado | 1-32 | 640 |
| Pseudocódigo | Implementado | 1-32 | 640 |
| Retos mixtos | Planeado | - | - |

Total registrado actualmente: **7 lenguajes, 224 niveles, 4480 retos**.

> **Nota de calidad (importante).** No todo el contenido tiene el mismo nivel de
> elaboración. Hay que distinguir dos tipos:
>
> - **Hecho a mano y verificado** — C, Java, JavaScript, Python y PHP en
>   **niveles 1-16**. Siguen nuestro estilo: salida real, comparaciones de
>   sintaxis (`compare`), "En palabras simples" (`explica`), simulador de
>   recursividad y feedback específico. Probados con play-through en los 3 modos.
> - **Autogenerado (plantilla)** — niveles **17-32** de esos lenguajes, y
>   **MySQL** y **Pseudocódigo 1-32**. Se crean con un patrón fijo de 5 temas × 4
>   formatos (`output→fill→mc→code`). **Aún NO siguen nuestro estilo**: sin
>   comparaciones ni `explica`, con feedback de plantilla, distractores de
>   relleno, varias "salidas" que solo repiten un literal, y temas a veces
>   demasiado técnicos para un entrenador de lógica. Ver la sección
>   **"Reglas de calidad del contenido"**; este material debe rehacerse a mano
>   antes de considerarse terminado.

## Cómo jugar

1. Enciende Apache en XAMPP.
2. Abre:

   ```text
   http://localhost/juegoprogramacion/
   ```

3. El juego inicia en **C, Nivel 1, Ejercicio 1/20**.
4. Escribe tu respuesta o usa los botones de opciones, según la dificultad.

También puede abrirse `index.html` directo, aunque la ruta recomendada es por
Apache para mantener el entorno igual al despliegue local.

## Comandos

| Comando | Qué hace |
|---------|----------|
| `dame pista` | Muestra una pista gradual. |
| `explícalo` / `explicalo` | Muestra la solución explicada paso a paso. |
| `siguiente` | Pasa al siguiente ejercicio. |
| `anterior` | Regresa al ejercicio anterior. |
| `subir nivel` | Cambia al siguiente nivel. |
| `bajar nivel` | Cambia al nivel anterior. |
| `ruta` / `plan` | Abre la ruta de temas y rangos. |
| `modo examen` | Oculta ayudas durante el intento. |
| `modo entrenamiento` | Activa pistas y explicaciones. |

## Dificultad vs rango

El juego separa dos conceptos:

**Dificultad** indica cómo responde el jugador.

| Dificultad | Uso |
|------------|-----|
| Fácil | Opciones generadas. |
| Normal | Opciones con posible trampa y opción "Otra". |
| Medio | Respuesta escrita. |
| Difícil | Respuesta escrita sin pistas ni explicación. |

**Rango** indica el avance real de conocimiento.

| Rango | Enfoque |
|-------|---------|
| Aprendiz | Fundamentos de programación. |
| Programador Jr | Combinación de conceptos, depuración y estructuras más completas. |
| Programador Intermedio | Archivos, errores, módulos, web básica, JSON, datos externos. |
| Programador Senior | Seguridad aplicada, pruebas, arquitectura, rendimiento, autenticación y proyectos completos. |

El HUD del juego muestra el rango curricular actual. El panel **Ruta** muestra
los cuatro rangos y los temas planeados por lenguaje. El Modo RPG conserva sus
títulos/XP como capa separada y no bloqueante.

## Cómo se implementa un ejercicio según la dificultad

> Esta es la regla de oro al **escribir contenido**. El motor decide cómo se
> responde un ejercicio combinando su `type` con la dificultad elegida. Si el
> autor no respeta esto, la secuencia de respuestas se siente incoherente
> (a veces opciones, a veces texto, sin lógica).

**El `type` del ejercicio NO es el modo de respuesta.** El modo de respuesta lo
decide el motor así:

| `type` del ejercicio | Fácil | Normal | Medio | Difícil |
|----------------------|-------|--------|-------|---------|
| `output`, `value`, `fill`, `error` | 5 opciones generadas | 3 opciones + "Otra" (a veces la correcta no está) | Escribe la respuesta | Escribe (sin pistas) |
| `mc` | **Siempre opciones** | **Siempre opciones** | **Siempre opciones** | **Siempre opciones** |
| `code`, `explain` (`selfCheck:true`) | Textbox | Textbox | Textbox | Textbox (sin pistas) |

Consecuencias que el autor DEBE tener en cuenta:

1. **`mc` ignora la dificultad: siempre muestra botones.** Por eso, en Medio y
   Difícil (que prometen "escribe tu respuesta"), cada `mc` rompe esa promesa y
   aparecen botones. Úsalo con medida y **nunca en un patrón rígido** (p. ej. un
   `mc` cada 4 ejercicios): eso hace que la respuesta salte opciones/texto/código
   sin secuencia. Reserva `mc` para preguntas realmente conceptuales
   ("¿cuál afirmación es verdadera?"), no para todo.
2. **Para que Fácil/Normal funcionen, la respuesta debe ser un token corto.**
   `easyOptions()` y `normalOptions()` construyen distractores a partir de
   `answer`. Si la respuesta es larga o es código, marca el ejercicio como
   `selfCheck:true` (será textbox en todos los modos).
3. **`accept[]` debe incluir todas las formas válidas** (por ejemplo `"2 3"` y
   `"23"`, mayúsculas/minúsculas, con o sin punto final), porque en Medio/Difícil
   se compara el texto tecleado.
4. **La dificultad de la respuesta es distinta de la progresión del nivel.**
   Dentro de un nivel, la etiqueta sube 1-5 *Muy fácil*, 6-10 *Fácil*,
   11-15 *Medio*, 16-20 *Reto*. El contenido debe **escalar en ese orden**, no
   repetir un ciclo fijo de formatos.

### Secuencia recomendada dentro de un nivel (20 ejercicios)

- Mayoría `output` / `value` / `fill` (dejan que la dificultad haga su trabajo).
- 2-4 `mc` como máximo, repartidos (no en posiciones fijas), para conceptos.
- 1-3 `code` (`selfCheck`) hacia el final, como retos de escribir.
- Dificultad creciente del 1 al 20, no un patrón mecánico `output→fill→mc→code`.

## Reglas de calidad del contenido (nuestro estilo)

Un ejercicio "de los nuestros" cumple:

- **Salida real:** un `output`/`value` debe poder *calcularse* siguiendo el
  código. No vale imprimir un literal y preguntar "¿qué imprime?" (eso solo es
  leer una cadena, no razonar lógica).
- **Distractores creíbles:** en `mc`, las opciones incorrectas deben ser errores
  *plausibles* (confusiones comunes). Nada de opciones absurdas tipo
  "solo cambia el color de la interfaz".
- **Comparación de sintaxis:** cuando aplique, incluir
  `compare:{ note, langs:[{id,code}] }` ("misma lógica, otra sintaxis"). Si el
  tema es exclusivo del lenguaje, `compare:{ note }` sin `langs` pinta el panel
  verde **🆕 Exclusivo**.
- **"En palabras simples":** en lo distintivo, añadir `explica` (texto breve no
  técnico que aparece arriba de "Recuerda").
- **Feedback específico, no plantilla:** `hints` graduales, `good`, `confuse`,
  `steps` y `remember` redactados para *ese* ejercicio, no genéricos.
- **Enfoque lógica primero:** el tema debe seguir siendo aprendible por un
  principiante. Si una mecánica del lenguaje (p. ej. `malloc`, `PDO`, `fetch`)
  ya es de uso avanzado, se introduce con cuidado y siempre desde la lógica.

## Niveles implementados

Los niveles 1-32 existen para C, Java, JavaScript, Python y PHP. Cada uno tiene
20 ejercicios.

| Nivel | Tema | Rango sugerido |
|-------|------|----------------|
| 1 | Variables, tipos de datos y asignaciones | Aprendiz |
| 2 | Condicionales | Aprendiz |
| 3 | Ciclos básicos | Aprendiz |
| 4 | Control de flujo | Aprendiz |
| 5 | Arrays y recorridos | Aprendiz |
| 6 | Funciones | Aprendiz |
| 7 | Combinaciones básicas | Aprendiz |
| 8 | Problemas tipo juego | Aprendiz |
| 9 | Depuración | Programador Jr |
| 10 | Retos integradores | Programador Jr |
| 11 | Recursividad | Programador Jr |
| 12 | `switch` / `case` | Programador Jr |
| 13 | Cadenas / strings | Programador Jr |
| 14 | Punteros, referencias o equivalentes por lenguaje | Programador Jr |
| 15 | Matrices / arrays 2D | Programador Jr |
| 16 | Structs, objetos simples o equivalentes por lenguaje | Programador Jr |
| 17 | Ordenar y buscar | Aprendiz (cierre) — hecho a mano · C/Java/JS/Python/PHP |
| 18 | Casos borde y robustez | Aprendiz (cierre) — hecho a mano · C/Java/JS/Python/PHP |
| 19 | Mini-proyecto integrador | Aprendiz (cierre) — hecho a mano · C/Java/JS/Python/PHP |
| 20 | Reto final del Aprendiz | Aprendiz (cierre) — hecho a mano · C/Java/JS/Python/PHP |
| 21 | Integración con datos externos | Programador Intermedio |
| 22 | Archivos y proyecto aplicado | Programador Intermedio |
| 23 | Persistencia con base de datos | Programador Intermedio |
| 24 | Seguridad y robustez | Programador Intermedio |
| 25 | Seguridad aplicada | Programador Senior |
| 26 | Pruebas y calidad | Programador Senior |
| 27 | Arquitectura y organización | Programador Senior |
| 28 | Rendimiento y optimización | Programador Senior |
| 29 | Autenticación y permisos | Programador Senior |
| 30 | Patrones y mantenibilidad | Programador Senior |
| 31 | Concurrencia y asincronía avanzada | Programador Senior |
| 32 | Proyecto final senior | Programador Senior |

## Ruta implementada

Las etapas **Programador Intermedio** y **Programador Senior** ya están
implementadas como niveles 17-32 para C, Java, JavaScript, Python y PHP.
MySQL está implementado como ruta completa 1-32 de ejercicios de consultas,
modelo de datos, seguridad y rendimiento. Pseudocódigo está implementado como
ruta completa 1-32 para practicar lógica antes de comparar sintaxis entre
lenguajes. El panel **Ruta** sigue sirviendo como mapa curricular y también
muestra la ruta pendiente de Retos mixtos.

### C

| Nivel | Tema |
|----------------|------|
| 17 | Entrada del usuario con `scanf`, `fgets` y validación básica. |
| 18 | Archivos con `fopen`, `fgets`, `fprintf` y `fclose`. |
| 19 | Memoria dinámica con `malloc`, `calloc`, `realloc` y `free`. |
| 20 | Modularización con `.h`, múltiples `.c`, `typedef` y `enum`. |
| 21 | Errores comunes de memoria: punteros nulos, límites y memoria liberada. |
| 22 | Proyecto integrador en C: inventario, ranking o sistema simple por consola. |
| 23 | Persistencia estructurada: registros, SQL como texto y parámetros conceptuales. |
| 24 | Seguridad y robustez: buffers, validación, errores y mensajes seguros. |
| 25 | Seguridad aplicada: límites, sanitización, errores y defensa de memoria. |
| 26 | Pruebas en C: asserts, casos borde, contratos y pruebas de funciones. |
| 27 | Arquitectura en C: módulos, capas, interfaces y separación de responsabilidades. |
| 28 | Rendimiento: complejidad, memoria, buffers, medición y optimización. |
| 29 | Autenticación conceptual: tokens, hashes, permisos y sesiones simuladas. |
| 30 | Patrones en C: callbacks, tablas de funciones, estado y estrategias. |
| 31 | Concurrencia conceptual: procesos, estados compartidos, locks y carreras. |
| 32 | Proyecto final senior en C: diseño, seguridad, pruebas y persistencia. |

### Java

| Nivel | Tema |
|----------------|------|
| 17 | Clases, objetos y constructores. |
| 18 | Encapsulamiento: `private`, getters, setters y métodos. |
| 19 | Colecciones: `ArrayList`, `HashMap` y recorridos. |
| 20 | Excepciones con `try`, `catch`, `finally` y `throw`. |
| 21 | Archivos, paquetes e `imports`. |
| 22 | Proyecto integrador Java: gestor de jugadores, productos o tareas. |
| 23 | Persistencia con JDBC: URL, `PreparedStatement`, parámetros y ejecución. |
| 24 | Seguridad y robustez: validación, contraseñas, `equals`, `final` y errores seguros. |
| 25 | Seguridad aplicada: validación, hashing, manejo de secretos y errores seguros. |
| 26 | Pruebas con estilo JUnit: asserts, casos borde, mocks conceptuales y cobertura. |
| 27 | Arquitectura: capas, servicios, repositorios, DTOs y paquetes. |
| 28 | Rendimiento: colecciones, complejidad, streams y medición. |
| 29 | Autenticación y permisos: usuarios, roles, sesiones y tokens. |
| 30 | Patrones: Strategy, Factory, Repository, Builder e inyección de dependencias. |
| 31 | Concurrencia: threads, synchronized, ExecutorService y estados compartidos. |
| 32 | Proyecto final senior Java: arquitectura, pruebas, seguridad y persistencia. |

### JavaScript

| Nivel | Tema |
|----------------|------|
| 17 | DOM: seleccionar elementos, cambiar texto y clases. |
| 18 | Eventos: `click`, `input`, `submit` y flujo de una interfaz. |
| 19 | Arrays modernos: `map`, `filter`, `reduce`, `find`. |
| 20 | JSON, `localStorage` y persistencia en navegador. |
| 21 | Promesas, `fetch` y `async` / `await`. |
| 22 | Proyecto integrador JS: mini app interactiva con estado local. |
| 23 | Persistencia vía API: `POST` JSON, headers, body y respuesta HTTP. |
| 24 | Seguridad y robustez en frontend: XSS, validación, `try/catch` y secretos. |
| 25 | Seguridad frontend: XSS, CSRF conceptual, tokens, sanitización y CSP. |
| 26 | Pruebas JS: unitarias, integración DOM, mocks y casos borde. |
| 27 | Arquitectura frontend: módulos, estado, servicios, componentes y eventos. |
| 28 | Rendimiento: debounce, throttle, memoización, DOM eficiente y carga diferida. |
| 29 | Autenticación web: login, roles, tokens, sesiones y guards. |
| 30 | Patrones JS: módulos, pub/sub, factory, adapter y state. |
| 31 | Asincronía avanzada: Promise.all, abort, colas, retries y concurrencia. |
| 32 | Proyecto final senior JS: app modular, segura, probada y persistente. |

### Python

| Nivel | Tema |
|----------------|------|
| 17 | Diccionarios, `sets` y tuplas. |
| 18 | List comprehensions y transformaciones de datos. |
| 19 | Manejo de archivos con `open`, `with`, lectura y escritura. |
| 20 | Excepciones con `try`, `except`, `else` y `finally`. |
| 21 | Módulos, `imports` y funciones con parámetros opcionales. |
| 22 | Proyecto integrador Python: procesador de datos o juego por consola. |
| 23 | Persistencia con `sqlite3`: conexión, cursor, `execute`, `commit` y parámetros. |
| 24 | Seguridad y robustez: tipos, limpieza, secretos, errores y `asserts`. |
| 25 | Seguridad aplicada: validación, secretos, hashing, permisos y errores seguros. |
| 26 | Pruebas Python: unittest/pytest conceptual, asserts, fixtures y mocks. |
| 27 | Arquitectura: paquetes, servicios, repositorios, configuración y capas. |
| 28 | Rendimiento: generadores, complejidad, caching, profiling y memoria. |
| 29 | Autenticación: hashes, tokens, roles, permisos y sesiones conceptuales. |
| 30 | Patrones Python: dataclasses, context managers, strategy y dependency injection. |
| 31 | Concurrencia y asincronía: asyncio, tasks, locks, queues y timeouts. |
| 32 | Proyecto final senior Python: CLI/API pequeña, pruebas, seguridad y persistencia. |

### PHP

PHP debe avanzar hacia su uso natural: web y servidor.

| Nivel | Tema |
|----------------|------|
| 17 | Rutas y paths: `__DIR__`, rutas relativas, `include` y `require`. |
| 18 | Formularios con `$_GET` y `$_POST`. |
| 19 | Validación y sanitización básica de datos recibidos. |
| 20 | Sesiones y cookies: `session_start`, `$_SESSION`, `$_COOKIE`. |
| 21 | APIs JSON: `php://input`, `json_decode`, `json_encode` y headers. |
| 22 | Archivos y uploads: `$_FILES`, rutas de destino y validaciones. |
| 23 | PDO/MySQL para guardar progreso del jugador. |
| 24 | Seguridad básica: escape de salida, passwords y errores comunes. |
| 25 | Seguridad web PHP: XSS, CSRF, validación, headers y manejo de errores. |
| 26 | Pruebas PHP: assertions, casos borde, servicios puros y mocks conceptuales. |
| 27 | Arquitectura PHP: front controller, rutas, controladores, servicios y vistas. |
| 28 | Rendimiento: consultas, caching, paginación, includes y carga eficiente. |
| 29 | Autenticación y permisos: login, password_hash, sesiones, roles y middleware. |
| 30 | Patrones PHP: Repository, Service, DTO, Factory y validadores. |
| 31 | Procesos y asincronía web: jobs, colas, locks, timeouts y reintentos. |
| 32 | Proyecto final senior PHP: mini API segura con sesiones, PDO y pruebas. |

### MySQL

MySQL se implementa como contenido educativo dentro del juego. No conecta con
una base real: las consultas se practican y se autoevalúan en navegador.

| Nivel | Tema |
|----------------|------|
| 1 | Tablas, filas, columnas, tipos básicos y estructura de una base MySQL. |
| 2 | `SELECT`, `WHERE`, operadores de comparación y condiciones compuestas. |
| 3 | `ORDER BY`, `LIMIT`, `BETWEEN`, `IN` y filtros combinados. |
| 4 | `INSERT`, `UPDATE`, `DELETE`, `SET` y modificaciones seguras. |
| 5 | `PRIMARY KEY`, `AUTO_INCREMENT`, `FOREIGN KEY`, `NOT NULL` y `UNIQUE`. |
| 6 | `INNER JOIN`, `LEFT JOIN`, alias, `ON` y cruces con filtros. |
| 7 | `COUNT`, `SUM`, `AVG`, `GROUP BY` y `HAVING`. |
| 8 | Consultas para progreso del jugador: XP, niveles, rankings y logros. |
| 9 | Depuración de consultas: sintaxis, columnas ambiguas, `WHERE` y `NULL`. |
| 10 | Consultas integradoras con filtros, `JOIN`, reportes, grupos y subconsultas simples. |
| 11 | Subconsultas: `IN`, `EXISTS`, valores escalares, tablas derivadas y correlación. |
| 12 | `CASE WHEN`, `ELSE`, alias, orden personalizado y agregación condicional. |
| 13 | Funciones de texto: `CONCAT`, `LOWER`, `UPPER`, `LIKE` y `SUBSTRING`. |
| 14 | Índices: `CREATE INDEX`, índices compuestos, `EXPLAIN`, cobertura y eliminación. |
| 15 | Relaciones muchos a muchos con tablas puente, llaves compuestas y `JOIN` triple. |
| 16 | Vistas y objetos simples: `CREATE VIEW`, `OR REPLACE`, `DROP` y consultas reutilizables. |
| 17 | Fechas y entorno: `NOW`, `DATE_ADD`, `TIMESTAMPDIFF`, `DATE_FORMAT` y variables MySQL. |
| 18 | Parámetros y formularios web: placeholders, paginación, filtros y orden seguro. |
| 19 | Validación de datos con constraints, `ENUM`, `DEFAULT`, `CHECK` y reglas de dominio. |
| 20 | Transacciones: `START TRANSACTION`, `COMMIT`, `ROLLBACK`, `SAVEPOINT` y `ROW_COUNT`. |
| 21 | Datos externos y JSON: `LOAD DATA`, exportación, `JSON_EXTRACT`, `JSON_OBJECT` y `JSON_TABLE`. |
| 22 | Proyecto aplicado: usuarios, inventario, misiones, ranking y auditoría. |
| 23 | MySQL con PHP/PDO: DSN, `prepare`, `bindValue`, `execute` y `fetchAll`. |
| 24 | Seguridad SQL: consultas preparadas, privilegios mínimos, errores y robustez. |
| 25 | Seguridad aplicada: inyección SQL, hashes, permisos, auditoría y respaldos. |
| 26 | Pruebas de consultas: seed data, resultados esperados, rollback y pruebas de rendimiento. |
| 27 | Diseño de esquemas y capas: normalización, migraciones, repositorios y constraints. |
| 28 | Rendimiento: `EXPLAIN`, selectividad, índices, keyset pagination y cache de aplicación. |
| 29 | Usuarios, roles y permisos: `CREATE USER`, `GRANT`, `REVOKE`, `SHOW GRANTS` y roles. |
| 30 | Patrones de acceso a datos: Repository, Unit of Work, read model, soft delete y auditoría. |
| 31 | Bloqueos y concurrencia: `FOR UPDATE`, aislamientos, deadlocks, reintentos y versionado. |
| 32 | Proyecto final MySQL: esquema, CRUD, reportes, seguridad, backup y entrega. |

### Pseudocódigo

Pseudocódigo se implementa como puente entre lenguajes. La meta es entender el
algoritmo sin pelear primero con llaves, punto y coma, indentación o símbolos
propios de cada lenguaje.

| Nivel | Tema |
|----------------|------|
| 1 | Variables, asignaciones, tipos conceptuales y acumuladores. |
| 2 | Condicionales: `SI`, `SINO`, comparadores y condiciones compuestas. |
| 3 | Ciclos: `MIENTRAS`, `PARA`, `REPETIR` y control de contadores. |
| 4 | Arreglos, índices, recorridos, búsquedas y acumulación. |
| 5 | Funciones, procedimientos, parámetros, retorno y reutilización. |
| 6 | Trazas de ejecución: tabla de variables, orden de instrucciones y salida. |
| 7 | Algoritmos clásicos: máximo, mínimo, promedio, conteo y búsqueda lineal. |
| 8 | Traducción de pseudocódigo a C, JavaScript, Python y PHP. |
| 9 | Depuración de pseudocódigo: variables no inicializadas, límites y condiciones incorrectas. |
| 10 | Retos integradores con decisiones, ciclos, funciones y arreglos. |
| 11 | Recursividad: caso base, caso recursivo, pila y retorno. |
| 12 | Selección múltiple: `SEGUN`, casos, defecto y equivalencia con `if/else`. |
| 13 | Cadenas: longitud, concatenación, recorrido, búsqueda y normalización. |
| 14 | Referencias conceptuales: paso por valor, paso por referencia y efectos laterales. |
| 15 | Matrices: filas, columnas, recorridos anidados, diagonales y tablas. |
| 16 | Registros y estructuras: campos, listas de registros y operaciones CRUD conceptuales. |
| 17 | Entrada, salida, menús, rutas conceptuales y flujo de programa. |
| 18 | Validación de entrada: rangos, reintentos, errores y mensajes claros. |
| 19 | Estructuras abstractas: pila, cola, conjunto, mapa y lista enlazada conceptual. |
| 20 | Errores y casos borde: vacío, nulo, división por cero y límites. |
| 21 | Datos externos conceptuales: leer registros, parsear datos y producir reportes. |
| 22 | Proyecto aplicado: inventario, ranking, agenda, carrito o juego simple. |
| 23 | Persistencia conceptual: guardar, cargar, actualizar y consultar datos. |
| 24 | Robustez: precondiciones, postcondiciones, invariantes y validación defensiva. |
| 25 | Seguridad lógica: permisos, sanitización conceptual, secretos y flujos seguros. |
| 26 | Pruebas de escritorio: casos, resultados esperados, regresión y cobertura. |
| 27 | Diseño modular: capas, servicios, repositorios conceptuales y contratos. |
| 28 | Complejidad: `O(1)`, `O(n)`, `O(n^2)`, optimización y medición conceptual. |
| 29 | Reglas de negocio: roles, permisos, estados, transiciones y restricciones. |
| 30 | Patrones algorítmicos: estrategia, fábrica conceptual, adaptador, estado y pipeline. |
| 31 | Concurrencia conceptual: tareas, colas, bloqueos, carreras y reintentos. |
| 32 | Proyecto final: algoritmo completo, pruebas, robustez, seguridad y entrega. |

## Lenguajes pendientes

### Retos mixtos

Plan recomendado:

| Nivel | Tema |
|-------|------|
| 1 | Elegir el lenguaje correcto para el fragmento. |
| 2 | Misma lógica, varias sintaxis. |
| 3 | Depuración comparativa. |
| 4 | Retos de conversión entre lenguajes. |
| 5 | Mini proyectos con varias piezas. |

## Estructura del proyecto

```text
juegoprogramacion/
├─ index.html          - interfaz principal
├─ css/styles.css      - diseño RPG, responsive y animaciones
├─ js/exercises.js     - registro base de lenguajes, niveles y C nivel 1
│                        también contiene rangos curriculares y ruta futura
├─ js/intermediate-levels.js - niveles 17-24 generados para C, Java, JS, Python y PHP
├─ js/senior-levels.js - niveles 25-32 generados para C, Java, JS, Python y PHP
├─ js/mysql-levels.js - niveles 1-32 generados para MySQL
├─ js/pseudo-levels.js - niveles 1-32 generados para Pseudocódigo
├─ js/*-level*.js      - contenido por lenguaje y nivel
├─ js/checker.js       - verificación flexible de respuestas
├─ js/game.js          - motor, comandos, HUD, modos y capa RPG
├─ js/simulator.js     - simulador paso a paso
├─ db/schema.sql       - esquema MySQL preparado para persistencia
└─ api/                - endpoints PHP opcionales para progreso
```

## Persistencia MySQL

Los ejercicios de MySQL ya existen dentro del juego como contenido educativo.
La persistencia MySQL real sigue pensada para registrar el progreso del jugador
más adelante. Por ahora el juego funciona con `localStorage`, y la base de
datos no es necesaria para jugar ni para completar los retos de MySQL.

Cuando se quiera activar la persistencia en servidor:

```bash
C:\xampp\mysql\bin\mysql.exe -u root -p < db/schema.sql
```

Los endpoints leen credenciales desde variables de entorno:

```text
MAZMORRA_DB_HOST=127.0.0.1
MAZMORRA_DB_NAME=mazmorra
MAZMORRA_DB_USER=root
MAZMORRA_DB_PASS=tu_password_local
```

Endpoints preparados:

| Endpoint | Uso |
|----------|-----|
| `GET api/progress.php?player=NombreJugador` | Cargar progreso. |
| `POST api/progress.php` | Guardar progreso. |

## Cómo agregar contenido

Cada nivel debe tener 20 ejercicios. El formato general de un ejercicio es:

```js
{
  type: 'output',                 // output | value | fill | error | mc | code | explain
  concept: 'Variables y suma',
  code: '...',
  question: '¿Qué imprime?',
  accept: ['8'],                  // TODAS las formas válidas del texto
  answer: '8',                    // respuesta corta -> permite opciones en Fácil
  hints: ['Primera pista', 'Segunda pista'],  // graduales y específicas
  good: 'Qué hizo bien el jugador.',
  confuse: 'Qué pudo confundirlo.',
  steps: ['Paso 1', 'Paso 2'],
  remember: 'Idea clave para recordar.',

  // --- Campos de nuestro estilo (opcionales pero esperados cuando aplican) ---
  explica: 'En palabras simples: ... (aparece arriba de "Recuerda").',
  compare: {                      // "misma lógica, otra sintaxis"
    note: 'Cómo se ve esta lógica en otros lenguajes.',
    langs: [ { id: 'python', code: 'print(8)' }, { id: 'js', code: 'console.log(8)' } ]
    // compare: { note: '...' } SIN langs  -> pinta el panel verde "🆕 Exclusivo"
  },
  // options: ['...']             // SOLO para type:'mc'; distractores PLAUSIBLES
  // sim: { lines:[...], steps:[{l,s,n,o}] }  // simulador paso a paso (recursión/ciclos)
}
```

Para `mc`, las opciones incorrectas deben ser **errores creíbles**, no relleno.
Para que **Fácil/Normal** generen buenas opciones, `answer` debe ser un token
corto; si la respuesta es larga o es código, usa `selfCheck:true`.

Para registrar un nuevo nivel:

```js
CONTENT.php[33] = [
  // 20 ejercicios
];
```

Si el ejercicio no puede verificarse automáticamente, se marca como
autoevaluable:

```js
{
  type: 'code',
  selfCheck: true,
  answer: 'Solución modelo...'
}
```

## Implementado nuevo en esta etapa

Esta etapa agrega la ruta curricular dentro del juego y deja registrado el
estado actual del proyecto:

- C, Java, JavaScript, Python, PHP, MySQL y Pseudocódigo están implementados
  como rutas completas hasta nivel 32.
- Se agregaron niveles jugables 17-24 para C, Java, JavaScript, Python y PHP,
  con 20 retos por nivel.
- Se agregaron niveles jugables 25-32 para C, Java, JavaScript, Python y PHP,
  con 20 retos por nivel y enfoque Programador Senior.
- Se agregaron niveles jugables 1-32 para MySQL, con 20 retos por nivel y
  enfoque de consultas, modelo de datos, seguridad, rendimiento y proyecto final.
- Se agregaron niveles jugables 1-32 para Pseudocódigo, con 20 retos por nivel
  y enfoque de lógica, trazas, traducción, robustez y diseño algorítmico.
- El HUD muestra el rango de conocimiento actual: Aprendiz, Programador Jr,
  Programador Intermedio o Programador Senior.
- La dificultad queda separada del rango de conocimiento dentro de la interfaz.
- El botón **Ruta** muestra temas implementados y pendientes por lenguaje.
- El mapa de niveles muestra el rango sugerido de cada nivel y enlaza a la ruta.
- El plan de continuidad queda definido para los lenguajes ya implementados.
- Retos mixtos queda documentado como ruta pendiente.
- MySQL de persistencia queda descrito como trabajo futuro solo para guardar
  progreso del jugador.
