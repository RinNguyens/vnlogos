// Động Tiên Sơn line icon (Bình Lư · Tam Đường cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongTienSonBinhLuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Tiên Sơn". */
  title?: string;
};

/** Động Tiên Sơn, Bình Lư · Tam Đường cũ · Lai Châu. Line icon on the 24 px grid. */
export function DongTienSonBinhLuIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Tiên Sơn", ...props }: DongTienSonBinhLuIconProps) {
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
      <path d="M4.4 21C4 13 6.6 6.4 12 6.4S20 13 19.6 21"/><path d="M2 21h20"/><path d="M8 7.6 8.6 11 9.4 7.2M14 6.6l.6 3.2.8-2.6"/><path d="M9 21c1-1.6 2-2.4 3-2.4s2 .8 3 2.4"/>
    </svg>
  );
}

export default DongTienSonBinhLuIcon;
