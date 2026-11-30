import CoreGraphics
import Foundation

/// SVG path data ("M2 4c3 .4 5 2.6 6 6…") to a CGPath, for the line icons. Covers every command:
/// M L H V C S Q T A Z, absolute and relative; arcs become cubic curves.
enum PathData {
  static func cgPath(_ d: String) -> CGPath {
    let path = CGMutablePath()
    var scanner = Scanner(d)
    var current = CGPoint.zero, start = CGPoint.zero
    var lastControl: CGPoint? = nil  // for S and T
    var lastCommand: Character = " "
    var command: Character = " "

    while true {
      scanner.skipSeparators()
      guard let c = scanner.peek else { break }
      if c.isLetter {
        command = c
        scanner.advance()
      } else if command == " " {
        break  // numbers before any command
      }
      // After M, extra pairs are line-tos.
      let rel = command.isLowercase
      func pt(_ x: CGFloat, _ y: CGFloat) -> CGPoint { rel ? CGPoint(x: current.x + x, y: current.y + y) : CGPoint(x: x, y: y) }
      guard let upper = command.uppercased().first else { break }
      switch upper {
      case "Z":
        path.closeSubpath()
        current = start
        lastControl = nil
        lastCommand = command
        command = " "
        continue
      case "M":
        guard let x = scanner.number(), let y = scanner.number() else { return path }
        current = pt(x, y)
        start = current
        path.move(to: current)
        command = rel ? "l" : "L"
        lastControl = nil
      case "L":
        guard let x = scanner.number(), let y = scanner.number() else { return path }
        current = pt(x, y)
        path.addLine(to: current)
        lastControl = nil
      case "H":
        guard let x = scanner.number() else { return path }
        current = CGPoint(x: rel ? current.x + x : x, y: current.y)
        path.addLine(to: current)
        lastControl = nil
      case "V":
        guard let y = scanner.number() else { return path }
        current = CGPoint(x: current.x, y: rel ? current.y + y : y)
        path.addLine(to: current)
        lastControl = nil
      case "C":
        guard let x1 = scanner.number(), let y1 = scanner.number(), let x2 = scanner.number(), let y2 = scanner.number(),
          let x = scanner.number(), let y = scanner.number()
        else { return path }
        let c1 = pt(x1, y1), c2 = pt(x2, y2), end = pt(x, y)
        path.addCurve(to: end, control1: c1, control2: c2)
        lastControl = c2
        current = end
      case "S":
        guard let x2 = scanner.number(), let y2 = scanner.number(), let x = scanner.number(), let y = scanner.number() else { return path }
        let c1 = "CcSs".contains(lastCommand) ? reflect(lastControl, current) : current
        let c2 = pt(x2, y2), end = pt(x, y)
        path.addCurve(to: end, control1: c1, control2: c2)
        lastControl = c2
        current = end
      case "Q":
        guard let x1 = scanner.number(), let y1 = scanner.number(), let x = scanner.number(), let y = scanner.number() else { return path }
        let c = pt(x1, y1), end = pt(x, y)
        path.addQuadCurve(to: end, control: c)
        lastControl = c
        current = end
      case "T":
        guard let x = scanner.number(), let y = scanner.number() else { return path }
        let c = "QqTt".contains(lastCommand) ? reflect(lastControl, current) : current
        let end = pt(x, y)
        path.addQuadCurve(to: end, control: c)
        lastControl = c
        current = end
      case "A":
        guard let rx = scanner.number(), let ry = scanner.number(), let rot = scanner.number(),
          let large = scanner.flag(), let sweep = scanner.flag(), let x = scanner.number(), let y = scanner.number()
        else { return path }
        let end = pt(x, y)
        arc(path, from: current, to: end, rx: rx, ry: ry, rotation: rot, large: large, sweep: sweep)
        current = end
        lastControl = nil
      default:
        return path
      }
      lastCommand = command
    }
    return path
  }

  private static func reflect(_ control: CGPoint?, _ around: CGPoint) -> CGPoint {
    guard let c = control else { return around }
    return CGPoint(x: 2 * around.x - c.x, y: 2 * around.y - c.y)
  }

