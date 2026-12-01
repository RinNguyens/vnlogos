// Tàu hũ ky Mỹ Hoà line icon (Mỹ Hoà · Bình Minh · Vĩnh Long), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TauHuKyMyHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Tàu hũ ky Mỹ Hoà". */
  title?: string;
};

/** Tàu hũ ky Mỹ Hoà, Mỹ Hoà · Bình Minh · Vĩnh Long. Line icon on the 24 px grid. */
export function TauHuKyMyHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Tàu hũ ky Mỹ Hoà", ...props }: TauHuKyMyHoaIconProps) {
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
      <path d="M2 4h20"/><path d="M5 4v7.4c1 .6 2 .6 3 0V4M10.6 4v8.4c1 .6 2 .6 3 0V4M16.2 4v7.4c1 .6 2 .6 3 0V4"/><path d="M3 17h18l-1.4 3H4.4Z"/><path d="M8 15c-.6-.6 0-1.2-.4-1.8M15.6 15c-.6-.6 0-1.2-.4-1.8"/>
    </svg>
  );
}

export default TauHuKyMyHoaIcon;
