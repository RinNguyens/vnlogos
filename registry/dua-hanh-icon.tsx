// Dưa hành line icon (Mâm cỗ Tết · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuaHanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dưa hành". */
  title?: string;
};

/** Dưa hành, Mâm cỗ Tết · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function DuaHanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Dưa hành", ...props }: DuaHanhIconProps) {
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
      <path d="M11.6 6.6c1 1 1.5 2.4 1.6 3.6M4.6 6.6C3 9 2.6 14.6 3.8 18.8c.3.9 1 1.2 1.9 1.2h3"/>
      <path d="M3.8 3.6h8.6M4.6 3.6v3h7v-3"/>
      <path d="M15.6 21c-3.4 0-5.6-2.1-5.6-5 0-3 2.7-5.1 4.6-7.1.5-.6.8-2 1-3.6.2 1.6.5 3 1 3.6 1.9 2 4.6 4.1 4.6 7.1 0 2.9-2.2 5-5.6 5Z"/>
      <path d="M15.6 21c-1.7-1-2.4-2.9-2.4-4.8 0-2.2 1-4.4 2.4-6 1.4 1.6 2.4 3.8 2.4 6 0 1.9-.7 3.8-2.4 4.8"/>
      <path d="M13.7 21h3.8"/>
    </svg>
  );
}

export default DuaHanhIcon;
