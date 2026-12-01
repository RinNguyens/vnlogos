// Linh địa La Vang line icon (Hải Lăng cũ · Quảng Trị), from vnlogos (https://github.com/RinNguyens/vnlogos).
// Drawn for vnlogos, MIT licensed like the code.
import type { SVGProps } from "react";

export type LaVangQuangTriIconProps = Omit<SVGProps<SVGSVGElement>, "color"> & {
  /** Side in px. Default 24. */
  size?: number;
  /** Stroke colour. Default: the text colour. */
  color?: string;
  /** Default 1.75, on the 24 px grid. */
  strokeWidth?: number;
  /** Accessible name. Default "Linh địa La Vang". */
  title?: string;
};

/** Linh địa La Vang, Hải Lăng cũ · Quảng Trị. Line icon on the 24 px grid. */
export function LaVangQuangTriIcon({ size = 24, color, strokeWidth = 1.75, title = "Linh địa La Vang", ...props }: LaVangQuangTriIconProps) {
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
      <path d="M2 21h20"/><path d="M4 21V10h2V7l2-2 2 2v3h2v11"/><path d="M6.6 21v-3a1.4 1.4 0 0 1 2.8 0v3"/><path d="M13 12c-1-3 1-5 3.4-4.6C17.4 5 21 5.4 21.4 8c1 2-.4 4-2.4 4Z"/><path d="M15 21v-9M19 21v-9"/>
    </svg>
  );
}

export default LaVangQuangTriIcon;
