// Sách lá chữ Thái line icon (Kỳ Sơn · Nghệ An), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type SachLaChuThaiKySonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Sách lá chữ Thái". */
  title?: string;
};

/** Sách lá chữ Thái, Kỳ Sơn · Nghệ An. Line icon on the 24 px grid. */
export function SachLaChuThaiKySonIcon({ size = 24, color, strokeWidth = 1.75, title = "Sách lá chữ Thái", ...props }: SachLaChuThaiKySonIconProps) {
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
      <path d="M3.8 6.6h16.4a1.2 1.2 0 0 1 0 2.4H3.8a1.2 1.2 0 0 1 0-2.4Z"/><path d="M4.4 11h16.4a1.2 1.2 0 0 1 0 2.4H4.4a1.2 1.2 0 0 1 0-2.4Z"/><path d="M3.2 15.4h16.4a1.2 1.2 0 0 1 0 2.4H3.2a1.2 1.2 0 0 1 0-2.4Z"/><path d="M7.8 7.8c1-0.6 2 0.6 3 0s2 0.6 3 0 2 0.6 3 0"/><path d="M4.8 7.8c-2.4 3.4-2.4 8.4 0.4 12.4 1.4 1.6 3.4 1.6 4.4 0.4"/>
    </svg>
  );
}

export default SachLaChuThaiKySonIcon;
