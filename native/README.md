# vnlogos for Swift and Android

The same logos, dishes, line icons and tech logos as the npm package, for SwiftUI and Jetpack Compose. Bank
and brand logos, dishes and tech logos are PNG; the <!-- n:lines -->525<!-- /n --> line icons are vector paths, so they take any colour
and stroke width.

## Swift (iOS, macOS, tvOS, watchOS, visionOS)

In Xcode: **File › Add Package Dependencies…** and paste `https://github.com/RinNguyens/vnlogos`. Or in
`Package.swift`:

```swift
.package(url: "https://github.com/RinNguyens/vnlogos", from: "0.14.1")
// target: .product(name: "VNLogos", package: "vnlogos")
```

```swift
import VNLogos

BrandTile("gs25")
BrandTile("highlands", size: 56, radius: 12)
BankLogo("vcb", height: 24)
BankLogo("hsbc", variant: .mono, tint: .white)
DishLogo("pho-bo", size: 48, tile: true)
DishLogo("bun-bo-hue", size: 96, variant: .seal)
LineIcon("khue-van-cac", size: 32, color: .orange)
TechLogo("python", size: 32)
TechLogo("github", variant: .mono, color: .white)        // also .dark for dark backgrounds

VNLogos.matchBrand("POS GS25 HCM")?.id   // "gs25"
VNLogos.brand("phuc-long")?.background   // "#FFFFFF"
VNLogos.bank("vcb")?.image               // UIImage / NSImage
VNLogos.techLogo("golang")?.categories   // ["languages"]
```

iOS 15, macOS 12, tvOS 15, watchOS 8, visionOS 1. Line icons follow the foreground colour unless you pass
`color`; `LineShape(line)` gives the drawing as a SwiftUI `Shape`.

## Android (Jetpack Compose)

From JitPack, in `settings.gradle.kts`:

```kotlin
dependencyResolutionManagement {
  repositories { maven("https://jitpack.io") }
}
```

```kotlin
implementation("com.github.RinNguyens:vnlogos:v0.14.1")
```

```kotlin
import com.vnlogos.*

BrandTile("gs25")
BankLogo("hsbc", variant = BankLogoVariant.Mono, tint = Color.White)
DishLogo("pho-bo", tile = true)
LineIcon("khue-van-cac", size = 32.dp, color = Color(0xFFA8541F))
TechLogo("python", size = 32.dp)
TechLogo("github", variant = TechLogoVariant.Mono, color = Color.White)

VNLogos.catalog(context).matchBrand("POS GS25 HCM")?.id   // "gs25"
```

minSdk 21. Line icons follow `LocalContentColor` unless you pass `color`.

## How it is built

`npm run native` (on a Mac) writes `native/assets/` from `data/` and `logos/`: `vnlogos.json` with every
entry and the line icons as path data, the brand tiles as they are, and bank wordmarks, dishes and tech logos
(160 px on the long side) drawn to PNG by `scripts/rasterize.swift`. It also writes `native/fixtures/match.json`, the statement names
`matchBrand()` finds in JavaScript, which the Swift and Kotlin tests must find too. Commit both after
changing a logo; CI fails while they are out of date.

```bash
npm run native
swift test                                                         # Swift, from the repository root
cd native/android && ./gradlew :vnlogos:testDebugUnitTest          # Kotlin, with a Compose snapshot
```

Bank, brand and tech logos are trademarks of their owners ([TRADEMARKS.md](../TRADEMARKS.md)); the code, data,
dishes and line icons are MIT.
