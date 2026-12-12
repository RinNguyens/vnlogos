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
      <path d="M7.1 4.55h9.8M7.1 19.45h9.8M4.55 7.1v9.8M19.45 7.1v9.8"/><path d="M7.1 4.55a2.55 2.55 0 1 0-2.55 2.55M16.9 4.55a2.55 2.55 0 1 1 2.55 2.55M7.1 19.45a2.55 2.55 0 1 1-2.55-2.55M16.9 19.45a2.55 2.55 0 1 0 2.55-2.55"/><path d="M10.63 19.45v-2.35h2.74v2.35"/><path d="M9.06 10.04h5.88v3.92H9.06Z"/><path d="M8.08 10.04l3.92-2.35 3.92 2.35"/>
    </svg>
  );
}

export default ThanhDienHaiIcon;
