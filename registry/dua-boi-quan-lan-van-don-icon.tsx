// Chèo bơi Quan Lạn line icon (Quan Lạn, Vân Đồn · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuaBoiQuanLanVanDonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chèo bơi Quan Lạn". */
  title?: string;
};

/** Chèo bơi Quan Lạn, Quan Lạn, Vân Đồn · Quảng Ninh. Line icon on the 24 px grid. */
export function DuaBoiQuanLanVanDonIcon({ size = 24, color, strokeWidth = 1.75, title = "Chèo bơi Quan Lạn", ...props }: DuaBoiQuanLanVanDonIconProps) {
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
      <path d="M2.4 10.6c4 1.6 12 .2 18.4-3.4l-.6 1.6c-6 3.4-13.6 4.4-17.2 3Z"/><path d="M2.4 17.6c4 1.6 12 .2 18.4-3.4l-.6 1.6c-6 3.4-13.6 4.4-17.2 3Z"/><path d="M6 10.6l-1.4 3M10 10.2l-1.4 3M14 9l-1.4 3M6 17.6l-1.4 3M10 17.2l-1.4 3M14 16l-1.4 3"/>
    </svg>
  );
}

export default DuaBoiQuanLanVanDonIcon;
