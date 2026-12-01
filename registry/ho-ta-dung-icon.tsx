// Hồ Tà Đùng line icon (Đắk Glong · Lâm Đồng), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoTaDungIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hồ Tà Đùng". */
  title?: string;
};

/** Hồ Tà Đùng, Đắk Glong · Lâm Đồng. Line icon on the 24 px grid. */
export function HoTaDungIcon({ size = 24, color, strokeWidth = 1.75, title = "Hồ Tà Đùng", ...props }: HoTaDungIconProps) {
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
      <path d="M2 6c3-1.6 5 .6 8-1 3-1.4 6 0 8 1.6 1.4 1 2.6 1 4 .4V18c-2.4 1-4 0-6 1-2 1.2-5 2.4-8 1.4-2-.6-4 .4-6 0Z"/><circle cx="7" cy="11" r="2"/><circle cx="14" cy="12" r="2.6"/><circle cx="9" cy="16.6" r="1.4"/>
    </svg>
  );
}

export default HoTaDungIcon;
