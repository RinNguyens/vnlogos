// Viện Hải dương học line icon (Cầu Đá · Nha Trang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type VienHaiDuongHocNhaTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Viện Hải dương học". */
  title?: string;
};

/** Viện Hải dương học, Cầu Đá · Nha Trang · Khánh Hoà. Line icon on the 24 px grid. */
export function VienHaiDuongHocNhaTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Viện Hải dương học", ...props }: VienHaiDuongHocNhaTrangIconProps) {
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
      <path d="M2 12c1.4-1.4 3.4-1.8 5.4-1L9 11.6c3-2 7-2.2 10-.6 1 .6 2 1 3 .8"/><path d="M2.4 13c2 1 4 .6 5.4-.6"/><path d="M11 11v4M13.6 10.4v4.4M16.2 10.4v4"/><path d="M8.6 13.2c-1 1.8-2.6 3-4.6 3.6"/><path d="M8 21v-6M17 21v-6"/><path d="M3 21h18"/>
    </svg>
  );
}

export default VienHaiDuongHocNhaTrangIcon;
