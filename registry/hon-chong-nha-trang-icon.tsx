// Hòn Chồng line icon (Nha Trang · Khánh Hoà), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type HonChongNhaTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Hòn Chồng". */
  title?: string;
};

/** Hòn Chồng, Nha Trang · Khánh Hoà. Line icon on the 24 px grid. */
export function HonChongNhaTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Hòn Chồng", ...props }: HonChongNhaTrangIconProps) {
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
      <path d="M4 19c-.6-3 1.6-5 4.6-4.8 1.8-.8 4.4-.4 5.6 1.2 2-.2 4 1 4 3.6Z"/><path d="M8 14.2c-.6-2.2 1-3.8 3.2-3.6 2.2 0 3.4 1.6 2.8 3.4"/><path d="M10.4 10.6c-.6-2 .8-3.6 3-3.6 2.2.2 3.2 1.8 2 3.4"/><path d="M15 7.4c.4-1.4 2.4-2 3.6-1"/><path d="M2 21.4c2-1.4 3.4-1.4 5 0 1.6-1.4 3.4-1.4 5 0 1.6-1.4 3.4-1.4 5 0 1.6-1.4 3.4-1.4 5 0"/>
    </svg>
  );
}

export default HonChongNhaTrangIcon;
