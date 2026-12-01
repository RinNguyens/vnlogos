// Nàng Tô Thị line icon (Núi Tô Thị · Lạng Sơn), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NangToThiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nàng Tô Thị". */
  title?: string;
};

/** Nàng Tô Thị, Núi Tô Thị · Lạng Sơn. Line icon on the 24 px grid. */
export function NangToThiIcon({ size = 24, color, strokeWidth = 1.75, title = "Nàng Tô Thị", ...props }: NangToThiIconProps) {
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
      <path d="M2 20c3-3 6-4 9-4.4 4-.4 7 1 11 3"/><path d="M10.4 15.8c-.4-3.4 0-6.4.6-8.2-.4-1-.2-2.2.6-2.6.8-.4 1.8.2 1.8 1.2 0 .6-.2 1-.4 1.4 1.2 1.2 1.4 4.6 1.6 8"/><path d="M11 9.6c-1.4 0-2 1.2-1.6 2.2.4.8 1.4 1 2 .4"/><path d="M17 6.4h3.4"/>
    </svg>
  );
}

export default NangToThiIcon;
