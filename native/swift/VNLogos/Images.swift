import Foundation

#if canImport(UIKit)
  import UIKit
  /// UIImage on iOS, tvOS, watchOS and visionOS; NSImage on macOS.
  public typealias VNImage = UIImage
#elseif canImport(AppKit)
  import AppKit
  public typealias VNImage = NSImage
#endif

extension VNLogos {
  private final class Box { let image: VNImage; init(_ i: VNImage) { image = i } }
  nonisolated(unsafe) private static let cache = NSCache<NSString, Box>()

  /// A PNG from the package, cached after the first load.
  static func image(_ file: String?) -> VNImage? {
    guard let file else { return nil }
    if let hit = cache.object(forKey: file as NSString) { return hit.image }
    let name = (file as NSString).deletingPathExtension
    guard let url = Bundle.module.url(forResource: name, withExtension: "png", subdirectory: "assets"),
      let image = load(url)
    else { return nil }
    cache.setObject(Box(image), forKey: file as NSString)
    return image
  }

  private static func load(_ url: URL) -> VNImage? {
    #if canImport(UIKit)
      guard let data = try? Data(contentsOf: url) else { return nil }
      return UIImage(data: data, scale: 1)
    #else
      return NSImage(contentsOf: url)
    #endif
  }
}

extension Brand {
  /// The 512 px square tile.
  public var image: VNImage? { VNLogos.image(file) }
}

extension Bank {
  /// The colour wordmark, 144 px high; nil when there is no file yet (NCB).
  public var image: VNImage? { VNLogos.image(file) }
  /// The wordmark to draw in one colour (as a template image); nil unless `isOneColour`.
  public var monoImage: VNImage? { VNLogos.image(mono) }
}

extension Dish {
  /// The dish on a clear ground, 384 px square.
  public var iconImage: VNImage? { VNLogos.image(icon) }
  /// The round stamp with its name and hometown, 384 px square.
  public var sealImage: VNImage? { VNLogos.image(seal) }
}

extension Tech {
  /// The logo in colour, 160 px on its long side.
  public var image: VNImage? { VNLogos.image(icon) }
  /// The one-colour logo, to draw as a template image; nil when there is none.
  public var monoImage: VNImage? { VNLogos.image(mono) }
  /// The logo made for dark backgrounds; nil when the colour one works on both.
  public var darkImage: VNImage? { VNLogos.image(dark) }
}
