// Bưởi Năm Roi Bình Minh line icon (Bình Minh · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BuoiNamRoiBinhMinhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bưởi Năm Roi Bình Minh". */
  title?: string;
};

/** Bưởi Năm Roi Bình Minh, Bình Minh · Vĩnh Long. Line icon on the 24 px grid. */
export function BuoiNamRoiBinhMinhIcon({ size = 24, color, strokeWidth = 1.75, title = "Bưởi Năm Roi Bình Minh", ...props }: BuoiNamRoiBinhMinhIconProps) {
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
      <path d="M10 6c-1.6 0-2.4 1.4-2.6 3C5.4 10.4 4 12.6 4 15.4 4 19 6.6 21.6 10 21.6s6-2.6 6-6.2c0-2.8-1.4-5-3.4-6.4-.2-1.6-1-3-2.6-3Z"/><path d="M10 6V3.6"/><path d="M10 4c-1-1.6-2.8-1.6-3.6-.8 1 .8 2.6 1 3.6.8Z"/><path d="M15 21.4a4 4 0 0 1 8 0Z"/><path d="M19 21.4l-2-2.6M19 21.4l2-2.6"/>
    </svg>
  );
}

export default BuoiNamRoiBinhMinhIcon;
