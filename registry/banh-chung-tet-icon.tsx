// Luộc bánh chưng đêm 30 line icon (Đêm giao thừa · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhChungTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Luộc bánh chưng đêm 30". */
  title?: string;
};

/** Luộc bánh chưng đêm 30, Đêm giao thừa · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function BanhChungTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Luộc bánh chưng đêm 30", ...props }: BanhChungTetIconProps) {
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
      <path d="M3 6.8 12.4 2.6l8.6 4.4-9.4 4.4Z"/>
      <path d="M3 6.8v5l8.6 4.6 9.4-4.4V7M11.6 11.4v5"/>
      <path d="m6.1 8.3 9.4-4.3M9 9.9l9.4-4.3M6.3 5.4l8.6 4.4M9.5 4l8.6 4.4"/>
      <path d="M6.1 8.3v5M9 9.9v5M14.7 10v5M17.9 8.5v5"/>
      <path d="M2.5 17.5c2.6 2.2 5.8 3 9.5 3s6.9-.8 9.5-3"/>
    </svg>
  );
}

export default BanhChungTetIcon;
