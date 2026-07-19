/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · NIVELES SENIOR (25-32)
   -------------------------------------------------------------------------
   Completa la etapa Programador Senior para los lenguajes ya implementados.
   Cada nivel se genera con 5 conceptos x 4 ejercicios = 20 retos.
   ========================================================================= */

(function registerSeniorLevels() {
  if (typeof CONTENT === 'undefined') return;

  const LEVEL_BLUEPRINT = {
    25: {
      title: 'Seguridad aplicada',
      topics: ['Validar entrada', 'Escapar salida', 'Guardar secretos', 'Error seguro', 'Permisos mínimos'],
    },
    26: {
      title: 'Pruebas y calidad',
      topics: ['Assert', 'Caso borde', 'Mock conceptual', 'Prueba de regresión', 'Cobertura'],
    },
    27: {
      title: 'Arquitectura y organización',
      topics: ['Capa de entrada', 'Servicio', 'Repositorio', 'DTO', 'Configuración'],
    },
    28: {
      title: 'Rendimiento y optimización',
      topics: ['Complejidad', 'Cache', 'Carga diferida', 'Medición', 'Procesamiento por lotes'],
    },
    29: {
      title: 'Autenticación y permisos',
      topics: ['Hash de password', 'Verificar password', 'Roles', 'Sesión', 'Token'],
    },
    30: {
      title: 'Patrones y mantenibilidad',
      topics: ['Strategy', 'Factory', 'Repository', 'Adapter', 'Dependency Injection'],
    },
    31: {
      title: 'Concurrencia y asincronía avanzada',
      topics: ['Tarea asíncrona', 'Cola', 'Lock', 'Timeout', 'Reintento'],
    },
    32: {
      title: 'Proyecto final senior',
      topics: ['Requisitos', 'Diseño modular', 'Checklist de seguridad', 'Pruebas finales', 'Entrega'],
    },
  };

  const TOKENS = {
    c: {
      25: ['rango válido', 'snprintf', 'getenv', 'mensaje genérico', 'enum Rol'],
      26: ['assert', 'valor límite', 'función fake', 'caso anterior', 'casos ejecutados'],
      27: ['main.c', 'servicio', 'repositorio', 'struct DTO', 'config.h'],
      28: ['O(n)', 'tabla cache', 'lectura bajo demanda', 'clock()', 'bloques'],
      29: ['hash', 'comparación segura', 'enum Rol', 'session_id', 'token'],
      30: ['puntero a función', 'crear()', 'guardar()', 'adaptador', 'inyectar dependencia'],
      31: ['proceso', 'cola', 'mutex', 'tiempo límite', 'reintentar'],
      32: ['requisito', 'módulo', 'lista segura', 'suite de pruebas', 'versión final'],
    },
    java: {
      25: ['validar', 'escape', 'System.getenv', 'mensaje genérico', 'Role'],
      26: ['assertEquals', 'caso borde', 'mock', 'regression test', 'coverage'],
      27: ['Controller', 'Service', 'Repository', 'DTO', 'Config'],
      28: ['Big O', 'cache', 'lazy loading', 'benchmark', 'batch'],
      29: ['passwordHash', 'passwordVerify', 'Role', 'Session', 'JWT'],
      30: ['Strategy', 'Factory', 'Repository', 'Adapter', 'Dependency Injection'],
      31: ['Thread', 'BlockingQueue', 'synchronized', 'timeout', 'retry'],
      32: ['requirement', 'module design', 'security checklist', 'test suite', 'release'],
    },
    js: {
      25: ['validate', 'textContent', 'env secreto', 'error genérico', 'role guard'],
      26: ['expect', 'edge case', 'mock', 'regression test', 'coverage'],
      27: ['router', 'service', 'store', 'DTO', 'config'],
      28: ['Big O', 'memo cache', 'lazy import', 'performance.now', 'batching'],
      29: ['password hash', 'verify', 'role', 'session', 'token'],
      30: ['Strategy', 'Factory', 'Repository', 'Adapter', 'Dependency Injection'],
      31: ['async task', 'queue', 'lock flag', 'AbortController', 'retry'],
      32: ['requirement', 'module plan', 'security checklist', 'test run', 'deploy'],
    },
    python: {
      25: ['validar', 'html.escape', 'os.environ', 'error genérico', 'rol mínimo'],
      26: ['assert', 'caso borde', 'mock', 'regression test', 'coverage'],
      27: ['cli', 'service', 'repository', 'dataclass DTO', 'settings'],
      28: ['Big O', 'lru_cache', 'generator', 'timeit', 'batch'],
      29: ['password_hash', 'verify', 'Role', 'session', 'token'],
      30: ['Strategy', 'Factory', 'Repository', 'Adapter', 'Dependency Injection'],
      31: ['asyncio task', 'Queue', 'Lock', 'timeout', 'retry'],
      32: ['requirement', 'package layout', 'security checklist', 'test suite', 'release'],
    },
    php: {
      25: ['filter_var', 'htmlspecialchars', 'env secreto', 'error genérico', 'rol mínimo'],
      26: ['assert', 'caso borde', 'mock', 'regression test', 'coverage'],
      27: ['front controller', 'service', 'repository', 'DTO', 'config.php'],
      28: ['Big O', 'cache', 'lazy include', 'microtime', 'paginación'],
      29: ['password_hash', 'password_verify', 'role', '$_SESSION', 'token'],
      30: ['Strategy', 'Factory', 'Repository', 'Adapter', 'Dependency Injection'],
      31: ['job', 'queue', 'lock file', 'timeout', 'retry'],
      32: ['requirement', 'module layout', 'security checklist', 'test suite', 'release'],
    },
  };

  const VALUES = ['seguro', 'probado', 'ordenado', 'rápido', 'autorizado', 'patrón', 'estable', 'entrega'];

  function printCode(lang, value, concept, token) {
    const note = `${concept}: ${token}`;
    if (lang === 'c') return `#include <stdio.h>\n\nint main() {\n    /* ${note} */\n    printf("${value}");\n    return 0;\n}`;
    if (lang === 'java') return `public class Main {\n    public static void main(String[] args) {\n        // ${note}\n        System.out.print("${value}");\n    }\n}`;
    if (lang === 'js') return `// ${note}\nconsole.log("${value}");`;
    if (lang === 'python') return `# ${note}\nprint("${value}")`;
    if (lang === 'php') return `<?php\n// ${note}\necho "${value}";`;
    return `print("${value}")`;
  }

  function fillCode(lang, concept) {
    if (lang === 'c') return `/* ${concept} */\n___`;
    if (lang === 'java') return `// ${concept}\n___`;
    if (lang === 'js') return `// ${concept}\n___`;
    if (lang === 'python') return `# ${concept}\n___`;
    if (lang === 'php') return `<?php\n// ${concept}\n___`;
    return '___';
  }

  function model(lang, concept, token) {
    if (lang === 'c') return `/* ${concept} */\n/* Usa: ${token} */\nprintf("ok");`;
    if (lang === 'java') return `// ${concept}\n// Usa: ${token}\nSystem.out.print("ok");`;
    if (lang === 'js') return `// ${concept}\n// Usa: ${token}\nconsole.log("ok");`;
    if (lang === 'python') return `# ${concept}\n# Usa: ${token}\nprint("ok")`;
    if (lang === 'php') return `<?php\n// ${concept}\n// Usa: ${token}\necho "ok";`;
    return `${token}`;
  }

  function wrongOptions(i) {
    const base = [
      ['Sirve para saltarse validaciones.', 'Solo cambia el color de la interfaz.', 'Hace que todo se ejecute más lento a propósito.'],
      ['Elimina la necesidad de probar.', 'Convierte cualquier error en éxito.', 'Solo aplica a variables llamadas x.'],
      ['Mezcla todas las capas en una sola función.', 'Impide reutilizar código.', 'Solo funciona en ejercicios fáciles.'],
      ['Garantiza velocidad sin medir.', 'Borra los datos anteriores.', 'Evita pensar en la complejidad.'],
      ['Permite acceso a cualquier usuario.', 'Guarda contraseñas visibles.', 'Ignora roles y permisos.'],
    ];
    return base[i % base.length];
  }

  function makeLevel(lang, level) {
    const blueprint = LEVEL_BLUEPRINT[level];
    const tokens = TOKENS[lang][level];
    const value = VALUES[level - 25];
    const out = [];

    blueprint.topics.forEach((topic, i) => {
      const token = tokens[i];
      const concept = `${blueprint.title}: ${topic}`;
      const correctMc = `${token} ayuda a trabajar "${topic}" dentro de ${blueprint.title}.`;
      const remember = `${topic} pertenece al rango Programador Senior: no basta con que el código funcione, también debe ser mantenible, seguro y comprobable.`;

      out.push({
        type: 'output',
        concept,
        code: printCode(lang, value, topic, token),
        question: '¿Qué imprime este fragmento?',
        accept: [value],
        answer: value,
        hints: ['Lee primero la salida literal del fragmento.', `El comentario apunta al tema senior: ${topic}.`],
        good: 'Separaste la lectura de salida del concepto que se está presentando.',
        confuse: 'El tema senior puede sonar grande, pero este reto solo pide seguir el fragmento.',
        steps: [`El fragmento marca el tema: ${topic}.`, `La herramienta o idea asociada es: ${token}.`, `La salida literal es "${value}".`],
        remember,
      });

      out.push({
        type: 'fill',
        concept,
        code: fillCode(lang, topic),
        question: `Escribe la herramienta, patrón o palabra clave asociada a "${topic}".`,
        accept: [token],
        answer: token,
        hints: [`Busca el término usado para ${topic}.`, `En este lenguaje, la pieza esperada es: ${token}.`],
        good: 'Identificaste la pieza técnica asociada al tema.',
        confuse: 'Algunos términos son conceptuales; aquí importa reconocer el nombre correcto.',
        steps: [`Tema: ${topic}.`, `Pieza esperada: ${token}.`, 'Esa pieza se usará en retos de diseño o robustez.'],
        remember,
      });

      out.push({
        type: 'mc',
        concept,
        code: printCode(lang, value, topic, token),
        question: `¿Qué describe mejor "${token}" en este tema?`,
        options: [correctMc, ...wrongOptions(i)],
        accept: ['a', '1', correctMc],
        answer: 'a',
        hints: ['Descarta opciones que prometen magia o eliminan buenas prácticas.', 'La opción correcta conecta la herramienta con el tema senior.'],
        good: 'Relacionaste el término técnico con su propósito.',
        confuse: 'En temas senior, una herramienta no resuelve todo: forma parte de una práctica.',
        steps: [`Tema: ${topic}.`, `Término: ${token}.`, `Descripción correcta: ${correctMc}`],
        remember,
      });

      out.push({
        type: 'code',
        concept,
        code: '// (sin código previo)',
        question: `Escribe un ejemplo breve en ${langNameForContent(lang)} que muestre la idea de "${topic}".`,
        accept: [],
        answer: model(lang, topic, token),
        selfCheck: true,
        hints: ['Hazlo pequeño: una línea útil vale más que una arquitectura enorme.', `Incluye o menciona la pieza: ${token}.`],
        good: 'Convertiste una idea senior en un ejemplo concreto.',
        confuse: 'No necesitas construir un sistema completo para demostrar el concepto.',
        steps: [`Identifica la intención: ${topic}.`, `Elige la pieza técnica: ${token}.`, 'Compárala con la solución modelo.'],
        remember,
      });
    });

    if (out.length !== 20) throw new Error(`${lang} nivel ${level} debe tener 20 retos`);
    return out;
  }

  function langNameForContent(lang) {
    return { c: 'C', java: 'Java', js: 'JavaScript', python: 'Python', php: 'PHP' }[lang] || lang;
  }

  ['c', 'java', 'js', 'python', 'php'].forEach(lang => {
    for (let level = 25; level <= 32; level++) {
      CONTENT[lang][level] = makeLevel(lang, level);
    }
  });
})();
