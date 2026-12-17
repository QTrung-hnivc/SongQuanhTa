#!/bin/sh
# Ubuntu: apt install openjdk-17-jdk-headless aapt apksigner zipalign dalvik-exchange android-sdk-platform-23
set -e
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
rm -rf obj; mkdir obj
javac --release 7 -cp $JAR -d obj src/vn/sinhvien/song/MainActivity.java
dalvik-exchange --dex --output=classes.dex obj
aapt package -f -M AndroidManifest.xml -A assets -I $JAR -F raw.apk
aapt add raw.apk classes.dex
zipalign -f 4 raw.apk aligned.apk
[ -f debug.keystore ] || keytool -genkeypair -keystore debug.keystore -storepass android -keypass android -alias key -keyalg RSA -validity 10000 -dname CN=SinhVien
apksigner sign --ks debug.keystore --ks-pass pass:android --out SongQuanhTa.apk aligned.apk
apksigner verify SongQuanhTa.apk
rm -f raw.apk aligned.apk classes.dex SongQuanhTa.apk.idsig
