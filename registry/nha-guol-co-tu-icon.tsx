// Nhà gươl Cơ Tu line icon (Tây Giang, Đông Giang cũ · Đà Nẵng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NhaGuolCoTuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Nhà gươl Cơ Tu". */
  title?: string;
};

/** Nhà gươl Cơ Tu, Tây Giang, Đông Giang cũ · Đà Nẵng. Line icon on the 24 px grid. */
export function NhaGuolCoTuIcon({ size = 24, color, strokeWidth = 1.75, title = "Nhà gươl Cơ Tu", ...props }: NhaGuolCoTuIconProps) {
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
      <path d="M2 21h20"/><path d="M4 13c3-1.4 4.6-5 6.4-9L12 2l1.6 2c1.8 4 3.4 7.6 6.4 9Z"/><path d="M7 13v5h10v-5"/><path d="M8 18v3M16 18v3"/><path d="M11 18v-2.4h2V18"/>
    </svg>
  );
}

export default NhaGuolCoTuIcon;
