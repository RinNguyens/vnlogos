import Foundation

/// Logos of banks and brands, Vietnamese and international, dishes, line icons and tech logos, from vnlogos.
///
///     VNLogos.brand("gs25")?.background        // "#0A8FD1"
///     VNLogos.matchBrand("POS GS25 HCM")?.id    // "gs25"
public enum VNLogos {
  static let catalog: Catalog = {
    guard let url = Bundle.module.url(forResource: "vnlogos", withExtension: "json", subdirectory: "assets"),
      let data = try? Data(contentsOf: url)
    else { fatalError("vnlogos: assets/vnlogos.json is missing from the package") }
    do {
      return try JSONDecoder().decode(Catalog.self, from: data)
    } catch {
      fatalError("vnlogos: cannot read assets/vnlogos.json: \(error)")
    }
  }()

  /// The vnlogos version the data comes from.
  public static var version: String { catalog.version }
  public static var brands: [Brand] { catalog.brands }
  public static var banks: [Bank] { catalog.banks }
  public static var dishes: [Dish] { catalog.dishes }
  public static var lines: [Line] { catalog.lines }
  /// Tech logos: programming languages, frameworks, cloud and dev tools.
  public static var techLogos: [Tech] { catalog.tech }
  public static var techCategories: [TechCategory] { catalog.techCategories }

  private static let brandById = Dictionary(uniqueKeysWithValues: catalog.brands.map { ($0.id, $0) })
  private static let bankById = Dictionary(uniqueKeysWithValues: catalog.banks.map { ($0.id, $0) })
  private static let dishById = Dictionary(uniqueKeysWithValues: catalog.dishes.map { ($0.id, $0) })
  private static let lineById = Dictionary(uniqueKeysWithValues: catalog.lines.map { ($0.id, $0) })
  private static let techById = Dictionary(uniqueKeysWithValues: catalog.tech.map { ($0.id, $0) })

  /// Brand by id: `VNLogos.brand("phuc-long")`.
  public static func brand(_ id: String) -> Brand? { brandById[id] }
  /// Bank by its short code: `VNLogos.bank("vcb")`.
  public static func bank(_ id: String) -> Bank? { bankById[id] }
  /// Dish by id: `VNLogos.dish("pho-bo")`.
  public static func dish(_ id: String) -> Dish? { dishById[id] }
  /// Line icon by id: `VNLogos.line("khue-van-cac")`.
  public static func line(_ id: String) -> Line? { lineById[id] }
  /// Tech logo by id: `VNLogos.techLogo("python")`.
  public static func techLogo(_ id: String) -> Tech? { techById[id] }

  /// Words without accents, in lower case: "Phở Thìn Lò Đúc" → ["pho", "thin", "lo", "duc"].
  public static func tokens(_ text: String) -> [String] {
    var plain = String.UnicodeScalarView()
    for s in text.decomposedStringWithCanonicalMapping.unicodeScalars where !(0x300...0x36F).contains(s.value) {
      plain.append(s)
    }
    let lower = String(plain).lowercased().replacingOccurrences(of: "đ", with: "d")
    var words: [String] = []
    var word = String.UnicodeScalarView()
    for s in lower.unicodeScalars {
      if isWordScalar(s) {
        word.append(s)
      } else if !word.isEmpty {
        words.append(String(word))
        word = String.UnicodeScalarView()
      }
    }
    if !word.isEmpty { words.append(String(word)) }
    return words
  }

  /// The brand a merchant name on a statement belongs to: "MINISTOP Q.3" → Ministop.
  /// A name or alias must appear as whole words; the earliest match wins, then the longest.
  public static func matchBrand(_ merchant: String) -> Brand? {
    let words = tokens(merchant)
    if words.isEmpty { return nil }
    let compact = words.joined()
    var best: (brand: Brand, start: Int, length: Int)?
    for entry in index {
      if entry.notWith.contains(where: { firstIndex(of: $0, in: words) != nil }) { continue }
      for alias in entry.aliases {
        let joined = alias.joined()
        let start: Int?
        if joined.count <= 2 { start = words == alias ? 0 : nil }
        else if compact == joined { start = 0 }
        else { start = firstIndex(of: alias, in: words) }
        guard let start else { continue }
        let length = joined.count
        if let b = best, start > b.start || (start == b.start && length <= b.length) { continue }
        best = (entry.brand, start, length)
      }
    }
    return best?.brand
  }

  private struct Entry {
    let brand: Brand
    let aliases: [[String]]
    let notWith: [[String]]
  }

  private static let index: [Entry] = catalog.brands.map { brand in
    var seen = Set<String>()
    let aliases = ([brand.name] + brand.aliases).map(tokens).filter { t in
      !t.isEmpty && seen.insert(t.joined(separator: " ")).inserted
    }
    return Entry(brand: brand, aliases: aliases, notWith: (brand.notWith ?? []).map(tokens))
  }

  private static func firstIndex(of needle: [String], in words: [String]) -> Int? {
    // As in JavaScript, an empty needle is found at the start.
    guard needle.count <= words.count else { return nil }
    if needle.isEmpty { return 0 }
    for start in 0...(words.count - needle.count) where Array(words[start..<start + needle.count]) == needle {
      return start
    }
    return nil
  }

  private static func isWordScalar(_ s: Unicode.Scalar) -> Bool {
    switch s.properties.generalCategory {
    case .uppercaseLetter, .lowercaseLetter, .titlecaseLetter, .modifierLetter, .otherLetter,
      .decimalNumber, .letterNumber, .otherNumber:
      return true
    default:
      return false
    }
  }
}
