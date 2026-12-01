// Chậu mai vàng line icon (Miền Nam · Tết Đinh Mùi 2027), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type MaiVangTetIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Chậu mai vàng". */
  title?: string;
};

/** Chậu mai vàng, Miền Nam · Tết Đinh Mùi 2027. Line icon on the 24 px grid. */
export function MaiVangTetIcon({ size = 24, color, strokeWidth = 1.75, title = "Chậu mai vàng", ...props }: MaiVangTetIconProps) {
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
      <path d="M3.5 15.5h17M4.4 15.5c.3 2.4 1.7 3.9 3.6 4.5h8c1.9-.6 3.3-2.1 3.6-4.5"/><path d="M8.6 15.5c1.4-.5 2.4-1.4 2.6-2.8.2-1.4-.9-2.4-.4-3.8M15.4 15.5c-1.6-.4-2.6-1.5-2.8-3 0-1 .6-1.7 1.6-2.6M11 10.4C9 9.4 6.6 9.6 3.6 10M13.2 10.2c.8-1.2 1.8-2 2.6-2.6"/><path d="M16.6 4.3C15.4 2 19.4 2 18.2 4.3C20 2.4 21.3 6.2 18.6 5.8C21 7 17.8 9.3 17.4 6.7C17 9.3 13.8 7 16.2 5.8C13.5 6.2 14.8 2.4 16.6 4.3Z"/><circle cx="5.2" cy="6.6" r="1.3"/><circle cx="10.2" cy="5.6" r="1.1"/>
    </svg>
  );
}

export default MaiVangTetIcon;
