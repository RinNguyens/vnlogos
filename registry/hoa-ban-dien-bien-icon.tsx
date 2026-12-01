// Hoa ban line icon (khắp tỉnh · Điện Biên), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaBanDienBienIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hoa ban". */
  title?: string;
};

/** Hoa ban, khắp tỉnh · Điện Biên. Line icon on the 24 px grid. */
export function HoaBanDienBienIcon({ size = 24, color, strokeWidth = 1.75, title = "Hoa ban", ...props }: HoaBanDienBienIconProps) {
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
      <path d="M3 21C8 17 13 12 20 4"/><circle cx="9" cy="10" r="1"/><path d="M9 9C8 6 9 4 10.6 4.4 11.4 6 10.6 8 9 9ZM10 10.2c3-.6 4.8.4 4.4 2-1.6.8-3.4 0-4.4-2ZM8 10.4c-2.8-.8-4.4.4-3.8 2 1.6.6 3.2-.4 3.8-2Z"/><path d="M15.6 17.4c-1.6.4-2.6-1-2-2.4.4-.8 1.2-.6 1.6 0 .4-.6 1.2-.8 1.6 0 .6 1.4-.4 2.8-1.2 2.4Z"/>
    </svg>
  );
}

export default HoaBanDienBienIcon;
