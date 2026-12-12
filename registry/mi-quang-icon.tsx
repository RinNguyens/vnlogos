// Mì Quảng line icon (Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MiQuangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mì Quảng". */
  title?: string;
};

/** Mì Quảng, Đà Nẵng. Line icon on the 24 px grid. */
export function MiQuangIcon({ size = 24, color, strokeWidth = 1.75, title = "Mì Quảng", ...props }: MiQuangIconProps) {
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
      <path d="M3 12h18"/><path d="M3 12c0 4.6 4 8 9 8s9-3.4 9-8"/><path d="M9.4 20h5.2"/><path d="M6 12c1-1.6 3-2.2 5-1.6 2-1 5-.8 7 1.6"/><path d="M15 7.4a3.52 2.99 0 1 1 6.16 .53"/>
    </svg>
  );
}

export default MiQuangIcon;
