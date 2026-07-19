/* =========================================================================
   LA MAZMORRA DEL CODIGO - MYSQL (NIVELES 1-32)
   -------------------------------------------------------------------------
   Contenido jugable de MySQL. No conecta con una base de datos real: son
   ejercicios de sintaxis, lectura, diseno y buenas practicas dentro del juego.
   Cada nivel se genera con 5 conceptos x 4 ejercicios = 20 retos.
   ========================================================================= */

(function registerMySqlLevels() {
  if (typeof CONTENT === 'undefined') return;
  if (!CONTENT.sql) CONTENT.sql = {};

  function t(label, token, result, model, desc) {
    return { label, token, result, model, desc };
  }

  const LEVELS = {
    1: {
      title: 'Tablas y tipos de datos',
      topics: [
        t('crear una base de datos', 'CREATE DATABASE', 'mazmorra', 'CREATE DATABASE mazmorra;', 'Crea el contenedor principal de tablas.'),
        t('elegir una base de datos', 'USE', 'mazmorra', 'USE mazmorra;', 'Selecciona la base que recibira las consultas.'),
        t('crear una tabla', 'CREATE TABLE', 'jugadores', 'CREATE TABLE jugadores (id INT PRIMARY KEY, nombre VARCHAR(40));', 'Define columnas y tipos para guardar filas.'),
        t('guardar numeros enteros', 'INT', '120', 'CREATE TABLE inventario (cantidad INT);', 'Usa enteros para conteos, niveles o cantidades.'),
        t('guardar texto corto', 'VARCHAR', 'Ada', 'CREATE TABLE jugadores (nombre VARCHAR(40));', 'Usa texto variable para nombres y etiquetas.'),
      ],
    },
    2: {
      title: 'SELECT, WHERE y operadores',
      topics: [
        t('leer columnas', 'SELECT', 'Ada', 'SELECT nombre FROM jugadores;', 'SELECT indica que datos se quieren leer.'),
        t('filtrar filas', 'WHERE', 'nivel 7', 'SELECT nombre FROM jugadores WHERE nivel = 7;', 'WHERE deja pasar solo las filas que cumplen una condicion.'),
        t('comparar valores', '>=', 'veteranos', 'SELECT nombre FROM jugadores WHERE nivel >= 10;', 'Los operadores comparan columnas contra valores.'),
        t('combinar condiciones', 'AND', 'activo y fuerte', 'SELECT nombre FROM jugadores WHERE activo = 1 AND nivel >= 5;', 'AND exige que dos condiciones sean verdaderas.'),
        t('aceptar alternativas', 'OR', 'mago o arquero', 'SELECT nombre FROM jugadores WHERE clase = "mago" OR clase = "arquero";', 'OR acepta una condicion u otra.'),
      ],
    },
    3: {
      title: 'ORDER BY, LIMIT y filtros',
      topics: [
        t('ordenar resultados', 'ORDER BY', 'ordenado', 'SELECT nombre, xp FROM jugadores ORDER BY xp;', 'ORDER BY define el orden de las filas.'),
        t('orden descendente', 'DESC', 'mayor primero', 'SELECT nombre, xp FROM jugadores ORDER BY xp DESC;', 'DESC pone primero los valores mas altos.'),
        t('limitar cantidad', 'LIMIT', '3 filas', 'SELECT nombre FROM jugadores ORDER BY xp DESC LIMIT 3;', 'LIMIT corta el resultado a pocas filas.'),
        t('rango cerrado', 'BETWEEN', 'niveles 3 a 8', 'SELECT nombre FROM jugadores WHERE nivel BETWEEN 3 AND 8;', 'BETWEEN incluye los extremos del rango.'),
        t('lista de valores', 'IN', 'clases elegidas', 'SELECT nombre FROM jugadores WHERE clase IN ("mago", "arquero");', 'IN compara contra una lista permitida.'),
      ],
    },
    4: {
      title: 'INSERT, UPDATE y DELETE',
      topics: [
        t('insertar una fila', 'INSERT INTO', 'fila nueva', 'INSERT INTO jugadores (nombre, nivel) VALUES ("Ada", 1);', 'INSERT agrega datos a una tabla.'),
        t('dar valores', 'VALUES', 'Ada nivel 1', 'INSERT INTO jugadores (nombre, nivel) VALUES ("Ada", 1);', 'VALUES contiene los datos de la fila nueva.'),
        t('modificar filas', 'UPDATE', 'nivel actualizado', 'UPDATE jugadores SET nivel = 2 WHERE id = 1;', 'UPDATE cambia datos existentes.'),
        t('asignar nuevo valor', 'SET', 'xp cambiado', 'UPDATE jugadores SET xp = xp + 50 WHERE id = 1;', 'SET indica que columnas cambian y con que valor.'),
        t('eliminar con cuidado', 'DELETE', 'fila eliminada', 'DELETE FROM jugadores WHERE id = 9;', 'DELETE borra filas; debe usarse con filtro.'),
      ],
    },
    5: {
      title: 'Llaves y relaciones',
      topics: [
        t('identificar cada fila', 'PRIMARY KEY', 'id unico', 'CREATE TABLE jugadores (id INT PRIMARY KEY, nombre VARCHAR(40));', 'La llave primaria identifica una fila sin ambiguedad.'),
        t('generar id automatico', 'AUTO_INCREMENT', 'id automatico', 'CREATE TABLE jugadores (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(40));', 'AUTO_INCREMENT crea el siguiente id automaticamente.'),
        t('relacionar tablas', 'FOREIGN KEY', 'relacion', 'CREATE TABLE progreso (jugador_id INT, FOREIGN KEY (jugador_id) REFERENCES jugadores(id));', 'Una llave foranea apunta a la llave primaria de otra tabla.'),
        t('obligar datos', 'NOT NULL', 'dato requerido', 'CREATE TABLE jugadores (nombre VARCHAR(40) NOT NULL);', 'NOT NULL evita guardar una fila sin ese dato.'),
        t('evitar duplicados', 'UNIQUE', 'correo unico', 'CREATE TABLE usuarios (email VARCHAR(120) UNIQUE);', 'UNIQUE impide repetir un valor en una columna.'),
      ],
    },
    6: {
      title: 'JOIN basico',
      topics: [
        t('unir coincidencias', 'INNER JOIN', 'coinciden', 'SELECT j.nombre, p.nivel FROM jugadores j INNER JOIN progreso p ON p.jugador_id = j.id;', 'INNER JOIN trae filas con pareja en ambas tablas.'),
        t('condicion de union', 'ON', 'id conectado', 'SELECT j.nombre FROM jugadores j JOIN progreso p ON p.jugador_id = j.id;', 'ON dice como se conectan las tablas.'),
        t('alias de tabla', 'AS', 'j', 'SELECT j.nombre FROM jugadores AS j;', 'Un alias acorta nombres largos en una consulta.'),
        t('conservar izquierda', 'LEFT JOIN', 'todos los jugadores', 'SELECT j.nombre, p.nivel FROM jugadores j LEFT JOIN progreso p ON p.jugador_id = j.id;', 'LEFT JOIN conserva las filas de la tabla izquierda.'),
        t('filtrar despues del join', 'WHERE', 'activos unidos', 'SELECT j.nombre FROM jugadores j JOIN progreso p ON p.jugador_id = j.id WHERE j.activo = 1;', 'WHERE tambien filtra resultados unidos.'),
      ],
    },
    7: {
      title: 'Agregaciones y GROUP BY',
      topics: [
        t('contar filas', 'COUNT', '4', 'SELECT COUNT(*) FROM jugadores;', 'COUNT cuenta filas o valores.'),
        t('sumar valores', 'SUM', '450', 'SELECT SUM(xp) FROM progreso;', 'SUM acumula valores numericos.'),
        t('promediar valores', 'AVG', '75', 'SELECT AVG(oro) FROM jugadores;', 'AVG calcula el promedio.'),
        t('agrupar resultados', 'GROUP BY', 'por clase', 'SELECT clase, COUNT(*) FROM jugadores GROUP BY clase;', 'GROUP BY junta filas por una o mas columnas.'),
        t('filtrar grupos', 'HAVING', 'grupos grandes', 'SELECT clase, COUNT(*) FROM jugadores GROUP BY clase HAVING COUNT(*) >= 2;', 'HAVING filtra despues de agrupar.'),
      ],
    },
    8: {
      title: 'Consultas de progreso',
      topics: [
        t('leer experiencia', 'SELECT xp', '100 xp', 'SELECT xp FROM progreso WHERE jugador_id = 1;', 'Consulta el progreso guardado de un jugador.'),
        t('subir nivel', 'UPDATE nivel', 'nivel + 1', 'UPDATE progreso SET nivel = nivel + 1 WHERE jugador_id = 1;', 'Un avance puede guardarse con UPDATE.'),
        t('registrar logro', 'INSERT logro', 'logro nuevo', 'INSERT INTO logros (jugador_id, clave) VALUES (1, "nivel_1");', 'Los logros suelen guardarse como filas nuevas.'),
        t('ranking por xp', 'ORDER BY xp DESC', 'top xp', 'SELECT jugador_id, xp FROM progreso ORDER BY xp DESC LIMIT 10;', 'Un ranking ordena a los jugadores por puntuacion.'),
        t('contar niveles completos', 'COUNT completados', '8 niveles', 'SELECT COUNT(*) FROM niveles_completados WHERE jugador_id = 1;', 'Contar filas permite medir avance.'),
      ],
    },
    9: {
      title: 'Depuracion de consultas',
      topics: [
        t('cerrar sentencia', ';', 'sentencia cerrada', 'SELECT nombre FROM jugadores;', 'El punto y coma separa una sentencia de otra.'),
        t('nombrar columnas reales', 'Unknown column', 'columna incorrecta', 'SELECT nombre FROM jugadores;', 'Si la columna no existe, MySQL avisa que es desconocida.'),
        t('resolver ambiguedad', 'tabla.columna', 'sin ambiguedad', 'SELECT jugadores.id FROM jugadores JOIN progreso ON progreso.jugador_id = jugadores.id;', 'Prefijar la tabla evita columnas ambiguas.'),
        t('evitar borrar todo', 'WHERE', 'borrado seguro', 'DELETE FROM sesiones WHERE expirada = 1;', 'Un DELETE sin WHERE puede borrar demasiado.'),
        t('comparar nulos', 'IS NULL', 'sin fecha', 'SELECT nombre FROM jugadores WHERE ultimo_login IS NULL;', 'NULL se compara con IS NULL, no con = NULL.'),
      ],
    },
    10: {
      title: 'Consultas integradoras',
      topics: [
        t('filtro mas orden', 'WHERE + ORDER BY', 'activos ordenados', 'SELECT nombre FROM jugadores WHERE activo = 1 ORDER BY xp DESC;', 'Combina filtro y orden para reportes utiles.'),
        t('join mas conteo', 'JOIN + COUNT', 'logros por jugador', 'SELECT j.nombre, COUNT(l.id) FROM jugadores j LEFT JOIN logros l ON l.jugador_id = j.id GROUP BY j.id;', 'JOIN y COUNT crean resumenes por entidad.'),
        t('grupo con filtro', 'GROUP BY + HAVING', 'clases repetidas', 'SELECT clase, COUNT(*) FROM jugadores GROUP BY clase HAVING COUNT(*) > 1;', 'HAVING filtra resultados agregados.'),
        t('subconsulta simple', 'subquery', 'sobre promedio', 'SELECT nombre FROM jugadores WHERE xp > (SELECT AVG(xp) FROM jugadores);', 'Una subconsulta puede producir el valor de comparacion.'),
        t('reporte compacto', 'alias', 'total_xp', 'SELECT SUM(xp) AS total_xp FROM progreso;', 'Los alias hacen mas legible un reporte.'),
      ],
    },
    11: {
      title: 'Subconsultas',
      topics: [
        t('subconsulta con IN', 'IN (SELECT ...)', 'ids encontrados', 'SELECT nombre FROM jugadores WHERE id IN (SELECT jugador_id FROM logros);', 'IN acepta el conjunto producido por otra consulta.'),
        t('verificar existencia', 'EXISTS', 'tiene logro', 'SELECT nombre FROM jugadores j WHERE EXISTS (SELECT 1 FROM logros l WHERE l.jugador_id = j.id);', 'EXISTS pregunta si la subconsulta devuelve alguna fila.'),
        t('valor escalar', 'subconsulta escalar', 'promedio', 'SELECT nombre FROM jugadores WHERE xp > (SELECT AVG(xp) FROM jugadores);', 'Una subconsulta escalar devuelve un solo valor.'),
        t('tabla derivada', 'FROM (SELECT ...)', 'resumen temporal', 'SELECT clase, total FROM (SELECT clase, COUNT(*) AS total FROM jugadores GROUP BY clase) r;', 'Una tabla derivada vive solo durante la consulta.'),
        t('subconsulta correlacionada', 'correlacionada', 'depende de afuera', 'SELECT nombre FROM jugadores j WHERE xp > (SELECT AVG(xp) FROM jugadores WHERE clase = j.clase);', 'La subconsulta usa valores de la consulta externa.'),
      ],
    },
    12: {
      title: 'CASE y logica condicional',
      topics: [
        t('condicion por fila', 'CASE WHEN', 'categoria', 'SELECT nombre, CASE WHEN nivel >= 10 THEN "veterano" ELSE "nuevo" END AS categoria FROM jugadores;', 'CASE crea un valor calculado por condicion.'),
        t('rama alternativa', 'ELSE', 'nuevo', 'SELECT CASE WHEN xp >= 1000 THEN "pro" ELSE "nuevo" END AS rango FROM jugadores;', 'ELSE cubre lo que no cumple ningun WHEN.'),
        t('nombrar resultado', 'AS', 'rango', 'SELECT CASE WHEN nivel > 5 THEN "alto" ELSE "bajo" END AS rango FROM jugadores;', 'AS da nombre a la columna calculada.'),
        t('orden personalizado', 'ORDER BY CASE', 'orden manual', 'SELECT nombre FROM misiones ORDER BY CASE prioridad WHEN "alta" THEN 1 ELSE 2 END;', 'CASE permite ordenar por reglas propias.'),
        t('conteo condicional', 'SUM(CASE ...)', 'activos', 'SELECT SUM(CASE WHEN activo = 1 THEN 1 ELSE 0 END) AS activos FROM jugadores;', 'SUM con CASE cuenta solo lo que cumple una regla.'),
      ],
    },
    13: {
      title: 'Texto y funciones de cadena',
      topics: [
        t('unir texto', 'CONCAT', 'Ada#1', 'SELECT CONCAT(nombre, "#", id) FROM jugadores;', 'CONCAT une varios textos en uno.'),
        t('normalizar minusculas', 'LOWER', 'ada', 'SELECT LOWER(nombre) FROM jugadores;', 'LOWER ayuda a comparar o mostrar texto en minusculas.'),
        t('normalizar mayusculas', 'UPPER', 'ADA', 'SELECT UPPER(nombre) FROM jugadores;', 'UPPER convierte texto a mayusculas.'),
        t('buscar patrones', 'LIKE', 'A%', 'SELECT nombre FROM jugadores WHERE nombre LIKE "A%";', 'LIKE busca texto por patron.'),
        t('extraer parte', 'SUBSTRING', 'Ada', 'SELECT SUBSTRING("Ada-Lv1", 1, 3);', 'SUBSTRING toma una parte de una cadena.'),
      ],
    },
    14: {
      title: 'Indices y claves',
      topics: [
        t('crear indice', 'CREATE INDEX', 'indice creado', 'CREATE INDEX idx_jugadores_email ON jugadores(email);', 'Un indice acelera busquedas frecuentes.'),
        t('indice compuesto', 'INDEX (a, b)', 'dos columnas', 'CREATE INDEX idx_clase_nivel ON jugadores(clase, nivel);', 'Un indice compuesto usa mas de una columna.'),
        t('mirar plan', 'EXPLAIN', 'plan de consulta', 'EXPLAIN SELECT nombre FROM jugadores WHERE email = "a@demo.test";', 'EXPLAIN muestra como MySQL piensa ejecutar la consulta.'),
        t('indice de cobertura', 'covering index', 'sin leer tabla', 'CREATE INDEX idx_ranking ON jugadores(xp, nombre);', 'Un indice puede cubrir columnas usadas por una consulta.'),
        t('eliminar indice', 'DROP INDEX', 'indice eliminado', 'DROP INDEX idx_jugadores_email ON jugadores;', 'DROP INDEX quita un indice que ya no conviene.'),
      ],
    },
    15: {
      title: 'Relaciones muchos a muchos',
      topics: [
        t('tabla puente', 'tabla puente', 'jugador_mision', 'CREATE TABLE jugador_mision (jugador_id INT, mision_id INT);', 'Una tabla puente representa muchos a muchos.'),
        t('llave compuesta', 'PRIMARY KEY (a, b)', 'par unico', 'CREATE TABLE jugador_mision (jugador_id INT, mision_id INT, PRIMARY KEY (jugador_id, mision_id));', 'La llave compuesta evita repetir la misma relacion.'),
        t('join triple', 'JOIN triple', 'misiones de Ada', 'SELECT m.titulo FROM jugadores j JOIN jugador_mision jm ON jm.jugador_id = j.id JOIN misiones m ON m.id = jm.mision_id;', 'Tres tablas se unen pasando por la puente.'),
        t('insertar relacion', 'INSERT relacion', 'relacion nueva', 'INSERT INTO jugador_mision (jugador_id, mision_id) VALUES (1, 3);', 'Asignar una mision es insertar en la tabla puente.'),
        t('contar relaciones', 'COUNT + puente', 'total misiones', 'SELECT jugador_id, COUNT(*) FROM jugador_mision GROUP BY jugador_id;', 'La tabla puente tambien sirve para reportes.'),
      ],
    },
    16: {
      title: 'Vistas y objetos simples',
      topics: [
        t('crear una vista', 'CREATE VIEW', 'vista creada', 'CREATE VIEW ranking AS SELECT nombre, xp FROM jugadores ORDER BY xp DESC;', 'Una vista guarda una consulta reutilizable.'),
        t('consultar vista', 'SELECT FROM view', 'ranking', 'SELECT * FROM ranking LIMIT 5;', 'Una vista se consulta como si fuera una tabla.'),
        t('reemplazar vista', 'CREATE OR REPLACE VIEW', 'vista actualizada', 'CREATE OR REPLACE VIEW ranking AS SELECT nombre, nivel, xp FROM jugadores;', 'Permite actualizar la definicion de una vista.'),
        t('borrar vista', 'DROP VIEW', 'vista borrada', 'DROP VIEW ranking;', 'DROP VIEW elimina la vista, no necesariamente las tablas base.'),
        t('columna calculada', 'AS', 'xp_total', 'CREATE VIEW resumen AS SELECT jugador_id, SUM(xp) AS xp_total FROM progreso GROUP BY jugador_id;', 'Una vista puede nombrar calculos con alias.'),
      ],
    },
    17: {
      title: 'Fechas, entorno y rutas',
      topics: [
        t('fecha actual', 'NOW()', 'fecha actual', 'SELECT NOW();', 'NOW devuelve fecha y hora actual del servidor.'),
        t('sumar tiempo', 'DATE_ADD', 'mas 7 dias', 'SELECT DATE_ADD(NOW(), INTERVAL 7 DAY);', 'DATE_ADD calcula fechas futuras.'),
        t('diferencia de tiempo', 'TIMESTAMPDIFF', 'dias jugados', 'SELECT TIMESTAMPDIFF(DAY, creado_en, NOW()) FROM jugadores;', 'TIMESTAMPDIFF mide distancia entre fechas.'),
        t('formato de fecha', 'DATE_FORMAT', '2026-06', 'SELECT DATE_FORMAT(NOW(), "%Y-%m");', 'DATE_FORMAT muestra fechas con un formato elegido.'),
        t('version del servidor', '@@version', 'version mysql', 'SELECT @@version;', 'Las variables del servidor ayudan a diagnosticar entorno.'),
      ],
    },
    18: {
      title: 'Parametros y formularios web',
      topics: [
        t('placeholder posicional', '?', 'parametro', 'SELECT * FROM jugadores WHERE email = ?;', 'Un placeholder evita concatenar entrada del usuario.'),
        t('filtro de formulario', 'WHERE campo = ?', 'filtro seguro', 'SELECT * FROM jugadores WHERE clase = ?;', 'Un filtro web debe viajar como parametro.'),
        t('insert parametrizado', 'VALUES (?, ?)', 'insert seguro', 'INSERT INTO jugadores (nombre, email) VALUES (?, ?);', 'Los datos de POST deben entrar como parametros.'),
        t('orden permitido', 'whitelist', 'orden seguro', 'SELECT * FROM jugadores ORDER BY xp DESC;', 'El nombre de columna para ordenar debe elegirse de una lista permitida.'),
        t('paginacion', 'LIMIT ? OFFSET ?', 'pagina', 'SELECT * FROM jugadores ORDER BY id LIMIT ? OFFSET ?;', 'La paginacion corta resultados grandes.'),
      ],
    },
    19: {
      title: 'Validacion de datos',
      topics: [
        t('dato requerido', 'NOT NULL', 'requerido', 'CREATE TABLE usuarios (email VARCHAR(120) NOT NULL);', 'La base tambien puede rechazar datos incompletos.'),
        t('valor por defecto', 'DEFAULT', 'activo 1', 'CREATE TABLE usuarios (activo TINYINT DEFAULT 1);', 'DEFAULT llena un valor si no se envia.'),
        t('lista cerrada', 'ENUM', 'rol valido', 'CREATE TABLE usuarios (rol ENUM("admin", "jugador") NOT NULL);', 'ENUM limita valores a una lista.'),
        t('regla de dominio', 'CHECK', 'xp positivo', 'CREATE TABLE progreso (xp INT CHECK (xp >= 0));', 'CHECK expresa una regla sobre el valor.'),
        t('validar longitud', 'VARCHAR(120)', 'limite texto', 'CREATE TABLE usuarios (email VARCHAR(120));', 'El tamano de VARCHAR limita texto esperado.'),
      ],
    },
    20: {
      title: 'Transacciones y errores',
      topics: [
        t('iniciar transaccion', 'START TRANSACTION', 'transaccion abierta', 'START TRANSACTION;', 'Agrupa varios cambios como una sola operacion logica.'),
        t('confirmar cambios', 'COMMIT', 'cambios guardados', 'COMMIT;', 'COMMIT hace permanentes los cambios de la transaccion.'),
        t('deshacer cambios', 'ROLLBACK', 'cambios cancelados', 'ROLLBACK;', 'ROLLBACK revierte lo hecho desde el inicio o savepoint.'),
        t('punto intermedio', 'SAVEPOINT', 'punto creado', 'SAVEPOINT antes_del_pago;', 'SAVEPOINT permite volver a un punto dentro de la transaccion.'),
        t('filas afectadas', 'ROW_COUNT()', 'filas cambiadas', 'SELECT ROW_COUNT();', 'ROW_COUNT informa cuantas filas modifico la sentencia anterior.'),
      ],
    },
    21: {
      title: 'Datos externos y JSON',
      topics: [
        t('importar archivo', 'LOAD DATA', 'csv importado', 'LOAD DATA INFILE "jugadores.csv" INTO TABLE jugadores FIELDS TERMINATED BY ",";', 'LOAD DATA importa datos tabulares.'),
        t('exportar resultado', 'INTO OUTFILE', 'archivo exportado', 'SELECT * FROM ranking INTO OUTFILE "ranking.csv" FIELDS TERMINATED BY ",";', 'INTO OUTFILE escribe resultados en archivo del servidor.'),
        t('leer json', 'JSON_EXTRACT', 'nivel json', 'SELECT JSON_EXTRACT(perfil, "$.nivel") FROM jugadores;', 'JSON_EXTRACT lee una ruta dentro de un documento JSON.'),
        t('crear json', 'JSON_OBJECT', 'json creado', 'SELECT JSON_OBJECT("nombre", nombre, "xp", xp) FROM jugadores;', 'JSON_OBJECT construye un documento desde columnas.'),
        t('json como tabla', 'JSON_TABLE', 'filas desde json', 'SELECT * FROM JSON_TABLE("[1,2]", "$[*]" COLUMNS(valor INT PATH "$")) AS jt;', 'JSON_TABLE transforma JSON en filas consultables.'),
      ],
    },
    22: {
      title: 'Proyecto aplicado con consultas',
      topics: [
        t('tabla usuarios', 'usuarios', 'login listo', 'CREATE TABLE usuarios (id INT PRIMARY KEY, email VARCHAR(120) UNIQUE, password_hash VARCHAR(255));', 'Un proyecto suele iniciar por usuarios.'),
        t('inventario', 'inventario', 'items guardados', 'CREATE TABLE inventario (jugador_id INT, item_id INT, cantidad INT);', 'El inventario modela items por jugador.'),
        t('misiones', 'misiones', 'quests', 'CREATE TABLE misiones (id INT PRIMARY KEY, titulo VARCHAR(80), recompensa_xp INT);', 'Las misiones son catalogos consultables.'),
        t('ranking', 'ranking', 'top jugadores', 'SELECT jugador_id, xp FROM progreso ORDER BY xp DESC LIMIT 10;', 'El ranking sale de una consulta ordenada.'),
        t('auditoria', 'audit_log', 'evento registrado', 'INSERT INTO audit_log (usuario_id, accion) VALUES (1, "login");', 'Un log permite revisar acciones importantes.'),
      ],
    },
    23: {
      title: 'MySQL con PHP/PDO',
      topics: [
        t('cadena de conexion', 'DSN', 'mysql:host', '$dsn = "mysql:host=localhost;dbname=mazmorra;charset=utf8mb4";', 'El DSN describe host, base y charset.'),
        t('preparar consulta', 'prepare', 'consulta preparada', '$stmt = $pdo->prepare("SELECT * FROM jugadores WHERE email = ?");', 'prepare crea una sentencia parametrizable.'),
        t('vincular valor', 'bindValue', 'valor unido', '$stmt->bindValue(1, $email);', 'bindValue une un valor al placeholder.'),
        t('ejecutar consulta', 'execute', 'consulta ejecutada', '$stmt->execute([$email]);', 'execute manda la consulta preparada con sus parametros.'),
        t('leer resultados', 'fetchAll', 'filas leidas', '$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);', 'fetchAll obtiene las filas como arreglo.'),
      ],
    },
    24: {
      title: 'Seguridad SQL y robustez',
      topics: [
        t('consulta preparada', 'prepared statement', 'sin inyeccion', 'SELECT * FROM usuarios WHERE email = ?;', 'Los parametros separan datos de codigo SQL.'),
        t('minimo privilegio', 'GRANT SELECT', 'solo lectura', 'GRANT SELECT ON mazmorra.* TO "lector"@"localhost";', 'Cada usuario debe tener solo los permisos necesarios.'),
        t('no mostrar secretos', 'error generico', 'mensaje seguro', 'SELECT "No se pudo completar la operacion" AS mensaje;', 'Los errores hacia usuario no deben revelar detalles internos.'),
        t('evitar select todo', 'columnas explicitas', 'menos datos', 'SELECT id, nombre, xp FROM jugadores;', 'Pedir solo columnas necesarias reduce exposicion.'),
        t('validar identificadores', 'whitelist', 'columna permitida', 'SELECT id, nombre FROM jugadores ORDER BY xp DESC;', 'Los nombres de columnas no se parametrizan: se validan contra lista permitida.'),
      ],
    },
    25: {
      title: 'Seguridad aplicada en MySQL',
      topics: [
        t('prevenir inyeccion', 'SQL injection', 'bloqueada', 'SELECT * FROM usuarios WHERE email = ? AND activo = 1;', 'La entrada del usuario no debe concatenarse en SQL.'),
        t('guardar hash', 'password_hash', 'hash guardado', 'INSERT INTO usuarios (email, password_hash) VALUES (?, ?);', 'MySQL guarda el hash, no la contrasena en claro.'),
        t('permisos por rol', 'roles', 'acceso controlado', 'GRANT SELECT, INSERT ON mazmorra.progreso TO "app_user"@"localhost";', 'Los roles y grants reducen dano si algo falla.'),
        t('auditar cambios', 'audit log', 'evento auditado', 'INSERT INTO audit_log (usuario_id, accion, creado_en) VALUES (?, "update_progreso", NOW());', 'La auditoria deja rastro de cambios sensibles.'),
        t('respaldar datos', 'backup', 'respaldo listo', 'mysqldump mazmorra > mazmorra_backup.sql', 'Un respaldo protege el avance del jugador.'),
      ],
    },
    26: {
      title: 'Pruebas de consultas',
      topics: [
        t('datos semilla', 'seed data', 'datos prueba', 'INSERT INTO jugadores (id, nombre, xp) VALUES (1, "Ada", 100);', 'Las pruebas necesitan datos conocidos.'),
        t('resultado esperado', 'expected rows', '1 fila', 'SELECT COUNT(*) FROM jugadores WHERE id = 1;', 'Una prueba compara filas reales contra lo esperado.'),
        t('prueba transaccional', 'ROLLBACK test', 'base limpia', 'START TRANSACTION; UPDATE progreso SET xp = xp + 10 WHERE jugador_id = 1; ROLLBACK;', 'ROLLBACK deja la base como estaba despues de probar.'),
        t('caso borde', 'edge case', 'sin filas', 'SELECT * FROM jugadores WHERE xp < 0;', 'Un caso borde confirma que la consulta responde bien ante extremos.'),
        t('prueba de plan', 'EXPLAIN test', 'usa indice', 'EXPLAIN SELECT * FROM usuarios WHERE email = ?;', 'Tambien se puede probar el plan de ejecucion esperado.'),
      ],
    },
    27: {
      title: 'Diseno de esquemas y capas',
      topics: [
        t('normalizar datos', 'normalizacion', 'menos duplicado', 'CREATE TABLE clases (id INT PRIMARY KEY, nombre VARCHAR(40) UNIQUE);', 'Normalizar reduce duplicacion y errores.'),
        t('migrar esquema', 'migration', 'cambio versionado', 'ALTER TABLE jugadores ADD COLUMN creado_en DATETIME DEFAULT CURRENT_TIMESTAMP;', 'Una migracion cambia el esquema con historial.'),
        t('repositorio', 'Repository', 'consulta encapsulada', 'SELECT id, nombre, xp FROM jugadores WHERE id = ?;', 'El patron Repository concentra consultas por entidad.'),
        t('convencion de nombres', 'snake_case', 'nombre claro', 'CREATE TABLE niveles_completados (jugador_id INT, nivel INT);', 'Nombres consistentes facilitan mantenimiento.'),
        t('constraints de dominio', 'constraint', 'regla en base', 'ALTER TABLE progreso ADD CONSTRAINT chk_xp CHECK (xp >= 0);', 'Las reglas importantes deben vivir tambien en la base.'),
      ],
    },
    28: {
      title: 'Rendimiento y EXPLAIN',
      topics: [
        t('analizar plan', 'EXPLAIN', 'plan visible', 'EXPLAIN SELECT * FROM jugadores WHERE email = ?;', 'EXPLAIN revela uso de indices y costo aproximado.'),
        t('selectividad', 'selective index', 'indice util', 'CREATE INDEX idx_email ON usuarios(email);', 'Un indice selectivo discrimina muchas filas.'),
        t('evitar funcion en columna', 'sargable', 'usa indice', 'SELECT * FROM jugadores WHERE creado_en >= "2026-01-01";', 'Comparar directo ayuda al optimizador a usar indices.'),
        t('paginacion keyset', 'keyset pagination', 'pagina estable', 'SELECT * FROM jugadores WHERE id > ? ORDER BY id LIMIT 20;', 'Keyset evita saltos caros con OFFSET grande.'),
        t('cache de aplicacion', 'cache', 'menos consultas', 'SELECT nombre, xp FROM ranking_cache ORDER BY xp DESC LIMIT 10;', 'A veces conviene cachear reportes pesados fuera de la consulta principal.'),
      ],
    },
    29: {
      title: 'Usuarios, roles y permisos',
      topics: [
        t('crear usuario', 'CREATE USER', 'usuario creado', 'CREATE USER "app_user"@"localhost" IDENTIFIED BY "secreto";', 'Las apps no deberian usar root.'),
        t('conceder permisos', 'GRANT', 'permiso dado', 'GRANT SELECT, INSERT, UPDATE ON mazmorra.* TO "app_user"@"localhost";', 'GRANT asigna permisos concretos.'),
        t('quitar permisos', 'REVOKE', 'permiso quitado', 'REVOKE DELETE ON mazmorra.* FROM "app_user"@"localhost";', 'REVOKE reduce permisos existentes.'),
        t('ver permisos', 'SHOW GRANTS', 'permisos visibles', 'SHOW GRANTS FOR "app_user"@"localhost";', 'SHOW GRANTS permite auditar accesos.'),
        t('usar roles', 'CREATE ROLE', 'rol creado', 'CREATE ROLE "rol_lectura"; GRANT SELECT ON mazmorra.* TO "rol_lectura";', 'Un rol agrupa permisos reutilizables.'),
      ],
    },
    30: {
      title: 'Patrones de acceso a datos',
      topics: [
        t('repositorio', 'Repository', 'metodo de datos', 'SELECT id, nombre FROM jugadores WHERE id = ?;', 'Repository evita repartir SQL por toda la app.'),
        t('unidad de trabajo', 'Unit of Work', 'transaccion coordinada', 'START TRANSACTION; UPDATE inventario SET cantidad = cantidad - 1 WHERE id = ?; COMMIT;', 'Unit of Work coordina cambios relacionados.'),
        t('modelo de lectura', 'read model', 'consulta rapida', 'CREATE VIEW ranking AS SELECT nombre, xp FROM jugadores ORDER BY xp DESC;', 'Un read model prepara datos para pantallas frecuentes.'),
        t('borrado logico', 'soft delete', 'activo 0', 'UPDATE jugadores SET deleted_at = NOW() WHERE id = ?;', 'Soft delete oculta sin eliminar inmediatamente.'),
        t('auditoria', 'audit trail', 'historial', 'INSERT INTO audit_log (tabla, fila_id, accion) VALUES ("jugadores", ?, "update");', 'Audit trail registra quien cambio que.'),
      ],
    },
    31: {
      title: 'Bloqueos y concurrencia',
      topics: [
        t('bloquear fila', 'FOR UPDATE', 'fila bloqueada', 'SELECT cantidad FROM inventario WHERE id = ? FOR UPDATE;', 'FOR UPDATE bloquea filas dentro de una transaccion.'),
        t('aislamiento', 'READ COMMITTED', 'lectura controlada', 'SET TRANSACTION ISOLATION LEVEL READ COMMITTED;', 'El aislamiento define que cambios puede ver una transaccion.'),
        t('deadlock', 'deadlock retry', 'reintentar', 'START TRANSACTION; -- si hay deadlock, hacer ROLLBACK y reintentar', 'Un deadlock requiere reintento controlado.'),
        t('version optimista', 'version column', 'conflicto detectado', 'UPDATE jugadores SET xp = ?, version = version + 1 WHERE id = ? AND version = ?;', 'Una columna version detecta cambios simultaneos.'),
        t('timeout de bloqueo', 'lock wait timeout', 'tiempo limite', 'SET innodb_lock_wait_timeout = 5;', 'Un timeout evita esperar indefinidamente por un bloqueo.'),
      ],
    },
    32: {
      title: 'Proyecto final MySQL',
      topics: [
        t('esquema completo', 'schema', 'base final', 'CREATE TABLE jugadores (id INT PRIMARY KEY, nombre VARCHAR(40));', 'El proyecto final empieza con tablas claras.'),
        t('crud seguro', 'CRUD', 'operaciones base', 'SELECT id, nombre FROM jugadores WHERE id = ?;', 'CRUD cubre crear, leer, actualizar y borrar con seguridad.'),
        t('reporte final', 'report query', 'ranking final', 'SELECT nombre, xp FROM jugadores ORDER BY xp DESC LIMIT 10;', 'Un proyecto necesita reportes utiles.'),
        t('checklist de seguridad', 'security checklist', 'seguro', 'GRANT SELECT, INSERT, UPDATE ON mazmorra.* TO "app_user"@"localhost";', 'La entrega revisa permisos, parametros y secretos.'),
        t('respaldo y entrega', 'backup restore', 'entrega lista', 'mysqldump mazmorra > entrega.sql', 'Un backup permite mover o recuperar el proyecto.'),
      ],
    },
  };

  function sqlLiteral(value) {
    return String(value).replace(/'/g, "''");
  }

  function wrongOptions(index) {
    const groups = [
      ['Borra todas las tablas automaticamente.', 'Solo cambia el color de la interfaz.', 'Se usa para escribir comentarios HTML.'],
      ['Siempre reemplaza a WHERE.', 'Convierte cualquier error en exito.', 'Solo sirve si la tabla esta vacia.'],
      ['Ignora permisos de usuario.', 'Hace que MySQL ejecute PHP.', 'Elimina la necesidad de validar datos.'],
      ['Garantiza rendimiento sin medir.', 'Guarda contrasenas visibles.', 'Desactiva todas las restricciones.'],
      ['Solo funciona en nivel facil.', 'Duplica filas sin preguntar.', 'Impide usar indices.'],
    ];
    return groups[index % groups.length];
  }

  function makeLevel(level, def) {
    const out = [];
    def.topics.forEach((topic, i) => {
      const concept = `${def.title}: ${topic.label}`;
      const correctMc = `${topic.token} se usa para ${topic.label} en MySQL.`;
      const remember = `${topic.label} forma parte de MySQL: aprende la intencion y luego compara la sintaxis con los demas lenguajes.`;

      out.push({
        type: 'output',
        concept,
        code: `-- ${def.title}\n-- ${topic.desc}\nSELECT '${sqlLiteral(topic.result)}' AS resultado;`,
        question: 'Que valor devuelve la columna resultado?',
        accept: [topic.result],
        answer: topic.result,
        hints: ['Lee la cadena literal que aparece despues de SELECT.', `El tema es: ${topic.label}.`],
        good: 'Leiste la consulta y ubicaste el valor devuelto.',
        confuse: 'En este reto la salida esta en el SELECT literal; no hace falta ejecutar MySQL real.',
        steps: [`Tema del nivel: ${def.title}.`, `Concepto: ${topic.label}.`, `La columna resultado devuelve: ${topic.result}.`],
        remember,
      });

      out.push({
        type: 'fill',
        concept,
        code: `-- Completa la pieza principal para: ${topic.label}\n___\n-- Modelo de referencia:\n${topic.model}`,
        question: `Que palabra, operador o patron completa el concepto "${topic.label}"?`,
        accept: [topic.token],
        answer: topic.token,
        hints: [`Busca la pieza principal de MySQL relacionada con ${topic.label}.`, `La respuesta empieza por: ${topic.token[0]}.`],
        good: 'Reconociste la pieza central de la sintaxis.',
        confuse: 'No necesitas copiar toda la consulta; solo la pieza pedida.',
        steps: [`Concepto: ${topic.label}.`, `Pieza principal: ${topic.token}.`, `Ejemplo: ${topic.model}`],
        remember,
      });

      out.push({
        type: 'mc',
        concept,
        code: topic.model,
        question: `Que describe mejor "${topic.token}"?`,
        options: [correctMc, ...wrongOptions(i)],
        accept: ['a', '1', correctMc],
        answer: 'a',
        hints: ['Descarta opciones que prometen magia o ignoran seguridad.', 'La opcion correcta conecta la pieza con su intencion en MySQL.'],
        good: 'Relacionaste sintaxis con proposito.',
        confuse: 'En SQL muchas palabras se parecen; la clave es mirar en que parte de la consulta aparecen.',
        steps: [`Pieza: ${topic.token}.`, `Uso: ${topic.label}.`, `Descripcion correcta: ${correctMc}`],
        remember,
      });

      out.push({
        type: 'code',
        concept,
        code: '-- Escribe tu consulta aqui',
        question: `Escribe una consulta o fragmento MySQL que use "${topic.token}" para ${topic.label}.`,
        accept: [],
        answer: topic.model,
        selfCheck: true,
        hints: ['Hazlo pequeno y claro; una consulta corta puede demostrar el concepto.', `Incluye esta pieza: ${topic.token}.`],
        good: 'Transformaste el concepto en una consulta concreta.',
        confuse: 'No necesitas conectarte a una base real; compara tu sintaxis con el modelo.',
        steps: [`Elige el objetivo: ${topic.label}.`, `Incluye: ${topic.token}.`, 'Compara tu intento con la consulta modelo.'],
        remember,
      });
    });

    if (out.length !== 20) throw new Error(`MySQL nivel ${level} debe tener 20 retos`);
    return out;
  }

  Object.keys(LEVELS).forEach(level => {
    CONTENT.sql[Number(level)] = makeLevel(Number(level), LEVELS[level]);
  });
})();
