// Thốt nốt Bảy Núi line icon (Tri Tôn · Tịnh Biên · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThotNotBayNuiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thốt nốt Bảy Núi". */
  title?: string;
};

/** Thốt nốt Bảy Núi, Tri Tôn · Tịnh Biên · An Giang. Line icon on the 24 px grid. */
export function ThotNotBayNuiIcon({ size = 24, color, strokeWidth = 1.75, title = "Thốt nốt Bảy Núi", ...props }: ThotNotBayNuiIconProps) {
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
      <path d="M7 21V7"/><path d="M7 7 3 5M7 7l4-2M7 7 2.6 8.4M7 7l4.4 1.4M7 7 5 3M7 7l2-4"/><path d="M17 21V11"/><path d="M17 11l-3-1.6M17 11l3-1.6M17 11l-3.4 1.4M17 11l3.4 1.4M17 11l-1.4-3M17 11l1.4-3"/><path d="M2 21h20"/>
    </svg>
  );
}

export default ThotNotBayNuiIcon;
