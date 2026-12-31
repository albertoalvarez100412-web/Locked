# LOCKED

App de hábitos, enfoque y progreso para adolescentes de 14 a 18 años, con aspecto liquid glass. Todo está en un solo archivo, `index.html`: sin instalación, sin cuenta, sin anuncios y sin pagos.

El candado del inicio es un recipiente de cristal. Se llena con cada hábito que haces y se cierra cuando completas el día.

## Abrirla

**En la web:** https://albertoalvarez100412-web.github.io/Locked/ (la L de `Locked` va en mayúscula).

**Como app en el móvil.** Abre esa dirección y elige «Añadir a pantalla de inicio», en el menú Compartir de iPhone y iPad o en el menú del navegador en Android. En iPhone y iPad conviene hacerlo desde el primer día: el navegador puede borrar lo que guarda una web si pasas una semana sin entrar, y la app de la pantalla de inicio guarda sus datos aparte. Si ya tenías progreso, expórtalo antes en Perfil e impórtalo allí.

**Sin conexión, en el ordenador.** Descarga [`index.html`](index.html) y ábrelo con doble clic.

La web se sirve desde la rama `gh-pages`. Para actualizarla, sube ahí el `index.html` nuevo y espera alrededor de un minuto.

## Qué incluye

| Pantalla | Para qué sirve |
| --- | --- |
| Bienvenida | Tres pasos: apodo, objetivo y tres hábitos. Se puede saltar y cambiar después. |
| Hoy | Hábitos del día, racha, nivel, misión del día y acceso al temporizador 25/5. |
| Progreso | Gráfico de los últimos 7 días, calendario del mes (cada día es un candado lleno hasta donde llegaste; al tocarlo se ve lo que hiciste), registro de actividad e insignias. |
| Coach | Chat con reglas locales sobre estudio, nervios, motivación, vida social, sueño y más. |
| Perfil | Hábitos, objetivo, reto semanal en equipo, exportar, importar y reiniciar. |

## Principios

- No cuenta calorías, no mide cuerpos y no compara con ninguna media.
- La racha permite un día de descanso por semana sin perderse.
- El reto semanal es una meta común: suma el equipo entero.
- El coach no es un modelo de lenguaje ni envía lo que escribes a ningún sitio. Da orientación general y, si detecta una situación seria, enseña teléfonos de ayuda.
- Los datos se guardan solo en el navegador, con `localStorage`. La página lleva una política de seguridad que le impide hacer peticiones de red.

## Cambiar cosas

El archivo tiene un índice al principio. Lo que más se suele tocar está al comienzo del script:

| Qué | Dónde |
| --- | --- |
| Nombre de la app, por ejemplo `VECTRA` | `APP.name` |
| Hábitos sugeridos, misiones, deportes, insignias y retos | `STARTERS`, `IDEAS`, `MISSIONS`, `SPORTS`, `BADGES`, `CHALLENGES` |
| Puntos y niveles | `XP`, `LEVELS` |
| Respuestas del coach | `TOPICS` |
| Teléfonos de ayuda (los incluidos son de España) | `HELP` |
| Colores | variables de `:root`, al principio del CSS |

## Créditos

Iconos de [Lucide](https://lucide.dev) y tipografía [Inter](https://rsms.me/inter), incrustados en el archivo. Sus licencias están en [`LICENCIAS.txt`](LICENCIAS.txt).
