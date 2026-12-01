// Cua Cà Mau line icon (Cà Mau · Cà Mau), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CuaCaMauIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cua Cà Mau". */
  title?: string;
};

/** Cua Cà Mau, Cà Mau · Cà Mau. Line icon on the 24 px grid. */
export function CuaCaMauIcon({ size = 24, color, strokeWidth = 1.75, title = "Cua Cà Mau", ...props }: CuaCaMauIconProps) {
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
      <ellipse cx="12" cy="14" rx="7" ry="5"/><path d="M7 11 4.6 7.4M17 11l2.4-3.6"/><path d="M3 7.6c-.6-2 1.4-3.6 3-2.4M21 7.6c.6-2-1.4-3.6-3-2.4"/><path d="M5.4 15 2 16.4M5.8 17.6 2.6 19.4M18.6 15l3.4 1.4M18.2 17.6l3.2 1.8"/><path d="M6 10l12 8M18 10 6 18"/>
    </svg>
  );
}

export default CuaCaMauIcon;
