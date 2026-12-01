// Xa Nhà Ca Hà Nhì line icon (Thu Lũm · Mường Tè cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type XaNhaCaHaNhiThuLumIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Xa Nhà Ca Hà Nhì". */
  title?: string;
};

/** Xa Nhà Ca Hà Nhì, Thu Lũm · Mường Tè cũ · Lai Châu. Line icon on the 24 px grid. */
export function XaNhaCaHaNhiThuLumIcon({ size = 24, color, strokeWidth = 1.75, title = "Xa Nhà Ca Hà Nhì", ...props }: XaNhaCaHaNhiThuLumIconProps) {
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
      <path d="M3 11.4c0-1 7.4-1 7.4 0v7.4c0 1-7.4 1-7.4 0Z"/><path d="M3 11.4c0 1 7.4 1 7.4 0"/><circle cx="16.6" cy="14.4" r="4.4"/><circle cx="16.6" cy="14.4" r="1.2"/><path d="M16.6 10V7.4M13 7.4h7.2"/><path d="M2 4c3 1 6 1 10 0s7-1 10 0"/>
    </svg>
  );
}

export default XaNhaCaHaNhiThuLumIcon;
