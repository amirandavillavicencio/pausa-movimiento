# Investigación y control gráfico

Se revisaron las portadas, árboles y documentación públicos. Los recuentos son los visibles durante la consulta. No certifican mantenimiento actual. No se instalaron ni probaron los cinco candidatos y no se confirmó la fecha del último cambio en cada uno.

| Proyecto en GitHub | Evidencia y decisión |
|---|---|
| [bemusic/bemuse](https://github.com/bemusic/bemuse) | 3150 commits, AGPL-3.0. Referencia para juego rítmico y mapas. Su arquitectura React/Redux/Pixi es excesiva para esta pista pasiva. |
| [AnastasiyaW/codex-claude-code-config](https://github.com/AnastasiyaW/codex-claude-code-config) | 867 commits, MIT. Configuración de agentes y hooks. No demuestra por sí sola la calidad de un sprite. |
| [ahmetolcum/PixelArtConverter](https://github.com/ahmetolcum/PixelArtConverter) | 38 commits, MIT. Convertir una imagen previa se aparta del dibujo nativo requerido. |
| [Pivxel/Pivxel](https://github.com/Pivxel/Pivxel) | 52 commits, MIT. Cuadrícula entera, previsualización y lint útiles como referencia. Se evitó exigir Rust, editor y MCP para probar el proyecto. |
| [A-Lucious/my-skills](https://github.com/A-Lucious/my-skills) | 24 commits. Guía de Blender y Aseprite MCP. Sin licencia confirmada para reutilizarla. |

Otras referencias consultadas en GitHub, sin importar código

* [Tonejs/Tone.js](https://github.com/Tonejs/Tone.js) MIT para secuencias y [chrisguttandin/web-audio-beat-detector](https://github.com/chrisguttandin/web-audio-beat-detector) MIT para tempo. Dos bucles permiten medir fuera de línea y programar directamente el audio.
* [jakesgordon/javascript-racer](https://github.com/jakesgordon/javascript-racer) MIT, perspectiva de carretera. [pixijs/pixijs](https://github.com/pixijs/pixijs) MIT, motor 2D. Se eligieron filas de Canvas para controlar cada píxel.
* [piskelapp/piskel](https://github.com/piskelapp/piskel) Apache-2.0 para editar sprites. [eturner58/game-assets](https://github.com/eturner58/game-assets) cataloga recursos de Kenney. Se dibujaron los motivos en código para unificar escala y paleta.
* [OmniTender-Systems/game-audio-assets](https://github.com/OmniTender-Systems/game-audio-assets) se consideró como catálogo. Se seleccionaron los dos archivos con autor y licencia documentados en CREDITS.md.

## Ejecución local

Se ejecutaron tests/check.cjs y tests/grid.cjs con Canvas de Node y pixelmatch 7.2.0. Los 216 casos cruzan nueve opciones, tres duraciones, dos músicas, dos posturas y dos frecuencias. Se comprobó el tiempo declarado, la cobertura de modalidades, el orden, los límites y el encaje de los eventos en pulsos. El ensayo de interfaz ejecuta app.js con DOM y reloj simulados. Avanza hasta el final, sin esperar los minutos reales. Las 11 imágenes de shots son fotogramas de ese ensayo.

Se comprobaron dimensiones de iconos 16 × 12, cero píxeles aislados por vecindad ortogonal en esas máscaras, coordenadas enteras, paleta global autorizada, opacidad de cuadros completos y suavizado apagado. Pixelmatch comparó la ampliación 3× con la réplica exacta de cada píxel y devolvió cero diferencias. Los tiempos de RESULTADOS.txt miden dibujo con comprobaciones en Node. No miden rendimiento móvil.

La inspección de portada, menú y escenas llevó a retirar las etiquetas de carril bajo Comenzar, dividir el crédito en vertical y oscurecer el suelo de la ciudad. Se corrigió una combinada corta que omitía respiración. El juicio artístico, la lectura de los gestos y la sincronía percibida requieren revisión humana. Los iconos son pictogramas estáticos. La validación no certifica la calidad artística ni el origen de una imagen.

El lanzador de Chromium no encontró el binario y el navegador remoto rechazó la URL local. Quedan pendientes capturas de navegador, sonido real, latencia, transiciones de bucle, consola, recursos HTTP, sesiones en tiempo real, Safari, Firefox, Chrome, móviles reales y GitHub Pages.



## Reparación 25-12-2026

Se reemplazó el temporizador de bucles nativos por un único transporte Web Audio, con arranque por gesto, caché, bucle exacto y cancelación de fuentes. Los mapas derivan de los WAV del repositorio, 128/128 y 303/304 pulsos con ataques detectados; los pulsos sin ataque se marcan como estimados. No equivale a una coreografía musical revisada de oído. Se regeneraron 216 rutinas y se ensayaron sus límites y continuidad. Se añadieron perspectiva más profunda, poses de bitmap, partículas discretas de impacto, objetos ambientales en profundidad y respuesta a ataques. Se ejecutó la validación de 12 renderizados (seis escenas × dos orientaciones) con Canvas de Node. Las fuentes de música se confirmaron en OpenGameArt; no se añadió música ni cambiaron los WAV. La ejecución local de Chromium falló por ausencia del binario; los ensayos Playwright se mantienen en CI. No se afirma prueba física de iPhone ni escucha humana del resultado.

## Transporte multimedia nativo

La ruta anterior dependía de AudioContext: un analizador podía medir señal sin demostrar salida audible del navegador. Se reemplazó por HTMLAudioElement (sin conectar a Web Audio), con play() invocado durante el gesto, audioSession playback si existe, pausa/reanudación nativa, detección de pausas externas y reloj acumulado sobre currentTime. Se versionaron las URLs del módulo de arranque y transporte. Se conservan los WAV CC0 existentes y sus beatmaps.

La prueba tests/audio_output.py captura PCM del monitor de una salida virtual PulseAudio durante preescucha, sesión, pausa y reanudación para ambas pistas, en Chromium y WebKit con tamaños de escritorio y perfil iPhone. La prueba móvil también simula Web Audio no disponible; eso no reproduce las condiciones físicas de un iPhone. Se guardan los WAV de evidencia y cifras RMS en Actions. La publicación depende de las pruebas. El monitor de audio virtual no verifica el altavoz físico, el volumen del sistema ni Safari iOS en un dispositivo real.

La primera ejecución de captura (51834828029) falló antes de reproducir: el monitor no entregó PCM durante la medición de silencio. Se mantuvo bloqueado el despliegue y se añadió un flujo de silencio continuo con latencia explícita para activar el dispositivo de salida virtual.

### Evidencia ejecutada: 25-12-2026

[Actions 51835064247](https://github.com/amirandavillavicencio/pausa-movimiento/actions/runs/51835064247), revisión `01f07c201428cf107767b188c125d531c1cfb2e5`: build y deploy concluyeron con éxito. [Capturas y WAV del monitor](https://github.com/amirandavillavicencio/pausa-movimiento/actions/runs/51835064247/artifacts/17868072816).

RMS PCM de 16 bits medido en PulseAudio (reproducción / pausa / reanudación):

| Navegador / perfil | Pista 0 | Pista 1 |
|---|---:|---:|
| Chromium escritorio | 4503.9 / 0 / 4272.5 | 1870.8 / 0 / 1848.3 |
| Chromium móvil | 4501.5 / 0 / 4300.1 | 1856.5 / 0 / 1820.2 |
| WebKit escritorio | 4252.0 / 0 / 4245.0 | 1847.2 / 0 / 1829.1 |
| WebKit perfil iPhone 13 | 4228.0 / 0 / 4430.8 | 1800.5 / 0 / 1747.7 |

8 combinaciones pista/navegador/perfil superaron reproducción, preescucha y reanudación con señal real, pausa con silencio. 22 recorridos de interfaz, 216 rutinas, 12 renderizados y una sesión real de 180 segundos pasaron. El despliegue verificó HTTP y `app.js?v=media2`. En Chrome remoto se abrió la URL publicada, se verificó esa versión, se pulsó Probar audio, Iniciar, Pausa y Seguir. No se midió el altavoz físico de iPhone ni se reprodujo la causa concreta del fallo físico en Safari iOS; el perfil iPhone usa WebKit en Linux, con una simulación explícita de Web Audio indisponible. La pausa tapa parcialmente el texto de instrucción: defecto visual fuera de esta reparación de audio.
