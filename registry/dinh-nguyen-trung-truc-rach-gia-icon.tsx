// Đình Nguyễn Trung Trực line icon (Rạch Giá · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DinhNguyenTrungTrucRachGiaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đình Nguyễn Trung Trực". */
  title?: string;
};

/** Đình Nguyễn Trung Trực, Rạch Giá · An Giang. Line icon on the 24 px grid. */
export function DinhNguyenTrungTrucRachGiaIcon({ size = 24, color, strokeWidth = 1.75, title = "Đình Nguyễn Trung Trực", ...props }: DinhNguyenTrungTrucRachGiaIconProps) {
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
      <path d="M8 6.6h8l2 2H6Z"/><path d="M4.6 11.4h14.8l2 2H2.6Z"/><path d="M6.6 8.6v2.8M17.4 8.6v2.8"/><path d="M4 13.4v3M20 13.4v3"/><path d="M8.4 17.6c0 2.4 7.2 2.4 7.2 0Z"/><path d="M7.6 17.6h8.8"/><path d="M2 21.5h20"/>
    </svg>
  );
}

export default DinhNguyenTrungTrucRachGiaIcon;
