// Hồ Lắk line icon (Lắk · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoLakIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Lắk". */
  title?: string;
};

/** Hồ Lắk, Lắk · Đắk Lắk. Line icon on the 24 px grid. */
export function HoLakIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Lắk", ...props }: HoLakIconProps) {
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
      <path d="M2 15.4c4 1.6 13.4 1.6 19-.4-1 2-4 3.2-9.4 3.2-4.6 0-8-1-9.6-2.8Z"/><path d="M8 15.4V9.4"/><path d="M6.6 6.6a1.4 1.4 0 1 0 2.8 0 1.4 1.4 0 1 0-2.8 0"/><path d="M12.6 3.4L9 21.4"/><path d="M2 21.4c1.4-1 2.6-1 4 0 1.4-1 2.6-1 4 0"/><path d="M14 21.4c1.4-1 2.6-1 4 0 1.4-1 2.6-1 4 0"/>
    </svg>
  );
}

export default HoLakIcon;
