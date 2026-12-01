// Thác Phú Cường line icon (Chư Sê · Gia Lai), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThacPhuCuongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thác Phú Cường". */
  title?: string;
};

/** Thác Phú Cường, Chư Sê · Gia Lai. Line icon on the 24 px grid. */
export function ThacPhuCuongIcon({ size = 24, color, strokeWidth = 1.75, title = "Thác Phú Cường", ...props }: ThacPhuCuongIconProps) {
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
      <path d="M2 4.6h6.4V17H2"/><path d="M22 4.6h-6.4V17H22"/><path d="M10.4 4.6v12M13.6 4.6v12"/><path d="M7.4 18.6c1.6-1.4 3-1.2 4.6 0 1.6-1.2 3-1.4 4.6 0"/><path d="M3 21.4h18"/>
    </svg>
  );
}

export default ThacPhuCuongIcon;
