# Pausa Beat

Desarrollado por Andrés Miranda

Desde la raíz, ejecutar `python -m http.server 8080 --directory web` y abrir http://localhost:8080. Para crear una edición sin servidor, ejecutar `python offline.py` y abrir Pausa-Beat.html. La edición web pide los WAV al mismo origen al pulsar Iniciar.

## Cómo seguir la pista

Elige zona, minutos y postura. Pulsa la postura para cambiarla. Suave espacia pasos y dedos. Progresivo aumenta la frecuencia en tres niveles. N1 dura 15 segundos, N2 llega al 42 % y N3 continúa hasta REC, la recuperación final. Cuello, torso y respiración conservan su cadencia. Probar audio reproduce hasta 12 segundos antes de iniciar. El vuelo cambia la anticipación visual de 3 a 6 segundos. El ajuste positivo adelanta la imagen hasta 300 ms si llega después del sonido.

Mueve el lado rosa a tu izquierda y el celeste a tu derecha al llegar al marco blanco. El puente amarillo une los dos lados. Las bandas largas indican duración. En respiración indican una fase orientativa y puedes seguir tu propio ritmo sin retener el aire. El dibujo identifica la zona y el texto explica la acción. Las pausas se completan solas. Al ocultar la página se pide suspender el audio.

## Rutinas y motor

beats.js define vocabulario y rejillas. routine.js genera eventos con inicio, duración, lado, zona y extensión. Tras seis pulsos de preparación, la combinada pasa por piernas, dedos, hombros, muñecas, descanso visual, brazos, torso, cuello y respiración. Reserva 40 pulsos para mirar lejos y muestra la indicación 18 segundos. La sesión individual repite su zona. Hay intervalos vacíos, una entrada y una salida más lentas en los ejercicios rápidos y recuperación final. Sentado cambia las flexiones y la movilidad de pelvis. El resto se comparte entre posturas. Mantén giros e inclinaciones pequeños y cómodos. Vuelve al centro sin rebotes. La respiración alterna siete y nueve pulsos.

El modo Nativo usa el reproductor del navegador y cuenta las vueltas desde currentTime. En iPhone el volumen depende de los botones físicos. Toca Nativo para cambiar a Web Audio. En ese modo sound.js programa inicio, repetición y fin en AudioContext. Cada cuadro consulta currentTime, descontando outputLatency cuando está disponible. road.js proyecta el tiempo restante en filas enteras, con llegada al marco cuando la diferencia es cero. No suma intervalos. world.js dibuja escenarios por capas. sprites.js contiene glifos e iconos. app.js gestiona los controles HTML sobre Canvas, 320 × 180 o 180 × 320 y escala entera si cabe. El modo vertical intercambia los ejes sin estirar.

## Pruebas y publicación

Node 24, npm install, npm test y npm run build. El resultado está en dist. Para pruebas de navegador instalar Playwright Python, ejecutar python -m playwright install chromium y, con el servidor local activo, FULL=1 python tests/ui.py. El flujo de .github/workflows/pages.yml prepara esas pruebas y publica solo en GitHub Pages desde main. Requiere repositorio y Pages configurado con origen GitHub Actions. El despliegue no ha sido verificado.
