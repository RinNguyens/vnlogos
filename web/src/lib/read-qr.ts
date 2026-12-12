// Reads the text out of a QR code in a picture (a screenshot of a bank app, a photo of an old
// stand), in the browser: the picture never leaves the page. Uses the browser's own
// BarcodeDetector where there is one, and jsQR otherwise, loaded only when someone uploads.

type Detector = { detect: (src: CanvasImageSource) => Promise<{ rawValue: string }[]> }
declare global { interface Window { BarcodeDetector?: new (o: { formats: string[] }) => Detector } }

/** Draws the picture at most `max` pixels on its long side. */
async function draw(file: Blob, max: number) {
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const w = Math.max(1, Math.round(bmp.width * scale)), h = Math.max(1, Math.round(bmp.height * scale))
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h })
  const g = canvas.getContext("2d", { willReadFrequently: true })!
  // A clear PNG (a QR saved without a ground) reads as black on black: give it white.
  g.fillStyle = "#fff"
  g.fillRect(0, 0, w, h)
  g.drawImage(bmp, 0, 0, w, h)
  bmp.close()
  return { canvas, g, w, h }
}

/** The QR's text, or null when the picture has no readable QR code. */
export async function readQr(file: Blob): Promise<string | null> {
  if (window.BarcodeDetector) {
    try {
      const { canvas } = await draw(file, 2000)
      const found = await new window.BarcodeDetector({ formats: ["qr_code"] }).detect(canvas)
      if (found[0]?.rawValue) return found[0].rawValue
    } catch { /* no QR support here after all: try jsQR */ }
  }
  const { default: jsQR } = await import("jsqr")
  // Big photos read faster smaller, small screenshots need every pixel: try both.
  for (const max of [1200, 2400]) {
    const { g, w, h } = await draw(file, max)
    const hit = jsQR(g.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "attemptBoth" })
    if (hit?.data) return hit.data
  }
  return null
}
