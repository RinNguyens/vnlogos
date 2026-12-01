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
      <path d="M2 12c2.4-3.4 7-5 12-4.4 2.4.4 4 1.6 5 3.2-1 1.6-2.6 2.8-5 3.2-5 .8-9.6-.6-12-2Z"/><path d="M19 10.8l1.6-.2c.4-2 1.2-3.4 2.4-4.4-.4 2-.6 3.6-.6 4.8s.2 2.8.6 4.8c-1.2-1-2-2.4-2.4-4.4"/><path d="M8.4 7.8l1.4-3 1.2 2.8"/>
    </svg>
  );
}

export default CaNguDaiDuongPhuYenIcon;
