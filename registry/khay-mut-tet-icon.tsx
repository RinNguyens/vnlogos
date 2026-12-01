// Hộp mứt Tết line icon (Bàn khách ngày Tết · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type KhayMutTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hộp mứt Tết". */
  title?: string;
};

/** Hộp mứt Tết, Bàn khách ngày Tết · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function KhayMutTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Hộp mứt Tết", ...props }: KhayMutTetIconProps) {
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
      <path d="M4.6 9.4 6 3h12l1.4 6.4"/><path d="M11.5 5.3C10.9 3.9 13.1 3.9 12.5 5.3C13.5 4.2 14.2 6.4 12.8 6.1C14.1 6.8 12.2 8.2 12 6.7C11.8 8.2 9.9 6.8 11.2 6.1C9.8 6.4 10.5 4.2 11.5 5.3Z"/><path d="M2.6 15.4 4.6 9.4h14.8l2 6ZM2.6 15.4v3.4c0 .7.5 1.2 1.2 1.2h16.4c.7 0 1.2-.5 1.2-1.2v-3.4"/><path d="M9.8 9.4 9.2 15.4M14.2 9.4l.6 6"/><path d="M4.6 13.8c.4-2 1.6-3 3.4-3-.2 2-1.4 3-3.4 3Z"/><circle cx="12" cy="12.4" r="1"/><path d="M16.2 13.8c.4-1.8 1.2-2.2 1.8-1.4.4.6.8.4 1-.6"/>
    </svg>
  );
}

export default KhayMutTetIcon;
