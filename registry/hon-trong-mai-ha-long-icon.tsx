// Hòn Trống Mái line icon (Vịnh Hạ Long · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HonTrongMaiHaLongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hòn Trống Mái". */
  title?: string;
};

/** Hòn Trống Mái, Vịnh Hạ Long · Quảng Ninh. Line icon on the 24 px grid. */
export function HonTrongMaiHaLongIcon({ size = 24, color, strokeWidth = 1.75, title = "Hòn Trống Mái", ...props }: HonTrongMaiHaLongIconProps) {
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
      <path d="M7.4 18c.2-1.6-.4-2.4-1.2-3.4C4.6 12.4 4.4 8 6.4 5.6c1.8-2 5-1.4 5.4 1.2.2 1.6-.6 2.8-1.6 3.8-.8 1-1 2.4-.8 3.6.2 1.4 0 2.6 0 3.8Z"/><path d="M13.4 18c.2-1 0-1.8-.4-2.6-.8-1.8 0-4 2-4.4 2.2-.4 3.8 1.2 3.4 3.2-.2 1.2-1 1.8-1.8 2.4-.4.4-.4 1-.4 1.4Z"/><path d="M2 18h20M5 21h5M14 21h5"/>
    </svg>
  );
}

export default HonTrongMaiHaLongIcon;
