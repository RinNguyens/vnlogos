import Foundation

/// A merchant brand as it shows up on Vietnamese card statements.
public struct Brand: Identifiable, Hashable, Sendable, Decodable {
  public let id: String
  public let name: String
  /// Short letters drawn on the tile when there is no logo: "GS".
  public let mark: String
  /// Tile colour, "#RRGGBB".
  public let background: String
  /// Colour of the mark on the tile, "#RRGGBB".
  public let foreground: String
  public let category: String
  /// Merchant category codes.
  public let mccs: [String]
  /// Spellings banks print: "CIRCLE K", "CIRCLEK".
  public let aliases: [String]
  let notWith: [String]?
  let file: String?
}

/// A Vietnamese bank that issues cards.
public struct Bank: Identifiable, Hashable, Sendable, Decodable {
  public let id: String
  public let name: String
  /// Brand colour, "#RRGGBB".
  public let color: String
  public let accent: String
  let oneColour: Bool?
  let file: String?
  let mono: String?
  /// Width over height of the wordmark.
  public let aspect: Double?
  /// Whether the wordmark can be drawn in one colour (BankLogo's `.mono`).
  public var isOneColour: Bool { oneColour ?? false }
}

public enum Region: String, Hashable, Sendable, Decodable {
  /// Miền Bắc
  case bac
  /// Miền Trung
  case trung
  /// Miền Nam
  case nam
  /// Cả nước: a nationwide set of line icons, such as Tết (line icons only, never a dish)
  case caNuoc = "ca-nuoc"
}

/// A Vietnamese dish, drawn for vnlogos.
public struct Dish: Identifiable, Hashable, Sendable, Decodable {
  public let id: String
  /// "Phở bò"
  public let name: String
  /// "Beef noodle soup"
  public let english: String
  public let region: Region
  /// The town it is famous from.
  public let place: String
  public let description: String
  /// The region's tile colour.
  public let background: String
  /// The seal's colour.
  public let color: String
  let icon: String
  let seal: String
}

/// A line icon of a place or a piece of culture: 24 × 24, drawn with a 1.75 stroke.
public struct Line: Identifiable, Hashable, Sendable, Decodable {
  public let id: String
  public let name: String
  /// Province id after 1 July 2025: "ha-noi".
  public let province: String
  public let provinceName: String
  public let region: Region
  /// Province before the merger.
  public let oldProvince: String
  public let place: String?
  /// The drawing, as SVG path data on the 24 × 24 grid.
  public let paths: [Shape]

  public struct Shape: Hashable, Sendable, Decodable {
    public let d: String
    /// Filled (a dot) rather than stroked.
    public var isFilled: Bool { fill ?? false }
    let fill: Bool?
  }
}

/// A group of tech logos: `slug` "languages", `name` "Languages".
public struct TechCategory: Hashable, Sendable, Decodable {
  public let slug: String
  public let name: String
}

/// A tech logo: a programming language, framework, cloud or dev tool.
public struct Tech: Identifiable, Hashable, Sendable, Decodable {
  public let id: String
  /// "Python", "Next.js"
  public let name: String
  /// Other names people search for: "go" for golang.
  public let aliases: [String]
  /// Group slugs (see `VNLogos.techCategories`), the main one first.
  public let categories: [String]
  /// Brand colour, "#RRGGBB", when the logo has one.
  public let hex: String?
  public let website: String?
  /// Width over height of the logo.
  public let aspect: Double
  let icon: String
  let mono: String?
  let dark: String?
  /// Whether there is a one-colour version (TechLogo's `.mono`).
  public var hasMono: Bool { mono != nil }
  /// Whether there is a version made for dark backgrounds (TechLogo's `.dark`).
  public var hasDark: Bool { dark != nil }
}

struct Catalog: Decodable {
  let version: String
  let brands: [Brand]
  let banks: [Bank]
  let dishes: [Dish]
  let lines: [Line]
  let techCategories: [TechCategory]
  let tech: [Tech]
}
