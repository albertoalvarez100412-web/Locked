# LOCKED

App de hábitos, enfoque y progreso para adolescentes de 14 a 18 años, con aspecto liquid glass. Toda la app está en un solo archivo, `index.html`: sin cuenta, sin anuncios y sin pagos.

El candado del inicio es un recipiente de cristal. Se llena con cada hábito que haces y se cierra cuando completas el día.

## Abrirla

**En la web:** https://albertoalvarez100412-web.github.io/Locked/ (la L de `Locked` va en mayúscula).

**Como app en el móvil.** Abre esa dirección y elige «Añadir a pantalla de inicio», en el menú Compartir de iPhone y iPad o en el menú del navegador en Android. En iPhone y iPad conviene hacerlo desde el primer día: el navegador puede borrar lo que guarda una web si pasas una semana sin entrar, y la app de la pantalla de inicio guarda sus datos aparte. Si ya tenías progreso, expórtalo antes en Perfil e impórtalo allí.

**Sin conexión.** Después de la primera visita, la web se abre también sin internet. En el ordenador también puedes descargar [`index.html`](index.html) y abrirlo con doble clic.

## Qué incluye

| Pantalla | Para qué sirve |
| --- | --- |
| Bienvenida | Tres pasos: apodo, objetivo y tres hábitos. Se puede saltar y cambiar después. |
| Hoy | Hábitos que tocan ese día, racha, nivel, próximas fechas, misión del día y cómo vas de energía, con una nota si quieres. |
| Enfoque | Sesiones de 15, 25 o 45 minutos con su descanso, para un examen concreto o libres, y con lluvia, olas o ruido marrón de fondo. |
| Progreso | Gráfico de los últimos 7 días, calendario del mes (cada día es un candado lleno hasta donde llegaste), constancia de cada hábito, registro de actividad e insignias. |
| Coach | Chat con reglas locales sobre estudio, nervios, motivación, vida social, sueño y más. También entiende fechas y avisos: «apunta examen de mates el martes», «recuérdame leer a las 9 de la noche». |
| Perfil | Hábitos y días en que tocan, avisos, objetivo, reto semanal en equipo, exportar, importar y reiniciar. |

Más detalles:

- **Fechas importantes.** Un examen, una entrega, una exposición o un partido, con cuenta atrás. Si hay que prepararlo, reparte las sesiones entre los días que quedan.
- **Días por hábito.** Un hábito puede tocar solo algunos días. Los días en que no toca nada, la racha no se rompe.
- **Completar ayer.** Lo que se te olvidó marcar ayer se puede marcar hoy.
- **Avisos.** Una web cerrada no puede avisar, así que el aviso se guarda en el calendario del móvil o en Google Calendar y llega aunque no abras la app.

## Principios

- No cuenta calorías, no mide cuerpos y no compara con ninguna media.
- La racha permite un día de descanso por semana sin perderse.
- El reto semanal es una meta común: suma el equipo entero.
- El coach no es un modelo de lenguaje ni envía lo que escribes a ningún sitio. Da orientación general y, si detecta una situación seria en el chat o en la nota del día, enseña teléfonos de ayuda.
- Los datos se guardan solo en el navegador, con `localStorage`. La página lleva una política de seguridad que solo le deja pedir sus propios archivos. Lo único que sale de ella es un aviso, si tú lo creas: lleva el nombre, los días y la hora, y va al calendario que elijas.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `index.html` | La app entera. Funciona sola. |
| `sw.js` | Permite abrir la web sin conexión. Con conexión siempre se usa la versión más nueva. |
| `manifest.webmanifest`, `iconos/` | Nombre e icono al instalarla. |

La web se sirve desde la rama `gh-pages`. Para actualizarla, sube ahí el `index.html` nuevo y espera alrededor de un minuto.

## Cambiar cosas

`index.html` tiene un índice al principio. Lo que más se suele tocar está al comienzo del script:

| Qué | Dónde |
| --- | --- |
| Nombre de la app, por ejemplo `VECTRA` | `APP.name`, y `name` y `short_name` en `manifest.webmanifest` |
| Hábitos sugeridos, misiones, deportes, insignias y retos | `STARTERS`, `IDEAS`, `MISSIONS`, `SPORTS`, `BADGES`, `CHALLENGES` |
| Tipos de fecha | `KINDS` |
| Minutos de enfoque y de descanso | `PACES` |
| Puntos y niveles | `XP`, `LEVELS` |
| Respuestas del coach | `TOPICS` |
| Teléfonos de ayuda (los incluidos son de España) | `HELP` |
| Colores | variables de `:root`, al principio del CSS |

## Créditos

Iconos de [Lucide](https://lucide.dev) y tipografía [Inter](https://rsms.me/inter), incrustados en el archivo. Sus licencias están en [`LICENCIAS.txt`](LICENCIAS.txt).
