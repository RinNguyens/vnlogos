// Chả mực Hạ Long line icon (Hạ Long · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChaMucHaLongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chả mực Hạ Long". */
  title?: string;
};

/** Chả mực Hạ Long, Hạ Long · Quảng Ninh. Line icon on the 24 px grid. */
export function ChaMucHaLongIcon({ size = 24, color, strokeWidth = 1.75, title = "Chả mực Hạ Long", ...props }: ChaMucHaLongIconProps) {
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
      <ellipse cx="10" cy="15.4" rx="8" ry="4.6"/><circle cx="7.6" cy="14.6" r="1.8"/><circle cx="12.4" cy="14.6" r="1.8"/><circle cx="10" cy="17" r="1.4"/><path d="M15.6 6h6l-.8 3.6c-.6 1.2-3.8 1.2-4.4 0Z"/><path d="M18 6l2.6-4"/>
    </svg>
  );
}

export default ChaMucHaLongIcon;
