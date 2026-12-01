// Hồ Núi Cốc line icon (Đại Từ · Thái Nguyên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoNuiCocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Núi Cốc". */
  title?: string;
};

/** Hồ Núi Cốc, Đại Từ · Thái Nguyên. Line icon on the 24 px grid. */
export function HoNuiCocIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Núi Cốc", ...props }: HoNuiCocIconProps) {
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
      <path d="M7.6 11c1.4-3.4 3-5.2 4.6-5.2s3.2 1.8 4.6 5.2"/><path d="M2 11c1-1.6 2.4-2.6 3.6-2.6S7.8 9.4 8.4 11"/><path d="M2 11h13"/><path d="M15 11l7-1.4M15 11l7 2"/><path d="M4 15.4h6M5.6 19c1.6.8 4 .8 5.6 0"/><path d="M15.4 17.6h5"/>
    </svg>
  );
}

export default HoNuiCocIcon;
