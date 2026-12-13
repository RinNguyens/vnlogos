// swift-tools-version:5.10
// vnlogos for Apple platforms: data, brand matching and SwiftUI views. Sources and files live in
// native/ (native/assets is written by `npm run native`); this file sits at the root so Xcode
// can add the package from https://github.com/RinNguyens/vnlogos.
import PackageDescription

let package = Package(
  name: "VNLogos",
  platforms: [.iOS(.v15), .macOS(.v12), .tvOS(.v15), .watchOS(.v8), .visionOS(.v1)],
  products: [.library(name: "VNLogos", targets: ["VNLogos"])],
  targets: [
    .target(
      name: "VNLogos",
      path: "native",
      exclude: ["android", "fixtures", "swift/Tests", "README.md"],
      sources: ["swift/VNLogos"],
      resources: [.copy("assets")]
    ),
    .testTarget(name: "VNLogosTests", dependencies: ["VNLogos"], path: "native/swift/Tests"),
  ]
)
