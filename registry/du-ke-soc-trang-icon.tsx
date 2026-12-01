// Dù kê Sóc Trăng line icon (Sóc Trăng · Cần Thơ), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type DuKeSocTrangIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Dù kê Sóc Trăng". */
  title?: string;
};

/** Dù kê Sóc Trăng, Sóc Trăng · Cần Thơ. Line icon on the 24 px grid. */
export function DuKeSocTrangIcon({ size = 24, color, strokeWidth = 1.75, title = "Dù kê Sóc Trăng", ...props }: DuKeSocTrangIconProps) {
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
      <path d="M2 2h20"/><path d="M3 2c0 7-.6 13-1 19M21 2c0 7 .6 13 1 19"/><path d="M9 21c-1.8-.8-2.4-2.6-1.4-4 1-1.4 3-1.4 4 0 .8 1.4.2 3.2-1.6 4Z"/><path d="M10 17 14 6"/><path d="M14.4 9l3.6 9"/>
    </svg>
  );
}

export default DuKeSocTrangIcon;
