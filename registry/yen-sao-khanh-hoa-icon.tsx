// Yến sào Khánh Hoà line icon (Hòn Nội · vịnh Nha Trang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type YenSaoKhanhHoaIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Yến sào Khánh Hoà". */
  title?: string;
};

/** Yến sào Khánh Hoà, Hòn Nội · vịnh Nha Trang · Khánh Hoà. Line icon on the 24 px grid. */
export function YenSaoKhanhHoaIcon({ size = 24, color, strokeWidth = 1.75, title = "Yến sào Khánh Hoà", ...props }: YenSaoKhanhHoaIconProps) {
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
      <path d="M18 2c-.8 3.4.8 6.6 0 10s.8 6.6 0 10"/><path d="M7.6 11.6c0 3 2.4 5 5.4 5 1.6 0 2.8-.4 3.6-1.2v-4.6c-3 .8-6 1-9 .8Z"/><path d="M3 7.4c1.6-1.6 3.4-2 5-1.2-1.4.4-2.4 1.2-3 2.4 1.6-.4 3 0 4.2 1-1.8 0-3.2.4-4 1.2L4.4 12"/>
    </svg>
  );
}

export default YenSaoKhanhHoaIcon;
