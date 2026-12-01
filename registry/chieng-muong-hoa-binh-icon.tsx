// Chiêng Mường line icon (Vùng Mường Hoà Bình · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChiengMuongHoaBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chiêng Mường". */
  title?: string;
};

/** Chiêng Mường, Vùng Mường Hoà Bình · Phú Thọ mới. Line icon on the 24 px grid. */
export function ChiengMuongHoaBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Chiêng Mường", ...props }: ChiengMuongHoaBinhIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      color={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={title}
      {...props}
    >
      <title>{title}</title>
      <path d="M2 3.6h20"/><path d="M9 3.6l2.4 2.8 2.4-2.8"/><circle cx="11.4" cy="13.6" r="7"/><path d="M13.4 6.9c3.4.9 5.8 3.4 5.8 6.7s-2.4 5.8-5.8 6.7"/><circle cx="11.4" cy="13.6" r="2" fill="currentColor"/>
    </svg>
  );
}

export default ChiengMuongHoaBinhIcon;
