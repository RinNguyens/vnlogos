import groovy.json.JsonSlurper
import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
  id("com.android.library")
  id("org.jetbrains.kotlin.android")
  id("org.jetbrains.kotlin.plugin.compose")
  id("app.cash.paparazzi")
  `maven-publish`
}

// One version for npm, Swift and Android: the one in package.json. JitPack passes the tag
// (v0.4.0) and looks for exactly that version, so it is used as it is.
val packageJson = rootDir.resolve("../../package.json")
val vnlogosVersion = System.getenv("VERSION")
  ?: (JsonSlurper().parse(packageJson) as Map<*, *>)["version"] as String

android {
  namespace = "com.vnlogos"
  compileSdk = 35
  defaultConfig {
    minSdk = 21
    consumerProguardFiles("consumer-rules.pro")
  }
  sourceSets["main"].assets.srcDir(rootDir.resolve("../assets"))
  compileOptions {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
  }
  buildFeatures { compose = true }
  publishing { singleVariant("release") { withSourcesJar() } }
  testOptions { unitTests.isReturnDefaultValues = true }
}

kotlin { compilerOptions { jvmTarget.set(JvmTarget.JVM_17) } }

dependencies {
  val bom = platform("androidx.compose:compose-bom:2024.12.01")
  implementation(bom)
  implementation("androidx.compose.foundation:foundation")
  implementation("androidx.compose.ui:ui")
  implementation("androidx.compose.material3:material3")
  testImplementation("junit:junit:4.13.2")
  testImplementation("org.json:json:20240303")
}

publishing {
  publications {
    register<MavenPublication>("release") {
      groupId = System.getenv("GROUP") ?: "com.vnlogos"
      artifactId = "vnlogos"
      version = vnlogosVersion
      afterEvaluate { from(components["release"]) }
      pom {
        name.set("vnlogos")
        description.set("Logos from Vietnam and the world: banks, brands, dishes, line icons of every province, tech and Web3, for Jetpack Compose.")
        url.set("https://vnlogos.com")
        licenses { license { name.set("MIT (code, data, dishes, line icons); bank and brand logos are trademarks of their owners") } }
      }
    }
  }
}
