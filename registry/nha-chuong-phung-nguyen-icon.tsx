// Nha chương Phùng Nguyên line icon (Bảo tàng Hùng Vương, Việt Trì · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaChuongPhungNguyenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nha chương Phùng Nguyên". */
  title?: string;
};

/** Nha chương Phùng Nguyên, Bảo tàng Hùng Vương, Việt Trì · Phú Thọ mới. Line icon on the 24 px grid. */
export function NhaChuongPhungNguyenIcon({ size = 24, color, strokeWidth = 1.75, title = "Nha chương Phùng Nguyên", ...props }: NhaChuongPhungNguyenIconProps) {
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
      <path d="M8.4 3 12 5l3.6-2-.6 11.6H9Z"/><path d="M9 14.6 7.6 15.8 9 17M15 14.6l1.4 1.2L15 17"/><path d="M10 17v2.6h4V17"/><path d="M5.4 21h13.2"/>
    </svg>
  );
}

export default NhaChuongPhungNguyenIcon;
