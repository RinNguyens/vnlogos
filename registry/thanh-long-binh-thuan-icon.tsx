// Thanh long Bình Thuận line icon (Hàm Thuận · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhLongBinhThuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thanh long Bình Thuận". */
  title?: string;
};

/** Thanh long Bình Thuận, Hàm Thuận · Lâm Đồng. Line icon on the 24 px grid. */
export function ThanhLongBinhThuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Thanh long Bình Thuận", ...props }: ThanhLongBinhThuanIconProps) {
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
      <path d="M9.4 21c-3.4 0-6-3-6-7s2.6-7.4 6-7.4c3 0 5.4 3.2 5.4 7.2S12.6 21 9.4 21Z"/><path d="M9.4 6.6L8.4 3M5 9.4L2.6 8M13.4 9.6L16 8.4M4 15.6l-2 .6M14.8 15l2 .6M7.4 20.6l-1 2M11.6 20.4l1 2"/><path d="M17 21v-3.6a2.6 2.6 0 0 1 5.2 0V21Z"/>
    </svg>
  );
}

export default ThanhLongBinhThuanIcon;