  /// SVG elliptical arc (endpoint form) as cubic curves, per the SVG spec's appendix F.6.
  private static func arc(_ path: CGMutablePath, from p0: CGPoint, to p1: CGPoint, rx rxIn: CGFloat, ry ryIn: CGFloat,
                          rotation: CGFloat, large: Bool, sweep: Bool) {
    if p0 == p1 { return }
    var rx = abs(rxIn), ry = abs(ryIn)
    if rx == 0 || ry == 0 { path.addLine(to: p1); return }
    let phi = rotation * .pi / 180, cosP = cos(phi), sinP = sin(phi)
    let dx = (p0.x - p1.x) / 2, dy = (p0.y - p1.y) / 2
    let x1 = cosP * dx + sinP * dy, y1 = -sinP * dx + cosP * dy
    let lambda = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry)
    if lambda > 1 { rx *= sqrt(lambda); ry *= sqrt(lambda) }
    let num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1
    let den = rx * rx * y1 * y1 + ry * ry * x1 * x1
    var k = sqrt(max(0, num / den))
    if large == sweep { k = -k }
    let cx1 = k * rx * y1 / ry, cy1 = -k * ry * x1 / rx
    let cx = cosP * cx1 - sinP * cy1 + (p0.x + p1.x) / 2
    let cy = sinP * cx1 + cosP * cy1 + (p0.y + p1.y) / 2
    func angle(_ ux: CGFloat, _ uy: CGFloat, _ vx: CGFloat, _ vy: CGFloat) -> CGFloat {
      let a = atan2(ux * vy - uy * vx, ux * vx + uy * vy)
      return a
    }
    let theta1 = angle(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry)
    var delta = angle((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry)
    if !sweep && delta > 0 { delta -= 2 * .pi } else if sweep && delta < 0 { delta += 2 * .pi }
    let segments = Int(ceil(abs(delta) / (.pi / 2)))
    let step = delta / CGFloat(segments)
    let t = 4 / 3 * tan(step / 4)
    func point(_ a: CGFloat) -> CGPoint {
      CGPoint(x: cx + rx * cos(a) * cosP - ry * sin(a) * sinP, y: cy + rx * cos(a) * sinP + ry * sin(a) * cosP)
    }
    func derivative(_ a: CGFloat) -> CGPoint {
      CGPoint(x: -rx * sin(a) * cosP - ry * cos(a) * sinP, y: -rx * sin(a) * sinP + ry * cos(a) * cosP)
    }
    var a = theta1
    for i in 0..<segments {
      let b = a + step
      let s = point(a), e = i == segments - 1 ? p1 : point(b)
      let da = derivative(a), db = derivative(b)
      path.addCurve(to: e, control1: CGPoint(x: s.x + t * da.x, y: s.y + t * da.y), control2: CGPoint(x: e.x - t * db.x, y: e.y - t * db.y))
      a = b
    }
  }

  /// Reads numbers and flags out of path data; commas and spaces separate, "-" and "." can too.
  struct Scanner {
    let chars: [Character]
    var i = 0
    init(_ s: String) { chars = Array(s) }
    var peek: Character? { i < chars.count ? chars[i] : nil }
    mutating func advance() { i += 1 }
    mutating func skipSeparators() { while let c = peek, c == " " || c == "," || c == "\n" || c == "\t" || c == "\r" { i += 1 } }

    mutating func number() -> CGFloat? {
      skipSeparators()
      let begin = i
      if let c = peek, c == "-" || c == "+" { i += 1 }
      var dot = false, digits = false
      while let c = peek {
        if c.isASCII && c.isNumber { digits = true; i += 1 }
        else if c == "." && !dot { dot = true; i += 1 }
        else { break }
      }
      if digits, let c = peek, c == "e" || c == "E" {
        i += 1
        if let s = peek, s == "-" || s == "+" { i += 1 }
        while let c = peek, c.isASCII && c.isNumber { i += 1 }
      }
      guard digits, let v = Double(String(chars[begin..<i])) else { i = begin; return nil }
      return CGFloat(v)
    }

    /// Arc flags are one digit and may run together: "a1 1 0 011 1".
    mutating func flag() -> Bool? {
      skipSeparators()
      guard let c = peek, c == "0" || c == "1" else { return nil }
      i += 1
      return c == "1"
    }
  }
}

extension Line {
  /// What to stroke and what to fill, on the 24 × 24 grid. A filled dot is stroked too, as in
  /// the SVG, where it keeps the 1.75 stroke around its fill.
  public var cgPaths: (stroked: CGPath, filled: CGPath) {
    let stroked = CGMutablePath(), filled = CGMutablePath()
    for shape in paths {
      let p = PathData.cgPath(shape.d)
      stroked.addPath(p)
      if shape.isFilled { filled.addPath(p) }
    }
    return (stroked, filled)
  }
}
