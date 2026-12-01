// Mai vàng Cái Mơn line icon (Cái Mơn · Chợ Lách · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaKiengCaiMonIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Mai vàng Cái Mơn". */
  title?: string;
};

/** Mai vàng Cái Mơn, Cái Mơn · Chợ Lách · Vĩnh Long. Line icon on the 24 px grid. */
export function HoaKiengCaiMonIcon({ size = 24, color, strokeWidth = 1.75, title = "Mai vàng Cái Mơn", ...props }: HoaKiengCaiMonIconProps) {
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
      <path d="M6 17h12l-1.4 4H7.4Z"/><path d="M12 17c-.6-3 .8-4.6 0-7-.6-1.6-2-2.6-3.6-3.4M12 12c1.8-1 3.4-2 4.6-3.6"/><circle cx="7.6" cy="5.6" r="1.8"/><circle cx="17.4" cy="7.4" r="1.8"/><circle cx="12.6" cy="5" r="1.4"/>
    </svg>
  );
}

export default HoaKiengCaiMonIcon;
