// Bao lì xì line icon (Mừng tuổi đầu năm · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaoLiXiIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bao lì xì". */
  title?: string;
};

/** Bao lì xì, Mừng tuổi đầu năm · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function BaoLiXiIcon({ size = 24, color, strokeWidth = 1.75, title = "Bao lì xì", ...props }: BaoLiXiIconProps) {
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
      <path d="M8.8 7.4 7.6 4l7.4-1.8 1.4 5"/><rect x="5" y="7" width="14" height="14.6" rx="1.4"/><path d="M5.2 7.8 12 12.8l6.8-5"/><circle cx="12" cy="17.2" r="1.4"/>
    </svg>
  );
}

export default BaoLiXiIcon;
