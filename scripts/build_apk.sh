#!/usr/bin/env bash
# Build and sign the self-contained offline ArborCert ISA Android APK.
#
# Guardrails:
#   - Never boots an Android emulator.
#   - Keeps the release signing key strictly outside git (~/.android/arborcert-release.p12).
#   - Enforces a strict 3 GB RAM cap via systemd-run --user --scope -p MemoryMax=3G.
#   - Bundles dist/* (including Kokoro-82M neural read-along MP3s + JSON timings) into APK assets.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DIST_DIR="$ROOT_DIR/dist"
ANDROID_DIR="$ROOT_DIR/android"
ASSETS_DIR="$ANDROID_DIR/app/src/main/assets"
OUTPUT_APK="$DIST_DIR/arborcert-isa.apk"

export JAVA_HOME="${JAVA_HOME:-/home/crook/.local/share/mise/installs/java/temurin-21}"
export ANDROID_HOME="${ANDROID_HOME:-/home/crook/Android/Sdk}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"

# Ensure user systemd D-Bus address is set even in non-login shells.
UID_NUM="$(id -u)"
export XDG_RUNTIME_DIR="${XDG_RUNTIME_DIR:-/run/user/$UID_NUM}"
if [[ -z "${DBUS_SESSION_BUS_ADDRESS:-}" && -S "$XDG_RUNTIME_DIR/bus" ]]; then
  export DBUS_SESSION_BUS_ADDRESS="unix:path=$XDG_RUNTIME_DIR/bus"
fi

echo "==> [1/5] Verifying web bundle in $DIST_DIR"
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "    dist/index.html missing — running npm run build..."
  (cd "$ROOT_DIR" && npm run build)
fi
if [[ ! -f "$DIST_DIR/index.html" ]]; then
  echo "ERROR: $DIST_DIR/index.html still missing after build." >&2
  exit 1
fi

echo "==> [2/5] Syncing web bundle & neural audio into $ASSETS_DIR"
mkdir -p "$ASSETS_DIR"
rsync -a --delete \
  --exclude='*.apk' \
  --exclude='*.aab' \
  "$DIST_DIR/" "$ASSETS_DIR/"

AUDIO_COUNT="$(find "$ASSETS_DIR" -maxdepth 2 -name '*.mp3' | wc -l | tr -d ' ')"
echo "    Synced web assets (bundled MP3 chapters: $AUDIO_COUNT)"

echo "==> [3/5] Ensuring external release keystore (~/.android/arborcert-release.p12)"
KEYSTORE_DIR="$HOME/.android"
KEYSTORE_FILE="${ARBORCERT_KEYSTORE:-$KEYSTORE_DIR/arborcert-release.p12}"
PASS_FILE="${ARBORCERT_KEYSTORE_PASS_FILE:-$KEYSTORE_DIR/arborcert-release.pass}"
mkdir -p "$KEYSTORE_DIR"

if [[ -z "${ARBORCERT_KEYSTORE_PASSWORD:-}" ]]; then
  if [[ ! -f "$PASS_FILE" ]]; then
    umask 077
    /usr/bin/python3 -c 'import secrets; print(secrets.token_urlsafe(24))' > "$PASS_FILE"
    chmod 600 "$PASS_FILE"
  fi
  ARBORCERT_KEYSTORE_PASSWORD="$(tr -d '\r\n' < "$PASS_FILE")"
fi

if [[ ! -f "$KEYSTORE_FILE" ]]; then
  echo "    Generating new PKCS12 release signing key at $KEYSTORE_FILE"
  umask 077
  "$JAVA_HOME/bin/keytool" -genkeypair \
    -keystore "$KEYSTORE_FILE" \
    -storetype PKCS12 \
    -alias arborcert-isa \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass "$ARBORCERT_KEYSTORE_PASSWORD" \
    -keypass "$ARBORCERT_KEYSTORE_PASSWORD" \
    -dname "CN=ArborCert ISA, OU=ArborCert Studio, O=Seasoned Tree Care, L=Greenville, ST=SC, C=US"
  chmod 600 "$KEYSTORE_FILE"
fi

export ARBORCERT_KEYSTORE="$KEYSTORE_FILE"
export ARBORCERT_KEYSTORE_PASSWORD

echo "==> [4/5] Building signed release APK (3 GB MemoryMax cap, offline Gradle cache)"
cd "$ANDROID_DIR"

run_capped_gradle() {
  systemd-run --user --scope -p MemoryMax=3G ./gradlew "$@"
}

if ! run_capped_gradle --offline --no-daemon assembleRelease; then
  echo "WARN: Offline Gradle build reported missing artifact; retrying without --offline (still 3G RAM-capped)..." >&2
  run_capped_gradle --no-daemon assembleRelease
fi

BUILT_APK="$ANDROID_DIR/app/build/outputs/apk/release/app-release.apk"
NAMED_RELEASE_APK="$ANDROID_DIR/app/build/outputs/apk/release/arborcert-isa-release.apk"

if [[ ! -f "$BUILT_APK" ]]; then
  echo "ERROR: Expected signed APK not found at $BUILT_APK" >&2
  exit 1
fi

cp -f "$BUILT_APK" "$NAMED_RELEASE_APK"
cp -f "$BUILT_APK" "$OUTPUT_APK"

echo "==> [5/5] Verifying APK signature & checksums"
APKSIGNER="$ANDROID_HOME/build-tools/36.0.0/apksigner"
if [[ -x "$APKSIGNER" ]]; then
  "$APKSIGNER" verify --print-certs "$OUTPUT_APK" | head -n 4
fi

BYTE_SIZE="$(stat -c '%s' "$OUTPUT_APK")"
SHA256_SUM="$(sha256sum "$OUTPUT_APK" | awk '{print $1}')"

echo "============================================================"
echo "Signed APK: $OUTPUT_APK"
echo "Size:       $BYTE_SIZE bytes"
echo "SHA-256:    $SHA256_SUM"
echo "============================================================"
