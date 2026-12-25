# Pausa Beat
Desarrollado por Andrés Miranda

Tipografía, iconos y escenarios originales trazados en la cuadrícula de Canvas.

| Archivo | Obra | Autor | Fuente indicada | Licencia | BPM estimados |
|---|---|---|---|---|---|
| web/0.wav | Menu Music | wipics | https://opengameart.org/content/menu-music-1 | CC0 | 116 |
| web/1.wav | Chiptune Battle Music | pmiller | https://opengameart.org/content/chiptune-battle-music | CC0 | 120 |

Archivos y declaración de autoría y licencia consultados en https://github.com/tegnike/aozora-islands/blob/main/src/assets/audio/README.md. El 25-12-2026 se consultaron directamente ambas fichas de OpenGameArt y se confirmaron los autores y la declaración CC0 en cada una. Los WAV del repositorio coinciden con los hashes Git previamente registrados. CC0 no exige atribución.

Los OGG originales menu_music_loop.ogg y battle_music_01-loop.ogg dieron los identificadores Git 30a9210148d78adc7a89a69ce9b04566f6f43b24 y 9b4a5e44dd36f4d20444e9a6836b6409b290a196. FFmpeg los convirtió a PCM mono 22050 Hz. Se recortó el primero desde 16 ms hasta completar 128 pulsos. El segundo dura 152 segundos. Los tempos proceden de autocorrelación del flujo espectral y separación de ataques, con períodos de 2,07 y 2 segundos por cuatro pulsos. Repetir con python tests/tempo.py y NumPy/SciPy. No se verificó de oído cada compás.

