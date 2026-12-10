#if canImport(SwiftUI)
  import SwiftUI

  extension Image {
    init(vnImage: VNImage) {
      #if canImport(UIKit)
        self.init(uiImage: vnImage)
      #else
        self.init(nsImage: vnImage)
      #endif
    }
  }

  extension Color {
    /// "#0A8FD1" → Color.
    init(vnHex hex: String) {
      let n = UInt32(hex.dropFirst(), radix: 16) ?? 0
      self.init(red: Double((n >> 16) & 255) / 255, green: Double((n >> 8) & 255) / 255, blue: Double(n & 255) / 255)
    }
  }

  extension View {
    @ViewBuilder func vnForeground(_ color: Color?) -> some View {
      if let color { foregroundColor(color) } else { self }
    }
  }

  /// Square brand tile: the brand's logo on its colour, or its short mark when there is no logo.
  ///
  ///     BrandTile("gs25")
  ///     BrandTile("highlands", size: 56, radius: 12)
  public struct BrandTile: View {
    let brand: Brand?
    let size: CGFloat
    let radius: CGFloat?

    public init(_ id: String, size: CGFloat = 44, radius: CGFloat? = nil) {
      self.init(brand: VNLogos.brand(id), size: size, radius: radius)
    }

    public init(brand: Brand?, size: CGFloat = 44, radius: CGFloat? = nil) {
      self.brand = brand
      self.size = size
      self.radius = radius
    }

    public var body: some View {
      if let brand {
        let shape = RoundedRectangle(cornerRadius: radius ?? (size * 0.24).rounded(), style: .continuous)
        ZStack {
          Color(vnHex: brand.background)
          if let image = brand.image {
            Image(vnImage: image).resizable().interpolation(.high).aspectRatio(contentMode: .fill)
          } else {
            Text(brand.mark)
              .font(.system(size: (size * (brand.mark.count > 2 ? 0.28 : 0.4)).rounded(), weight: .bold))
              .foregroundColor(Color(vnHex: brand.foreground))
          }
        }
        .frame(width: size, height: size)
        .clipShape(shape)
        .overlay(isDark(brand.background) ? shape.strokeBorder(Color.white.opacity(0.14), lineWidth: 1) : nil)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text(brand.name))
        .accessibilityAddTraits(.isImage)
      }
    }

    private func isDark(_ hex: String) -> Bool {
      let n = UInt32(hex.dropFirst(), radix: 16) ?? 0
      let r = Double((n >> 16) & 255), g = Double((n >> 8) & 255), b = Double(n & 255)
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.16
    }
  }

  /// Bank wordmark at a fixed height. `.mono` draws it in one colour: `tint`, or the
  /// foreground colour. Banks without a logo file (NCB) show the name.
  ///
  ///     BankLogo("vcb")
  ///     BankLogo("hsbc", height: 20, variant: .mono, tint: .white)
  public struct BankLogo: View {
    public enum Variant: Sendable { case color, mono }

    let bank: Bank?
    let height: CGFloat
    let variant: Variant
    let tint: Color?

    public init(_ id: String, height: CGFloat = 24, variant: Variant = .color, tint: Color? = nil) {
      self.init(bank: VNLogos.bank(id), height: height, variant: variant, tint: tint)
    }

    public init(bank: Bank?, height: CGFloat = 24, variant: Variant = .color, tint: Color? = nil) {
      self.bank = bank
      self.height = height
      self.variant = variant
      self.tint = tint
    }

    public var body: some View {
      if let bank {
        Group {
          if variant == .mono, let image = bank.monoImage {
            Image(vnImage: image).renderingMode(.template).resizable().interpolation(.high)
              .aspectRatio(contentMode: .fit)
              .vnForeground(tint)
          } else if let image = bank.image {
            Image(vnImage: image).renderingMode(.original).resizable().interpolation(.high)
              .aspectRatio(contentMode: .fit)
          } else {
            Text(bank.name)
              .font(.system(size: (height * 0.7).rounded(), weight: .bold))
              .foregroundColor(tint ?? Color(vnHex: bank.color))
              .fixedSize()
          }
        }
        .frame(height: height)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text(bank.name))
        .accessibilityAddTraits(.isImage)
      }
    }
  }

  /// A Vietnamese dish, square. `.icon` is the drawing (`tile` sets it on its region's
  /// colour); `.seal` is the round stamp with the dish's name.
  ///
  ///     DishLogo("pho-bo", size: 48, tile: true)
  ///     DishLogo("bun-bo-hue", size: 96, variant: .seal)
  public struct DishLogo: View {
    public enum Variant: Sendable { case icon, seal }

    let dish: Dish?
    let size: CGFloat
    let variant: Variant
    let tile: Bool

    public init(_ id: String, size: CGFloat = 48, variant: Variant = .icon, tile: Bool = false) {
      self.init(dish: VNLogos.dish(id), size: size, variant: variant, tile: tile)
    }

    public init(dish: Dish?, size: CGFloat = 48, variant: Variant = .icon, tile: Bool = false) {
      self.dish = dish
      self.size = size
      self.variant = variant
      self.tile = tile
    }

    public var body: some View {
      if let dish, let image = variant == .seal ? dish.sealImage : dish.iconImage {
        Image(vnImage: image).resizable().interpolation(.high)
          .frame(width: size, height: size)
          .background(
            tile && variant == .icon
              ? RoundedRectangle(cornerRadius: (size * 0.24).rounded(), style: .continuous).fill(Color(vnHex: dish.background))
              : nil
          )
          .accessibilityLabel(Text(dish.name))
      }
    }
  }

  /// A tech logo (language, framework, cloud, dev tool) fitted in a `size` square.
  /// `.mono` draws the one-colour version in `color` (or the foreground colour); `.dark` is the
  /// version for dark backgrounds. A version the logo doesn't have falls back to the colour one.
  ///
  ///     TechLogo("python", size: 32)
  ///     TechLogo("github", variant: .mono, color: .white)
  public struct TechLogo: View {
    public enum Variant: Sendable { case icon, mono, dark }

    let tech: Tech?
    let size: CGFloat
    let variant: Variant
    let color: Color?

    public init(_ id: String, size: CGFloat = 48, variant: Variant = .icon, color: Color? = nil) {
      self.init(tech: VNLogos.techLogo(id), size: size, variant: variant, color: color)
    }

    public init(tech: Tech?, size: CGFloat = 48, variant: Variant = .icon, color: Color? = nil) {
      self.tech = tech
      self.size = size
      self.variant = variant
      self.color = color
    }

    public var body: some View {
      if let tech {
        Group {
          if variant == .mono, let mono = tech.monoImage {
            Image(vnImage: mono).renderingMode(.template).resizable().interpolation(.high).aspectRatio(contentMode: .fit)
              .foregroundColor(color)
          } else if let image = (variant == .dark ? tech.darkImage : nil) ?? tech.image {
            Image(vnImage: image).resizable().interpolation(.high).aspectRatio(contentMode: .fit)
          }
        }
        .frame(width: size, height: size)
        .accessibilityLabel(Text(tech.name))
      }
    }
  }

  /// A line icon, drawn as vector strokes in one colour: `color`, or the foreground colour.
  ///
  ///     LineIcon("khue-van-cac")
  ///     LineIcon("cho-noi-cai-rang", size: 32, strokeWidth: 1.5, color: .orange)
  public struct LineIcon: View {
    let line: Line?
    let size: CGFloat
    let strokeWidth: CGFloat
    let color: Color?

    public init(_ id: String, size: CGFloat = 24, strokeWidth: CGFloat = 1.75, color: Color? = nil) {
      self.init(line: VNLogos.line(id), size: size, strokeWidth: strokeWidth, color: color)
    }

    /// `strokeWidth` is on the 24 px grid, so it grows with `size` the way the SVG does.
    public init(line: Line?, size: CGFloat = 24, strokeWidth: CGFloat = 1.75, color: Color? = nil) {
      self.line = line
      self.size = size
      self.strokeWidth = strokeWidth
      self.color = color
    }

    public var body: some View {
      if let line {
        let paths = LinePaths.shared.paths(line)
        ZStack {
          LineShape(path: paths.stroked)
            .stroke(style: StrokeStyle(lineWidth: strokeWidth * size / 24, lineCap: .round, lineJoin: .round))
          LineShape(path: paths.filled).fill()
        }
        .frame(width: size, height: size)
        .vnForeground(color)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(Text(line.name))
        .accessibilityAddTraits(.isImage)
      }
    }
  }

  /// A line icon's drawing as a SwiftUI shape, scaled from the 24 × 24 grid to its frame.
  public struct LineShape: Shape {
    let path: Path

    public init(_ line: Line, filled: Bool = false) {
      let p = LinePaths.shared.paths(line)
      path = filled ? p.filled : p.stroked
    }

    init(path: Path) { self.path = path }

    public func path(in rect: CGRect) -> Path {
      let s = min(rect.width, rect.height) / 24
      let t = CGAffineTransform(translationX: rect.minX + (rect.width - 24 * s) / 2, y: rect.minY + (rect.height - 24 * s) / 2).scaledBy(x: s, y: s)
      return path.applying(t)
    }
  }

  /// Parsed paths, kept so a list of icons parses each one once.
  final class LinePaths: @unchecked Sendable {
    static let shared = LinePaths()
    private var cache: [String: (stroked: Path, filled: Path)] = [:]
    private let lock = NSLock()

    func paths(_ line: Line) -> (stroked: Path, filled: Path) {
      lock.lock()
      defer { lock.unlock() }
      if let hit = cache[line.id] { return hit }
      let cg = line.cgPaths
      let p = (stroked: Path(cg.stroked), filled: Path(cg.filled))
      cache[line.id] = p
      return p
    }
  }
#endif
