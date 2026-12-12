// Văn Thánh Miếu Vĩnh Long line icon (Vĩnh Long · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VanThanhMieuVinhLongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Văn Thánh Miếu Vĩnh Long". */
  title?: string;
};

/** Văn Thánh Miếu Vĩnh Long, Vĩnh Long · Vĩnh Long. Line icon on the 24 px grid. */
export function VanThanhMieuVinhLongIcon({ size = 24, color, strokeWidth = 1.75, title = "Văn Thánh Miếu Vĩnh Long", ...props }: VanThanhMieuVinhLongIconProps) {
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
      <path d="M3.07 20V8.39M20.93 20V8.39"/><ellipse cx="3.43" cy="6.61" rx="1.43" ry="2.68"/><ellipse cx="20.57" cy="6.61" rx="1.43" ry="2.68"/><path d="M8.96 10.18h6.08l1.25 1.43H7.71Z"/><path d="M6.64 14.64h10.72v5.36H6.64Z"/><path d="M10.57 20v-2.68a1.43 1.43 0 0 1 2.86 0v2.68"/><path d="M5.75 14.64l1.43-1.6h9.64L18.25 14.64"/><path d="M10.21 11.61v1.43M13.79 11.61v1.43"/>
    </svg>
  );
}

export default VanThanhMieuVinhLongIcon;
