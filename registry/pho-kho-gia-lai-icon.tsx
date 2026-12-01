// Phở khô Gia Lai line icon (Pleiku · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type PhoKhoGiaLaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Phở khô Gia Lai". */
  title?: string;
};

/** Phở khô Gia Lai, Pleiku · Gia Lai. Line icon on the 24 px grid. */
export function PhoKhoGiaLaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Phở khô Gia Lai", ...props }: PhoKhoGiaLaiIconProps) {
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
      <path d="M2 12.4h12.4c0 3.4-2.6 5.6-6.2 5.6S2 15.8 2 12.4Z"/><path d="M4.4 12.4c1.4-1.4 5.8-1.4 7.6 0"/><path d="M13 8.6h9c0 2.6-2 4.2-4.5 4.2"/><path d="M14.4 21l7.6-5.4"/>
    </svg>
  );
}

export default PhoKhoGiaLaiIcon;
