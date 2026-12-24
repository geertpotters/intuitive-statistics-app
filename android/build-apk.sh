#!/bin/sh
# Builds dist/Statistics-<version>.apk from dist/statistics-app.html.
# Usage: ANDROID_JAR=android.jar R8_JAR=r8.jar KEYSTORE=key.p12 KEYPASS=... ./build-apk.sh <version name> <version code>
# With EDITION=<name>, it builds dist/<name>-app.html as a second app, with the package name, label and icon of
# src/editions/<name>/, so that both apps can be on one phone: dist/<Name>-<version>.apk.
# Needs aapt2, zipalign, apksigner and a JDK. android.jar is that of API level 34.
# Every update must be signed with the SAME keystore and carry a higher version code,
# otherwise phones refuse to install it over the old version.
set -e
cd "$(dirname "$0")"; T=$(mktemp -d); mkdir -p "$T/assets" "$T/cls" "$T/dex"
E=${EDITION:-}; V=$1; C=$2; OUT="../dist/Statistics-$V.apk"; set --
if [ -n "$E" ]; then
  D="../src/editions/$E"; OUT="../dist/$(echo "$E" | cut -c1 | tr a-z A-Z)$(echo "$E" | cut -c2-)-$V.apk"
  aapt2 compile --dir "$D/res" -o "$T/own.zip"
  set -- --rename-manifest-package "$(sed -n 's/.*"package": *"\([^"]*\)".*/\1/p' "$D/edition.json")" -R "$T/own.zip"
fi
cp "../dist/${E:-statistics}-app.html" "$T/assets/index.html"
aapt2 compile --dir res -o "$T/res.zip"
aapt2 link -o "$T/a.apk" -I "$ANDROID_JAR" --manifest AndroidManifest.xml -A "$T/assets" --min-sdk-version 26 --target-sdk-version 34 --version-name "$V" --version-code "$C" "$@" "$T/res.zip"
javac -nowarn --release 8 -cp "$ANDROID_JAR" -d "$T/cls" $(find src -name '*.java')
java -cp "$R8_JAR" com.android.tools.r8.D8 --release --min-api 26 --lib "$ANDROID_JAR" --output "$T/dex" $(find "$T/cls" -name '*.class')
(cd "$T/dex" && zip -q "$T/a.apk" classes.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KEYSTORE" --ks-type PKCS12 --ks-pass env:KEYPASS --out "$OUT" "$T/b.apk"
rm -f "$OUT.idsig"; rm -rf "$T"
