// Cố đô Hoa Lư line icon (Hoa Lư · Ninh Bình mới), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HoaLuIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Cố đô Hoa Lư". */
  title?: string;
};

/** Cố đô Hoa Lư, Hoa Lư · Ninh Bình mới. Line icon on the 24 px grid. */
export function HoaLuIcon({ size = 24, color, strokeWidth = 1.75, title = "Cố đô Hoa Lư", ...props }: HoaLuIconProps) {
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
      <path d="M7.2 7.6c1.4 0 2.4-1.1 2.8-2.6h4c.4 1.5 1.4 2.6 2.8 2.6Z"/><path d="M3.5 12.2c2 0 3.6-1.3 4.3-3h8.4c.7 1.7 2.3 3 4.3 3Z"/><path d="M9.4 7.6v1.6M14.6 7.6v1.6"/><path d="M5.5 12.2V20h13v-7.8"/><path d="M10 20v-2.8a2 2 0 0 1 4 0V20"/><path d="M3 20h18"/><path d="M12 2.8v.2"/>
    </svg>
  );
}

export default HoaLuIcon;
