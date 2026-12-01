// Hải đăng Kê Gà line icon (Hàm Thuận Nam · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HaiDangKeGaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hải đăng Kê Gà". */
  title?: string;
};

/** Hải đăng Kê Gà, Hàm Thuận Nam · Lâm Đồng. Line icon on the 24 px grid. */
export function HaiDangKeGaIcon({ size = 24, color, strokeWidth = 1.75, title = "Hải đăng Kê Gà", ...props }: HaiDangKeGaIconProps) {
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
      <path d="M10 18L11 6h3l1 12"/><path d="M10.4 6h4.2M11 6V3.6h3V6"/><path d="M15 4.4l5-1.6M15 6.4l5 1M10 4.4L5 3"/><path d="M4 21c1.4-2.4 3.4-3.6 6-3.6h5c2.6 0 4.6 1.2 6 3.6"/>
    </svg>
  );
}

export default HaiDangKeGaIcon;
