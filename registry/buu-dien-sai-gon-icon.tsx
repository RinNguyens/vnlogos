// Bưu điện Sài Gòn line icon (Quận 1 cũ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BuuDienSaiGonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bưu điện Sài Gòn". */
  title?: string;
};

/** Bưu điện Sài Gòn, Quận 1 cũ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function BuuDienSaiGonIcon({ size = 24, color, strokeWidth = 1.75, title = "Bưu điện Sài Gòn", ...props }: BuuDienSaiGonIconProps) {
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
      <path d="M2.5 21V11.5h19V21"/><path d="M8.5 11.5c0-4 7-4 7 0"/><circle cx="12" cy="9.6" r="0.8"/><path d="M10 21v-4.5a2 2 0 0 1 4 0V21"/><path d="M5.5 14.5v3M18.5 14.5v3"/>
    </svg>
  );
}

export default BuuDienSaiGonIcon;
