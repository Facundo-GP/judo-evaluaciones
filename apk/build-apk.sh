#!/usr/bin/env bash
# Genera el APK firmado de la app en apk/dist/judo-evaluaciones.apk
# Uso: bash apk/build-apk.sh
# La versión se toma de apk/version.txt ("<versionCode> <versionName>"): subila antes de cada APK nuevo.
set -euo pipefail
cd "$(dirname "$0")"
source "$HOME/.local/share/android-build/env.sh"

KEYS="$HOME/.android-keys"
KS="$KEYS/judo-evaluaciones.jks"          # ¡No perder! Sin esta llave no se puede actualizar la app instalada.
PASSFILE="$KEYS/judo-evaluaciones.pass"
BT="$ANDROID_HOME/build-tools/37.0.0"
read -r VCODE VNAME < version.txt

echo "1/5 Copiando la app web..."
rm -rf www && mkdir www
cp ../index.html ../app.js ../grades.js ../style.css ../criteria.css ../ajustes.css ../fonts.css \
   ../judo-logo.webp ../manifest.webmanifest www/
cp -r ../fonts ../icons www/

echo "2/5 Preparando el proyecto Android..."
[ -d android ] || npx cap add android
npx cap sync android
python3 -I android-icons.py ../judo-logo.webp android/app/src/main/res
sed -i -E "s/versionCode [0-9]+/versionCode $VCODE/; s/versionName \"[^\"]*\"/versionName \"$VNAME\"/" android/app/build.gradle

echo "3/5 Compilando..."
(cd android && ./gradlew --no-daemon -q assembleRelease)

echo "4/5 Firmando..."
if [ ! -f "$KS" ]; then
  mkdir -p "$KEYS" && chmod 700 "$KEYS"
  head -c 32 /dev/urandom | base64 | tr -d '/+=' > "$PASSFILE" && chmod 600 "$PASSFILE"
  keytool -genkeypair -keystore "$KS" -alias judo -keyalg RSA -keysize 4096 -validity 36500 \
    -storepass:file "$PASSFILE" -keypass:file "$PASSFILE" -dname "CN=Judo Olimpia Evaluaciones" 2>/dev/null
  chmod 600 "$KS"
fi
mkdir -p dist
"$BT/zipalign" -f -p 4 android/app/build/outputs/apk/release/app-release-unsigned.apk dist/aligned.apk
"$BT/apksigner" sign --ks "$KS" --ks-key-alias judo --ks-pass "file:$PASSFILE" \
  --out dist/judo-evaluaciones.apk dist/aligned.apk
rm -f dist/aligned.apk dist/*.idsig

echo "5/5 Verificando..."
"$BT/apksigner" verify dist/judo-evaluaciones.apk
echo "Listo: apk/dist/judo-evaluaciones.apk (versión $VNAME, código $VCODE, $(du -h dist/judo-evaluaciones.apk | cut -f1))"
