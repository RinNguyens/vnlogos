// Điện gió Bạc Liêu line icon (Vĩnh Trạch Đông · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DienGioBacLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Điện gió Bạc Liêu". */
  title?: string;
};

/** Điện gió Bạc Liêu, Vĩnh Trạch Đông · Cà Mau. Line icon on the 24 px grid. */
export function DienGioBacLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Điện gió Bạc Liêu", ...props }: DienGioBacLieuIconProps) {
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
      <path d="M8 21 8.6 9h.8L10 21"/><path d="M9 9 9 2M9 9l6 3.6M9 9l-6 3.4"/><path d="M17 21l.3-6h.4l.3 6"/><path d="M17.5 15v-4M17.5 15l3.4 2M17.5 15l-3.4 2"/><path d="M2 21h20"/>
    </svg>
  );
}

export default DienGioBacLieuIcon;
