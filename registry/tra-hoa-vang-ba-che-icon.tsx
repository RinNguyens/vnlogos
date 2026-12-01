// Trà hoa vàng Ba Chẽ line icon (Ba Chẽ · Quảng Ninh), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TraHoaVangBaCheIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trà hoa vàng Ba Chẽ". */
  title?: string;
};

/** Trà hoa vàng Ba Chẽ, Ba Chẽ · Quảng Ninh. Line icon on the 24 px grid. */
export function TraHoaVangBaCheIcon({ size = 24, color, strokeWidth = 1.75, title = "Trà hoa vàng Ba Chẽ", ...props }: TraHoaVangBaCheIconProps) {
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
      <circle cx="13" cy="9.6" r="2"/><path d="M13 3.6c1.4 0 2 1.4 1.4 2.4 1.2-.4 2.6.4 2.2 1.8 1.2.4 1.4 2 .2 2.6.8 1-.2 2.6-1.4 2.2-.2 1.4-1.8 1.8-2.6.8-.8 1-2.4.6-2.6-.8-1.2.4-2.2-1-1.4-2-1.2-.6-1-2.2.2-2.6-.4-1.4 1-2.2 2.2-1.8C11 5 11.6 3.6 13 3.6Z"/><path d="M9.6 14.6 4 21"/><path d="M6.4 18.2c-1.8-.4-2.6-2.2-2-3.6 1.6.2 2.6 1.6 2 3.6Z"/><path d="M15.4 17.4h6c0 2-1.4 3.4-3 3.4s-3-1.4-3-3.4Z"/>
    </svg>
  );
}

export default TraHoaVangBaCheIcon;
