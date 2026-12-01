// Đua thuyền sông Kiến Giang line icon (Lệ Thuỷ cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuaThuyenKienGiangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đua thuyền sông Kiến Giang". */
  title?: string;
};

/** Đua thuyền sông Kiến Giang, Lệ Thuỷ cũ · Quảng Trị. Line icon on the 24 px grid. */
export function DuaThuyenKienGiangIcon({ size = 24, color, strokeWidth = 1.75, title = "Đua thuyền sông Kiến Giang", ...props }: DuaThuyenKienGiangIconProps) {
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
      <path d="M2 13c2 3 6 4 10 4h4c3 0 5-1 6-4"/><path d="M6 13l-2 4M10 13l-2 4M14 13l-2 4M18 13l-2 4"/><path d="M3 21c2-1 4 1 6 0s4 1 6 0 4 1 6 0"/>
    </svg>
  );
}

export default DuaThuyenKienGiangIcon;
