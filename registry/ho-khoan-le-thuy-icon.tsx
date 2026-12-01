// Hò khoan Lệ Thuỷ line icon (Lệ Thuỷ cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoKhoanLeThuyIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hò khoan Lệ Thuỷ". */
  title?: string;
};

/** Hò khoan Lệ Thuỷ, Lệ Thuỷ cũ · Quảng Trị. Line icon on the 24 px grid. */
export function HoKhoanLeThuyIcon({ size = 24, color, strokeWidth = 1.75, title = "Hò khoan Lệ Thuỷ", ...props }: HoKhoanLeThuyIconProps) {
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
      <path d="M2 12L9 4l7 8"/><path d="M2 12c3 1.4 11 1.4 14 0"/><path d="M18.4 21L21 8.6"/><path d="M20.4 9.6c-.2-2 .4-3.6 1.4-4"/><path d="M2 18c2-1 3 1 5 0s3 1 5 0 3 1 4 0"/>
    </svg>
  );
}

export default HoKhoanLeThuyIcon;
