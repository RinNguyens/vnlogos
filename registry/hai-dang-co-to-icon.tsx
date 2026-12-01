// Hải đăng Cô Tô line icon (Đặc khu Cô Tô · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HaiDangCoToIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hải đăng Cô Tô". */
  title?: string;
};

/** Hải đăng Cô Tô, Đặc khu Cô Tô · Quảng Ninh. Line icon on the 24 px grid. */
export function HaiDangCoToIcon({ size = 24, color, strokeWidth = 1.75, title = "Hải đăng Cô Tô", ...props }: HaiDangCoToIconProps) {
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
      <path d="M9.4 19.6 10.4 9h3.2l1 10.6"/><path d="M9 9h6M10 9V6.4h4V9"/><path d="M9.6 6.4 12 3.8l2.4 2.6"/><path d="M7.6 6.6 3 5.4M7.6 8.4 3 9.4M16.4 6.6 21 5.4M16.4 8.4l4.6 1"/><path d="M2.6 21.2C5 19.6 8 19 12 19s7 .6 9.4 2.2"/>
    </svg>
  );
}

export default HaiDangCoToIcon;
