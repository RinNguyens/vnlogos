// Rasterises SVG files to PNG with AppKit, for the native packages (scripts/native.mjs).
// Reads jobs from stdin, one per line: "<svg path>\t<png path>\t<width>\t<height>".
// macOS only; NSImage draws SVG gradients, clip paths and text the way Safari does.
import AppKit

var count = 0
while let line = readLine() {
  let f = line.split(separator: "\t").map(String.init)
  guard f.count == 4, let w = Int(f[2]), let h = Int(f[3]), let image = NSImage(contentsOfFile: f[0]) else {
    FileHandle.standardError.write("cannot read \(line)\n".data(using: .utf8)!)
    exit(1)
  }
  let rep = NSBitmapImageRep(
    bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
    hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  rep.size = NSSize(width: w, height: h)
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSGraphicsContext.current?.imageInterpolation = .high
  image.draw(in: NSRect(x: 0, y: 0, width: w, height: h), from: .zero, operation: .copy, fraction: 1)
  NSGraphicsContext.restoreGraphicsState()
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: f[1]))
  count += 1
}
print("rasterised \(count) files")
