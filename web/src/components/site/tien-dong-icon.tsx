// The sponsor mark: a cast coin with a square hole (tiền đồng), drawn on the 24 grid of the line
// icons, with four short strokes where the coin's four characters sit. Used wherever "Tài trợ"
// is labelled, in place of a megaphone; drawn in currentColor like a lucide icon. Proportions from
// a Minh Mạng Thông Bảo on Wikimedia Commons: the square boss about 0.3 of the diameter, sharp corners.
import type { SVGProps } from "react"

export function TienDongIcon({ strokeWidth = 1.75, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth}
      strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="9.2" />
      <rect x="9.2" y="9.2" width="5.6" height="5.6" />
      <path d="M11 5.4h2M11 18.6h2M5.4 11v2M18.6 11v2" />
    </svg>
  )
}
