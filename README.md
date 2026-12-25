# Pausa Beat

Desarrollado por Andrés Miranda

Desde la raíz, ejecutar `python -m http.server 8080 --directory web` y abrir http://localhost:8080. Para crear una edición sin servidor, ejecutar `python offline.py` y abrir Pausa-Beat.html. La edición web pide los WAV al mismo origen al pulsar Iniciar.

## Cómo seguir la pista

Elige zona, duración, postura y frecuencia. Rosa indica izquierda, celeste derecha y el puente amarillo ambos lados. La banda larga indica mantener el gesto. Puedes ajustar la anticipación visual y el desfase. No hay puntuaciones, sensores ni interacción durante la sesión.

## Motor

Los WAV del repositorio se mantienen intactos. `tools/beatmaps.py` analiza el flujo espectral en tres bandas, estima la fase y busca ataques reales próximos a cada pulso. `web/beatmaps.js` contiene tiempos absolutos, intensidad, origen observado/estimado y hashes de ambos WAV. No son beatmaps editados a mano. El motor combina los ataques con patrones físicos y conserva ritmos lentos para cuello, torso y respiración. La pista y los elementos ambientales reaccionan a los ataques.

Un solo AudioContext se activa con el clic, decodifica y repite el buffer a su duración real. Las imágenes consultan su reloj; pausa, reanudación y salida comparten el mismo estado. El control de volumen se aplica mediante GainNode. El renderizado mantiene resolución lógica 320 × 180 o 180 × 320, coordenadas enteras y escalado sin suavizado.

## Pruebas y publicación

Node 24: `npm install && npm test && npm run build`. Para regenerar mapas, instalar NumPy y SciPy y ejecutar `python tools/beatmaps.py`. Para pruebas de navegador, instalar Playwright Python y Chromium/WebKit, ejecutar `python -m http.server 8080 --directory web` y `python tests/ui.py`. FULL=1 recorre todas las modalidades; WEBKIT=1 cambia de navegador. GitHub Actions publica exclusivamente desde main mediante GitHub Pages.
