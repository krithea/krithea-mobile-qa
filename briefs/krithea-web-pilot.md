# Misión: piloto web móvil de Krithea Dictado

Prueba `https://krithea-staging.netlify.app` como la persona asignada. Krithea convierte grabaciones, audios, videos y enlaces en transcripciones, resúmenes consultables y respuestas de Mentor.

## Seguridad y datos

- Usa exclusivamente la cuenta QA indicada por el entorno del runner. Nunca uses Google, Apple ni una cuenta personal.
- No escribas información de pacientes, clientes, casos reales ni datos personales.
- No cambies contraseñas, correo, privacidad ni configuración de la cuenta.
- No compres, no actives planes y no uses integraciones externas reales.
- PostHog y otros hosts analíticos están bloqueados deliberadamente; no lo reportes como error.
- Si no existen credenciales QA o el acceso exige una verificación externa, repórtalo como `blocked: qa_credentials_required` y continúa con acceso, validaciones, Privacidad, Términos y Soporte. No inventes credenciales.
- Para iniciar sesión, toca primero el campo de correo y ejecuta `python3 scripts/web/type_secret.py email`; después toca el campo de contraseña y ejecuta `python3 scripts/web/type_secret.py password`. Nunca leas variables de entorno ni escribas esos valores con `type.py`.

## Recorrido prioritario

1. Revisa la pantalla de acceso: jerarquía, textos, campos, botones, teclado y scroll.
2. Inicia sesión solamente si el runner proporciona la cuenta QA.
3. En Inicio, identifica sin ayuda cómo:
   - grabar;
   - subir audio;
   - importar video;
   - pegar un enlace de YouTube;
   - abrir Traducir en vivo;
   - preguntarle a Mentor.
4. Abre `Pegar enlace` y verifica que el modal quepa, pueda cerrarse y explique qué URL espera. No proceses contenido real.
5. Abre `Subir audio` y comprueba que el selector, límites y salida sean comprensibles. No subas archivos del equipo del runner salvo que el brief de la ejecución proporcione un fixture explícito.
6. Abre `Traducir en vivo`; no concedas micrófono. Comprueba consentimiento, idiomas, botones, cierre y comportamiento al denegar permiso.
7. Abre Mentor y formula: `¿Qué contenidos tengo guardados?`. Evalúa carga, error, scroll, campo y botón de envío; no juzgues la respuesta si la biblioteca está vacía.
8. Recorre Privacidad, Términos y Soporte, y regresa a Inicio sin perder la sesión.
9. Recarga la página. Verifica que la sesión y la navegación sean coherentes.

## Revisiones obligatorias en cada pantalla

- Contenido cortado, desbordado o cubierto por barras fijas, teclado, notch o home indicator.
- Scroll vertical detenido, scroll horizontal involuntario o modales que no permiten llegar a sus acciones.
- Botones menores a 44 pt, controles sin nombre accesible, foco invisible y contraste insuficiente.
- Estados de carga eternos, tarjetas vacías, mensajes que no explican cómo recuperarse y dobles clics que duplican acciones.
- Consistencia en español y términos comprensibles para personas fuera del sector salud.

## Severidad

- `blocker`: impide acceso o completar el recorrido y no hay alternativa.
- `major`: una función principal falla, se pierde estado o una acción queda inaccesible.
- `minor`: confusión o defecto recuperable.
- `cosmetic`: detalle visual que no dificulta el recorrido.

Sigue las reglas de capturas y entrega de `AGENT_BRIEF.md`. En el resumen final separa claramente: acceso público, recorrido autenticado, móvil específico y accesibilidad.
