// Thổ cẩm Mỹ Nghiệp line icon (Ninh Phước · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DetThoCamMyNghiepIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thổ cẩm Mỹ Nghiệp". */
  title?: string;
};

/** Thổ cẩm Mỹ Nghiệp, Ninh Phước · Khánh Hoà. Line icon on the 24 px grid. */
export function DetThoCamMyNghiepIcon({ size = 24, color, strokeWidth = 1.75, title = "Thổ cẩm Mỹ Nghiệp", ...props }: DetThoCamMyNghiepIconProps) {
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
      <path d="M4 21V4M20 21V4M4 4h16M4 11h16"/><path d="M7 5v6M10 5v6M13 5v6M16 5v6"/><path d="M6 11.6h12v7H6Z"/><path d="M6 15.2l2-1.6 2 1.6 2-1.6 2 1.6 2-1.6 2 1.6"/>
    </svg>
  );
}

export default DetThoCamMyNghiepIcon;
