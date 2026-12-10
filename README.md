# Exámenes Judo

Registro de exámenes de judo (Judo Olimpia). Funciona sin internet, en celular y tablet.
Las evaluaciones se guardan solo en el dispositivo; usá "Exportar registros" para hacer respaldos.

- **Android (APK):** https://facundo-gp.github.io/judo-evaluaciones/descargar.html
- **Web / iPhone:** https://facundo-gp.github.io/judo-evaluaciones/

## Publicar una versión nueva

1. Cambiar los archivos de la app (raíz del repo) y subir `VERSION` en `sw.js`.
2. Subir el número en `apk/version.txt` (`<código> <nombre>`, el código siempre tiene que aumentar).
3. `bash apk/build-apk.sh` y copiar `apk/dist/judo-evaluaciones.apk` a `descargas/`.
4. Actualizar la versión y el tamaño en `descargar.html`, hacer commit y push.

El APK se firma con la llave de `~/.android-keys/` (no está en el repo). **Sin esa llave no se puede actualizar la app ya instalada.**
