#!/bin/bash
# Used by .github/workflows/release.yml: builds and signs dist/Statistics-<version>.apk
# (and dist/<Edition>-<version>.apk for every edition in src/editions/)
# for the version in version.txt, then checks the result. Needs KEYSTORE and KEYPASS.
# With CERTIFICATE set, the APK must carry that certificate (SHA-256).
set -euo pipefail
cd "$(dirname "$0")"
read -r NAME CODE < version.txt
if [ -z "${ANDROID_JAR:-}" ]; then
  # sdkmanager may stop reading before "yes" is done
  (yes || true) | "$ANDROID_HOME/cmdline-tools/latest/bin/sdkmanager" 'platforms;android-34' 'build-tools;35.0.0' > /dev/null
  export ANDROID_JAR="$ANDROID_HOME/platforms/android-34/android.jar" R8_JAR="$ANDROID_HOME/build-tools/35.0.0/lib/d8.jar"
  export PATH="$ANDROID_HOME/build-tools/35.0.0:$PATH"
fi
for E in "" $(ls ../src/editions); do
EDITION="$E" sh build-apk.sh "$NAME" "$CODE"
N=${E:-statistics}; APK="../dist/${N^}-$NAME.apk"
SIGNED=$(apksigner verify --print-certs "$APK" | sed -n 's/^Signer #1 certificate SHA-256 digest: //p')
if [ -z "$SIGNED" ] || { [ -n "${CERTIFICATE:-}" ] && [ "$SIGNED" != "$CERTIFICATE" ]; }; then
  echo "::error::The APK is not signed with the key of the earlier versions."; exit 1
fi
unzip -p "$APK" assets/index.html | cmp - "../dist/${E:-statistics}-app.html"
echo "Built $APK, version $NAME (code $CODE), certificate $SIGNED"
done
