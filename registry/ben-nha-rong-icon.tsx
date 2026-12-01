// Bến Nhà Rồng line icon (Quận 4 cũ · TP. Hồ Chí Minh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BenNhaRongIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bến Nhà Rồng". */
  title?: string;
};

/** Bến Nhà Rồng, Quận 4 cũ · TP. Hồ Chí Minh. Line icon on the 24 px grid. */
export function BenNhaRongIcon({ size = 24, color, strokeWidth = 1.75, title = "Bến Nhà Rồng", ...props }: BenNhaRongIconProps) {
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
      <path d="M4.5 18.5V11h15v7.5"/><path d="M3 11l2.5-3h13L21 11"/><path d="M7.5 6c1-1.2 2.2 1 3.5-.3M13 5.7c1.3 1.3 2.5-.9 3.5.3"/><path d="M10.5 18.5v-2.8a1.5 1.5 0 0 1 3 0v2.8"/><path d="M2.5 21h4M10 21h4M17.5 21h4"/>
    </svg>
  );
}

export default BenNhaRongIcon;
