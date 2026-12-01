// Bưởi Đoan Hùng line icon (Đoan Hùng · Phú Thọ mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BuoiDoanHungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bưởi Đoan Hùng". */
  title?: string;
};

/** Bưởi Đoan Hùng, Đoan Hùng · Phú Thọ mới. Line icon on the 24 px grid. */
export function BuoiDoanHungIcon({ size = 24, color, strokeWidth = 1.75, title = "Bưởi Đoan Hùng", ...props }: BuoiDoanHungIconProps) {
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
      <circle cx="10.4" cy="14" r="7"/><path d="M10.4 7V4.8"/><path d="M10.6 5c1.4-2 4-2.8 6.4-1.8-1 2.2-3.6 3.2-6.4 1.8Z"/><path d="M20.4 13.4a3.6 3.6 0 0 1-2.8 7"/>
    </svg>
  );
}

export default BuoiDoanHungIcon;
