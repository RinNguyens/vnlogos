import XCTest

@testable import VNLogos

#if canImport(AppKit)
  import AppKit
#endif

/// native/ in the repository, found from this file.
private let nativeDir = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent()
  .deletingLastPathComponent().deletingLastPathComponent()

private struct Fixtures: Decodable {
  let version: String
  let tokens: [[Token]]
  let match: [[Token]]

  enum Token: Decodable {
    case text(String), list([String]), none
    init(from decoder: Decoder) throws {
      let c = try decoder.singleValueContainer()
      if c.decodeNil() { self = .none }
      else if let s = try? c.decode(String.self) { self = .text(s) }
      else { self = .list(try c.decode([String].self)) }
    }
  }
}

final class VNLogosTests: XCTestCase {
  private let fixtures: Fixtures = {
    let data = try! Data(contentsOf: nativeDir.appendingPathComponent("fixtures/match.json"))
    return try! JSONDecoder().decode(Fixtures.self, from: data)
  }()

  func testCatalog() {
    XCTAssertEqual(VNLogos.version, fixtures.version)
    XCTAssertGreaterThanOrEqual(VNLogos.brands.count, 180)
    XCTAssertGreaterThanOrEqual(VNLogos.banks.count, 40)
    XCTAssertGreaterThanOrEqual(VNLogos.dishes.count, 38)
    XCTAssertGreaterThanOrEqual(VNLogos.lines.count, 497)
    XCTAssertEqual(VNLogos.brand("phuc-long")?.background, "#FFFFFF")
    XCTAssertEqual(VNLogos.brand("phuc-long")?.foreground, "#0F5132")
    XCTAssertEqual(VNLogos.bank("vcb")?.name, "Vietcombank")
    XCTAssertEqual(VNLogos.dish("pho-bo")?.name, "Phở bò")
    XCTAssertEqual(VNLogos.line("khue-van-cac")?.province, "ha-noi")
    XCTAssertNil(VNLogos.brand("nope"))
    XCTAssertGreaterThanOrEqual(VNLogos.techLogos.count, 1000)
    XCTAssertEqual(VNLogos.techLogo("golang")?.name, "Go")
    XCTAssertEqual(VNLogos.techLogo("python")?.categories, ["languages"])
    XCTAssertFalse(VNLogos.techCategories.isEmpty)
  }

  func testTokensMatchJavaScript() {
    for pair in fixtures.tokens {
      guard case .text(let text) = pair[0], case .list(let words) = pair[1] else { return XCTFail() }
      XCTAssertEqual(VNLogos.tokens(text), words, text)
    }
  }

  func testMatchBrandMatchesJavaScript() {
    XCTAssertGreaterThan(fixtures.match.count, 500)
    var wrong: [String] = []
    for pair in fixtures.match {
      guard case .text(let text) = pair[0] else { return XCTFail() }
      let want: String? = if case .text(let id) = pair[1] { id } else { nil }
      let got = VNLogos.matchBrand(text)?.id
      if got != want { wrong.append("\(text): \(got ?? "nil") ≠ \(want ?? "nil")") }
    }
    XCTAssertEqual(wrong, [])
    XCTAssertEqual(VNLogos.matchBrand("POS GS25 HCM")?.id, "gs25")
  }

  func testEveryFileLoads() {
    for b in VNLogos.brands { XCTAssertNotNil(b.image, b.id) }
    for b in VNLogos.banks {
      XCTAssertNotNil(b.image, b.id)
      if b.isOneColour { XCTAssertNotNil(b.monoImage, b.id) }
    }
    for d in VNLogos.dishes {
      XCTAssertNotNil(d.iconImage, d.id)
      XCTAssertNotNil(d.sealImage, d.id)
    }
    for t in VNLogos.techLogos {
      XCTAssertNotNil(t.image, t.id)
      if t.hasMono { XCTAssertNotNil(t.monoImage, t.id) }
      if t.hasDark { XCTAssertNotNil(t.darkImage, t.id) }
    }
  }

  func testPathsStayOnTheGrid() {
    for line in VNLogos.lines {
      let (stroked, filled) = line.cgPaths
      let box = stroked.boundingBoxOfPath.union(filled.boundingBoxOfPath)
      XCTAssertFalse(box.isEmpty, line.id)
      XCTAssert(box.minX > -0.5 && box.minY > -0.5 && box.maxX < 24.5 && box.maxY < 24.5, "\(line.id): \(box)")
    }
  }

  func testArcsAndShorthands() {
    // A circle written as two arcs, and an S curve that reflects its C.
    let circle = PathData.cgPath("M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z").boundingBoxOfPath
    XCTAssertEqual(circle.minX, 2, accuracy: 0.01)
    XCTAssertEqual(circle.maxX, 22, accuracy: 0.01)
    XCTAssertEqual(circle.minY, 2, accuracy: 0.01)
    XCTAssertEqual(circle.maxY, 22, accuracy: 0.01)
    let packed = PathData.cgPath("M1.5.5l2-1.5.5-.5a1 1 0 011 1").currentPoint
    XCTAssertEqual(packed.x, 5, accuracy: 0.01)
    XCTAssertEqual(packed.y, -0.5, accuracy: 0.01)
  }

  #if canImport(AppKit)
    /// Every line icon drawn from its parsed paths looks like the SVG drawn by AppKit.
    func testLineIconsMatchTheirSVG() throws {
      let logos = nativeDir.deletingLastPathComponent().appendingPathComponent("logos/lines")
      var worst: [(String, Double)] = []
      for line in VNLogos.lines {
        guard let svg = NSImage(contentsOf: logos.appendingPathComponent("\(line.id).svg")) else { return XCTFail(line.id) }
        let a = alpha(96) { ctx in
          NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
          svg.draw(in: NSRect(x: 0, y: 0, width: 96, height: 96))
        }
        let (stroked, filled) = line.cgPaths
        let b = alpha(96) { ctx in
          ctx.translateBy(x: 0, y: 96)
          ctx.scaleBy(x: 4, y: -4)
          ctx.setLineWidth(1.75)
          ctx.setLineCap(.round)
          ctx.setLineJoin(.round)
          ctx.addPath(stroked)
          ctx.strokePath()
          ctx.addPath(filled)
          ctx.fillPath()
        }
        let diff = zip(a, b).reduce(0.0) { $0 + abs(Double($1.0) - Double($1.1)) } / Double(a.count) / 255
        worst.append((line.id, diff))
      }
      worst.sort { $0.1 > $1.1 }
      XCTAssertLessThan(worst[0].1, 0.01, "most different: \(worst.prefix(5))")
    }

    private func alpha(_ size: Int, draw: (CGContext) -> Void) -> [UInt8] {
      var pixels = [UInt8](repeating: 0, count: size * size * 4)
      pixels.withUnsafeMutableBytes { buf in
        let ctx = CGContext(data: buf.baseAddress, width: size, height: size, bitsPerComponent: 8, bytesPerRow: size * 4,
                            space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
        NSGraphicsContext.saveGraphicsState()
        draw(ctx)
        NSGraphicsContext.restoreGraphicsState()
      }
      return stride(from: 3, to: pixels.count, by: 4).map { pixels[$0] }
    }
  #endif
}
