// Bánh lọc Quảng Bình line icon (Đồng Hới · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhLocQuangBinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh lọc Quảng Bình". */
  title?: string;
};

/** Bánh lọc Quảng Bình, Đồng Hới · Quảng Trị. Line icon on the 24 px grid. */
export function BanhLocQuangBinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh lọc Quảng Bình", ...props }: BanhLocQuangBinhIconProps) {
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
      <path d="M3 9l12-2 2 9-12 2Z"/><path d="M7 10.4l7-1 1 5-7 1Z"/><path d="M10 13c0-1.4 1.6-2 2.6-1.2"/><path d="M18 19h4"/><path d="M18 19c0 1.6 4 1.6 4 0"/>
    </svg>
  );
}

export default BanhLocQuangBinhIcon;
