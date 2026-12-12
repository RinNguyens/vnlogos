// Cá ngừ đại dương line icon (Tuy Hoà · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type CaNguDaiDuongPhuYenIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cá ngừ đại dương". */
  title?: string;
};

/** Cá ngừ đại dương, Tuy Hoà · Đắk Lắk. Line icon on the 24 px grid. */
export function CaNguDaiDuongPhuYenIcon({ size = 24, color, strokeWidth = 1.75, title = "Cá ngừ đại dương", ...props }: CaNguDaiDuongPhuYenIconProps) {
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
      <path d="M2 13.63c2.28-3.24 6.67-4.76 11.43-4.19 2.28 .38 3.81 1.52 4.76 3.05-.95 1.52-2.48 2.67-4.76 3.05-4.76 .76-9.15-.57-11.43-1.91Z"/><path d="M18.19 12.49l1.53-.19c.38-1.91 1.14-3.24 2.28-4.19-.38 1.9-.57 3.43-.57 4.57s.19 2.67 .57 4.57c-1.14-.95-1.9-2.28-2.28-4.19"/><path d="M8.09 9.63l1.34-2.86 1.14 2.67"/>
    </svg>
  );
}

export default CaNguDaiDuongPhuYenIcon;
