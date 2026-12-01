// Thổ cẩm Jrai line icon (Biển Hồ · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThoCamJraiGiaLaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Jrai". */
  title?: string;
};

/** Thổ cẩm Jrai, Biển Hồ · Gia Lai. Line icon on the 24 px grid. */
export function ThoCamJraiGiaLaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Jrai", ...props }: ThoCamJraiGiaLaiIconProps) {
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
      <path d="M4 3h16"/><path d="M5.6 3v14h12.8V3"/><path d="M5.6 7h12.8M5.6 11.6h12.8"/><path d="M5.6 9.4l2-1.4 2 1.4 2.4-1.4 2 1.4 2.4-1.4 2.2 1.4M5.6 14l2-1.4 2 1.4 2.4-1.4 2 1.4 2.4-1.4 2.2 1.4"/><path d="M7.4 17v3.4M10.4 17v3.4M13.6 17v3.4M16.6 17v3.4"/>
    </svg>
  );
}

export default ThoCamJraiGiaLaiIcon;
