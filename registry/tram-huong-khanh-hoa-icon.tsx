// Trầm hương Khánh Hoà line icon (Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type TramHuongKhanhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Trầm hương Khánh Hoà". */
  title?: string;
};

/** Trầm hương Khánh Hoà, Khánh Hoà. Line icon on the 24 px grid. */
export function TramHuongKhanhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Trầm hương Khánh Hoà", ...props }: TramHuongKhanhHoaIconProps) {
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
      <path d="M3 18c0-1.6 1.2-2.4 3.4-2.4h11.4c2 0 3.2.8 3.2 2.4s-1.2 2.4-3.2 2.4H6.4C4.2 20.4 3 19.6 3 18Z"/><path d="M6 18h7M10 13l1.6-4 1.6 4Z"/><path d="M11.6 8C10 6.6 13 5.6 12 4c-1-1.6 1.6-2.4 2.6-1.4"/>
    </svg>
  );
}

export default TramHuongKhanhHoaIcon;
