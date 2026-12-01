// Cạp váy Mường line icon (Tân Lạc, Lạc Sơn, Yên Thuỷ · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CapVayMuongHoaBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cạp váy Mường". */
  title?: string;
};

/** Cạp váy Mường, Tân Lạc, Lạc Sơn, Yên Thuỷ · Phú Thọ mới. Line icon on the 24 px grid. */
export function CapVayMuongHoaBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Cạp váy Mường", ...props }: CapVayMuongHoaBinhIconProps) {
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
      <rect x="2.4" y="5.4" width="19.2" height="13.2" rx="1"/><path d="M2.4 9.4h19.2M2.4 15h19.2"/><path d="M4.6 7.4 6 6.2l1.4 1.2L6 8.6ZM10.6 7.4 12 6.2l1.4 1.2L12 8.6ZM16.6 7.4 18 6.2l1.4 1.2L18 8.6Z"/><circle cx="12" cy="12.2" r="1.2"/>
    </svg>
  );
}

export default CapVayMuongHoaBinhIcon;
