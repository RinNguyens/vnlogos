// Thành Điện Hải line icon (Hải Châu cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhDienHaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thành Điện Hải". */
  title?: string;
};

/** Thành Điện Hải, Hải Châu cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function ThanhDienHaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Thành Điện Hải", ...props }: ThanhDienHaiIconProps) {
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
      <path d="M7 4.4h10M7 19.6h10M4.4 7v10M19.6 7v10"/><path d="M7 4.4a2.6 2.6 0 1 0-2.6 2.6M17 4.4a2.6 2.6 0 1 1 2.6 2.6M7 19.6a2.6 2.6 0 1 1-2.6-2.6M17 19.6a2.6 2.6 0 1 0 2.6-2.6"/><path d="M10.6 19.6v-2.4h2.8v2.4"/><path d="M9 10h6v4H9Z"/><path d="M8 10l4-2.4 4 2.4"/>
    </svg>
  );
}

export default ThanhDienHaiIcon;
