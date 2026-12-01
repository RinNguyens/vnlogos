// Khăn tua La Hủ line icon (Pa Ủ · Mường Tè cũ · Lai Châu), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LaHuPaUIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Khăn tua La Hủ". */
  title?: string;
};

/** Khăn tua La Hủ, Pa Ủ · Mường Tè cũ · Lai Châu. Line icon on the 24 px grid. */
export function LaHuPaUIcon({ size = 24, color, strokeWidth = 1.75, title = "Khăn tua La Hủ", ...props }: LaHuPaUIconProps) {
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
      <path d="M5 10c0-3.6 3.2-5.6 7-5.6s7 2 7 5.6-3.2 4-7 4-7-.4-7-4Z"/><path d="M5.6 8.4c2.6-1.2 10.2-1.2 12.8 0"/><path d="M15.6 13.6c.4 2 0 4 .4 6.4M18 13c.6 2 .2 4 .8 6"/><path d="M4.6 21c.8-2.4 3.6-3.6 7.4-3.6"/>
    </svg>
  );
}

export default LaHuPaUIcon;
