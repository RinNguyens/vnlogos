// Ngũ Hành Sơn line icon (Ngũ Hành Sơn cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NguHanhSonDaNangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ngũ Hành Sơn". */
  title?: string;
};

/** Ngũ Hành Sơn, Ngũ Hành Sơn cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function NguHanhSonDaNangIcon({ size = 24, color, strokeWidth = 1.75, title = "Ngũ Hành Sơn", ...props }: NguHanhSonDaNangIconProps) {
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
      <path d="M2 20h20"/><path d="M5.4 20c.4-7 3-12 6.6-12s6.2 5 6.6 12"/><path d="M2.6 20c.2-3.6 1.2-6 2.8-6.4M21.4 20c-.2-3.6-1.2-6-2.8-6.4"/><path d="M10 20v-2.6a2 2 0 0 1 4 0V20"/>
    </svg>
  );
}

export default NguHanhSonDaNangIcon;
