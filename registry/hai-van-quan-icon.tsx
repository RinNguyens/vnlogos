// Hải Vân Quan line icon (Đèo Hải Vân · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HaiVanQuanIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hải Vân Quan". */
  title?: string;
};

/** Hải Vân Quan, Đèo Hải Vân · Đà Nẵng. Line icon on the 24 px grid. */
export function HaiVanQuanIcon({ size = 24, color, strokeWidth = 1.75, title = "Hải Vân Quan", ...props }: HaiVanQuanIconProps) {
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
      <path d="M2 16c3-1 5.6-3 7.4-4.4h5.2C16.4 13 19 15 22 16"/><path d="M9 11.6V8h6v3.6"/><path d="M10.8 11.6v-1.4a1.2 1.2 0 0 1 2.4 0v1.4"/><path d="M8 8c1 0 1.6-.6 2-1.4h4c.4.8 1 1.4 2 1.4Z"/><path d="M3 20c2-1 4-1 6 0M14 20c2-1 4-1 6 0"/>
    </svg>
  );
}

export default HaiVanQuanIcon;
