// Hải đăng Hòn Khoai line icon (Hòn Khoai · Ngọc Hiển · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HaiDangHonKhoaiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hải đăng Hòn Khoai". */
  title?: string;
};

/** Hải đăng Hòn Khoai, Hòn Khoai · Ngọc Hiển · Cà Mau. Line icon on the 24 px grid. */
export function HaiDangHonKhoaiIcon({ size = 24, color, strokeWidth = 1.75, title = "Hải đăng Hòn Khoai", ...props }: HaiDangHonKhoaiIconProps) {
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
      <path d="M2 18c2-5 6-8 10-8s8 3 10 8"/><path d="M10.4 10V5h3.2v5"/><path d="M10 5l2-2.4L14 5"/><path d="M15 4l5-1.4M15 6l5 .6"/><path d="M2 21h20"/>
    </svg>
  );
}

export default HaiDangHonKhoaiIcon;
