// Biển Cửa Tùng line icon (Vĩnh Linh cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CuaTungQuangTriIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Biển Cửa Tùng". */
  title?: string;
};

/** Biển Cửa Tùng, Vĩnh Linh cũ · Quảng Trị. Line icon on the 24 px grid. */
export function CuaTungQuangTriIcon({ size = 24, color, strokeWidth = 1.75, title = "Biển Cửa Tùng", ...props }: CuaTungQuangTriIconProps) {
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
      <path d="M2 8h20"/><path d="M2 7c3-1 6 0 8 3 1.4 2 1.2 4 .6 5.4C8 16 5 16 2 16.6"/><path d="M10.6 15.4c4 1 8 3 10 6"/><path d="M4 7l1-3 1 3"/>
    </svg>
  );
}

export default CuaTungQuangTriIcon;
