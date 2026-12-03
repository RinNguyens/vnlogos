#if canImport(SwiftUI) && canImport(AppKit)
  import AppKit
  import SwiftUI
  import XCTest

  @testable import VNLogos

  /// Draws every view into a PNG when VNLOGOS_GALLERY names a file, to look at by eye.
  final class GalleryTests: XCTestCase {
    @MainActor func testGallery() throws {
      guard #available(macOS 13, *) else { throw XCTSkip("ImageRenderer needs macOS 13") }
      let gallery = VStack(alignment: .leading, spacing: 14) {
        HStack(spacing: 10) {
          BrandTile("gs25")
          BrandTile("highlands", size: 56)
          BrandTile("phuc-long", radius: 22)
          BrandTile("7-eleven")
          BrandTile(brand: nil)
        }
        HStack(spacing: 12) {
          BankLogo("vcb")
          BankLogo("acb", height: 28)
          BankLogo("hsbc", variant: .mono, tint: .white).padding(4).background(Color(red: 0.07, green: 0.13, blue: 0.2))
          BankLogo("acb", variant: .mono, tint: .red)
          BankLogo("ncb")
        }
        HStack(spacing: 12) {
          DishLogo("pho-bo", tile: true)
          DishLogo("bun-bo-hue", size: 64)
          DishLogo("pho-bo", size: 96, variant: .seal)
        }
        HStack(spacing: 12) {
          TechLogo("python")
          TechLogo("golang", size: 40)
          TechLogo("adobe-photoshop", variant: .dark).padding(4).background(Color.black)
          TechLogo("github", variant: .mono, color: .purple)
        }
        HStack(spacing: 12) {
          LineIcon("khue-van-cac", size: 32)
          LineIcon("chua-mot-cot", size: 32, color: .orange)
          LineIcon("chieng-muong-hoa-binh", size: 48, strokeWidth: 1.25, color: .blue)
          LineIcon("cho-noi-cai-rang", size: 96)
          LineShape(VNLogos.line("ai-chi-lang")!).stroke(Color.green, lineWidth: 3).frame(width: 64, height: 64)
        }
      }
      .padding(16)
      .background(Color.white)
      .foregroundColor(Color(red: 0.24, green: 0.18, blue: 0.14))

      let renderer = ImageRenderer(content: gallery)
      renderer.scale = 2
      let image = try XCTUnwrap(renderer.cgImage)
      XCTAssertGreaterThan(image.width, 600)
      guard let path = ProcessInfo.processInfo.environment["VNLOGOS_GALLERY"] else { return }
      let png = NSBitmapImageRep(cgImage: image).representation(using: .png, properties: [:])!
      try png.write(to: URL(fileURLWithPath: path))
    }
  }
#endif
