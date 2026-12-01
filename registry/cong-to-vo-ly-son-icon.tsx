// Cổng Tò Vò line icon (Đặc khu Lý Sơn · Quảng Ngãi), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CongToVoLySonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cổng Tò Vò". */
  title?: string;
};

/** Cổng Tò Vò, Đặc khu Lý Sơn · Quảng Ngãi. Line icon on the 24 px grid. */
export function CongToVoLySonIcon({ size = 24, color, strokeWidth = 1.75, title = "Cổng Tò Vò", ...props }: CongToVoLySonIconProps) {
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
      <path d="M2 18h20"/><path d="M3.6 18c-.4-6 2-11 8.4-11s8.8 5 8.4 11h-4c.6-2.4 0-5-2.4-5.6-2.4-.4-4 1.6-3.6 5.6Z"/><path d="M3 21h4M15 21h5"/>
    </svg>
  );
}

export default CongToVoLySonIcon;
