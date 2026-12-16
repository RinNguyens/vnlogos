// Rasterises SVG files to PNG with AppKit, for the native packages (scripts/native.mjs) and the
// website's share cards (scripts/og-cards.mjs).
// Reads jobs from stdin, one per line: "<svg path>\t<png path>\t<width>\t<height>", which stretches
// the SVG over the whole PNG, or "<svg path>\t<png path>\t<width>\t<height>\t<grounds>\t<margin>",
// which centres the SVG at its own aspect ratio, `margin` (a fraction of the side, 0.2) clear on
// every side, on an opaque ground. `grounds` is "#ffffff" or "#ffffff/#18181b": with two, the
// second is used when most of the logo is drawn near-white (a white logo made for dark tiles).
// macOS only; NSImage draws SVG gradients, clip paths and text the way Safari does.
import AppKit

func colour(_ hex: String) -> NSColor? {
  let s = hex.hasPrefix("#") ? String(hex.dropFirst()) : hex
  guard s.count == 6, let v = UInt32(s, radix: 16) else { return nil }
  return NSColor(deviceRed: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255, blue: CGFloat(v & 255) / 255, alpha: 1)
}

func bitmap(_ w: Int, _ h: Int, alpha: Bool) -> NSBitmapImageRep {
  let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: alpha ? 4 : 3,
    hasAlpha: alpha, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 32)!
  rep.size = NSSize(width: w, height: h)
  return rep
}

func drawing(into rep: NSBitmapImageRep, _ body: () -> Void) {
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSGraphicsContext.current?.imageInterpolation = .high
  body()
  NSGraphicsContext.restoreGraphicsState()
}

/// Of the pixels the logo covers, the share that is near-white (read on a grid of about 10,000).
func whiteShare(_ rep: NSBitmapImageRep) -> Double {
  guard let p = rep.bitmapData else { return 0 }
  let step = max(1, Int((Double(rep.pixelsWide * rep.pixelsHigh) / 10_000).squareRoot()))
  var ink = 0, white = 0
  for y in stride(from: 0, to: rep.pixelsHigh, by: step) {
    for x in stride(from: 0, to: rep.pixelsWide, by: step) {
      let i = y * rep.bytesPerRow + x * 4
      let a = Int(p[i + 3])
      if a < 128 { continue }
      ink += 1
      // Premultiplied: un-premultiply before judging the colour.
      let lum = (0.299 * Double(p[i]) + 0.587 * Double(p[i + 1]) + 0.114 * Double(p[i + 2])) / Double(a)
      if lum > 0.9 { white += 1 }
    }
  }
  return ink == 0 ? 0 : Double(white) / Double(ink)
}

var count = 0
while let line = readLine() {
  let f = line.split(separator: "\t").map(String.init)
  guard f.count == 4 || f.count == 6, let w = Int(f[2]), let h = Int(f[3]), let image = NSImage(contentsOfFile: f[0]) else {
    FileHandle.standardError.write("cannot read \(line)\n".data(using: .utf8)!)
    exit(1)
  }
  let rep: NSBitmapImageRep
  if f.count == 6 {
    let grounds = f[4].split(separator: "/").map { colour(String($0)) }
    guard (1...2).contains(grounds.count), grounds.allSatisfy({ $0 != nil }), let margin = Double(f[5]), margin >= 0, margin < 0.5 else {
      FileHandle.standardError.write("bad grounds or margin in \(line)\n".data(using: .utf8)!)
      exit(1)
    }
    // The logo alone first, at the size it will have on the card, so its colours can be read.
    let boxW = Double(w) * (1 - 2 * margin), boxH = Double(h) * (1 - 2 * margin)
    let size = image.size.width > 0 && image.size.height > 0 ? image.size : NSSize(width: 1, height: 1)
    let scale = min(boxW / size.width, boxH / size.height)
    let dw = max(1, Int((size.width * scale).rounded())), dh = max(1, Int((size.height * scale).rounded()))
    let logo = bitmap(dw, dh, alpha: true)
    drawing(into: logo) { image.draw(in: NSRect(x: 0, y: 0, width: dw, height: dh), from: .zero, operation: .copy, fraction: 1) }
    let ground = grounds.count == 2 && whiteShare(logo) > 0.5 ? grounds[1]! : grounds[0]!
    rep = bitmap(w, h, alpha: false)
    drawing(into: rep) {
      ground.setFill()
      NSRect(x: 0, y: 0, width: w, height: h).fill()
      logo.draw(in: NSRect(x: (w - dw) / 2, y: (h - dh) / 2, width: dw, height: dh), from: .zero, operation: .sourceOver, fraction: 1, respectFlipped: false, hints: nil)
    }
  } else {
    rep = bitmap(w, h, alpha: true)
    drawing(into: rep) { image.draw(in: NSRect(x: 0, y: 0, width: w, height: h), from: .zero, operation: .copy, fraction: 1) }
  }
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: f[1]))
  count += 1
}
print("rasterised \(count) files")
