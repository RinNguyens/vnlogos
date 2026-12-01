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
      <path d="M2 20V7M22 20V7"/><ellipse cx="2.4" cy="5" rx="1.6" ry="3"/><ellipse cx="21.6" cy="5" rx="1.6" ry="3"/><path d="M8.6 9h6.8l1.4 1.6H7.2Z"/><path d="M6 14h12v6H6Z"/><path d="M10.4 20v-3a1.6 1.6 0 0 1 3.2 0v3"/><path d="M5 14l1.6-1.8h10.8L19 14"/><path d="M10 10.6v1.6M14 10.6v1.6"/>
    </svg>
  );
}

export default VanThanhMieuVinhLongIcon;
