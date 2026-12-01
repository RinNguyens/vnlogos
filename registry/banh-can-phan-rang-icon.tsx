// Bánh căn Phan Rang line icon (Phan Rang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhCanPhanRangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh căn Phan Rang". */
  title?: string;
};

/** Bánh căn Phan Rang, Phan Rang · Khánh Hoà. Line icon on the 24 px grid. */
export function BanhCanPhanRangIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh căn Phan Rang", ...props }: BanhCanPhanRangIconProps) {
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
      <ellipse cx="12" cy="14" rx="10" ry="5"/><path d="M2 14v2c0 2.6 4.4 4.6 10 4.6s10-2 10-4.6v-2"/><ellipse cx="7.4" cy="13" rx="2" ry="1"/><ellipse cx="12" cy="12.4" rx="2" ry="1"/><ellipse cx="16.6" cy="13" rx="2" ry="1"/><path d="M13 3l4 5"/><path d="M8 5.4c0-1.4 2-2 3.2-1.2.8.8 0 2-1.4 2.2-1 0-1.8-.4-1.8-1Z"/>
    </svg>
  );
}

export default BanhCanPhanRangIcon;
