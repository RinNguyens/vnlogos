// Đài thờ Trà Kiệu line icon (Bảo tàng Điêu khắc Chăm · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DaiThoTraKieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đài thờ Trà Kiệu". */
  title?: string;
};

/** Đài thờ Trà Kiệu, Bảo tàng Điêu khắc Chăm · Đà Nẵng. Line icon on the 24 px grid. */
export function DaiThoTraKieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Đài thờ Trà Kiệu", ...props }: DaiThoTraKieuIconProps) {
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
      <path d="M3 21h18"/><path d="M4 21v-6h16v6"/><path d="M6 15c0-1.6 12-1.6 12 0"/><path d="M8 13.4c0-1.6 8-1.6 8 0"/><path d="M9.6 12.6V6.4c0-1.6 4.8-1.6 4.8 0v6.2"/><path d="M7 18v1.4M10 18v1.4M14 18v1.4M17 18v1.4"/>
    </svg>
  );
}

export default DaiThoTraKieuIcon;
