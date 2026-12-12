// Vía Bà Chúa Xứ núi Sam line icon (Núi Sam · Châu Đốc · An Giang), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BaChuaXuNuiSamIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Vía Bà Chúa Xứ núi Sam". */
  title?: string;
};

/** Vía Bà Chúa Xứ núi Sam, Núi Sam · Châu Đốc · An Giang. Line icon on the 24 px grid. */
export function BaChuaXuNuiSamIcon({ size = 24, color, strokeWidth = 1.75, title = "Vía Bà Chúa Xứ núi Sam", ...props }: BaChuaXuNuiSamIconProps) {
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
      <path d="M2 12c2-4.6 5-6.6 8.4-6.6 3.4 0 6 1.6 8 4"/><path d="M9.1 7.4h6.8l1.6 1.6H7.5Z"/><path d="M7.5 11.6h10l2 2H5.5Z"/><path d="M7.5 13.6v5.4h10v-5.4"/><path d="M11.1 19v-3h2.8v3"/><path d="M10.1 9v2.6M14.9 9v2.6"/><path d="M3.5 21.5h18"/>
    </svg>
  );
}

export default BaChuaXuNuiSamIcon;
