// Bánh tráng Hoà Đa line icon (Tuy An · Đắk Lắk), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type BanhTrangHoaDaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Bánh tráng Hoà Đa". */
  title?: string;
};

/** Bánh tráng Hoà Đa, Tuy An · Đắk Lắk. Line icon on the 24 px grid. */
export function BanhTrangHoaDaIcon({ size = 24, color, strokeWidth = 1.75, title = "Bánh tráng Hoà Đa", ...props }: BanhTrangHoaDaIconProps) {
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
      <path d="M3 5l8-1.4 2 15L5 20Z"/><circle cx="6.6" cy="8.6" r="1.6"/><circle cx="9.4" cy="15" r="1.6"/><path d="M14 6.4l7 1.2-1.4 13-6.6-1"/><circle cx="17.4" cy="10.6" r="1.6"/><circle cx="16.4" cy="16.4" r="1.6"/>
    </svg>
  );
}

export default BanhTrangHoaDaIcon;
