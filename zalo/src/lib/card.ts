// Turning a card's SVG into a picture, and what the mini app does with the picture. The SVG comes
// from the website's own layouts (web/src/lib/stand.ts and lixi.ts), so the card here is the card
// on vnlogos.com/qr/ and /lucky-money/.
//
// Privacy, as on the website: the account number is drawn on the phone and goes to no server.
// The picture leaves the app only when the person taps save (to their own photo library) or send
// (Zalo's share sheet, to the chat they choose).
import { openShareSheet, saveImageToGallery } from "zmp-sdk"

const FONT = `system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`

let ctx: CanvasRenderingContext2D | null = null
/** Text width with the phone's own font, so long names shrink to fit (as on the website). */
export const measure = (text: string, size: number, weight: number) => {
  ctx ??= document.createElement("canvas").getContext("2d")
  if (!ctx) return text.length * size * 0.56
  ctx.font = `${weight} ${size}px ${FONT}`
  return ctx.measureText(text).width
}

/**
 * The SVG drawn as a PNG `width` pixels wide, as a data URL. Copied from svgPng in
 * web/src/lib/cutout.ts (which carries much else), returning a data URL for the Zalo APIs.
 */
export async function svgPng(svg: string, width: number): Promise<string> {
  const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const ratio = img.naturalWidth && img.naturalHeight ? img.naturalHeight / img.naturalWidth : 1
    const c = document.createElement("canvas")
    c.width = width; c.height = Math.round(width * ratio)
    const g = c.getContext("2d")!
    g.fillStyle = "#ffffff"
    g.fillRect(0, 0, c.width, c.height)
    g.drawImage(img, 0, 0, c.width, c.height)
    return c.toDataURL("image/png")
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Saves the picture to the phone's photo library (Zalo asks for the permission the first time). */
export async function savePicture(png: string) {
  await saveImageToGallery({ imageBase64Data: png })
}

export type SendResult = "sent" | "cancelled" | "unknown" | "saved"

/**
 * Opens Zalo's share sheet with the picture, so it goes into a chat. Zalo documents this API with
 * image URLs; a picture made on the phone has none, and uploading it somewhere to get one would send
 * the account number to a server. So the data URL is tried first, and if Zalo refuses it the picture
 * is saved to the photo library instead, for the person to send from the chat's photo button.
 */
export async function sendPicture(png: string): Promise<SendResult> {
  try {
    const r = await openShareSheet({ type: "image", data: { imageUrls: [png] } })
    const status = Number(r?.status)
    return status === 0 ? "cancelled" : status === 1 || status === 2 ? "sent" : "unknown"
  } catch {
    await savePicture(png)
    return "saved"
  }
}
