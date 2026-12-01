// Đàn tính Bình Liêu line icon (Bình Liêu · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DanTinhTayBinhLieuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Đàn tính Bình Liêu". */
  title?: string;
};

/** Đàn tính Bình Liêu, Bình Liêu · Quảng Ninh. Line icon on the 24 px grid. */
export function DanTinhTayBinhLieuIcon({ size = 24, color, strokeWidth = 1.75, title = "Đàn tính Bình Liêu", ...props }: DanTinhTayBinhLieuIconProps) {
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
      <circle cx="7.2" cy="16.8" r="4.6"/><circle cx="7.2" cy="16.8" r="2.4"/><path d="M10.4 13.6 18 6"/><path d="M18 6c-.2-2 1.2-3.6 3-3.4.4 1.2-.4 2.2-1.4 2.2"/><path d="M15.4 6.8l-1.6-1.6M17.2 8.6l1.6 1.6"/><path d="M19.4 5.6c1 1.6 1 3.4.2 5"/>
    </svg>
  );
}

export default DanTinhTayBinhLieuIcon;
