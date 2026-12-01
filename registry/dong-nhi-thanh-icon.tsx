// Động Nhị Thanh line icon (Phường Tam Thanh · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DongNhiThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Động Nhị Thanh". */
  title?: string;
};

/** Động Nhị Thanh, Phường Tam Thanh · Lạng Sơn. Line icon on the 24 px grid. */
export function DongNhiThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Động Nhị Thanh", ...props }: DongNhiThanhIconProps) {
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
      <path d="M2 14V7.4l3-2.6 3 1.4 4-3 3 2 3-1.6 4 3V14"/><path d="M4.4 14v-2a4 4 0 0 1 8 0v2"/><path d="M14.6 7.6h5.4v5h-5.4Z"/><path d="M2 14h20"/><path d="M7.6 14c1.4 2-.4 3.4.6 5.4M10.4 14c1.4 2-.2 3.6.8 6"/>
    </svg>
  );
}

export default DongNhiThanhIcon;
