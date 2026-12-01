// Núi Thiên Ấn · sông Trà line icon (Sơn Tịnh cũ · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThienAnSongTraIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Núi Thiên Ấn · sông Trà". */
  title?: string;
};

/** Núi Thiên Ấn · sông Trà, Sơn Tịnh cũ · Quảng Ngãi. Line icon on the 24 px grid. */
export function ThienAnSongTraIcon({ size = 24, color, strokeWidth = 1.75, title = "Núi Thiên Ấn · sông Trà", ...props }: ThienAnSongTraIconProps) {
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
      <path d="M2 14h20"/><path d="M4 14c1.4-1.6 2.4-5 4-7h8c1.6 2 2.6 5.4 4 7"/><path d="M11 7V5.6h2V7"/><path d="M5 17h14M8 20h8"/>
    </svg>
  );
}

export default ThienAnSongTraIcon;
