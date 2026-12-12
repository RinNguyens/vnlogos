// Thanh long Châu Thành line icon (Châu Thành · Tây Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type ThanhLongChauThanhIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Thanh long Châu Thành". */
  title?: string;
};

/** Thanh long Châu Thành, Châu Thành · Tây Ninh. Line icon on the 24 px grid. */
export function ThanhLongChauThanhIcon({ size = 24, color, strokeWidth = 1.75, title = "Thanh long Châu Thành", ...props }: ThanhLongChauThanhIconProps) {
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
      <path d="M11 5.6c4 0 6 3.5 6 7.5S15 20.6 11 20.6s-6-3.5-6-7.5S7 5.6 11 5.6Z"/><path d="M11 5.6c-1-1.5-0.5-3 1-3.5M7.2 8.1C5.5 7.6 4.5 6.1 4.8 4.6M14.8 8.1c1.7-0.5 2.7-2 2.4-3.5M5.3 14.6c-1.8 0.5-2.8-0.5-3.3-2M16.7 14.6c1.8 0.5 2.8-0.5 3.3-2"/>
    </svg>
  );
}

export default ThanhLongChauThanhIcon;
