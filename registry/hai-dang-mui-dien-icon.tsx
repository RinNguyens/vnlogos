// Mũi Điện line icon (Đông Hoà · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HaiDangMuiDienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mũi Điện". */
  title?: string;
};

/** Mũi Điện, Đông Hoà · Đắk Lắk. Line icon on the 24 px grid. */
export function HaiDangMuiDienIcon({ size = 24, color, strokeWidth = 1.75, title = "Mũi Điện", ...props }: HaiDangMuiDienIconProps) {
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
      <path d="M7.4 18L8.4 8h3.2l1 10"/><path d="M8 8h4"/><path d="M8.6 8V5.4h2.8V8M8.4 5.4L10 3.6l1.6 1.8"/><path d="M13 5l5-1.4M13 7.4l5 1"/><path d="M2 21c1.6-2 3-3 5-3h6c2 0 3.6 1 5 3"/><path d="M16 16a3 3 0 0 1 6 0"/>
    </svg>
  );
}

export default HaiDangMuiDienIcon;
