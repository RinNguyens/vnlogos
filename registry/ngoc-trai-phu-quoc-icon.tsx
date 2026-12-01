// Ngọc trai Phú Quốc line icon (An Thới · Phú Quốc · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type NgocTraiPhuQuocIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Ngọc trai Phú Quốc". */
  title?: string;
};

/** Ngọc trai Phú Quốc, An Thới · Phú Quốc · An Giang. Line icon on the 24 px grid. */
export function NgocTraiPhuQuocIcon({ size = 24, color, strokeWidth = 1.75, title = "Ngọc trai Phú Quốc", ...props }: NgocTraiPhuQuocIconProps) {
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
      <path d="M3 14c2 4 5.4 6 9.4 6S20 18 21 14Z"/><path d="M3 13.6 5 5c4-1.6 9-1 12.4 2.4L3 13.6Z"/><circle cx="14" cy="16.4" r="1.8"/><path d="M5 5l1.6 7M9.4 4.4 7 11.6"/>
    </svg>
  );
}

export default NgocTraiPhuQuocIcon;
