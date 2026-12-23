#!/bin/sh
# Builds dist/Statistics-<version>.apk from dist/statistics-app.html.
# Usage: ANDROID_JAR=android.jar R8_JAR=r8.jar KEYSTORE=key.p12 KEYPASS=... ./build-apk.sh <version name> <version code>
# Needs aapt2, zipalign, apksigner and a JDK. android.jar is that of API level 34.
# Every update must be signed with the SAME keystore and carry a higher version code,
# otherwise phones refuse to install it over the old version.
set -e
cd "$(dirname "$0")"; T=$(mktemp -d); mkdir -p "$T/assets" "$T/cls" "$T/dex"
cp ../dist/statistics-app.html "$T/assets/index.html"
aapt2 compile --dir res -o "$T/res.zip"
aapt2 link -o "$T/a.apk" -I "$ANDROID_JAR" --manifest AndroidManifest.xml -A "$T/assets" --min-sdk-version 26 --target-sdk-version 34 --version-name "$1" --version-code "$2" "$T/res.zip"
javac -nowarn --release 8 -cp "$ANDROID_JAR" -d "$T/cls" $(find src -name '*.java')
java -cp "$R8_JAR" com.android.tools.r8.D8 --release --min-api 26 --lib "$ANDROID_JAR" --output "$T/dex" $(find "$T/cls" -name '*.class')
(cd "$T/dex" && zip -q "$T/a.apk" classes.dex)
zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$KEYSTORE" --ks-type PKCS12 --ks-pass env:KEYPASS --out "../dist/Statistics-$1.apk" "$T/b.apk"
rm -f "../dist/Statistics-$1.apk.idsig"; rm -rf "$T"
