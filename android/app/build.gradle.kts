import java.io.File

plugins {
    alias(libs.plugins.android.application)
}

val userHome: String = System.getProperty("user.home") ?: ""
val defaultKeystorePath = "$userHome/.android/arborcert-release.p12"
val defaultPassFile = File("$userHome/.android/arborcert-release.pass")

val keystorePath: String = providers.environmentVariable("ARBORCERT_KEYSTORE")
    .orElse(defaultKeystorePath)
    .get()
val keystoreFileObj = File(keystorePath)

val keystorePasswordValue: String? = providers.environmentVariable("ARBORCERT_KEYSTORE_PASSWORD")
    .orNull
    ?.takeIf { it.isNotBlank() }
    ?: (if (defaultPassFile.isFile) defaultPassFile.readText().trim().takeIf { it.isNotBlank() } else null)

// Monotonically increasing versionCode (minutes since Unix epoch) so in-place APK upgrades always advance cleanly.
val versionCodeValue: Int = providers.environmentVariable("ARBORCERT_VERSION_CODE")
    .orElse((System.currentTimeMillis() / 60_000L).toString())
    .get()
    .toInt()

val versionNameValue: String = providers.environmentVariable("ARBORCERT_VERSION_NAME")
    .orElse("2.0.0")
    .get()

android {
    namespace = "com.seasonedtree.arborcert"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.seasonedtree.arborcert"
        minSdk = 31
        targetSdk = 36
        versionCode = versionCodeValue
        versionName = versionNameValue
    }

    signingConfigs {
        if (keystoreFileObj.isFile && !keystorePasswordValue.isNullOrBlank()) {
            create("release") {
                storeFile = keystoreFileObj
                storePassword = keystorePasswordValue
                keyAlias = "arborcert-isa"
                keyPassword = keystorePasswordValue
                storeType = "PKCS12"
            }
        }
    }

    buildTypes {
        release {
            signingConfig = signingConfigs.findByName("release")
            isMinifyEnabled = false
            isShrinkResources = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    // Keep bundled Kokoro neural narration MP3s uncompressed for zero-overhead seeking via WebViewAssetLoader.
    androidResources {
        noCompress += listOf("mp3", "ogg", "wav")
    }

    // Avoid uncached lint artifact downloads during offline release builds.
    lint {
        checkReleaseBuilds = false
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.activity.ktx)
    implementation(libs.androidx.webkit)
}
