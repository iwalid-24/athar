#!/usr/bin/env bash
# Athar - build the APK with the Android SDK build tools directly (aapt2 + javac + d8 + zipalign + apksigner).
# No Gradle needed. Signing is optional: set ATHAR_KEYSTORE and ATHAR_KS_PASS to sign.
set -euo pipefail
cd "$(dirname "$0")"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}}"
BT="$(ls -d "$SDK"/build-tools/* 2>/dev/null | sort -V | tail -1 || true)"
AJAR="$(ls "$SDK"/platforms/android-*/android.jar 2>/dev/null | sort -V | tail -1 || true)"
if [ -z "$BT" ]; then echo "error: no Android build-tools under $SDK (set ANDROID_HOME)"; exit 1; fi
if [ -z "$AJAR" ]; then echo "error: no android.jar under $SDK (install platform android-34)"; exit 1; fi

APP=app
OUT=build
VERSION_CODE="${VERSION_CODE:-35}"
VERSION_NAME="${VERSION_NAME:-3.12.14}"

echo "sdk:         $SDK"
echo "build-tools: $BT"
echo "android.jar: $AJAR"
echo "version:     $VERSION_NAME ($VERSION_CODE)"

rm -rf "$OUT"
mkdir -p "$OUT/gen" "$OUT/classes"

echo "[1/7] compiling resources"
"$BT/aapt2" compile --dir "$APP/res" -o "$OUT/res.zip"

echo "[2/7] linking resources + assets"
"$BT/aapt2" link \
  -o "$OUT/base.apk" \
  -I "$AJAR" \
  --manifest "$APP/AndroidManifest.xml" \
  -A "$APP/assets" \
  --java "$OUT/gen" \
  --min-sdk-version 21 \
  --target-sdk-version 34 \
  --version-code "$VERSION_CODE" \
  --version-name "$VERSION_NAME" \
  --auto-add-overlay \
  "$OUT/res.zip"

echo "[3/7] compiling java"
find "$APP/java" "$OUT/gen" -name '*.java' > "$OUT/sources.txt"
javac -encoding UTF-8 -source 8 -target 8 -nowarn -bootclasspath "$AJAR" -d "$OUT/classes" @"$OUT/sources.txt"

echo "[4/7] dexing"
"$BT/d8" --lib "$AJAR" --min-api 21 --output "$OUT" $(find "$OUT/classes" -name '*.class')

echo "[5/7] packaging dex"
(cd "$OUT" && zip -q base.apk classes.dex)

echo "[6/7] aligning"
"$BT/zipalign" -f -p 4 "$OUT/base.apk" "$OUT/aligned.apk"

echo "[7/7] signing"
if [ -n "${ATHAR_KEYSTORE:-}" ] && [ -n "${ATHAR_KS_PASS:-}" ]; then
  ALIAS="${ATHAR_KEY_ALIAS:-athar}"
  "$BT/apksigner" sign --ks "$ATHAR_KEYSTORE" --ks-pass "pass:$ATHAR_KS_PASS" \
    --ks-key-alias "$ALIAS" --v1-signing-enabled true --v2-signing-enabled true \
    --out "$OUT/Athar.apk" "$OUT/aligned.apk"
  "$BT/apksigner" verify --print-certs "$OUT/Athar.apk"
  echo "done: $(pwd)/$OUT/Athar.apk"
else
  cp "$OUT/aligned.apk" "$OUT/Athar-unsigned.apk"
  echo "no ATHAR_KEYSTORE / ATHAR_KS_PASS set: built an unsigned APK"
  echo "done: $(pwd)/$OUT/Athar-unsigned.apk (installable only after signing)"
fi
