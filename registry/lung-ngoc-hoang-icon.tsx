// Lung Ngọc Hoàng line icon (Phụng Hiệp · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LungNgocHoangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Lung Ngọc Hoàng". */
  title?: string;
};

/** Lung Ngọc Hoàng, Phụng Hiệp · Cần Thơ. Line icon on the 24 px grid. */
export function LungNgocHoangIcon({ size = 24, color, strokeWidth = 1.75, title = "Lung Ngọc Hoàng", ...props }: LungNgocHoangIconProps) {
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
      <path d="M4 15V4M20 15V5"/><path d="M4 6 2.4 4.6M4 8l1.8-1.6M4 10.4 2.4 9M20 7l1.6-1.4M20 9.4l-1.8-1.6M20 11.6l1.6-1.4"/><path d="M2 15h20"/><path d="M9.4 21 11 15h2l1.6 6"/><path d="M16 19.4c0-1 .8-1.6 2-1.6s2 .6 2 1.6Z"/>
    </svg>
  );
}

export default LungNgocHoangIcon;
