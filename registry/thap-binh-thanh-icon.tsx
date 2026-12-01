// Tháp cổ Bình Thạnh line icon (Phước Chỉ (Trảng Bàng cũ) · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThapBinhThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tháp cổ Bình Thạnh". */
  title?: string;
};

/** Tháp cổ Bình Thạnh, Phước Chỉ (Trảng Bàng cũ) · Tây Ninh. Line icon on the 24 px grid. */
export function ThapBinhThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Tháp cổ Bình Thạnh", ...props }: ThapBinhThanhIconProps) {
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
      <path d="M7 20V11h10v9"/><path d="M8.5 11V7h7v4"/><path d="M9.5 7V5l1.5-1 1 1 1.5-1.2 1 1.2v2"/><path d="M10.5 20v-4l1.5-1.5 1.5 1.5v4"/><path d="M5.5 20h13"/><path d="M6.5 11h11"/>
    </svg>
  );
}

export default ThapBinhThanhIcon;
