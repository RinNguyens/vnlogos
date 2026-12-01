// Chiếu cói Nga Sơn line icon (Nga Sơn · Thanh Hoá), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ChieuCoiNgaSonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chiếu cói Nga Sơn". */
  title?: string;
};

/** Chiếu cói Nga Sơn, Nga Sơn · Thanh Hoá. Line icon on the 24 px grid. */
export function ChieuCoiNgaSonIcon({ size = 24, color, strokeWidth = 1.75, title = "Chiếu cói Nga Sơn", ...props }: ChieuCoiNgaSonIconProps) {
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
      <path d="M4 3v18M15.4 3v18M3 4h13.4"/><path d="M7 4v8M10 4v8M12.8 4v8"/><path d="M4 12h11.4M4 18h11.4"/><path d="M5 15l1.1-1 1.1 1 1.1-1 1.1 1 1.1-1 1.1 1 1.1-1 1.1 1 1.1-1"/><path d="M19 21c-.4-5 0-10 .6-14M21.6 21c-.2-4 .2-8 .4-11"/>
    </svg>
  );
}

export default ChieuCoiNgaSonIcon;
