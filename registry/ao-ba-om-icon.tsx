// Ao Bà Om line icon (Trà Vinh · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type AoBaOmIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ao Bà Om". */
  title?: string;
};

/** Ao Bà Om, Trà Vinh · Vĩnh Long. Line icon on the 24 px grid. */
export function AoBaOmIcon({ size = 24, color, strokeWidth = 1.75, title = "Ao Bà Om", ...props }: AoBaOmIconProps) {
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
      <path d="M3 9c-1.4-3 1-5.6 4-5 1.4-2 5-2 6.4 0 3-.6 5 1.6 4 4.4-1 1.6-3 1.6-4.4 1H7.6C6 10 4 10 3 9Z"/><path d="M8 9.6 7.6 15M11 9.6l.4 5.4"/><path d="M7.6 15c-1.4.4-2.6 1.6-3.6 3M9.4 15v3.4M11.4 15c1.2.6 2.4 1.6 3 3"/><path d="M13 21h9M17 18h5"/>
    </svg>
  );
}

export default AoBaOmIcon;
